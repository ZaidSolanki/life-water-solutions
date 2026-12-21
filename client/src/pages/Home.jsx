import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import HeroBookingForm from '../components/HeroBookingForm';
import SymptomChecker from '../components/SymptomChecker';
import TDSCalculator from '../components/TDSCalculator';
import { ServiceCard, AMCPlanCard } from '../components/ServiceCards';
import BrandGrid from '../components/BrandGrid';
import { AreasServed, ReviewsSection, FAQSection } from '../components/AreasReviewsFAQ';
import GoogleMap from '../components/GoogleMap';
import { ArrowRight, Truck, Shield, Star, CheckCircle, Users } from 'lucide-react';
import { catalogAPI } from '../services/api';

const Home = () => {
  const [selectedSymptom, setSelectedSymptom] = useState(null);
  const [services, setServices] = useState([]);
  const [amcPlans, setAmcPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const response = await catalogAPI.getAll({ active: 'true' });
        const serviceItems = response.data.services || [];
        const amcItems = response.data.amcPlans || [];
        setServices(serviceItems);
        setAmcPlans(amcItems);
      } catch (error) {
        console.error('Failed to fetch catalog:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  const features = [
    { icon: Truck, title: '60-Min Doorstep Visit', desc: 'Technician at your door within 60 minutes across Kalyan & Dombivli' },
    { icon: Shield, title: '100% Genuine Parts', desc: 'Only authentic manufacturer parts with full warranty - no local substitutes' },
    { icon: Star, title: '90-Day Service Warranty', desc: 'Every service backed by 90-day workmanship guarantee' },
    { icon: CheckCircle, title: 'Free TDS Checkup', desc: 'Complimentary water TDS testing with every service visit' },
    { icon: Users, title: 'Trusted by 5000+ Homes', desc: 'Serving Kalyan, Dombivli, Ulhasnagar, Bhiwandi since 2015' },
    { icon: ArrowRight, title: 'Transparent Pricing', desc: 'No hidden charges - fixed rates published upfront' }
  ];

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <section className="relative overflow-hidden" aria-labelledby="hero-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white to-accent/5   " />
          
          <div className="section-container relative py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-slide-up">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-6  ">
                  <CheckCircle className="w-4 h-4" />
                  Same-Day Service Across Kalyan & Dombivli
                </span>
                
                <h1 id="hero-heading" className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary leading-tight mb-6 ">
                  Same-Day RO Water Purifier
                  <br />
                  <span className="text-accent">Installation, Repair & Service</span>
                </h1>
                
                <p className="text-lg text-gray-600 mb-8 max-w-xl ">
                  60-minute doorstep technician visit, 100% genuine spare parts, and Free Home Water TDS Checkup across Kalyan, Dombivli, Ulhasnagar & Bhiwandi.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <Link to="#booking" className="btn-primary px-8 py-4 text-lg">
                    Book Technician Now
                  </Link>
                  <a
                    href="https://wa.me/918104976343?text=Hello!%20I%20am%20interested%20in%20your%20RO%20water%20purifier%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-8 py-4 text-lg  "
                  >
                    WhatsApp Enquiry
                  </a>
                </div>

                <div className="flex flex-wrap gap-8 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 ">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>Visit charge ₹299 waived if service done</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 ">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>No advance payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 ">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>90-day warranty on all work</span>
                  </div>
                </div>
              </div>

              <div className="lg:sticky lg:top-24 animate-fade-in">
                <HeroBookingForm
                  formId="booking"
                  onSymptomSelect={setSelectedSymptom}
                  initialServiceType={selectedSymptom?.serviceType}
                  initialIssue={selectedSymptom?.issueDescription}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="section-container py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-4 group  ">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-ice flex items-center justify-center group-hover:bg-accent/20 transition-colors ">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors " />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 ">{feature.title}</h3>
                <p className="text-sm text-gray-500 ">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <section className="py-16 bg-ice " aria-labelledby="services-heading">
          <div className="section-container">
            <div className="text-center mb-12">
              <h2 id="services-heading" className="section-title">Our Services & Transparent Rate Card</h2>
              <p className="section-subtitle mx-auto ">Fixed prices, no hidden charges. Visit fee waived if you proceed with service.</p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="card animate-pulse h-80  " />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <ServiceCard key={service._id || index} service={service} isPopular={service.isPopular} />
                ))}
              </div>
            )}

            <div className="text-center mt-10">
              <Link to="/services" className="btn-outline inline-block   ">
                View All Services <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white " aria-labelledby="amc-heading">
          <div className="section-container">
            <div className="text-center mb-12">
              <h2 id="amc-heading" className="section-title">Annual Maintenance Contract (AMC) Plans</h2>
              <p className="section-subtitle mx-auto ">Choose the perfect plan for worry-free RO maintenance all year round</p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1,2,3].map(i => (
                  <div key={i} className="card animate-pulse h-[500px]  " />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {amcPlans.map((plan, index) => (
                  <AMCPlanCard key={plan._id || index} plan={plan} isPopular={plan.isPopular} />
                ))}
              </div>
            )}

            <div className="text-center mt-10">
              <Link to="/amc" className="btn-outline inline-block   ">
                Compare All Plans <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        <SymptomChecker onSelectSymptom={setSelectedSymptom} />
        <TDSCalculator onBookTDSVisit={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })} />
        <BrandGrid />
        <AreasServed />
        <ReviewsSection />
        <FAQSection />
        <GoogleMap />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default Home;
