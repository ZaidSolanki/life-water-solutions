import { CheckCircle, Shield, Clock, Droplets, Award, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon';

const ServiceCard = ({ service, isPopular = false }) => {
  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;
  const navigate = useNavigate();

  const handleBook = () => {
    navigate(`/contact?service=${encodeURIComponent(service.title)}`);
  };

  return (
    <article className={`card relative pt-6 flex flex-col h-full ${isPopular ? 'ring-2 ring-accent' : ''} group `}>
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-primary text-xs font-bold rounded-full  ">
          Most Popular
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Droplets className="w-6 h-6 text-primary" />
          </div>
          <span className="text-2xl font-bold text-primary ">{formatPrice(service.price)}</span>
        </div>

        <h3 className="font-display font-bold text-xl text-primary mb-2 ">{service.title}</h3>
        <p className="text-gray-600 mb-4 ">{service.description}</p>

        <ul className="space-y-2 mb-6">
          {service.features?.slice(0, 5).map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-700 ">
              <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        {service.warranty && service.warranty !== 'N/A' && service.warranty.trim() !== '' && (
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg mb-4  ">
            <Shield className="w-4 h-4" />
            <span>{service.warranty}</span>
          </div>
        )}

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 ">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            60-min visit
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-4 h-4" />
            Genuine parts
          </span>
          <span className="flex items-center gap-1">
            <Award className="w-4 h-4" />
            90-day warranty
          </span>
        </div>
      </div>
      <div className="px-6 pb-6 mt-auto">
        <button onClick={handleBook} className="w-full btn-outline text-sm group-hover:bg-primary group-hover:text-white transition-colors  ">
          Book This Service
        </button>
      </div>
    </article>
  );
};

const AMCPlanCard = ({ plan, isPopular = false }) => {
  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;
  const navigate = useNavigate();

  const handleSubscribe = () => {
    navigate(`/contact?service=${encodeURIComponent(plan.title)}`);
  };

  return (
    <article className={`card relative pt-6 ${isPopular ? 'ring-2 ring-accent' : ''} group flex flex-col `}>
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-primary text-xs font-bold rounded-full  ">
          Best Value
        </div>
      )}
      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="font-display font-bold text-xl text-primary mb-2 ">{plan.title}</h3>
          <p className="text-gray-600 ">{plan.description}</p>
        </div>

        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary ">{formatPrice(plan.price)}</span>
            {plan.originalPrice && (
              <span className="text-lg text-gray-400 line-through ">{formatPrice(plan.originalPrice)}</span>
            )}
          </div>
          <p className="text-sm text-gray-500 ">Per Year</p>
        </div>

        <ul className="space-y-3 mb-6 flex-1">
          {plan.features?.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-700 ">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}
        </ul>

        {plan.warranty && plan.warranty !== 'N/A' && plan.warranty.trim() !== '' && (
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg mb-4  ">
            <Shield className="w-4 h-4" />
            <span>{plan.warranty} coverage</span>
          </div>
        )}

        <button onClick={handleSubscribe} className={`w-full ${isPopular ? 'btn-primary' : 'btn-outline'} text-sm mt-auto  `}>
          {isPopular ? 'Subscribe Now' : 'Enquire / Subscribe'}
        </button>
      </div>
    </article>
  );
};

const ProductCard = ({ product }) => {
  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;

  return (
    <article className="card group ">
      <div className="aspect-square bg-ice flex items-center justify-center relative overflow-hidden ">
        <div className="w-24 h-24 rounded-xl bg-primary/10 flex items-center justify-center">
          <Droplets className="w-10 h-10 text-primary " />
        </div>
        {product.category === 'SparePart' && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20   ">
            Spare Part
          </span>
        )}
        {product.category === 'Product' && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full border border-green/20   ">
            RO Purifier
          </span>
        )}
        {product.isPopular && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-accent text-primary text-xs font-bold rounded-full  ">
            Popular
          </span>
        )}
      </div>
      <div className="p-4">
        {product.brand && (
          <p className="text-xs text-accent font-medium mb-1">{product.brand}</p>
        )}
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 ">{product.title}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 ">{product.description}</p>
        
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-xl font-bold text-primary ">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through ">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {product.warranty && (
          <div className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-1 rounded mb-3  ">
            <Shield className="w-3 h-3" />
            <span>{product.warranty}</span>
          </div>
        )}

        <div className="flex gap-2">
          <button className="flex-1 btn-primary text-sm py-2">
            Enquire / Order
          </button>
            <button className="btn-outline text-sm py-2 px-3  " aria-label="WhatsApp enquiry">
              <WhatsAppIcon className="w-5 h-5" />
            </button>
        </div>
      </div>
    </article>
  );
};

export { ServiceCard, AMCPlanCard, ProductCard };