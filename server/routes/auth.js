const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');
const { sendOtpEmail } = require('../utils/email');

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'lifewatersolutions_secret_key_2024', {
    expiresIn: '7d'
  });
};

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(admin._id);

    res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/me', protect, async (req, res) => {
  try {
    if (!req.admin) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    res.json({
      success: true,
      admin: {
        id: req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role
      }
    });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * PUT /api/auth/change-password  (Protected)
 * Body: { currentPassword, newPassword }
 */
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current password and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    // Clear any leftover OTP reset state
    admin.resetOtpHash = null;
    admin.resetOtpExpires = null;
    admin.resetOtpAttempts = 0;
    await admin.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /api/auth/forgot-password  (Public)
 * Body: { email }
 */
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    const normalizedEmail = (email || '').trim().toLowerCase();

    if (!normalizedEmail) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const admin = await Admin.findOne({ email: normalizedEmail });

    if (!admin) {
      return res.status(404).json({ message: 'No admin account found with this email address.' });
    }

    // Generate a cryptographically secure 6-digit numeric OTP.
    const otp = crypto.randomInt(100000, 999999).toString();

    const resetOtpHash = await bcrypt.hash(otp, 10);
    const resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    admin.resetOtpHash = resetOtpHash;
    admin.resetOtpExpires = resetOtpExpires;
    admin.resetOtpAttempts = 0;
    await admin.save();

    await sendOtpEmail({
      to: admin.email,
      otp,
      expiresInMinutes: 10
    });

    res.json({
      success: true,
      message: 'OTP sent to your registered email address.'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /api/auth/reset-password  (Public)
 * Body: { email, otp, newPassword }
 */
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: 'Email, OTP, and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: 'OTP must be a 6-digit number' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Enforce max 5 failed attempts.
    if (admin.resetOtpAttempts >= 5) {
      admin.resetOtpHash = null;
      admin.resetOtpExpires = null;
      admin.resetOtpAttempts = 0;
      await admin.save();
      return res.status(400).json({ message: 'Too many failed attempts. Please request a new OTP.' });
    }

    // Verify OTP hasn't expired.
    if (!admin.resetOtpHash || !admin.resetOtpExpires || admin.resetOtpExpires <= Date.now()) {
      return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
    }

    const isMatch = await bcrypt.compare(otp, admin.resetOtpHash);
    if (!isMatch) {
      admin.resetOtpAttempts = (admin.resetOtpAttempts || 0) + 1;
      await admin.save();
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // OTP matched: set new password and clear reset fields.
    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    admin.resetOtpHash = null;
    admin.resetOtpExpires = null;
    admin.resetOtpAttempts = 0;
    await admin.save();

    res.json({
      success: true,
      message: 'Password reset successfully. You can now sign in with your new password.'
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
