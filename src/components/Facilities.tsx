import { Zap, Droplets, MapPin, Shield, ShoppingBag, Droplet } from "lucide-react";

const facilitiesList = [
  {
    id: 1,
    title: "24-Hour Electricity",
    description: "Continuous power backup with dedicated inverters ensuring your study sessions and devices never experience interruptions.",
    icon: Zap,
    color: "from-amber-500 to-yellow-400",
    glowColor: "shadow-amber-500/20"
  },
  {
    id: 2,
    title: "24-Hour Water Supply",
    description: "Reliable overhead water tank supply coupled with automated borewell pumps to ensure constant flow on all levels.",
    icon: Droplets,
    color: "from-cyan-500 to-blue-400",
    glowColor: "shadow-cyan-500/20"
  },
  {
    id: 3,
    title: "Campus 5-Min Walk",
    description: "Located within immediate proximity to the main campus gates, saving you time and transit expenses daily.",
    icon: MapPin,
    color: "from-rose-500 to-red-400",
    glowColor: "shadow-rose-500/20"
  },
  {
    id: 4,
    title: "24/7 Shield Security",
    description: "Secure lock systems, continuous CCTV surveillance, and a dedicated night warden for absolute peace of mind.",
    icon: Shield,
    color: "from-emerald-500 to-green-400",
    glowColor: "shadow-emerald-500/20"
  },
  {
    id: 5,
    title: "Market 5-Min Walk",
    description: "Conveniently situated close to shopping complexes, local restaurants, stationery stores, and grocery hubs.",
    icon: ShoppingBag,
    color: "from-indigo-500 to-purple-400",
    glowColor: "shadow-indigo-500/20"
  },
  {
    id: 6,
    title: "Safe Drinking Water",
    description: "Multiple stages of RO (Reverse Osmosis) + UV water purifiers accessible in common halls, updated periodically.",
    icon: Droplet,
    color: "from-sky-500 to-teal-400",
    glowColor: "shadow-sky-500/20"
  }
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Shield className="w-3.5 h-3.5" /> All-Inclusive Facilities
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Comforts of Home, Conveniences of Campus
          </h2>
          <p className="text-gray-400 md:text-lg">
            We understand what student and bachelor life requires. Our properties are fully optimized to support your success.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesList.map((facility) => {
            const IconComponent = facility.icon;
            return (
              <div
                key={facility.id}
                className={`glass-card p-8 rounded-3xl relative overflow-hidden group hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-xl hover:${facility.glowColor} hover:-translate-y-1.5`}
              >
                {/* Decorative background light */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/2 rounded-full blur-2xl group-hover:bg-primary/5 transition-all duration-500" />
                
                {/* Icon Container */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${facility.color} p-[1px] mb-6 shadow-md shadow-black/30 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full rounded-[15px] bg-[#0b0a0f] flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white group-hover:animate-pulse" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {facility.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
