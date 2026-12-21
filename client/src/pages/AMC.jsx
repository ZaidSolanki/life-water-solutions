import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import { AMCPlanCard } from '../components/ServiceCards';
import { catalogAPI, bookingAPI } from '../services/api';
import { Shield, CheckCircle, Sparkles, AlertCircle, Info, ArrowRight } from 'lucide-react';

const AMC = () => {
  const [amcPlans, setAmcPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await catalogAPI.getAll({ active: 'true' });
        const plans = response.data.amcPlans || [];
        plans.sort((a, b) => (a.price || 0) - (b.price || 0));
        setAmcPlans(plans);
      } catch (error) {
        console.error('Failed to fetch AMC plans:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleBookPlan = (plan) => {
    setSelectedPlan(plan);
    setShowBooking(true);
  };

  const comparisonData = [
    { feature: 'Scheduled Preventive Services', basic: '3 per year', silver: '3 per year', gold: '3 per year' },
    { feature: 'Unlimited Breakdown Labor Visits', basic: '✓ Included', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Priority Service (24 hrs)', basic: '✓ Included', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Free TDS Check Every Visit', basic: '✓ Included', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Service Reminders (WhatsApp/SMS)', basic: '✓ Included', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Sediment Filter (1/year)', basic: '✗ Extra', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Pre-Carbon Filter (1/year)', basic: '✗ Extra', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'Post-Carbon Filter (1/year)', basic: '✗ Extra', silver: '✓ Included', gold: '✓ Included' },
    { feature: 'RO Membrane (when due)', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'Booster Pump', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'SMPS (Power Supply)', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'Solenoid Valve', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'UV Lamp', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'Free Reinstallation on Shifting', basic: '✗ Extra', silver: '✗ Extra', gold: '✓ Included' },
    { feature: 'Annual Price', basic: '₹999', silver: '₹2,499', gold: '₹3,999' },
  ];

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <section className="py-16 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="amc-heading">
          <div className="section-container text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-6  ">
              <Sparkles className="w-4 h-4" />
              Save up to 40% vs Pay-Per-Service
            </span>
            <h1 id="amc-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
              Annual Maintenance Contracts
            </h1>
            <p className="section-subtitle mx-auto max-w-2xl ">
              Choose the perfect plan for worry-free RO maintenance. All plans include 3 scheduled services, unlimited breakdown visits, and 90-day warranty.
            </p>
          </div>
        </section>

        <section className="py-12 bg-white " aria-labelledby="plans-heading">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {loading ? (
                [1,2,3].map(i => (
                  <div key={i} className="card animate-pulse h-[500px]  " />
                ))
              ) : (
                amcPlans.map((plan, index) => (
                  <AMCPlanCard 
                    key={plan._id || plan.id || index}
                    plan={plan} 
                    isPopular={plan.isPopular}
                    onBook={() => handleBookPlan(plan)}
                  />
                ))
              )}
            </div>

            <div className="overflow-x-auto mb-16">
              <table className="w-full text-sm" role="table">
                <thead>
                  <tr className="bg-primary text-white  ">
                    <th className="p-4 text-left font-semibold sticky left-0 bg-primary z-10 ">Feature</th>
                    <th className="p-4 text-center font-semibold bg-accent/20 ">Basic Care<br /><span className="text-xs font-normal opacity-80 ">₹999/yr</span></th>
                    <th className="p-4 text-center font-semibold bg-accent/20 ">Silver Protection<br /><span className="text-xs font-normal ">₹2,499/yr</span></th>
                    <th className="p-4 text-center font-semibold ">Gold Comprehensive<br /><span className="text-xs font-normal ">₹3,999/yr</span></th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white ' : 'bg-ice '}>
                      <td className="p-4 font-medium text-gray-900 sticky left-0 bg-inherit ">{row.feature}</td>
                      <td className="p-4 text-center text-gray-600 ">{row.basic}</td>
                      <td className="p-4 text-center text-gray-600 ">{row.silver}</td>
                      <td className="p-4 text-center text-gray-600 ">{row.gold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card p-6 text-center  ">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-green-100 flex items-center justify-center ">
                  <CheckCircle className="w-6 h-6 text-green-600 " />
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-2 ">90-Day Warranty</h3>
                <p className="text-gray-600 ">Every service visit under AMC comes with 90-day workmanship warranty.</p>
              </div>
              <div className="card p-6 text-center  ">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-100 flex items-center justify-center ">
                  <Info className="w-6 h-6 text-blue-600 " />
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-2 ">Transferable</h3>
                <p className="text-gray-600 ">Moving within our service area? Transfer your AMC to new address free.</p>
              </div>
              <div className="card p-6 text-center  ">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-purple-100 flex items-center justify-center ">
                  <Sparkles className="w-6 h-6 text-purple-600 " />
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-2 ">No Hidden Costs</h3>
                <p className="text-gray-600 ">All covered parts & labor included. Zero out-of-pocket for Gold plan.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ice " aria-labelledby="benefits-heading">
          <div className="section-container">
            <div className="text-center mb-12">
              <h2 id="benefits-heading" className="section-title">Why Choose AMC Over Pay-Per-Service?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card p-6  ">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 ">
                  <Shield className="w-6 h-6 text-primary " />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 ">Predictable Costs</h3>
                <p className="text-gray-600 ">Fixed annual cost vs. unpredictable repair bills. Budget your water purification expenses.</p>
              </div>
              <div className="card p-6  ">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 ">
                  <Sparkles className="w-6 h-6 text-primary " />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 ">Preventive Care</h3>
                <p className="text-gray-600 ">Regular maintenance prevents major breakdowns. 3 scheduled services keep your RO running optimally.</p>
              </div>
              <div className="card p-6  ">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 ">
                  <ArrowRight className="w-6 h-6 text-primary " />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 ">Priority Service</h3>
                <p className="text-gray-600 ">AMC customers get 24-hour priority response. Your breakdown calls jump the queue.</p>
              </div>
              <div className="card p-6  ">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 ">
                  <AlertCircle className="w-6 h-6 text-primary " />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 ">Extended Parts Life</h3>
                <p className="text-gray-600 ">Timely filter changes protect expensive components like RO membrane and booster pump.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-white text-center " aria-labelledby="amc-cta-heading">
          <div className="section-container">
            <h2 id="amc-cta-heading" className="font-display font-bold text-3xl sm:text-4xl mb-4">Protect Your RO Investment Today</h2>
            <p className="text-accent-light text-lg mb-8 max-w-2xl mx-auto">Starting at just ₹999/year. Get 3 services, unlimited breakdown visits, and peace of mind.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918104976343?text=Hello!%20I%20want%20to%20enquire%20about%20AMC%20plans%20for%20my%20RO%20purifier."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-8 py-3 text-lg  "
              >
                Get AMC Quote on WhatsApp
              </a>
              <Link to="/contact" className="border-2 border-accent text-accent px-8 py-3 text-lg rounded-lg font-medium hover:bg-accent hover:text-primary transition-all    ">
                Call Us: +91 81049 76343
              </Link>
            </div>
          </div>
        </section>

        {showBooking && selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 " onClick={() => setShowBooking(false)} role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto " onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark  flex items-center justify-between">
                <h2 id="booking-modal-title" className="font-display font-bold text-xl text-primary ">Book {selectedPlan.title} AMC</h2>
                <button onClick={() => setShowBooking(false)} className="text-gray-400 hover:text-gray-600  " aria-label="Close">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6 ">Fill your details and we'll call you within 30 minutes to activate your {selectedPlan.title} AMC plan.</p>
                
                <form onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const data = Object.fromEntries(formData);
                  try {
                    await bookingAPI.create({
                      ...data,
                      serviceType: 'AMC',
                      issueDescription: `AMC Enquiry: ${selectedPlan.title} (₹${selectedPlan.price}/year)`,
                      preferredSlot: 'Flexible'
                    });
                    alert('AMC enquiry submitted! We will call you shortly.');
                    setShowBooking(false);
                  } catch (error) {
                    alert('Failed to submit. Please try again.');
                  }
                }} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ">Full Name *</label>
                    <input type="text" name="customerName" required className="input-field    " />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ">Mobile Number *</label>
                    <input type="tel" name="phone" required className="input-field    " maxLength={10} inputMode="numeric" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ">Locality / Society *</label>
                    <input type="text" name="locality" required className="input-field    " placeholder="e.g., Bail Bazar, Khadakpada" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ">Purifier Brand</label>
                    <input type="text" name="purifierBrand" className="input-field    " placeholder="Kent, Aquaguard, Pureit, etc." />
                  </div>
                  <button type="submit" className="w-full btn-primary py-3">Submit AMC Enquiry</button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default AMC;