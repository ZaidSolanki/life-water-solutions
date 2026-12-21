import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import { bookingAPI, whatsappAPI, reviewAPI, catalogAPI } from '../services/api';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, Loader2, CheckCircle, AlertCircle, X, Droplets, Users, Shield, Award, Star, ArrowRight } from 'lucide-react';
import GoogleMap from '../components/GoogleMap';
import WhatsAppIcon from '../components/WhatsAppIcon';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    locality: '',
    purifierBrand: '',
    serviceType: 'Service',
    issueDescription: '',
    preferredDate: '',
    preferredSlot: 'Flexible',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const location = useLocation();

  const tabs = [
    { id: 'contact', label: 'Contact & Book', icon: MessageSquare },
    { id: 'areas', label: 'Service Areas', icon: MapPin },
    { id: 'faq', label: 'FAQs', icon: Shield },
    { id: 'reviews', label: 'Reviews', icon: Star },
  ];

  const serviceTypes = [
    { value: 'Repair', label: 'Repair' },
    { value: 'Service', label: 'Routine Service' },
    { value: 'Installation', label: 'New Installation' },
    { value: 'AMC', label: 'AMC Enquiry' },
    { value: 'Product Inquiry', label: 'Product Enquiry' },
  ];

  const timeSlots = [
    'Flexible',
    'Morning (9AM-12PM)',
    'Afternoon (12PM-3PM)',
    'Evening (3PM-6PM)',
  ];

  const brands = [
    'Kent', 'Aquaguard', 'Pureit', 'Livpure', 'Blue Star',
    'AO Smith', 'LG', 'Aquafresh', 'Custom Assembled', 'Other'
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.customerName.trim()) newErrors.customerName = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Enter valid 10-digit Indian mobile number';
    if (!formData.locality.trim()) newErrors.locality = 'Locality/Society is required';
    if (!formData.serviceType) newErrors.serviceType = 'Select service type';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter valid email address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await bookingAPI.create(formData);
      const booking = response.data.booking;
      setSubmitResult({ success: true, booking, whatsappUrl: response.data.whatsappUrl });
      setFormData({
        customerName: '',
        phone: '',
        email: '',
        locality: '',
        purifierBrand: '',
        serviceType: 'Service',
        issueDescription: '',
        preferredDate: '',
        preferredSlot: 'Flexible',
      });
    } catch (error) {
      setSubmitResult({ success: false, message: error.response?.data?.message || 'Booking failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await reviewAPI.getAll({ isApproved: 'true' });
        setReviews(response.data.reviews || []);
      } catch (error) {
        console.error('Failed to fetch reviews:', error);
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  // Pre-select service type and issue from ?service= / ?plan= URL params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get('service') || params.get('plan');
    if (!serviceParam) return;

    const matchingType = serviceTypes.find(t => t.label === serviceParam || t.value === serviceParam);
    if (matchingType) {
      setFormData(prev => ({ ...prev, serviceType: matchingType.value }));
      return;
    }

    let cancelled = false;

    const fetchCatalog = async () => {
      try {
        const response = await catalogAPI.getAll({ active: 'true' });
        if (cancelled) return;

        const services = response.data.services || [];
        const amcPlans = response.data.amcPlans || [];

        const matchedService = services.find(s => s.title === serviceParam);
        const matchedPlan = amcPlans.find(p => p.title === serviceParam);

        if (matchedService) {
          setFormData(prev => ({ ...prev, serviceType: 'Service', issueDescription: matchedService.title }));
        } else if (matchedPlan) {
          setFormData(prev => ({ ...prev, serviceType: 'AMC', issueDescription: matchedPlan.title }));
        }
      } catch (error) {
        console.error('Failed to fetch catalog for query param:', error);
      }
    };

    fetchCatalog();

    return () => {
      cancelled = true;
    };
  }, [location.search]);

  const serviceAreas = [
    { name: 'Kalyan West', pincode: '421301', areas: ['Bail Bazar', 'Khadakpada', 'Rambaug', 'Murbad Road', 'Birla College Road', 'Station Area', 'Kalyan Shil Road'] },
    { name: 'Kalyan East', pincode: '421306', areas: ['Station Area', 'Kalyan Shil Road', 'Durgadi Fort', 'Kolanpada'] },
    { name: 'Dombivli', pincode: '421201', areas: ['Dombivli East', 'Dombivli West', 'Tilak Nagar', 'Manpada', 'Thakurli', 'Palava City'] },
    { name: 'Shahad', pincode: '421103', areas: ['Shahad Station', 'MIDC Area', 'Shahad Village'] },
    { name: 'Ulhasnagar', pincode: '421001', areas: ['Camp 1-5', 'Station Road', 'Kalyan Road', 'MIDC'] },
    { name: 'Bhiwandi', pincode: '421302', areas: ['Nizampura', 'Kamathghar', 'Mankoli', 'Purna Village'] },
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

  const reviewsLoadingMessage = reviewsLoading ? 'Loading reviews...' : '';

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <section className="py-16 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="contact-heading">
          <div className="section-container text-center">
            <h1 id="contact-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
              Contact Us
            </h1>
            <p className="section-subtitle mx-auto max-w-2xl ">
              Get in touch for bookings, enquiries, or support. We're here to help 7 days a week.
            </p>
          </div>
        </section>

        <section className="py-12 bg-white " aria-labelledby="contact-tabs-heading">
          <div className="section-container">
            <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Contact sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-ice text-gray-700 hover:bg-accent/20 hover:text-primary    '
                  }`}
                >
                  <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-white' : 'text-gray-700 '}`} />
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'contact' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h2 className="font-display font-bold text-2xl text-primary mb-6 ">Book a Service / Enquiry</h2>
                  
                  {submitResult?.success && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg" role="alert"  >
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0 " />
                        <div>
                          <h4 className="font-semibold text-green-800 ">Booking Confirmed!</h4>
                          <p className="text-green-700 mt-1 ">Booking ID: <strong className="font-mono text-lg">{submitResult.booking.bookingCode}</strong></p>
                          <p className="text-green-700 text-sm mt-1 ">Our team will call you within 30 minutes.</p>
                            <a
                              href={submitResult.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent-light transition-colors whitespace-nowrap shrink-0 "
                            >
                              <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap" />
                              Send Details on WhatsApp
                            </a>
                          <button
                            onClick={() => setSubmitResult(null)}
                            className="mt-3 text-green-700 hover:underline text-sm  "
                          >
                            Book Another Service
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {submitResult?.success === false && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg" role="alert"  >
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 " />
                        <p className="text-red-700 ">{submitResult.message}</p>
                        <button
                          onClick={() => setSubmitResult(null)}
                          className="ml-auto text-red-600 hover:text-red-800  "
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1 ">Full Name *</label>
                        <input
                          type="text"
                          id="customerName"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleInputChange}
                          className={`input-field     ${errors.customerName ? 'border-red-500 focus:ring-red-500' : ''}`}
                          placeholder="Your name"
                          disabled={isSubmitting}
                          autoComplete="name"
                          required
                        />
                        {errors.customerName && <p className="mt-1 text-sm text-red-600 ">{errors.customerName}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 ">Mobile Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`input-field     ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                          placeholder="98765 43210"
                          disabled={isSubmitting}
                          autoComplete="tel"
                          required
                          maxLength={10}
                          inputMode="numeric"
                        />
                        {errors.phone && <p className="mt-1 text-sm text-red-600 ">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 ">Email (Optional)</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`input-field     ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="your@email.com"
                        disabled={isSubmitting}
                        autoComplete="email"
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-600 ">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="locality" className="block text-sm font-medium text-gray-700 mb-1 ">Locality / Society *</label>
                      <input
                        type="text"
                        id="locality"
                        name="locality"
                        value={formData.locality}
                        onChange={handleInputChange}
                        className={`input-field     ${errors.locality ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="e.g., Bail Bazar, Khadakpada, Dombivli"
                        disabled={isSubmitting}
                        required
                      />
                      {errors.locality && <p className="mt-1 text-sm text-red-600 ">{errors.locality}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="purifierBrand" className="block text-sm font-medium text-gray-700 mb-1 ">Purifier Brand</label>
                        <select
                          id="purifierBrand"
                          name="purifierBrand"
                          value={formData.purifierBrand}
                          onChange={handleInputChange}
                          className="input-field    "
                          disabled={isSubmitting}
                        >
                          <option value="">Select brand (optional)</option>
                          {brands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-1 ">Service Type *</label>
                        <select
                          id="serviceType"
                          name="serviceType"
                          value={formData.serviceType}
                          onChange={handleInputChange}
                          className={`input-field     ${errors.serviceType ? 'border-red-500 focus:ring-red-500' : ''}`}
                          disabled={isSubmitting}
                          required
                        >
                          {serviceTypes.map(type => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                          ))}
                        </select>
                        {errors.serviceType && <p className="mt-1 text-sm text-red-600 ">{errors.serviceType}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="preferredSlot" className="block text-sm font-medium text-gray-700 mb-1 ">Preferred Time Slot</label>
                        <select
                          id="preferredSlot"
                          name="preferredSlot"
                          value={formData.preferredSlot}
                          onChange={handleInputChange}
                          className="input-field    "
                          disabled={isSubmitting}
                        >
                          {timeSlots.map(slot => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-1 ">Preferred Date</label>
                        <input
                          type="date"
                          id="preferredDate"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleInputChange}
                          className="input-field    "
                          min={today}
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="issueDescription" className="block text-sm font-medium text-gray-700 mb-1 ">Issue Description / Requirements</label>
                      <textarea
                        id="issueDescription"
                        name="issueDescription"
                        value={formData.issueDescription}
                        onChange={handleInputChange}
                        className="input-field min-h-[100px] resize-y    "
                        placeholder="Describe the issue, e.g., low water flow, bad taste, leakage, new installation needed..."
                        disabled={isSubmitting}
                        rows={3}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        'Submit Enquiry / Book Service'
                      )}
                    </button>

                    <p className="text-center text-sm text-gray-500 ">
                      By submitting, you agree to our <Link to="#terms" className="text-primary hover:underline ">Terms</Link> & <Link to="#privacy" className="text-primary hover:underline ">Privacy Policy</Link>. No advance payment required.
                    </p>
                  </form>
                </div>

                <div className="space-y-6">
                  <div className="card p-6  ">
                    <h3 className="font-display font-bold text-xl text-primary mb-4 ">Contact Information</h3>
                    <div className="space-y-4">
                      <a href="tel:+918104976343" className="flex items-start gap-3 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors   ">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0 whitespace-nowrap mt-0.5   ">
                          <Phone className="w-6 h-6 shrink-0 whitespace-nowrap text-primary  group-hover:text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 ">Primary Phone</p>
                          <p className="font-semibold text-gray-900 ">+91 81049 76343</p>
                        </div>
                      </a>
                      <a href="tel:+919082603924" className="flex items-start gap-3 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors   ">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0 whitespace-nowrap mt-0.5   ">
                          <Phone className="w-6 h-6 shrink-0 whitespace-nowrap text-primary  group-hover:text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 ">Secondary Phone</p>
                          <p className="font-semibold text-gray-900 ">+91 90826 03924</p>
                        </div>
                      </a>
                      <a href="mailto:lifewatersolution1@gmail.com" className="flex items-start gap-3 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors   ">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0 whitespace-nowrap mt-0.5   ">
                          <Mail className="w-6 h-6 shrink-0 whitespace-nowrap text-primary  group-hover:text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 ">Email</p>
                          <p className="font-semibold text-gray-900 ">lifewatersolution1@gmail.com</p>
                        </div>
                      </a>
                      <div className="flex items-start gap-3 p-4 bg-ice rounded-xl   ">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 whitespace-nowrap mt-0.5 ">
                          <Clock className="w-6 h-6 shrink-0 whitespace-nowrap text-primary " />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 ">Operating Hours</p>
                          <p className="font-semibold text-gray-900 ">Mon–Sun: 9:00 AM – 9:00 PM</p>
                          <p className="text-sm text-accent font-medium ">Open All 7 Days</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6  ">
                    <h3 className="font-display font-bold text-xl text-primary mb-4 ">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href="https://wa.me/918104976343?text=Hello!%20I%20am%20interested%20in%20your%20RO%20water%20purifier%20services."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors whitespace-nowrap shrink-0   "
                      >
                        <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap" />
                        <span className="font-medium text-gray-900 whitespace-nowrap shrink-0 ">WhatsApp Us</span>
                      </a>
                      <a href="tel:+918104976343" className="inline-flex items-center justify-center gap-2 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors whitespace-nowrap shrink-0   ">
                        <Phone className="w-5 h-5 shrink-0 whitespace-nowrap text-primary  group-hover:text-accent transition-colors" />
                        <span className="font-medium text-gray-900 whitespace-nowrap shrink-0 ">Call Now</span>
                      </a>
                      <Link to="/track" className="flex flex-col items-center gap-2 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors   ">
                        <Droplets className="w-8 h-8 text-primary  group-hover:text-accent transition-colors" />
                        <span className="font-medium text-gray-900 ">Track Booking</span>
                      </Link>
                      <Link to="/amc" className="flex flex-col items-center gap-2 p-4 bg-ice rounded-xl group hover:bg-accent/20 transition-colors   ">
                        <Award className="w-8 h-8 text-primary  group-hover:text-accent transition-colors" />
                        <span className="font-medium text-gray-900 ">AMC Plans</span>
                      </Link>
                    </div>
                  </div>

                  <div className="card p-6  ">
                    <h3 className="font-display font-bold text-xl text-primary mb-4 ">Our Address</h3>
                    <address className="text-gray-700 not-italic space-y-2 ">
                      <p className="font-medium">Life Water Solutions</p>
                      <p>Shop No. 8, Allahrakhi Commercial Complex</p>
                      <p>Bail Bazar Circle, Kalyan West</p>
                      <p>Mumbai – 421301, Maharashtra</p>
                    </address>
                    <div className="mt-4 flex gap-3">
                      <a
                        href="https://wa.me/918104976343?text=Hello!%20I%20want%20to%20visit%20your%20shop.%20Please%20share%20directions."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-4 py-2.5 "
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0 whitespace-nowrap" />
                        <span className="whitespace-nowrap shrink-0">WhatsApp for Directions</span>
                      </a>
                      <a
                        href="https://maps.google.com/?q=Shop+No.+8,+Allahrakhi+Commercial+Complex,+Bail+Bazar+Circle,+Kalyan+West,+Mumbai+421301"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-4 py-2.5   "
                      >
                        <MapPin className="w-4 h-4 shrink-0 whitespace-nowrap" />
                        <span className="whitespace-nowrap shrink-0">Open in Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'areas' && (
              <div className="space-y-6">
                {serviceAreas.map((area) => (
                  <div key={area.name} className="card p-6  ">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-6 h-6 text-accent" />
                        <div>
                          <h3 className="font-display font-bold text-xl text-primary ">{area.name}</h3>
                          <p className="text-sm text-gray-500 ">Pincode: {area.pincode}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {area.areas.map((subArea) => (
                        <span key={subArea} className="px-3 py-1 bg-ice text-primary text-sm rounded-full border border-primary/20   ">
                          {subArea}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="group card  ">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <h3 className="font-semibold text-gray-900 pr-8 ">{faq.question}</h3>
                      <svg className="w-5 h-5 text-accent transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600  animate-slide-down">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviewsLoading ? (
                  <div className="col-span-3 py-12 text-center">
                    <div className="animate-pulse h-48 rounded-xl bg-ice " />
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="col-span-3 py-12 text-center">
                    <p className="text-gray-500 ">No reviews yet. Be the first to share your experience!</p>
                  </div>
                ) : (
                  reviews.map((review, index) => (
                    <article key={index} className="card p-6  ">
                      <div className="flex items-center gap-2 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 '}`} />
                        ))}
                        <span className="text-sm text-gray-500  ml-2">{review.serviceType}</span>
                      </div>
                      <p className="text-gray-700 mb-4 ">"{review.comment}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 ">{review.customerName || review.name}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1 ">
                            <MapPin className="w-3 h-3" />
                            {review.locality}
                          </p>
                        </div>
                        <span className="text-xs text-gray-400 ">{review.date ? new Date(review.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'Recent'}</span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}
          </div>
        </section>

        <GoogleMap />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default Contact;