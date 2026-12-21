import { MapPin } from 'lucide-react';

const GoogleMap = () => {
  const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.123456789!2d73.123456!3d19.234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8f1a2b3c4d5%3A0x123456789abcdef!2sShop%20No.%208%2C%20Allahrakhi%20Commercial%20Complex%2C%20Bail%20Bazar%20Circle%2C%20Kalyan%20West%2C%20Mumbai%20%E2%80%93%20421301!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Shop No. 8, Allahrakhi Commercial Complex, Bail Bazar Circle, Kalyan West, Mumbai 421301')}`;

  return (
    <section className="py-16 bg-white" aria-labelledby="map-heading">
      <div className="section-container">
        <div className="text-center mb-8">
          <h2 id="map-heading" className="section-title">Visit Our Shop</h2>
          <p className="section-subtitle mx-auto">Find us at Bail Bazar Circle, Kalyan West</p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-xl border border-ice-dark max-w-5xl mx-auto">
          <iframe
            title="Life Water Solutions Location"
            src={mapUrl}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="text-center p-4 bg-ice rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Our Address</h3>
            <p className="text-gray-600 text-sm mt-1">Shop No. 8, Allahrakhi Commercial Complex,<br />Bail Bazar Circle, Kalyan West,<br />Mumbai – 421301</p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-2 bg-ice rounded-lg text-sm font-medium text-primary hover:bg-accent/20 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Open in Maps
            </a>
          </div>
          <div className="text-center p-4 bg-ice rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Contact</h3>
            <p className="text-gray-600 text-sm mt-1">+91 81049 76343<br />+91 90826 03924<br />lifewatersolution1@gmail.com</p>
          </div>
          <div className="text-center p-4 bg-ice rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Hours</h3>
            <p className="text-gray-600 text-sm mt-1">Monday – Sunday<br />9:00 AM – 9:00 PM<br />Open All 7 Days</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;