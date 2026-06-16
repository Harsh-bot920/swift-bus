import { ShieldCheck, Bus, Award, Sparkles, Clock, Globe } from 'lucide-react';

export default function AboutUs() {
  const stats = [
    { label: 'Happy Travelers', value: '1.2 Million+' },
    { label: 'Weekly Departures', value: '450+' },
    { label: 'Customer Rating', value: '4.87 / 5★' },
    { label: 'Routes Supported', value: '120+' }
  ];

  const values = [
    {
      icon: Clock,
      title: '99.4% On-Time Guarantees',
      desc: 'Our buses adhere to strict scheduling windows. We route intelligently around commuter congestion to assure you reach your drop pins exactly as scheduled.'
    },
    {
      icon: ShieldCheck,
      title: 'Vetted Driving Captains',
      desc: 'Professional captains undergo extensive simulator assessments, physical health screenings, and driving technique courses to guarantee safe roads.'
    },
    {
      icon: Globe,
      title: 'Sustainability Mindset',
      desc: 'We are progressively modernizing our intercity coaches, decreasing emissions by integrating high-efficiency diesel and hybrid motors across routes.'
    }
  ];

  return (
    <div className="space-y-12 animate-fade-in max-w-4xl mx-auto">
      
      {/* Editorial Header */}
      <div className="text-center space-y-4">
        <span className="text-xs uppercase tracking-widest font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
          The SwiftBus Standard
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
          Redefining Intercity Travel and Ground Mobility.
        </h1>
        <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto">
          Established in 2024, SwiftBus is dedicated to bridging the comfort gap in regional coach transit. We pair high-speed express routes with premium on-board amenities to deliver comfortable journeys at affordable price tiers.
        </p>
      </div>

      {/* Stats Counter Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="about-stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 text-center shadow-xs">
            <span className="block text-2xl md:text-3xl font-black text-primary">{stat.value}</span>
            <span className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-wider block mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Corporate Mission/Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {values.map((v, idx) => {
          const Icon = v.icon;
          return (
            <div key={idx} className="space-y-3 p-4 border-l-2 border-primary bg-slate-50/50 rounded-r-lg">
              <div className="text-primary bg-primary/10 w-9 h-9 rounded-lg flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-sm text-gray-800">{v.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-semibold">{v.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Founders Note */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xs">
        <div className="w-20 col-span-2 md:w-24 h-20 md:h-24 rounded-full overflow-hidden ring-4 ring-gray-100 flex-shrink-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvH1YHK5yaCInIBM5w79JB27vIIMmp_ZQQa5ViEDrkhADwOPlRio3DPb2lKaEoqTLIRCL4gNIP5pLnpog7uZAbVCY6zWdhYrEVcJQczYFaADKdW4pYbkCPAx6H6J9A2EeJENY6sLpGjRj_ADw1pyDNC480xGdK5VC0VitpEdlHr_aW6vHkRfe5eUZnB8KymzM-eVKBbJevfh1ya1AqGCy7C1smIstlnKam_OxgAN6rhmdXbJIJuD_DVHSsxrDUc12CekdcSqWfTUI" 
            alt="Corporate Director Portrait" 
          />
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h4 className="font-bold text-gray-800 text-sm md:text-base">A message from our Operations Director</h4>
          <p className="text-xs text-gray-500 italic font-medium leading-relaxed">
            "Ground commuter transport doesn't have to feel second-class. At SwiftBus, our team oversees hourly logistics, cabin inspections, and security protocols to ensure your travel feels like a extension of your living room. Thank you for riding with us."
          </p>
          <span className="block text-xs font-bold text-primary mt-1">— Harold Maheshwari, Director of ground logistics</span>
        </div>
      </div>

    </div>
  );
}
