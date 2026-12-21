import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import { ServiceCard } from '../components/ServiceCards';
import { catalogAPI } from '../services/api';
import { Droplets, Wrench, Home, Package, CheckCircle, Shield, Clock, ArrowRight } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Services', icon: Droplets },
    { id: 'Service', label: 'Repair & Service', icon: Wrench },
    { id: 'Installation', label: 'Installation', icon: Home },
    { id: 'AMC', label: 'AMC Plans', icon: Package },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await catalogAPI.getAll({ active: 'true' });
        const allServices = [
          ...response.data.services,
          ...response.data.amcPlans
        ];
        setServices(allServices);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory || (activeCategory === 'Installation' && s.title.toLowerCase().includes('installation')));

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <section className="py-16 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="services-heading">
          <div className="section-container text-center">
            <h1 id="services-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
              Our Services
            </h1>
            <p className="section-subtitle mx-auto max-w-2xl ">
              Transparent pricing, genuine parts, and expert technicians for all your RO water purifier needs
            </p>
          </div>
        </section>

        <section className="py-12 bg-white " aria-labelledby="categories-heading">
          <div className="section-container">
            <div className="flex flex-wrap justify-center gap-3 mb-10" role="tablist" aria-label="Service categories">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-ice text-gray-700 hover:bg-accent/20 hover:text-primary    '
                  }`}
                >
                  <cat.icon className={`w-5 h-5 ${activeCategory === cat.id ? 'text-white' : 'text-gray-700 '}`} />
                  {cat.label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="card animate-pulse h-80  " />
                ))}
              </div>
            ) : (
              <>
                {filteredServices.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 ">No services found in this category</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredServices.map((service, index) => (
                      <ServiceCard key={`${service.id}-${index}`} service={service} isPopular={service.isPopular && index === 0} />
                    ))}
                  </div>
                )}

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Shield className="w-7 h-7 text-primary  group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">90-Day Warranty</h3>
                    <p className="text-gray-600 ">Every service comes with a 90-day workmanship warranty for your peace of mind.</p>
                  </div>
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Clock className="w-7 h-7 text-primary  group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">60-Min Response</h3>
                    <p className="text-gray-600 ">Technician at your doorstep within 60 minutes across Kalyan & Dombivli.</p>
                  </div>
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <CheckCircle className="w-7 h-7 text-primary  group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">Genuine Parts Guarantee</h3>
                    <p className="text-gray-600 ">100% authentic manufacturer parts with full warranty - no local substitutes.</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="py-16 bg-ice " aria-labelledby="process-heading">
          <div className="section-container">
            <div className="text-center mb-12">
              <h2 id="process-heading" className="section-title">How It Works</h2>
              <p className="section-subtitle mx-auto ">Simple 4-step process for hassle-free service</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="relative">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl z-10  ">1</div>
                <div className="card p-6 pt-16 text-center  ">
                  <h3 className="font-display font-bold text-xl text-primary mb-2 ">Book Online</h3>
                  <p className="text-gray-600 ">Fill our quick booking form or call/WhatsApp us. Get instant booking ID.</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl z-10  ">2</div>
                <div className="card p-6 pt-16 text-center  ">
                  <h3 className="font-display font-bold text-xl text-primary mb-2 ">We Confirm</h3>
                  <p className="text-gray-600 ">Our team calls within 30 mins to confirm time slot and understand your issue.</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl z-10  ">3</div>
                <div className="card p-6 pt-16 text-center  ">
                  <h3 className="font-display font-bold text-xl text-primary mb-2 ">Technician Visits</h3>
                  <p className="text-gray-600 ">Expert technician arrives with genuine parts, diagnoses, and fixes on the spot.</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl z-10  ">4</div>
                <div className="card p-6 pt-16 text-center  ">
                  <h3 className="font-display font-bold text-xl text-primary mb-2 ">Done & Warranty</h3>
                  <p className="text-gray-600 ">Service complete with TDS report. 90-day warranty. Pay after satisfaction.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-white text-center " aria-labelledby="cta-heading">
          <div className="section-container">
            <h2 id="cta-heading" className="font-display font-bold text-3xl sm:text-4xl mb-4">Ready to Book Your Service?</h2>
            <p className="text-accent-light text-lg mb-8 max-w-2xl mx-auto">Same-day service, transparent pricing, and 90-day warranty. Join 5000+ happy customers in Kalyan & Dombivli.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/#booking" className="btn-secondary px-8 py-3 text-lg  ">
                Book Technician Now
              </Link>
              <a
                href="https://wa.me/918104976343?text=Hello!%20I%20am%20interested%20in%20your%20RO%20water%20purifier%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-accent text-accent px-8 py-3 text-lg rounded-lg font-medium hover:bg-accent hover:text-primary transition-all    "
              >
                WhatsApp Us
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

export default Services;