import React from 'react';
import { Sparkles } from 'lucide-react';
import GlassCard from './GlassCard'; 
import { heroData, WHATSAPP_URL } from '../data/landingPageData';
import Button from './ui/button';

interface HeroSectionProps {
  onSignup: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSignup }) => {

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden" data-aos="fade-up">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-xs font-bold text-red-600 mb-8 shadow-sm">
          <Sparkles size={14} className="text-red-500" />
          <span className="tracking-wide uppercase">{heroData.badge.text}</span>
        </div>

        {/* --- RESTORED GRADIENT TEXT --- */}
        {/* Menggunakan bg-gradient-to-b dari Gelap ke Terang + bg-clip-text */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-slate-900 to-gray-400 bg-clip-text text-transparent pb-2">
          {heroData.title}
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          {heroData.description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="primary" 
              text={heroData.primaryButton.text} 
              href="/dashboard" 
            />
            
            <Button 
              variant="secondary" 
              text="Get in touch" 
              href={WHATSAPP_URL} 
              target="_blank"
            />
        </div>
      </div>

      {/* Mockup Dashboard Preview (Light Theme) */}
      <div className="mt-24 max-w-5xl mx-auto relative group perspective-[2000px]">
        
        <div className="relative transform rotate-x-6 group-hover:rotate-x-0 transition-all duration-700 ease-out">
          
          {/* Main Frame */}
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]">
            
            {/* Window Controls */}
            <div className="h-10 bg-slate-50 border-b border-slate-100 flex items-center gap-2 px-4">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>

            <div className="flex">
              {/* Fake Sidebar */}
              <div className="w-64 p-6 hidden md:block border-r border-slate-100 bg-slate-50/50">
                 <div className="flex items-center gap-2 mb-8">
                    <div className="w-6 h-6 rounded bg-red-600"></div>
                    <div className="h-4 w-20 bg-slate-200 rounded"></div>
                 </div>
                 <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-8 w-full bg-slate-200/50 rounded-lg"></div>
                    ))}
                 </div>
              </div>

              {/* Fake Content */}
              <div className="flex-1 p-6 space-y-6 bg-white">
                <div className="flex justify-between items-center mb-8">
                  <div className="space-y-2">
                    <div className="h-6 w-48 bg-slate-800 rounded"></div>
                    <div className="h-4 w-32 bg-slate-200 rounded"></div>
                  </div>
                  <div className="h-10 w-32 bg-red-600 rounded-lg opacity-90"></div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 bg-white rounded-xl border border-slate-100 shadow-sm p-4 space-y-3">
                       <div className="w-8 h-8 rounded-full bg-red-50"></div>
                       <div className="h-4 w-1/2 bg-slate-100 rounded"></div>
                       <div className="h-3 w-3/4 bg-slate-100 rounded"></div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-16 bg-slate-50 rounded-xl flex items-center px-4 gap-4 border border-slate-100">
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm"></div>
                      <div className="space-y-2 flex-1">
                        <div className="h-3 w-1/3 bg-slate-300 rounded"></div>
                        <div className="h-2 w-1/4 bg-slate-200 rounded"></div>
                      </div>
                      <div className="h-8 w-20 bg-white border border-slate-200 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-slate-200/50 rounded-full blur-3xl -z-10"></div>
        
        </div>
      </div>
    </section>
  );
};

export default HeroSection;