import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';
import { ProductCard } from '../components/ServiceCards';
import { catalogAPI, whatsappAPI } from '../services/api';
import { Filter, Package, Droplets, ChevronLeft, ChevronRight, X, CheckCircle, Shield } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [spareParts, setSpareParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', label: 'All Products', icon: Package },
    { id: 'Product', label: 'New RO Purifiers', icon: Droplets },
    { id: 'SparePart', label: 'Spare Parts', icon: Filter },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await catalogAPI.getAll({ active: 'true' });
        setProducts(response.data.products);
        setSpareParts(response.data.spareParts);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const allItems = [...products, ...spareParts];
  const filteredItems = activeCategory === 'all' 
    ? allItems 
    : allItems.filter(item => item.category === activeCategory);

  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;

  const handleWhatsAppEnquiry = (product) => {
    const message = `Hello! I am interested in "${product.title}" (${product.category}). Price: ${formatPrice(product.price)}. Please provide more details and availability.`;
    window.open(whatsappAPI.generateGeneralUrl(message), '_blank');
  };

  if (selectedProduct) {
    const product = selectedProduct;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 " onClick={() => setSelectedProduct(null)} role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto " onClick={e => e.stopPropagation()}>
          <div className="p-6 border-b border-ice-dark  flex items-center justify-between sticky top-0 bg-white z-10 ">
            <h2 id="product-modal-title" className="font-display font-bold text-xl text-primary ">{product.title}</h2>
            <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-gray-600  " aria-label="Close">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6">
            <div className="aspect-square bg-ice rounded-xl flex items-center justify-center mb-6 ">
              <div className="w-32 h-32 rounded-xl bg-primary/10 flex items-center justify-center ">
                <Droplets className="w-14 h-14 text-primary " />
              </div>
            </div>

            {product.brand && <p className="text-accent font-medium mb-2">{product.brand}</p>}
            
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-primary ">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through ">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <p className="text-gray-600 mb-6 ">{product.description}</p>

            {product.warranty && (
              <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-lg mb-6  ">
                <CheckCircle className="w-5 h-5" />
                <span>Warranty: {product.warranty}</span>
              </div>
            )}

            {product.specifications && product.specifications.size > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 ">Specifications</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Array.from(product.specifications.entries()).map(([key, value], i) => (
                    <div key={i} className="p-3 bg-ice rounded-lg ">
                      <p className="text-xs text-gray-500 ">{key}</p>
                      <p className="font-medium text-gray-900 ">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.features && product.features.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 ">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700 ">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => handleWhatsAppEnquiry(product)}
                className="flex-1 btn-secondary py-3  "
              >
                Enquire on WhatsApp
              </button>
              <button
                onClick={() => {
                  const message = `Hello! I want to order "${product.title}" (${formatPrice(product.price)}). Please confirm availability and delivery.`;
                  window.open(whatsappAPI.generateGeneralUrl(message), '_blank');
                }}
                className="flex-1 btn-primary py-3"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white  overflow-x-hidden">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <section className="py-16 bg-gradient-to-br from-primary/5 via-white to-accent/5   " aria-labelledby="products-heading">
          <div className="section-container text-center">
            <h1 id="products-heading" className="font-display font-bold text-4xl sm:text-5xl text-primary mb-4 ">
              Products & Genuine Spare Parts
            </h1>
            <p className="section-subtitle mx-auto max-w-2xl ">
              Buy new RO purifiers or genuine spare parts with manufacturer warranty. Free delivery & installation in Kalyan & Dombivli.
            </p>
          </div>
        </section>

        <section className="py-12 bg-white " aria-labelledby="catalog-heading">
          <div className="section-container">
            <div className="flex flex-wrap justify-center gap-3 mb-10" role="tablist" aria-label="Product categories">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1,2,3,4,5,6,7,8].map(i => (
                  <div key={i} className="card animate-pulse h-72  " />
                ))}
              </div>
            ) : (
              <>
                {filteredItems.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 ">No products found in this category</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredItems.map((item, index) => (
                      <ProductCard 
                        key={`${item.id}-${index}`}
                        product={item}
                        onClick={() => setSelectedProduct(item)}
                      />
                    ))}
                  </div>
                )}

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors ">
                      <svg className="w-7 h-7 text-primary  group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">Free Delivery</h3>
                    <p className="text-gray-600 ">Free delivery & installation on all new RO purifiers in Kalyan & Dombivli.</p>
                  </div>
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors ">
                      <Shield className="w-7 h-7 text-primary  group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">Genuine Parts</h3>
                    <p className="text-gray-600 ">100% authentic manufacturer parts with full warranty - no local substitutes.</p>
                  </div>
                  <div className="card p-6 text-center group  ">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors ">
                      <Droplets className="w-7 h-7 text-primary  group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2 ">Easy Returns</h3>
                    <p className="text-gray-600 ">7-day return policy on unopened spare parts. Conditions apply.</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="py-16 bg-ice " aria-labelledby="brands-heading">
          <div className="section-container text-center">
            <h2 id="brands-heading" className="section-title">Spare Parts for All Major Brands</h2>
            <p className="section-subtitle mx-auto mb-10 ">We stock genuine filters, membranes, pumps, and electrical parts for all leading brands</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Kent', 'Aquaguard', 'Pureit', 'Livpure', 'Blue Star', 'AO Smith', 'LG', 'Aquafresh', 'Custom Assembled'].map(brand => (
                <span key={brand} className="px-4 py-2 bg-white text-primary rounded-full border border-primary/20 text-sm font-medium   ">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-white text-center " aria-labelledby="products-cta-heading">
          <div className="section-container">
            <h2 id="products-cta-heading" className="font-display font-bold text-3xl sm:text-4xl mb-4">Need Help Choosing?</h2>
            <p className="text-accent-light text-lg mb-8 max-w-2xl mx-auto">Our experts can recommend the perfect purifier or spare part based on your water quality and budget.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918104976343?text=Hello!%20I%20need%20help%20choosing%20the%20right%20RO%20purifier%20or%20spare%20part."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-8 py-3 text-lg  "
              >
                WhatsApp Consultation
              </a>
              <Link to="/contact" className="border-2 border-accent text-accent px-8 py-3 text-lg rounded-lg font-medium hover:bg-accent hover:text-primary transition-all    ">
                Call: +91 81049 76343
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
};

export default Products;