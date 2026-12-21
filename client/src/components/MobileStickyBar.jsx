import { Phone, MessageSquare } from 'lucide-react';

const MobileStickyBar = () => {
  const whatsappMessage = 'Hello! I am interested in your RO water purifier services.';
  const whatsappUrl = `https://wa.me/918104976343?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-white border-t border-ice-dark shadow-lg">
      <div className="grid grid-cols-2">
        <a
          href="tel:+918104976343"
          className="flex flex-col items-center justify-center gap-1 py-3 px-4 bg-primary text-white active:bg-primary-dark transition-colors"
          aria-label="Call Life Water Solutions"
        >
          <Phone className="w-6 h-6" />
          <span className="text-xs font-medium">Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 px-4 bg-accent text-primary active:bg-accent-light transition-colors"
          aria-label="WhatsApp Life Water Solutions"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="text-xs font-medium">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default MobileStickyBar;