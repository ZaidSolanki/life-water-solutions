const EMAIL_FROM = process.env.EMAIL_FROM || 'Life Water Solutions <noreply@lifewatersolution.com>';

/**
 * Send the OTP email via Resend HTTP API.
 * Falls back to logging the OTP in the server console when RESEND_API_KEY is not set,
 * so the full forgot-password flow can be tested locally without email credentials.
 */
const sendOtpEmail = async ({ to, otp, expiresInMinutes }) => {
  const apiKey = process.env.RESEND_API_KEY;

  const subject = 'Your Password Reset OTP - Life Water Solutions';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #ffffff;">
      <h2 style="margin: 0 0 16px 0; font-size: 20px; color: #0E3A5D;">Password Reset OTP</h2>
      <p style="margin: 0 0 20px 0; color: #374151; font-size: 14px; line-height: 1.5;">
        You requested a password reset for your Life Water Solutions admin account. Use the one-time code below to reset your password.
      </p>
      <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #0E3A5D; text-align: center; padding: 16px; background: #f3f4f6; border-radius: 8px; margin-bottom: 20px; letter-spacing: 8px;">
        ${otp}
      </div>
      <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px;">
        This OTP expires in <strong>${expiresInMinutes} minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin: 0; color: #9ca3af; font-size: 12px;">
        If you did not request this reset, you can safely ignore this email.
      </p>
    </div>
  `;

  if (!apiKey) {
    console.log('\n==================================================================');
    console.log('  RESEND_API_KEY not set — logging OTP for local testing only.');
    console.log(`  To: ${to}`);
    console.log(`  Subject: ${subject}`);
    console.log(`  OTP: ${otp}`);
    console.log('==================================================================\n');
    return { success: true, logged: true };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [to],
        subject,
        html
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Resend email error:', data);
      return { success: false, error: data.message || 'Failed to send OTP email' };
    }

    return { success: true, id: data.id };
  } catch (error) {
    console.error('Resend send error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = { sendOtpEmail };
