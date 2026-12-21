import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import { bookingAPI, whatsappAPI } from '../services/api';
import { Search, Truck, CheckCircle, Clock, User, MapPin, Phone, AlertCircle, Droplets, Package, Wrench, Home, Award, ArrowRight, X, Loader2 } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';

const TrackBooking = () => {
  const [query, setQuery] = useState('');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const statusFlow = [
    { id: 'Pending', label: 'Booking Received', icon: Clock },
    { id: 'Confirmed', label: 'Confirmed & Scheduled', icon: CheckCircle },
    { id: 'Assigned', label: 'Technician Assigned', icon: User },
    { id: 'In-Progress', label: 'Service In Progress', icon: Wrench },
    { id: 'Completed', label: 'Service Completed', icon: CheckCircle },
  ];

  const serviceIcons = {
    Repair: Wrench,
    Service: Droplets,
    Installation: Home,
    AMC: Package,
    'Product Inquiry': Award,
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please enter a Booking ID or mobile number');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await bookingAPI.track(query.trim());
      setBooking(response.data.booking);
      setShowWhatsApp(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking not found. Please check your Booking ID or mobile number.');
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentStatusIndex = (status) => {
    return statusFlow.findIndex(s => s.id === status);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      case 'In-Progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (booking) {
    const currentIndex = getCurrentStatusIndex(booking.status);
    const ServiceIcon = serviceIcons[booking.serviceType] || Droplets;

    return (
      <div className="min-h-screen bg-white  overflow-x-hidden">
        <Navbar />
        
        <main className="pt-20 pb-16">
          <section className="py-12 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="track-heading">
            <div className="section-container text-center">
              <h1 id="track-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
                Booking Status
              </h1>
              <p className="section-subtitle mx-auto ">Track your service booking in real-time</p>
            </div>
          </section>

          <section className="py-12 bg-white " aria-labelledby="booking-details-heading">
            <div className="section-container max-w-4xl">
              <div className="card p-6 mb-8  ">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <ServiceIcon className="w-10 h-10 bg-primary/10 text-primary rounded-xl p-2  " />
                      <div>
                        <h2 className="font-display font-bold text-2xl text-primary ">{booking.serviceType}</h2>
                        <p className="text-gray-600 ">{booking.issueDescription || 'No description provided'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 ">
                      <span className="font-mono text-lg text-primary ">{booking.bookingCode}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusBadgeClass(booking.status)} `}>
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 bg-ice rounded-xl   ">
                    <p className="text-sm text-gray-500 ">Customer</p>
                    <p className="font-medium text-gray-900 flex items-center gap-1 ">{booking.customerName} <User className="w-4 h-4 text-gray-400 " /></p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl   ">
                    <p className="text-sm text-gray-500 ">Contact</p>
                    <p className="font-medium text-gray-900 flex items-center gap-1 ">{booking.phone} <Phone className="w-4 h-4 text-gray-400 " /></p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl   ">
                    <p className="text-sm text-gray-500 ">Location</p>
                    <p className="font-medium text-gray-900 flex items-center gap-1 ">{booking.locality || 'Not specified'} <MapPin className="w-4 h-4 text-gray-400 " /></p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl   ">
                    <p className="text-sm text-gray-500 ">Booked On</p>
                    <p className="font-medium text-gray-900 flex items-center gap-1 ">{new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} <Clock className="w-4 h-4 text-gray-400 " /></p>
                  </div>
                </div>

                {booking.preferredDate && (
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 mb-6   ">
                    <p className="text-sm text-primary font-medium flex items-center gap-1 ">
                      <Clock className="w-4 h-4" />
                      Preferred: {new Date(booking.preferredDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} • {booking.preferredSlot}
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t border-ice-dark ">
                  <h3 className="font-semibold text-gray-900 mb-4 ">Service Progress</h3>
                  <div className="relative">
                    <div className="absolute left-0 top-6 w-full h-1 bg-ice-dark " />
                    <div className="absolute left-0 top-6 w-full h-1 bg-primary " style={{ width: `${((currentIndex + 1) / statusFlow.length) * 100}%` }} />
                    
                    <div className="relative flex justify-between">
                      {statusFlow.map((step, index) => {
                        const isCompleted = index < currentIndex;
                        const isCurrent = index === currentIndex;
                        const isFuture = index > currentIndex;
                        
                        return (
                          <div key={step.id} className="flex flex-col items-center">
                            <div className={`relative w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all ${
                              isCompleted ? 'bg-primary text-white' :
                              isCurrent ? 'bg-primary text-white ring-4 ring-primary/20' :
                              'bg-white border-2 border-ice-dark text-ice-dark   '
                            }`}>
                              {isCompleted ? (
                                <CheckCircle className="w-6 h-6 " />
                              ) : (
                                <step.icon className={`w-5 h-5 ${isCurrent ? 'text-white' : 'text-gray-400 '}`} />
                              )}
                            </div>
                            <p className={`text-xs text-center mt-2 font-medium ${isCompleted || isCurrent ? 'text-primary' : 'text-gray-500'}`}>
                              {step.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                <div className="card p-6 bg-yellow-50 border-yellow-200 mb-8  ">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 mt-0.5 flex-shrink-0 " />
                    <div>
                      <p className="font-medium text-yellow-800 ">Need to reschedule or have questions?</p>
                      <p className="text-yellow-700 text-sm mt-1 ">Call us at +91 81049 76343 or WhatsApp us for immediate assistance.</p>
                      <div className="flex gap-3 mt-3">
                        <a href="tel:+918104976343" className="inline-flex items-center gap-2 btn-primary text-sm px-4 py-2 ">
                          <Phone className="w-4 h-4" /> Call Now
                        </a>
                        <button
                          onClick={() => setShowWhatsApp(true)}
                          className="inline-flex items-center gap-2 btn-secondary text-sm px-4 py-2  "
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0 whitespace-nowrap" />
                          <span className="whitespace-nowrap shrink-0">WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {booking.status === 'Completed' && (
                <div className="card p-6 bg-green-50 border-green-200 mb-8  ">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0 " />
                    <div>
                      <p className="font-medium text-green-800 ">Service Completed Successfully!</p>
                      <p className="text-green-700 text-sm mt-1 ">Your RO purifier has been serviced. 90-day warranty applies on all work done.</p>
                      {booking.finalAmount && (
                        <p className="text-green-700 text-sm mt-2 ">Amount Paid: <strong>₹{booking.finalAmount.toLocaleString('en-IN')}</strong></p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {(booking.assignedTechnician || booking.technicianName || booking.finalAmount || booking.notes) && (
                <div className="card p-6 mb-8  ">
                  <h3 className="font-semibold text-gray-900 mb-4 ">Service Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(booking.assignedTechnician || booking.technicianName) && (
                      <div className="p-4 bg-ice rounded-xl   ">
                        <p className="text-sm text-gray-500 ">Assigned Technician</p>
                        <p className="font-medium text-gray-900 flex items-center gap-1 ">{booking.assignedTechnician || booking.technicianName} <User className="w-4 h-4 text-gray-400 " /></p>
                      </div>
                    )}
                    {booking.finalAmount && (
                      <div className="p-4 bg-ice rounded-xl   ">
                        <p className="text-sm text-gray-500 ">Final Amount</p>
                        <p className="font-bold text-xl text-primary ">₹{booking.finalAmount.toLocaleString('en-IN')}</p>
                      </div>
                    )}
                    {booking.notes && (
                      <div className="p-4 bg-ice rounded-xl md:col-span-2   ">
                        <p className="text-sm text-gray-500 ">Technician Notes</p>
                        <p className="text-gray-700 mt-1 ">{booking.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {booking.partsReplaced && booking.partsReplaced.length > 0 && (
                <div className="card p-6 mb-8  ">
                  <h3 className="font-semibold text-gray-900 mb-4 ">Parts Replaced</h3>
                  <ul className="space-y-2">
                    {booking.partsReplaced.map((part, index) => (
                      <li key={index} className="flex items-center justify-between p-3 bg-ice rounded-lg   ">
                        <span className="font-medium text-gray-900 ">{part.name}</span>
                        <span className="text-primary font-semibold ">₹{part.price.toLocaleString('en-IN')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="card p-6  ">
                <h3 className="font-semibold text-gray-900 mb-4 ">Need Help?</h3>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:+918104976343" className="inline-flex items-center gap-2 btn-primary ">
                    <Phone className="w-4 h-4" /> Call Support
                  </a>
                  <button
                    onClick={() => setShowWhatsApp(true)}
                    className="inline-flex items-center gap-2 btn-secondary  "
                  >
                        <WhatsAppIcon className="w-4 h-4 shrink-0 whitespace-nowrap" />
                        <span className="whitespace-nowrap shrink-0">WhatsApp Support</span>
                  </button>
                  <Link to="/" className="inline-flex items-center gap-2 btn-outline   ">
                    <ArrowRight className="w-4 h-4" /> Book Another Service
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {showWhatsApp && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 " onClick={() => setShowWhatsApp(false)} role="dialog" aria-modal="true" aria-labelledby="whatsapp-modal-title">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 " onClick={e => e.stopPropagation()}>
                <h2 id="whatsapp-modal-title" className="font-display font-bold text-xl text-primary  mb-4">Contact via WhatsApp</h2>
                <p className="text-gray-600 mb-6 ">Click below to open WhatsApp with pre-filled message about your booking {booking.bookingCode}</p>
                <a
                  href={whatsappAPI.generateBookingUpdateUrl(booking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center mb-3 "
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap" />
                  <span className="whitespace-nowrap shrink-0">Open WhatsApp</span>
                </a>
                <button onClick={() => setShowWhatsApp(false)} className="text-accent hover:underline ">Cancel</button>
              </div>
            </div>
          )}
        </main>

        <Footer />
        <MobileStickyBar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <section className="py-16 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="track-heading">
          <div className="section-container text-center">
            <h1 id="track-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
              Track Your Booking
            </h1>
            <p className="section-subtitle mx-auto max-w-2xl ">
              Enter your Booking ID or registered mobile number to view real-time status
            </p>
          </div>
        </section>

        <section className="py-16 bg-white " aria-labelledby="track-form-heading">
          <div className="section-container max-w-md">
            <div className="card p-8  ">
              <form onSubmit={handleTrack} className="space-y-6">
                <div>
                  <label htmlFor="tracking-query" className="block text-sm font-medium text-gray-700 mb-2 ">
                    Booking ID or Mobile Number *
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 " />
                    <input
                      type="text"
                      id="tracking-query"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setError('');
                      }}
                      className={`input-field pl-10     ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="LWS-1042 or 9876543210"
                      autoComplete="off"
                      required
                    />
                  </div>
                  {error && <p className="mt-1 text-sm text-red-600 flex items-center gap-1 "><AlertCircle className="w-4 h-4" /> {error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="w-full btn-primary py-4 disabled:opacity-50 "
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Tracking...
                    </span>
                  ) : (
                    'Track Booking'
                  )}
                </button>
              </form>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <a href="tel:+918104976343" className="inline-flex items-center gap-2 btn-secondary text-center  ">
                  <Phone className="w-5 h-5" /> Call Support
                </a>
                <a
                  href="https://wa.me/918104976343?text=Hello!%20I%20want%20to%20track%20my%20booking%20status."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-primary text-center "
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap" />
                  <span className="whitespace-nowrap shrink-0">WhatsApp Us</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-6 text-center">
                <div className="p-4 bg-ice rounded-xl   ">
                  <div className="w-10 h-10 mx-auto mb-2 bg-primary/10 rounded-xl flex items-center justify-center ">
                    <Clock className="w-5 h-5 text-primary " />
                  </div>
                  <p className="font-medium text-gray-900 ">Real-time Updates</p>
                  <p className="text-sm text-gray-500 ">Live status tracking</p>
                </div>
                <div className="p-4 bg-ice rounded-xl   ">
                  <div className="w-10 h-10 mx-auto mb-2 bg-primary/10 rounded-xl flex items-center justify-center ">
                    <User className="w-5 h-5 text-primary " />
                  </div>
                  <p className="font-medium text-gray-900 ">Technician Details</p>
                  <p className="text-sm text-gray-500 ">Name & contact info</p>
                </div>
                <div className="p-4 bg-ice rounded-xl   ">
                  <div className="w-10 h-10 mx-auto mb-2 bg-primary/10 rounded-xl flex items-center justify-center ">
                    <Droplets className="w-5 h-5 text-primary " />
                  </div>
                  <p className="font-medium text-gray-900 ">TDS Reports</p>
                  <p className="text-sm text-gray-500 ">Before & after readings</p>
                </div>
              </div>
            </div>
          </div>
          </section>

          <section className="py-16 bg-ice " aria-labelledby="help-heading">
            <div className="section-container text-center">
              <h2 id="help-heading" className="section-title">Can't Find Your Booking?</h2>
              <p className="section-subtitle mx-auto mb-8 ">Our support team is here to help</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+918104976343" className="btn-primary px-8 py-3 ">
                  <Phone className="w-5 h-5 mr-2" /> Call: +91 81049 76343
                </a>
                <a
                  href="https://wa.me/918104976343?text=Hello!%20I%20can%27t%20find%20my%20booking%20details.%20Please%20help."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-8 py-3  "
                >
                    <WhatsAppIcon className="w-5 h-5 shrink-0 whitespace-nowrap mr-2" />
                    <span className="whitespace-nowrap shrink-0">WhatsApp Support</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <MobileStickyBar />
      </div>
    );
};

export default TrackBooking;
