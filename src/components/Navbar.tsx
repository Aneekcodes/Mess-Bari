import { Home, Sparkles, Phone, Shield, Building2, Images } from "lucide-react";

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 rounded-2xl glass-navbar py-3 px-6 flex justify-between items-center shadow-lg transition-all duration-300">
      {/* Logo */}
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <div className="bg-primary/20 p-2 rounded-xl border border-primary/30 group-hover:bg-primary/30 transition-all duration-300">
          <Home className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-sans font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-gray-200 to-primary-foreground bg-clip-text text-transparent group-hover:to-primary transition-all duration-300">
          MESS <span className="text-primary font-bold text-lg">BARI</span>
        </span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
        <button 
          onClick={() => onScrollToSection("rooms")} 
          className="hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4 text-primary" /> Stays
        </button>
        <button 
          onClick={() => onScrollToSection("facilities")} 
          className="hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Shield className="w-4 h-4 text-emerald-400" /> Facilities
        </button>
        <button 
          onClick={() => onScrollToSection("gallery")} 
          className="hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Images className="w-4 h-4 text-pink-400" /> Gallery
        </button>
        <button 
          onClick={() => onScrollToSection("contact")} 
          className="hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Phone className="w-4 h-4 text-cyan-400" /> Agent Desk
        </button>
        <button 
          onClick={() => onScrollToSection("list-property")} 
          className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Building2 className="w-4 h-4 text-emerald-400" /> List Property
        </button>
      </div>

      {/* CTA Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onScrollToSection("list-property")}
          className="hidden sm:flex bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 font-semibold text-sm px-4 py-2.5 rounded-xl border border-emerald-500/30 hover:border-emerald-400/50 cursor-pointer transition-all duration-300 items-center gap-2 active:scale-95"
        >
          <Building2 className="w-4 h-4" />
          <span>List Property</span>
        </button>
        <button
          onClick={() => onScrollToSection("contact")}
          className="bg-primary hover:bg-primary/80 text-white font-semibold text-sm px-5 py-2.5 rounded-xl border border-primary-foreground/10 hover:border-primary-foreground/20 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300 flex items-center gap-2 active:scale-95"
        >
          <Phone className="w-4 h-4" />
          <span>Contact Agent</span>
        </button>
      </div>
    </nav>
  );
}
