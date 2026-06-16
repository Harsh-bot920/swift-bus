import { Bus, Smartphone, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: 'home' | 'search' | 'bookings' | 'about') => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  return (
    <footer className="bg-[#111c2d] text-slate-300 py-12 border-t border-gray-800 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start w-full px-5 md:px-6 max-w-[1280px] mx-auto gap-8 pb-8">
        
        {/* Brand Column */}
        <div className="space-y-4 max-w-sm">
          <div className="flex items-center gap-2 text-white">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Bus className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SwiftBus</span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-semibold">
            Redefining long-distance bus travel with high-speed direct routes, customized seat maps, premium catering, and superior on-board comfort. Your journey, our absolute priority.
          </p>
        </div>

        {/* Link Grids */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full md:w-auto">
          {/* Quick Links */}
          <div className="flex flex-col gap-2.5">
            <span className="text-white text-xs font-bold uppercase tracking-wider mb-1 block">Quick Links</span>
            <button 
              onClick={() => onNavClick('home')} 
              className="text-left text-xs md:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-0.5"
            >
              Home
            </button>
            <button 
              onClick={() => onNavClick('search')} 
              className="text-left text-xs md:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-0.5"
            >
              Bus Search
            </button>
            <button 
              onClick={() => onNavClick('bookings')} 
              className="text-left text-xs md:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-0.5"
            >
              My Bookings
            </button>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2.5">
            <span className="text-white text-xs font-bold uppercase tracking-wider mb-1 block">Company</span>
            <button 
              onClick={() => onNavClick('about')} 
              className="text-left text-xs md:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              About Us
            </button>
            <a 
              href="mailto:support@swiftbus.com" 
              className="text-xs md:text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1"
            >
              Contact Support <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-widest block">Core Transit License</span>
          </div>

          {/* Mobile Download Links */}
          <div className="flex flex-col gap-2.5 col-span-2 md:col-span-1">
            <span className="text-white text-xs font-bold uppercase tracking-wider mb-1 block">Download</span>
            <div className="space-y-2">
              <button 
                type="button" 
                onClick={() => alert('SwiftBus iOS app coming soon! Secure booking is fully operational in this web application.')}
                className="w-full bg-white/5 hover:bg-white/10 p-2 rounded-lg flex items-center gap-2 transition-all border border-white/10 text-left text-xs cursor-pointer text-slate-300 hover:text-white font-semibold"
              >
                <Smartphone className="h-4 w-4 text-slate-400" />
                <span>iOS Mobile App</span>
              </button>
              <button 
                type="button" 
                onClick={() => alert('SwiftBus Android app coming soon! Secure booking is fully operational in this web application.')}
                className="w-full bg-white/5 hover:bg-white/10 p-2 rounded-lg flex items-center gap-2 transition-all border border-white/10 text-left text-xs cursor-pointer text-slate-300 hover:text-white font-semibold"
              >
                <Smartphone className="h-4 w-4 text-slate-400" />
                <span>Android Mobile App</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-6 pt-6 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 font-bold">
        <p className="text-[11px] md:text-xs">© 2026 SwiftBus Mobility. All rights reserved.</p>
        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-600 block">Protected Sandbox Environment</span>
      </div>
    </footer>
  );
}
