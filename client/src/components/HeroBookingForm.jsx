import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Droplets, Loader2, CheckCircle, AlertCircle, X } from 'lucide-react';
import { bookingAPI, whatsappAPI } from '../services/api';
import WhatsAppIcon from '../components/WhatsAppIcon';

const HeroBookingForm = ({ onSymptomSelect, initialServiceType, initialIssue, formId }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    locality: '',
    purifierBrand: '',
    serviceType: initialServiceType || 'Service',
    issueDescription: initialIssue || '',
    preferredDate: '',
    preferredSlot: 'Flexible',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const serviceTypes = [
    { value: 'Repair', label: 'Repair', icon: Droplets },
    { value: 'Service', label: 'Routine Service', icon: Droplets },
    { value: 'Installation', label: 'New Installation', icon: Droplets },
    { value: 'AMC', label: 'AMC Enquiry', icon: Droplets },
    { value: 'Product Inquiry', label: 'Product Enquiry', icon: Droplets },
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
    } catch (error) {
      setSubmitResult({ success: false, message: error.response?.data?.message || 'Booking failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    if (submitResult?.whatsappUrl) {
      window.open(submitResult.whatsappUrl, '_blank');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const resetForm = () => {
    setSubmitResult(null);
    setFormData({
      customerName: '',
      phone: '',
      locality: '',
      purifierBrand: '',
      serviceType: initialServiceType || 'Service',
      issueDescription: initialIssue || '',
      preferredDate: '',
      preferredSlot: 'Flexible',
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div id={formId} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-slide-up scroll-mt-24">
      <h3 className="font-display font-bold text-2xl text-primary mb-6 text-center ">Quick Service Booking</h3>

      {submitResult?.success && (
        <div className="p-6 bg-green-50 border border-green-200 rounded-lg animate-fade-in" role="alert"  >
          <div className="text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto " />
            <h4 className="font-display font-bold text-xl text-green-800 ">Booking Confirmed!</h4>
            <p className="text-green-700 text-sm ">Booking ID: <strong className="font-mono text-lg">{submitResult.booking.bookingCode}</strong></p>
            <p className="text-green-700 text-sm ">Our team will call you within 30 minutes to confirm.</p>
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent-light transition-colors whitespace-nowrap shrink-0 "
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap" />
              Send Details on WhatsApp
            </button>
            <button
              onClick={resetForm}
              className="text-green-700 hover:underline text-sm font-medium  "
            >
              Book Another Service
            </button>
          </div>
        </div>
      )}

      {submitResult?.success === false && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in" role="alert"  >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 " />
            <p className="text-red-700 ">{submitResult.message}</p>
            <button
              onClick={() => setSubmitResult(null)}
              className="ml-auto text-red-600 hover:text-red-800  "
              aria-label="Dismiss error"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {!submitResult?.success && (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1 ">Full Name *</label>
              <div className="relative">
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
              </div>
              {errors.customerName && <p className="mt-1 text-sm text-red-600 ">{errors.customerName}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 ">Mobile Number *</label>
              <div className="relative">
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
              </div>
              {errors.phone && <p className="mt-1 text-sm text-red-600 ">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="locality" className="block text-sm font-medium text-gray-700 mb-1 ">Locality / Society *</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 " />
              <input
                type="text"
                id="locality"
                name="locality"
                value={formData.locality}
                onChange={handleInputChange}
                className={`input-field pl-10     ${errors.locality ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="e.g., Bail Bazar, Khadakpada, Dombivli"
                disabled={isSubmitting}
                required
              />
            </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-1 ">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 " />
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleInputChange}
                  className="input-field pl-10    "
                  min={today}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div>
              <label htmlFor="preferredSlot" className="block text-sm font-medium text-gray-700 mb-1 ">Preferred Time Slot</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 " />
                <select
                  id="preferredSlot"
                  name="preferredSlot"
                  value={formData.preferredSlot}
                  onChange={handleInputChange}
                  className="input-field pl-10    "
                  disabled={isSubmitting}
                >
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Booking...
              </span>
            ) : (
              'Book Technician Now'
            )}
          </button>

          <p className="text-center text-sm text-gray-500 ">
            By booking, you agree to our <a href="/contact#terms" className="text-primary hover:underline ">Terms</a> & <a href="/contact#privacy" className="text-primary hover:underline ">Privacy Policy</a>. No advance payment required.
          </p>
        </form>
      )}
    </div>
  );
};

export default HeroBookingForm;
