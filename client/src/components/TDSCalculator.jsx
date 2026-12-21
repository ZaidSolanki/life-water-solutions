import { useState } from 'react';
import { Droplets, Info, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';

const waterSources = [
  {
    id: 'municipal',
    label: 'KDMC / BMC Municipal Water',
    description: 'Treated corporation supply',
    typicalTDS: '50 - 300 ppm',
    recommendedTech: 'UV + UF',
    reason: 'Low TDS, microbiological safety needed',
    color: 'bg-green-100 text-green-800 border-green-200',
    iconColor: 'text-green-600'
  },
  {
    id: 'borewell',
    label: 'Borewell / Tanker Water',
    description: 'Groundwater / purchased tanker',
    typicalTDS: '300 - 1500+ ppm',
    recommendedTech: 'RO + UV + UF + Mineralizer + TDS Controller',
    reason: 'High TDS, hardness, heavy metals removal needed',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    iconColor: 'text-orange-600'
  },
  {
    id: 'mixed',
    label: 'Mixed Supply',
    description: 'Corporation + borewell/tanker mix',
    typicalTDS: '200 - 800 ppm',
    recommendedTech: 'RO + UV + UF + TDS Controller',
    reason: 'Variable TDS, comprehensive protection',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    iconColor: 'text-blue-600'
  }
];

const purificationTechs = {
  'UV + UF': {
    description: 'Ultraviolet + Ultrafiltration',
    removes: ['Bacteria', 'Viruses', 'Cysts', 'Suspended solids'],
    retains: ['Essential minerals', 'Natural taste'],
    idealFor: 'TDS < 300 ppm',
    icon: Sparkles
  },
  'RO + UV + UF + Mineralizer + TDS Controller': {
    description: 'Reverse Osmosis + UV + UF + Mineralizer + TDS Controller',
    removes: ['Dissolved salts (TDS)', 'Heavy metals', 'Pesticides', 'Bacteria', 'Viruses', 'Hardness'],
    retains: ['Controlled minerals via mineralizer', 'Adjustable TDS via controller'],
    idealFor: 'TDS > 300 ppm',
    icon: Droplets
  },
  'RO + UV + UF + TDS Controller': {
    description: 'Reverse Osmosis + UV + UF + TDS Controller',
    removes: ['Dissolved salts (TDS)', 'Heavy metals', 'Pesticides', 'Bacteria', 'Viruses'],
    retains: ['Adjustable TDS via controller'],
    idealFor: 'TDS 200 - 800 ppm',
    icon: Droplets
  }
};

const TDSCalculator = ({ onBookTDSVisit }) => {
  const [selectedSource, setSelectedSource] = useState('municipal');
  const [tdsValue, setTdsValue] = useState(150);
  const [showDetails, setShowDetails] = useState(false);

  const source = waterSources.find(s => s.id === selectedSource);
  const tech = purificationTechs[source.recommendedTech];

  const getTDSStatus = (tds) => {
    if (tds < 50) return { label: 'Very Low', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (tds < 150) return { label: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (tds < 300) return { label: 'Good', color: 'text-green-600', bg: 'bg-green-100' };
    if (tds < 500) return { label: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (tds < 900) return { label: 'Poor', color: 'text-orange-600', bg: 'bg-orange-100' };
    if (tds < 1200) return { label: 'Very Poor', color: 'text-red-600', bg: 'bg-red-100' };
    return { label: 'Unacceptable', color: 'text-red-800', bg: 'bg-red-100' };
  };

  const tdsStatus = getTDSStatus(tdsValue);

  const handleSliderChange = (e) => {
    setTdsValue(parseInt(e.target.value));
  };

  return (
    <section className="py-16 bg-white" aria-labelledby="tds-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 id="tds-heading" className="section-title">Water TDS & Purifier Recommender</h2>
          <p className="section-subtitle mx-auto">Select your water source or set TDS level to get the ideal purification technology recommendation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="font-display font-bold text-xl text-primary mb-4">Select Water Source</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {waterSources.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => setSelectedSource(ws.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedSource === ws.id
                        ? 'border-accent bg-accent/10'
                        : 'border-ice-dark hover:border-accent/50'
                    }`}
                    aria-pressed={selectedSource === ws.id}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${ws.color} ${ws.iconColor}`}>
                      <Droplets className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-gray-900">{ws.label}</h4>
                    <p className="text-sm text-gray-500 mt-1">{ws.description}</p>
                    <p className="text-xs text-gray-400 mt-2">{ws.typicalTDS}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl text-primary mb-4">Or Set Exact TDS Level</h3>
              <div className="bg-ice rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <label htmlFor="tds-slider" className="font-medium text-gray-700">TDS Level: </label>
                  <span className={`text-2xl font-bold ${tdsStatus.color}`}>{tdsValue} ppm</span>
                </div>
                <input
                  type="range"
                  id="tds-slider"
                  min="50"
                  max="1500"
                  step="10"
                  value={tdsValue}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-ice-dark rounded-lg appearance-none accent-accent"
                  aria-label="TDS level in ppm"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>50 ppm (Excellent)</span>
                  <span>300 ppm (Good)</span>
                  <span>500 ppm (Fair)</span>
                  <span>900 ppm (Poor)</span>
                  <span>1500+ ppm (Critical)</span>
                </div>
                <div className={`mt-4 px-4 py-3 rounded-lg ${tdsStatus.bg} ${tdsStatus.color} text-center font-medium`}>
                  Water Quality: {tdsStatus.label}
                  <Info className="w-4 h-4 inline-block ml-2" />
                </div>
              </div>
            </div>

            <button
              onClick={onBookTDSVisit}
              className="w-full btn-primary py-3 text-lg"
            >
              Book Free Home TDS Test
            </button>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="card p-6 h-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <tech.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-primary">Recommended Technology</h3>
                  <p className="text-accent font-medium mt-1">{source.recommendedTech}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-ice rounded-lg">
                  <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                    <Info className="w-5 h-5 text-accent" />
                    Why This Technology?
                  </h4>
                  <p className="text-gray-600 text-sm mt-2">{source.reason}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Removes
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tech.removes.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm border border-red-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-green-600" />
                    Retains / Adds
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tech.retains.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm border border-green-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <p className="text-sm text-primary"><strong>Ideal for:</strong> {tech.idealFor}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-ice-dark">
                <h4 className="font-semibold text-gray-700 mb-3">Popular Models for This Technology</h4>
                <div className="space-y-2">
                  {source.recommendedTech.includes('RO') ? (
                    <>
                      <div className="flex items-center justify-between p-3 bg-ice rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Domestic RO + UV + UF + TDS Controller (12L)</p>
                          <p className="text-sm text-gray-500">₹12,999 | 7 Stage | 15 LPH</p>
                        </div>
                        <span className="text-accent font-bold">Most Popular</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-ice rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Compact RO + UV (8L)</p>
                          <p className="text-sm text-gray-500">₹9,999 | 6 Stage | 12 LPH</p>
                        </div>
                        <span className="text-gray-500">Small Families</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between p-3 bg-ice rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">UV + UF Purifier (7L)</p>
                          <p className="text-sm text-gray-500">₹6,999 | 4 Stage | 8 LPH</p>
                        </div>
                        <span className="text-accent font-bold">Best Value</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-ice rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">UV + UF + Alkaline (8L)</p>
                          <p className="text-sm text-gray-500">₹8,999 | 5 Stage | 10 LPH</p>
                        </div>
                        <span className="text-gray-500">With Mineralizer</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TDSCalculator;