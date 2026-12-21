import { useState } from 'react';
import { MapPin, CheckCircle, Star, MessageSquare, MapPin as MapPinIcon } from 'lucide-react';

const serviceAreas = [
  { name: 'Kalyan West', pincode: '421301', areas: ['Bail Bazar', 'Khadakpada', 'Rambaug', 'Murbad Road', 'Birla College Road'] },
  { name: 'Kalyan East', pincode: '421306', areas: ['Station Area', 'Kalyan Shil Road', 'Durgadi Fort'] },
  { name: 'Dombivli', pincode: '421201', areas: ['Dombivli East', 'Dombivli West', 'Tilak Nagar', 'Manpada'] },
  { name: 'Shahad', pincode: '421103', areas: ['Shahad Station', 'MIDC Area'] },
  { name: 'Ulhasnagar', pincode: '421001', areas: ['Camp 1-5', 'Station Road', 'Kalyan Road'] },
  { name: 'Bhiwandi', pincode: '421302', areas: ['Nizampura', 'Kamathghar', 'Mankoli'] },
];

const reviews = [
  {
    name: 'Rajesh Kumar',
    locality: 'Bail Bazar, Kalyan West',
    rating: 5,
    comment: 'Excellent service! Technician arrived on time, diagnosed the issue quickly, and fixed my Kent RO within an hour. Very professional and reasonable rates.',
    serviceType: 'Repair',
    date: '2024-01-15'
  },
  {
    name: 'Priya Sharma',
    locality: 'Khadakpada, Kalyan West',
    rating: 5,
    comment: 'Got the Gold AMC plan last year. Best decision! They take care of everything - filters, membrane, even the pump failed once and they replaced it free. Highly recommended.',
    serviceType: 'AMC',
    date: '2024-01-10'
  },
  {
    name: 'Amit Patel',
    locality: 'Dombivli East',
    rating: 4,
    comment: 'Good service for new RO installation. Team was punctual and clean. Only issue was slight delay in confirmation call, but installation was perfect.',
    serviceType: 'Installation',
    date: '2024-01-08'
  },
  {
    name: 'Sunita Deshmukh',
    locality: 'Shahad, Kalyan',
    rating: 5,
    comment: 'Free TDS checkup was a nice touch. Water quality improved dramatically after service. Will definitely use their AMC next year.',
    serviceType: 'Service',
    date: '2024-01-05'
  },
  {
    name: 'Vikram Singh',
    locality: 'Ulhasnagar',
    rating: 5,
    comment: 'Bought a new RO purifier from them. Great product at competitive price. Installation was free and they explained everything clearly. Trustworthy local business.',
    serviceType: 'Product',
    date: '2024-01-03'
  }
];

const faqs = [
  {
    question: 'How often should I service my RO purifier?',
    answer: 'We recommend a complete routine service every 6 months for optimal performance. Filters typically need replacement every 6-12 months depending on water quality and usage. RO membrane lasts 1-2 years.'
  },
  {
    question: 'What is included in the ₹299 technician visit charge?',
    answer: 'The visit charge covers technician travel, complete system diagnosis, TDS testing, and a detailed service report. This charge is completely waived if you proceed with any repair or service work.'
  },
  {
    question: 'Do you use genuine spare parts?',
    answer: 'Yes, we use 100% genuine and original spare parts from authorized distributors. All parts come with manufacturer warranty. We never use local or duplicate parts.'
  },
  {
    question: 'What areas do you service?',
    answer: 'We cover Kalyan West, Kalyan East, Bail Bazar, Khadakpada, Rambaug, Murbad Road, Birla College Road, Shahad, Dombivli, Ulhasnagar, and Bhiwandi. Contact us to confirm serviceability for your specific location.'
  },
  {
    question: 'How long does a typical RO service take?',
    answer: 'A routine service takes 45-60 minutes. Filter replacement takes 30-45 minutes. New installation takes 60-90 minutes. Complex repairs may take longer depending on parts availability.'
  },
  {
    question: 'What is the warranty on services and parts?',
    answer: 'All services come with a 90-day workmanship warranty. Spare parts carry manufacturer warranty (typically 6-12 months for filters, 1 year for membrane, pump, and electrical parts). AMC plans include comprehensive coverage.'
  },
  {
    question: 'Can I book a free TDS checkup without any service?',
    answer: 'Absolutely! We offer free home water TDS checkup with no obligation. Our technician will test your input and output water TDS and recommend the best purification solution for your needs.'
  },
  {
    question: 'Do you provide AMC for purifiers bought elsewhere?',
    answer: 'Yes, we offer AMC plans for all brands including Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, LG, Aquafresh, and custom assembled systems. The purifier must be in working condition at the time of AMC enrollment.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, UPI (GPay, PhonePe, Paytm), card payments, and bank transfers. No advance payment required for services - pay after work completion.'
  },
  {
    question: 'How do I renew my AMC?',
    answer: 'We send WhatsApp/SMS reminders 30 days before expiry. You can renew by calling us, booking online, or the technician can process renewal during the last scheduled service visit.'
  }
];

const AreasServed = () => (
  <section className="py-16 bg-ice" aria-labelledby="areas-heading">
    <div className="section-container">
      <div className="text-center mb-12">
        <h2 id="areas-heading" className="section-title">Areas We Serve</h2>
        <p className="section-subtitle mx-auto">Doorstep service across Kalyan, Dombivli, and surrounding areas</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {serviceAreas.map((area) => (
          <article key={area.name} className="card p-6">
            <div className="flex items-start gap-3 mb-4">
              <MapPinIcon className="w-6 h-6 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-display font-bold text-lg text-primary">{area.name}</h3>
                <p className="text-sm text-gray-500">Pincode: {area.pincode}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {area.areas.map((subArea) => (
                <span key={subArea} className="px-3 py-1 bg-white text-primary text-sm rounded-full border border-primary/20">
                  {subArea}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 text-center">
        <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
        <h3 className="font-display font-bold text-xl text-primary mb-2">Your Area Not Listed?</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">We're constantly expanding our service coverage. Contact us to check if we can reach your location or to request service in a new area.</p>
        <a href="/contact" className="btn-primary inline-block">Check Serviceability</a>
      </div>
    </div>
  </section>
);

const ReviewsSection = () => (
  <section className="py-16 bg-white" aria-labelledby="reviews-heading">
    <div className="section-container">
      <div className="text-center mb-12">
        <h2 id="reviews-heading" className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle mx-auto">Real reviews from happy customers in Kalyan & Dombivli</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <article key={index} className="card p-6">
            <div className="flex items-center gap-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
              <span className="text-sm text-gray-500 ml-2">{review.serviceType}</span>
            </div>
            <p className="text-gray-700 mb-4">"{review.comment}"</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {review.locality}
                </p>
              </div>
              <span className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 bg-ice" aria-labelledby="faq-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 id="faq-heading" className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto">Quick answers to common questions about our RO services</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group card"
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="font-semibold text-gray-900 pr-8">{faq.question}</h3>
                <svg className="w-5 h-5 text-accent transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-600 animate-slide-down">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export { AreasServed, ReviewsSection, FAQSection };