import React from 'react';
import { BrainCircuit, CalendarClock, Share2 } from 'lucide-react';
// Kita ganti GlassCard dengan div biasa yang distyle agar clean
// import GlassCard from './GlassCard'; 
import { featuresData } from '../data/landingPageData';

const iconMap = {
  BrainCircuit,
  CalendarClock,
  Share2,
};

// Update Color Map ke nuansa Light Mode (Pastel & Clean)
// Pink kita arahkan ke Red agar sesuai tema utama
const colorMap = {
  pink: 'text-red-600 bg-red-50 border-red-100', 
  violet: 'text-purple-600 bg-purple-50 border-purple-100',
  blue: 'text-blue-600 bg-blue-50 border-blue-100',
};

const FeaturesSection: React.FC = () => {
  return (
    // Background sedikit abu-abu (slate-50) untuk memisahkan dari section Hero (putih)
    <section id="features" className="py-24 px-6 relative z-10 ">
      <div className="max-w-7xl mx-auto">
         
         {/* Section Header */}
         <div className="text-center mb-16 max-w-3xl mx-auto">
           <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900 tracking-tight">
             {featuresData.title}
           </h2>
           <p className="text-lg text-slate-600 leading-relaxed">
             {featuresData.description}
           </p>
         </div>
         
         {/* Grid Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {featuresData.features.map((feature, index) => {
             const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
             const colorClass = colorMap[feature.color as keyof typeof colorMap];
             
             return (
               <div 
                 key={index} 
                 className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
               >
                 {/* Icon Box */}
                 <div className={`w-14 h-14 ${colorClass} rounded-2xl flex items-center justify-center mb-6 border`}>
                   <IconComponent size={28} />
                 </div>
                 
                 {/* Text Content */}
                 <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-red-600 transition-colors">
                    {feature.title}
                 </h3>
                 <p className="text-slate-600 leading-relaxed">
                   {feature.description}
                 </p>
               </div>
             );
           })}
         </div>
      </div>
    </section>
  );
};

export default FeaturesSection;