
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b-4 border-black sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-black text-white w-10 h-10 flex items-center justify-center brutalist-shadow-sm font-black text-xl italic rotate-3">
            <i className="fas fa-bicycle"></i>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-black text-black leading-none tracking-tighter uppercase italic">Is This Eligible?</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1 border-2 border-emerald-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">System Active</span>
          </div>
          
          <a 
            href="https://transportation.harvard.edu/sustainable-transportation/bike-walk/bike-commuter-benefit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-black text-black uppercase tracking-widest border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all"
          >
            Guidelines <i className="fas fa-arrow-right-long ml-2"></i>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
