require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const ServiceItem = require('./models/ServiceItem');
const AmcCustomer = require('./models/AmcCustomer');
const Review = require('./models/Review');

const seedDatabase = async (mongooseConnection) => {
  try {
    // Use the provided connection or connect
    if (!mongooseConnection) {
      await connectDB();
    }

    // Only seed the default admin if no admin with that email exists.
    // Never overwrite an existing admin's password or record.
    const adminExists = await Admin.findOne({ email: 'lifewatersolution1@gmail.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({
        name: 'Life Water Solutions Admin',
        email: 'lifewatersolution1@gmail.com',
        passwordHash: hashedPassword,
        role: 'superadmin'
      });
      console.log('Created admin user');
    } else {
      console.log('Admin user already exists, skipping seed (password untouched)');
    }

    const serviceCount = await ServiceItem.countDocuments();
    if (serviceCount === 0) {
      const services = [
        {
          title: 'Technician Inspection / Visit',
          category: 'Service',
          description: 'Professional inspection of your RO system. Fee waived if repair/service is done.',
          price: 299,
          originalPrice: 499,
          features: ['Complete system diagnosis', 'TDS testing', 'Detailed report', 'Waived if service done'],
          warranty: 'N/A',
          isPopular: true,
          isActive: true
        },
        {
          title: 'Complete Routine RO Service',
          category: 'Service',
          description: 'Full routine servicing including cleaning, sanitization, and filter check.',
          price: 499,
          originalPrice: 799,
          features: ['Sediment filter cleaning', 'Carbon filter check', 'Membrane flushing', 'UV chamber cleaning', 'TDS check & calibration', 'Sanitization'],
          warranty: '90 days service warranty',
          isPopular: true,
          isActive: true
        },
        {
          title: 'RO Installation / Uninstallation',
          category: 'Service',
          description: 'Professional installation or uninstallation of RO water purifier.',
          price: 599,
          originalPrice: 899,
          features: ['Standard installation', 'Wall mounting', 'Plumbing connections', 'Demo & handover', 'Warranty registration'],
          warranty: '90 days installation warranty',
          isPopular: true,
          isActive: true
        },
        {
          title: 'Filter Kit Replacement',
          category: 'Service',
          description: 'Complete filter kit replacement (Sediment, Pre-Carbon, Post-Carbon).',
          price: 1299,
          originalPrice: 1799,
          features: ['Genuine filters', 'Sediment filter', 'Pre-carbon filter', 'Post-carbon filter', 'Installation included'],
          warranty: '1 year on filters',
          isPopular: false,
          isActive: true
        },
        {
          title: 'RO Membrane Replacement',
          category: 'Service',
          description: 'High-quality RO membrane replacement for optimal purification.',
          price: 1899,
          originalPrice: 2499,
          features: ['Genuine RO membrane', 'TDS optimization', 'Flow rate check', 'Installation included'],
          warranty: '1 year on membrane',
          isPopular: false,
          isActive: true
        }
      ];

      const amcPlans = [
        {
          title: 'Basic Care',
          category: 'AMC',
          description: 'Essential maintenance plan with 3 scheduled services and unlimited breakdown labor visits.',
          price: 999,
          originalPrice: 1499,
          features: [
            '3 Scheduled preventive services per year',
            'Unlimited free breakdown labor visits',
            'Priority service within 24 hours',
            'Free TDS checking every visit',
            'Service reminders via WhatsApp/SMS',
            '90-day warranty on all services'
          ],
          warranty: '1 year',
          isPopular: false,
          isActive: true
        },
        {
          title: 'Silver Protection',
          category: 'AMC',
          description: 'Popular plan covering 3 services plus all essential filters.',
          price: 2499,
          originalPrice: 3499,
          features: [
            'Everything in Basic Care',
            'Sediment filter included (1 per year)',
            'Pre-Carbon filter included (1 per year)',
            'Post-Carbon filter included (1 per year)',
            'No extra cost for filter replacements',
            'Extended 1-year warranty on parts'
          ],
          warranty: '1 year',
          isPopular: true,
          isActive: true
        },
        {
          title: 'Gold Comprehensive',
          category: 'AMC',
          description: 'Complete peace of mind - all filters, RO membrane, and electrical parts covered.',
          price: 3999,
          originalPrice: 5499,
          features: [
            'Everything in Silver Protection',
            'RO Membrane included (when due)',
            'Booster Pump covered',
            'SMPS (Power Supply) covered',
            'Solenoid Valve covered',
            'UV Lamp covered',
            'Zero out-of-pocket expenses',
            'Free uninstallation/reinstallation if shifting'
          ],
          warranty: '1 year comprehensive',
          isPopular: false,
          isActive: true
        }
      ];

      const products = [
        {
          title: 'Domestic RO + UV + UF + TDS Controller (12L)',
          category: 'Product',
          description: 'High-capacity RO purifier for families of 4-6 members.',
          price: 12999,
          originalPrice: 16999,
          features: ['12L storage capacity', 'RO + UV + UF + TDS Controller', 'Mineralizer technology', 'Smart LED indicators', 'ABS food-grade tank'],
          warranty: '1 year on product, 5 years on membrane',
          isPopular: true,
          isActive: true,
          brand: 'Life Water Solutions',
          specifications: new Map([
            ['Purification Stages', '7 Stage'],
            ['Storage Capacity', '12 Liters'],
            ['Purification Rate', '15 LPH'],
            ['Input Water TDS', 'Up to 2000 ppm'],
            ['Membrane', '100 GPD'],
            ['Power Consumption', '36W']
          ])
        },
        {
          title: 'Compact RO + UV (8L) - Small Families',
          category: 'Product',
          description: 'Space-saving RO purifier ideal for 2-3 member families.',
          price: 9999,
          originalPrice: 12999,
          features: ['8L storage capacity', 'RO + UV + UF', 'TDS Controller', 'Wall mountable', 'Low maintenance'],
          warranty: '1 year on product',
          isPopular: false,
          isActive: true,
          brand: 'Life Water Solutions',
          specifications: new Map([
            ['Purification Stages', '6 Stage'],
            ['Storage Capacity', '8 Liters'],
            ['Purification Rate', '12 LPH'],
            ['Input Water TDS', 'Up to 1500 ppm'],
            ['Membrane', '75 GPD'],
            ['Power Consumption', '30W']
          ])
        },
        {
          title: 'RO Membrane 100 GPD - Universal',
          category: 'SparePart',
          description: 'High-rejection RO membrane compatible with most domestic RO systems.',
          price: 1499,
          originalPrice: 1999,
          features: ['100 GPD capacity', '98% rejection rate', 'NSF certified', 'Universal fit'],
          warranty: '1 year',
          isPopular: true,
          isActive: true,
          brand: 'Dow / Hydranautics',
          specifications: new Map([
            ['Type', 'Thin Film Composite'],
            ['Capacity', '100 GPD'],
            ['Rejection Rate', '98%'],
            ['Operating Pressure', '50-100 PSI']
          ])
        },
        {
          title: 'Sediment Filter 10 inch (5 Micron)',
          category: 'SparePart',
          description: 'Standard 10-inch sediment filter for pre-filtration.',
          price: 199,
          originalPrice: 299,
          features: ['5 micron filtration', '10 inch standard size', 'Polypropylene media', 'High dirt holding capacity'],
          warranty: '6 months',
          isPopular: true,
          isActive: true,
          specifications: new Map([
            ['Micron Rating', '5 Micron'],
            ['Dimensions', '10 x 2.5 inches'],
            ['Material', 'Polypropylene'],
            ['Flow Rate', 'Up to 5 GPM']
          ])
        },
        {
          title: 'Pre-Carbon Block Filter 10 inch',
          category: 'SparePart',
          description: 'Activated carbon block filter for chlorine and odor removal.',
          price: 299,
          originalPrice: 399,
          features: ['Chlorine removal', 'Odor elimination', '10 inch standard', 'High absorption capacity'],
          warranty: '6-12 months',
          isPopular: true,
          isActive: true,
          specifications: new Map([
            ['Type', 'Carbon Block'],
            ['Dimensions', '10 x 2.5 inches'],
            ['Chlorine Reduction', '>95%'],
            ['Capacity', '5,000 gallons']
          ])
        },
        {
          title: 'Post-Carbon Filter (T33) - Inline',
          category: 'SparePart',
          description: 'Final polishing carbon filter for sweet taste.',
          price: 249,
          originalPrice: 349,
          features: ['Taste enhancement', 'Inline design', 'Coconut shell carbon', 'Easy replacement'],
          warranty: '12 months',
          isPopular: false,
          isActive: true,
          specifications: new Map([
            ['Type', 'Inline GAC'],
            ['Media', 'Coconut Shell Carbon'],
            ['Connection', '1/4 inch Quick Connect'],
            ['Life', '12 months / 2000L']
          ])
        },
        {
          title: 'Booster Pump 100 GPD - High Pressure',
          category: 'SparePart',
          description: 'High-pressure booster pump for low inlet pressure areas.',
          price: 1299,
          originalPrice: 1799,
          features: ['100 GPD compatible', 'Silent operation', 'Auto shut-off', 'Durable diaphragm'],
          warranty: '1 year',
          isPopular: false,
          isActive: true,
          brand: 'AquaPro / Lexpure',
          specifications: new Map([
            ['Voltage', '24V DC'],
            ['Pressure', '70-100 PSI'],
            ['Flow Rate', '1.5 LPM'],
            ['Noise Level', '<45 dB']
          ])
        },
        {
          title: 'UV Lamp 11W / 16W - Philips Compatible',
          category: 'SparePart',
          description: 'Genuine UV lamp for disinfection chamber.',
          price: 599,
          originalPrice: 899,
          features: ['Philips compatible', '11W / 16W options', '9000 hours life', 'Quartz sleeve included'],
          warranty: '1 year',
          isPopular: false,
          isActive: true,
          brand: 'Philips / Generic',
          specifications: new Map([
            ['Wattage', '11W / 16W'],
            ['Lamp Life', '9000 Hours'],
            ['UV Output', '254 nm'],
            ['Base Type', '4-Pin']
          ])
        }
      ];

      await ServiceItem.insertMany([...services, ...amcPlans, ...products]);
      console.log('Created services, AMC plans, and products');
    } else {
      console.log('Service items already exist, skipping seed');
    }

    const reviewCount = await Review.countDocuments();
    if (reviewCount === 0) {
      const sampleReviews = [
        {
          customerName: 'Rajesh Kumar',
          locality: 'Bail Bazar, Kalyan West',
          rating: 5,
          comment: 'Excellent service! Technician arrived on time, diagnosed the issue quickly, and fixed my Kent RO within an hour. Very professional and reasonable rates.',
          isApproved: true,
          serviceType: 'Repair'
        },
        {
          customerName: 'Priya Sharma',
          locality: 'Khadakpada, Kalyan West',
          rating: 5,
          comment: 'Got the Gold AMC plan last year. Best decision! They take care of everything - filters, membrane, even the pump failed once and they replaced it free. Highly recommended.',
          isApproved: true,
          serviceType: 'AMC'
        },
        {
          customerName: 'Amit Patel',
          locality: 'Dombivli East',
          rating: 4,
          comment: 'Good service for new RO installation. Team was punctual and clean. Only issue was slight delay in confirmation call, but installation was perfect.',
          isApproved: true,
          serviceType: 'Installation'
        },
        {
          customerName: 'Sunita Deshmukh',
          locality: 'Shahad, Kalyan',
          rating: 5,
          comment: 'Free TDS checkup was a nice touch. Water quality improved dramatically after service. Will definitely use their AMC next year.',
          isApproved: true,
          serviceType: 'Service'
        },
        {
          customerName: 'Vikram Singh',
          locality: 'Ulhasnagar',
          rating: 5,
          comment: 'Bought a new RO purifier from them. Great product at competitive price. Installation was free and they explained everything clearly. Trustworthy local business.',
          isApproved: true,
          serviceType: 'Product'
        }
      ];

      await Review.insertMany(sampleReviews);
      console.log('Created sample reviews');
    } else {
      console.log('Reviews already exist, skipping seed');
    }

    console.log('\n✅ Database seeding check complete!');
    console.log('\n📋 Default Admin Credentials:');
    console.log('   Email: lifewatersolution1@gmail.com');
    console.log('   Password: admin123');
    console.log('\n🚀 You can now start the server with: npm run dev');
  } catch (error) {
    console.error('Seeding error:', error);
    throw error;
  }
};

// Export for use in server.js
module.exports = { seedDatabase };

// If run directly (npm run seed), execute seeding
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
