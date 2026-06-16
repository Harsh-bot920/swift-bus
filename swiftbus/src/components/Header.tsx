import { useState } from 'react';
import { Bus, Menu, X, BookOpen, Search, User, Info, Landmark } from 'lucide-react';

interface HeaderProps {
  activeTab: 'home' | 'search' | 'bookings' | 'about';
  setActiveTab: (tab: 'home' | 'search' | 'bookings' | 'about') => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Landmark },
    { id: 'search', label: 'Bus Search', icon: Search },
    { id: 'bookings', label: 'Booking', icon: BookOpen },
    { id: 'about', label: 'About Us', icon: Info },
  ] as const;

  const handleNavClick = (tabId: 'home' | 'search' | 'bookings' | 'about') => {
    setActiveTab(tabId);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="bg-white border-b border-gray-100 shadow-xs sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-4 md:px-6 max-w-[1280px] mx-auto h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
            onClick={() => setActiveTab('home')}
            id="logo-container"
          >
            <div className="bg-primary/10 p-2 rounded-lg text-primary flex items-center justify-center">
              <Bus className="h-6 w-6 text-primary stroke-[2.5]" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-primary">SwiftBus</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-semibold py-2 transition-all relative cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-primary font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-primary' 
                    : 'text-gray-500 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu Toggle */}
            <button 
              id="mobile-menu-btn"
              className="p-1.5 hover:bg-gray-100 text-gray-700 rounded-full transition-colors md:hidden cursor-pointer"
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              {drawerOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Profile Avatar */}
            <div 
              onClick={() => setActiveTab('bookings')}
              className="w-8 h-8 rounded-full bg-primary-container overflow-hidden ring-2 ring-primary/20 hover:ring-primary/40 cursor-pointer transition-all active:scale-95"
              title="View your bookings"
              id="profile-avatar-container"
            >
              <img 
                className="w-full h-full object-cover" 
                alt="User Profile Avatar" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvH1YHK5yaCInIBM5w79JB27vIIMmp_ZQQa5ViEDrkhADwOPlRio3DPb2lKaEoqTLIRCL4gNIP5pLnpog7uZAbVCY6zWdhYrEVcJQczYFaADKdW4pYbkCPAx6H6J9A2EeJENY6sLpGjRj_ADw1pyDNC480xGdK5VC0VitpEdlHr_aW6vHkRfe5eUZnB8KymzM-eVKBbJevfh1ya1AqGCy7C1smIstlnKam_OxgAN6rhmdXbJIJuD_DVHSsxrDUc12CekdcSqWfTUI"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (with backdrop) */}
      {drawerOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 md:hidden"
          onClick={() => setDrawerOpen(false)}
          id="drawer-backdrop"
        >
          <div 
            className="bg-white h-full w-72 shadow-xl flex flex-col p-5 gap-4" 
            onClick={(e) => e.stopPropagation()}
            id="drawer-panel"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <span className="font-bold text-lg text-primary flex items-center gap-2">
                <Bus className="h-5 w-5 text-primary" /> SwiftBus Menu
              </span>
              <button 
                className="p-1 hover:bg-gray-100 rounded-full"
                onClick={() => setDrawerOpen(false)}
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 p-3 rounded-lg text-left font-medium transition-colors cursor-pointer ${
                      activeTab === item.id
                        ? 'bg-primary text-white font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto border-t border-gray-100 pt-4 text-center">
              <p className="text-xs text-gray-400">© 2026 SwiftBus Mobility</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
