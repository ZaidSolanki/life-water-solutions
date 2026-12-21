import { useState } from 'react';
import { 
  Droplets, 
  AlertTriangle, 
  Zap, 
  Wind, 
  Filter, 
  Home,
  ChevronDown,
  ChevronUp,
  Info,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';

const symptoms = [
  {
    id: 'low-flow',
    title: 'Low Water Flow',
    icon: Droplets,
    description: 'Water comes out very slowly or in a thin stream',
    probableCauses: [
      'Clogged sediment/pre-carbon filters',
      'RO membrane fouling/scaling',
      'Low inlet water pressure',
      'Booster pump failure',
      'Kinked or blocked tubing'
    ],
    estimatedCost: '₹299 - ₹1,899',
    serviceType: 'Service',
    issueDescription: 'Low water flow from RO purifier - possible filter clogging or membrane issue'
  },
  {
    id: 'bad-taste',
    title: 'Bad Taste / Odor',
    icon: AlertTriangle,
    description: 'Water tastes metallic, sour, or has unpleasant smell',
    probableCauses: [
      'Exhausted post-carbon filter (T33)',
      'Bacterial growth in storage tank',
      'RO membrane not removing TDS properly',
      'Stagnant water in tank for long periods',
      'Source water quality change'
    ],
    estimatedCost: '₹299 - ₹1,299',
    serviceType: 'Service',
    issueDescription: 'Bad taste/odor in purified water - likely filter exhaustion or tank sanitization needed'
  },
  {
    id: 'leakage',
    title: 'Water Leakage',
    icon: Zap,
    description: 'Water leaking from purifier unit or connections',
    probableCauses: [
      'Loose filter housing / O-ring damage',
      'Cracked filter housing or membrane housing',
      'Solenoid valve leakage',
      'Float valve malfunction in tank',
      'Tubing connections loose or damaged'
    ],
    estimatedCost: '₹299 - ₹899',
    serviceType: 'Repair',
    issueDescription: 'Water leakage from RO unit - need inspection for loose fittings or damaged parts'
  },
  {
    id: 'motor-noise',
    title: 'Motor / Pump Noise',
    icon: Wind,
    description: 'Unusual buzzing, grinding, or loud noise from pump',
    probableCauses: [
      'Booster pump bearing wear',
      'Dry run due to low inlet pressure',
      'Air trapped in pump',
      'Pump impeller damage',
      'Loose pump mounting'
    ],
    estimatedCost: '₹599 - ₹1,799',
    serviceType: 'Repair',
    issueDescription: 'Unusual noise from RO booster pump - possible bearing wear or dry run issue'
  },
  {
    id: 'filter-blinking',
    title: 'Filter Indicator Blinking',
    icon: Filter,
    description: 'Filter change indicator light is on or blinking',
    probableCauses: [
      'Filters reached end of life (6-12 months)',
      'Flow sensor malfunction',
      'Timer/reset needed after filter change',
      'Control board issue',
      'Incorrect filter installation'
    ],
    estimatedCost: '₹299 - ₹1,299',
    serviceType: 'Service',
    issueDescription: 'Filter change indicator blinking - filters likely due for replacement'
  },
  {
    id: 'new-installation',
    title: 'New RO Installation',
    icon: Home,
    description: 'Need new RO purifier installed at home/office',
    probableCauses: [
      'New home/office setup',
      'Replacing old non-functional purifier',
      'Upgrading to better purification technology',
      'Shifting residence - need reinstallation',
      'Commercial establishment requirement'
    ],
    estimatedCost: '₹599 (Installation only)',
    serviceType: 'Installation',
    issueDescription: 'New RO purifier installation required at specified address'
  }
];

const SymptomChecker = ({ onSelectSymptom }) => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
    if (onSelectSymptom) {
      const symptom = symptoms.find(s => s.id === id);
      if (symptom) onSelectSymptom(symptom);
    }
  };

  return (
    <section className="py-16 bg-ice" aria-labelledby="symptom-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 id="symptom-heading" className="section-title">What's Your RO Problem?</h2>
          <p className="section-subtitle mx-auto">Click on your symptom to see probable causes, estimated cost, and auto-fill the booking form</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {symptoms.map((symptom) => {
            const isExpanded = expandedId === symptom.id;
            const Icon = symptom.icon;
            return (
              <article
                key={symptom.id}
                className={`card group ${isExpanded ? 'ring-2 ring-accent shadow-xl' : ''}`}
                onClick={() => toggleExpand(symptom.id)}
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleExpand(symptom.id)}
                role="button"
                aria-expanded={isExpanded}
                aria-controls={`symptom-details-${symptom.id}`}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-lg text-primary">{symptom.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{symptom.description}</p>
                    </div>
                  </div>

                  <div id={`symptom-details-${symptom.id}`} className="mt-4 overflow-hidden transition-all duration-300" style={{ maxHeight: isExpanded ? '500px' : '0', opacity: isExpanded ? 1 : 0 }}>
                    <div className="pt-4 border-t border-ice-dark space-y-4 animate-slide-down">
                      <div>
                        <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                          <Info className="w-5 h-5 text-accent" />
                          Probable Root Causes
                        </h4>
                        <ul className="mt-2 space-y-1.5 pl-4">
                          {symptom.probableCauses.map((cause, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-accent" />
                        <div>
                          <p className="font-medium text-primary">Estimated Cost Range</p>
                          <p className="text-lg font-bold text-primary">{symptom.estimatedCost}</p>
                          <p className="text-xs text-gray-500">*Visit charge ₹299 waived if service done</p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectSymptom) onSelectSymptom(symptom);
                        }}
                        className="w-full btn-secondary text-sm"
                      >
                        Book This Service
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <XCircle className="w-4 h-4" />
                      Visit: ₹299 (waived if repaired)
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(symptom.id);
                      }}
                      className="flex items-center gap-1 text-accent hover:text-primary transition-colors"
                      aria-label={isExpanded ? 'Collapse' : 'Expand'}
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Hide Details
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          View Details
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SymptomChecker;