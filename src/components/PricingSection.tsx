import React from 'react';
import { Check } from 'lucide-react';
// Hapus GlassCard, ganti dengan div biasa
// import GlassCard from './GlassCard'; 
import { pricingData, WHATSAPP_URL } from '../data/landingPageData';

interface PricingSectionProps {
  onSignup: () => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ onSignup }) => {
  return (
    <section className="py-24 px-6">
       <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-slate-900 tracking-tight">
            {pricingData.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
             {pricingData.plans.map((plan, index) => (
               <div 
                 key={index} 
                 className={`
                    relative p-8 flex flex-col rounded-3xl transition-all duration-300
                    ${plan.popular 
                        ? 'bg-white border-2 border-red-600 shadow-2xl shadow-red-900/10 z-10 scale-105 md:-translate-y-2' 
                        : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1'}
                 `}
               >
                  {/* Badge Popular */}
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-extrabold mb-6 text-slate-900">
                    {plan.price} <span className="text-lg font-medium text-slate-500">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-1">
                     {plan.features.map((feature, featureIndex) => (
                       <li key={featureIndex} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                         <div className={`mt-0.5 p-0.5 rounded-full ${plan.popular ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"}`}>
                            <Check size={14} strokeWidth={3} />
                         </div>
                         {feature}
                       </li>
                     ))}
                  </ul>

                  {/* Button Logic */}
                  {plan.buttonType === 'primary' ? (
                    <button 
                        onClick={onSignup} 
                        className="w-full py-3.5 rounded-xl bg-red-600 text-white hover:bg-red-700 transition font-bold shadow-lg shadow-red-600/20"
                    >
                        {plan.buttonText}
                    </button>
                  ) : plan.buttonType === 'link' ? (
                    <a 
                        href={plan.href || WHATSAPP_URL} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-full py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 hover:border-red-600 hover:text-red-600 hover:bg-red-50 transition font-bold flex items-center justify-center gap-2"
                    >
                      {plan.buttonText}
                    </a>
                  ) : (
                    <button 
                        onClick={onSignup} 
                        className="w-full py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900 transition font-bold"
                    >
                        {plan.buttonText}
                    </button>
                  )}
               </div>
             ))}
          </div>
       </div>
    </section>
  );
};

export default PricingSection;