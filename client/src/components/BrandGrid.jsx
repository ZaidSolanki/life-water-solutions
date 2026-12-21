const brands = [
  { name: 'Kent', logo: '💧' },
  { name: 'Aquaguard', logo: '💧' },
  { name: 'Pureit', logo: '💧' },
  { name: 'Livpure', logo: '💧' },
  { name: 'Blue Star', logo: '💧' },
  { name: 'AO Smith', logo: '💧' },
  { name: 'LG', logo: '💧' },
  { name: 'Aquafresh', logo: '💧' },
  { name: 'Custom Assembled', logo: '🔧' },
];

const BrandGrid = () => (
  <section className="py-16 bg-white" aria-labelledby="brands-heading">
    <div className="section-container">
      <div className="text-center mb-12">
        <h2 id="brands-heading" className="section-title">We Service All Major Brands</h2>
        <p className="section-subtitle mx-auto">Expert technicians trained on all leading RO purifier brands and custom assembled systems</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {brands.map((brand) => (
          <button
            key={brand.name}
            className="card p-6 text-center group hover:ring-2 hover:ring-accent transition-all"
            aria-label={`View ${brand.name} service details`}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-ice flex items-center justify-center text-3xl group-hover:bg-accent/20 transition-colors">
              {brand.logo}
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{brand.name}</h3>
          </button>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-gray-600 mb-4">Don't see your brand? We service <strong className="text-primary">all custom assembled RO systems</strong> too!</p>
        <a href="/contact" className="btn-outline inline-block">Contact Us for Any Brand</a>
      </div>
    </div>
  </section>
);

export default BrandGrid;