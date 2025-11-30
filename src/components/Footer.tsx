import React from 'react';
import { footerData } from '../data/landingPageData';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-slate-950 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
           {/* <span className="w-8 h-8 bg-linear-to-br from-pink-500 to-violet-600 rounded-lg flex items-center justify-center text-white">M</span> */}
           <span>{footerData.brand}</span>
        </div>
        <div className="text-white/40 text-sm">
          © {new Date().getFullYear()} METIC AI. All rights reserved
        </div>
        <div className="flex gap-6 text-sm text-white/60">
          {footerData.links.map((link, index) => (
            <a key={index} href={link.href} className="hover:text-white transition">{link.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
