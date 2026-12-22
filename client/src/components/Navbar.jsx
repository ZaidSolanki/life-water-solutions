import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, Truck, Shield, Star } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/amc', label: 'AMC Plans' },
    { path: '/products', label: 'Products & Spares' },
    { path: '/track', label: 'Track Booking' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <div className="bg-primary-dark text-white py-2 hidden md:block ">
        <div className="section-container max-w-7xl mx-auto px-4 lg:px-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-6 shrink-0 whitespace-nowrap">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" />
              <span className="whitespace-nowrap ">Shop No. 8, Allahrakhi Commercial Complex, Bail Bazar Circle, Kalyan West – 421301</span>
            </div>
            <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
              <Clock className="w-4 h-4 text-accent" />
              <span className="whitespace-nowrap ">Mon–Sun: 9:00 AM – 9:00 PM</span>
            </div>
          </div>
          <div className="flex items-center gap-6 shrink-0 whitespace-nowrap">
            <a href="tel:+918104976343" className="flex items-center gap-1 hover:text-accent transition-colors whitespace-nowrap shrink-0 ">
              <Phone className="w-4 h-4" />
              <span className="whitespace-nowrap ">+91 81049 76343</span>
            </a>
            <a href="tel:+919082603924" className="flex items-center gap-1 hover:text-accent transition-colors whitespace-nowrap shrink-0 ">
              <Phone className="w-4 h-4" />
              <span className="whitespace-nowrap ">+91 90826 03924</span>
            </a>
          </div>
        </div>
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300  ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
      } `}>
        <div className="section-container max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center justify-between h-16 md:h-20 w-full">
            <Link to="/" className="flex items-center gap-3 shrink-0 whitespace-nowrap" aria-label="Life Water Solutions Home">
              <Logo size="lg" />
              <div className="shrink-0 whitespace-nowrap">
                <span className="font-display font-bold text-base md:text-xl text-primary leading-tight whitespace-nowrap">Life Water</span>
                <span className="font-display font-bold text-base md:text-xl text-primary tracking-widest md:tracking-wider block -mt-1 whitespace-nowrap leading-tight">SOLUTIONS</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8 shrink-0 whitespace-nowrap">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-medium transition-colors whitespace-nowrap shrink-0 ${
                    location.pathname === link.path ? 'text-primary' : 'text-gray-600 hover:text-primary'
                  } ${location.pathname === link.path ? 'text-accent' : 'text-slate-400 hover:text-accent'}`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                  )}
                </Link>
              ))}
            </div>

            <button
              className="md:hidden flex items-center justify-center p-2 text-gray-600 hover:text-primary focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>

            <div className="hidden md:flex items-center gap-4 shrink-0 whitespace-nowrap">
              <a
                href="https://wa.me/918104976343?text=Hello!%20I%20am%20interested%20in%20your%20RO%20water%20purifier%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent-light transition-all whitespace-nowrap shrink-0 "
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span className="whitespace-nowrap">WhatsApp</span>
              </a>
              <Link
                to="/#booking"
                className="btn-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
              >
                Book Technician
              </Link>
            </div>
          </div>
        </div>
        </nav>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-ice-dark py-4 px-4 animate-slide-down  ">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-center font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-ice  '
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-ice-dark ">
              <a
                href="tel:+918104976343"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg font-medium whitespace-nowrap  "
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
              <a
                href="https://wa.me/918104976343?text=Hello!%20I%20am%20interested%20in%20your%20RO%20water%20purifier%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-accent text-primary rounded-lg font-medium whitespace-nowrap  "
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span className="whitespace-nowrap">WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
