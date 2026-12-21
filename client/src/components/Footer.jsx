import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, MapPin as MapPinIcon, CheckCircle, Truck, Shield, Star, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'RO Installation', href: '/services#installation' },
      { label: 'RO Repair', href: '/services#repair' },
      { label: 'Routine Service', href: '/services#routine' },
      { label: 'AMC Plans', href: '/amc' },
      { label: 'Free TDS Checkup', href: '/contact#tds' },
    ],
    company: [
      { label: 'About Us', href: '/contact#about' },
      { label: 'Service Areas', href: '/contact#areas' },
      { label: 'Customer Reviews', href: '/contact#reviews' },
      { label: 'FAQs', href: '/contact#faq' },
    ],
    support: [
      { label: 'Track Booking', href: '/track' },
      { label: 'Warranty Claims', href: '/contact#warranty' },
      { label: 'Complaints', href: '/contact#complaints' },
      { label: 'Privacy Policy', href: '/contact#privacy' },
      { label: 'Terms of Service', href: '/contact#terms' },
    ],
  };

  const features = [
    { icon: Truck, label: 'Doorstep Service', desc: '60-min technician visit' },
    { icon: Shield, label: 'Genuine Parts', desc: '100% authentic spares' },
    { icon: Star, label: '90-Day Warranty', desc: 'On all services' },
    { icon: CheckCircle, label: 'Free TDS Check', desc: 'With every service' },
  ];

  const serviceAreas = [
    'Kalyan West', 'Kalyan East', 'Bail Bazar', 'Khadakpada',
    'Rambaug', 'Murbad Road', 'Birla College Road',
    'Shahad', 'Dombivli', 'Ulhasnagar', 'Bhiwandi'
  ];

  return (
    <footer className="bg-primary-dark text-white relative overflow-hidden ">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-dark   " />
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="water-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10 Q10 5 20 10" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#water-pattern)" />
        </svg>
      </div>

      <div className="section-container relative py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6" aria-label="Life Water Solutions Home">
              <Logo size="xl" />
              <div>
                <span className="font-display font-bold text-2xl text-white">Life Water</span>
                <span className="font-display font-bold text-2xl text-white tracking-widest block -mt-1">SOLUTIONS</span>
              </div>
            </Link>
            <p className="text-accent-light text-lg font-medium mb-4">RO Installation • Repair • Service • AMC • Purifier Sales</p>
            <p className="text-gray-300 mb-6 max-w-xs ">
              Your trusted local RO water purifier experts in Kalyan West. Providing same-day installation, repair, and maintenance services with genuine parts and transparent pricing since 2015.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://wa.me/918104976343" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent-light transition-all whitespace-nowrap shrink-0  ">
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a href="tel:+918104976343" className="inline-flex items-center justify-center gap-2 px-4 py-2 border-2 border-accent text-accent rounded-lg font-medium hover:bg-accent hover:text-primary transition-all whitespace-nowrap shrink-0    ">
                <Phone className="w-5 h-5 shrink-0 whitespace-nowrap" />
                Call Now
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors group ">
                    <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors group ">
                    <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors group ">
                    <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 pb-12 border-b border-white/10 ">
          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Service Areas</h4>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span key={area} className="px-3 py-1 bg-white/5 text-accent-light text-sm rounded-full border border-white/10 hover:bg-accent/20 hover:text-white transition-colors  ">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Why Choose Us</h4>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature.label} className="flex items-start gap-3">
                  <feature.icon className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">{feature.label}</p>
                    <p className="text-gray-400 text-sm ">{feature.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <address className="text-gray-300 not-italic ">
                  Shop No. 8, Allahrakhi Commercial Complex,<br />
                  Bail Bazar Circle, Kalyan West,<br />
                  Mumbai – 421301, Maharashtra
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <a href="tel:+918104976343" className="text-gray-300 hover:text-accent transition-colors block ">+91 81049 76343</a>
                  <a href="tel:+919082603924" className="text-gray-300 hover:text-accent transition-colors block text-sm ">+91 90826 03924</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:lifewatersolution1@gmail.com" className="text-gray-300 hover:text-accent transition-colors ">lifewatersolution1@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-gray-300 ">Mon–Sun: 9:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-4 ">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-gray-300 hover:bg-accent hover:text-primary transition-all  ">
                <Facebook className="w-5 h-5 shrink-0" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-gray-300 hover:bg-accent hover:text-primary transition-all  ">
                <Instagram className="w-5 h-5 shrink-0" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-gray-300 hover:bg-accent hover:text-primary transition-all  ">
                <Twitter className="w-5 h-5 shrink-0" />
              </a>
              <a href="https://wa.me/918104976343" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-accent inline-flex items-center justify-center text-primary hover:bg-accent-light transition-all  ">
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
              </a>
            </div>
            <p className="text-gray-400 text-sm ">Stay updated with offers & tips</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm ">
          <p>&copy; {currentYear} Life Water Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Designed for Kalyan's Pure Water Needs</span>
            <a href="https://wa.me/918104976343" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent transition-colors whitespace-nowrap shrink-0 ">
              <WhatsAppIcon className="w-4 h-4 shrink-0 whitespace-nowrap" />
              <span className="whitespace-nowrap">Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;