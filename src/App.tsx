import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, RefreshCw, Sparkles, Building } from "lucide-react";
import Navbar from "./components/Navbar";
import RoomCard from "./components/RoomCard";
import RoomModal from "./components/RoomModal";
import ContactForm from "./components/ContactForm";
import Facilities from "./components/Facilities";
import Gallery from "./components/Gallery";
import OwnerPortal from "./components/OwnerPortal";
import Toast from "./components/Toast";
import type { ToastMessage } from "./components/Toast";
import { roomsData } from "./data/rooms";
import type { Room } from "./data/rooms";

export default function App() {
  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<"all" | "inside" | "outside">("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "single" | "shareable">("all");
  const [planFilter, setPlanFilter] = useState<"all" | "with-food" | "without-food">("all");
  const [maxPrice, setMaxPrice] = useState(8000);
  const [sortBy, setSortBy] = useState<"rating" | "price-asc" | "price-desc">("rating");

  // Interaction state
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contactPreselect, setContactPreselect] = useState<Room | null>(null);
  
  // Toast notifications
  const [activeToast, setActiveToast] = useState<ToastMessage | null>(null);

  // Dynamic values
  const minAvailablePrice = 3000;
  const maxAvailablePrice = 8000;

  // Filtered rooms
  const filteredRooms = useMemo(() => {
    return roomsData
      .filter((room) => {
        const matchesSearch =
          room.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          room.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLocation = locationFilter === "all" || room.location === locationFilter;
        const matchesType = typeFilter === "all" || room.type === typeFilter;
        const matchesPlan = planFilter === "all" || room.plan === planFilter;
        const matchesPrice = room.price <= maxPrice;

        return matchesSearch && matchesLocation && matchesType && matchesPlan && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return 0;
      });
  }, [searchQuery, locationFilter, typeFilter, planFilter, maxPrice, sortBy]);

  const handleScrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleViewRoomDetails = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleSelectRoomForInquiry = (room: Room) => {
    setContactPreselect(room);
    setActiveToast({
      id: Math.random().toString(),
      type: "info",
      message: `Inquiry details loaded for "${room.title}". Please fill out the form.`
    });
    handleScrollToSection("contact");
  };

  const handleInquirySubmitSuccess = (formData: any) => {
    setActiveToast({
      id: Math.random().toString(),
      type: "success",
      message: `Receipt generated for ${formData.name}! Submit message to WhatsApp.`
    });
  };

  const handleModalWhatsAppInquiry = (room: Room, extraMessage: string) => {
    setIsModalOpen(false);
    const defaultAgentNum = import.meta.env.VITE_AGENT_PHONE;
    const stayPlanText = room.plan === "with-food" ? "Room with Food (6.5k approx)" : "Room without Food (3-7k approx)";
    const textPayload = `Hi ${room.agentName},
I am inquiring about "${room.title}" listed for ₹${room.price}/mo.
- Location: ${room.location} campus
- Type: ${room.type}
- Plan: ${stayPlanText}
Message details: ${extraMessage}
Please let me know when we can connect.`;

    const encodedText = encodeURIComponent(textPayload);
    window.open(`https://wa.me/${defaultAgentNum}?text=${encodedText}`, "_blank");
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setLocationFilter("all");
    setTypeFilter("all");
    setPlanFilter("all");
    setMaxPrice(8000);
    setSortBy("rating");
    setActiveToast({
      id: Math.random().toString(),
      type: "info",
      message: "Search filters cleared."
    });
  };

  return (
    <div className="min-h-screen text-gray-100 flex flex-col justify-between">
      {/* Floating Header */}
      <Navbar onScrollToSection={handleScrollToSection} />

      {/* Hero Section */}
      <header className="relative pt-36 pb-20 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-[#0b0a0f] to-[#0b0a0f]">
        {/* Abstract background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,_white,_transparent_70%)] pointer-events-none" />
        
        {/* Glow dots */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[250px] h-[250px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" /> Direct Room-to-Agent Portal
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Your Premium Student Stay <br />
            <span className="bg-gradient-to-r from-primary via-purple-400 to-indigo-400 bg-clip-text text-transparent">MESS BARI</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
            Find premium shared and single occupancy rooms near your university. Pick stays with all-inclusive food plans or cooking spaces. Direct contact, no third-party markups.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-white/2 border border-white/5 p-4 rounded-3xl backdrop-blur-md">
            <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
              <span className="block text-3xl font-black text-white">8+</span>
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Premium Stays</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
              <span className="block text-3xl font-black text-emerald-400">₹3,000+</span>
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Budget Options</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
              <span className="block text-3xl font-black text-cyan-400">5 Mins</span>
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Average Distance</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
              <span className="block text-3xl font-black text-primary-foreground">24/7</span>
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Power & Water</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Listings and Filters Section */}
      <main id="rooms" className="max-w-7xl mx-auto px-6 py-12 relative z-10 w-full flex-grow">
        
        {/* Dynamic Filters Section Header */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between mb-8">
          {/* Search bar */}
          <div className="relative flex-grow max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by area description or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-2xl py-3.5 pl-12 pr-4 text-sm outline-none transition-all placeholder:text-gray-600 shadow-lg"
            />
          </div>

          {/* Sort trigger */}
          <div className="flex items-center gap-3">
            <div className="bg-white/2 border border-white/10 p-1.5 rounded-2xl flex items-center gap-2">
              <button
                onClick={() => setSortBy("rating")}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                  sortBy === "rating" ? "bg-primary text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Top Rated
              </button>
              <button
                onClick={() => setSortBy("price-asc")}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                  sortBy === "price-asc" ? "bg-primary text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Price: Low to High
              </button>
              <button
                onClick={() => setSortBy("price-desc")}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                  sortBy === "price-desc" ? "bg-primary text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                Price: High to Low
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Filters Panel */}
        <div className="glass-card p-6 rounded-3xl border border-white/5 mb-12 shadow-lg">
          <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider mb-6 pb-3 border-b border-white/5">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            <span>Customize Selection</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Location Selector */}
            <div>
              <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Campus Proximity</span>
              <div className="bg-[#0f0e15] border border-white/5 p-1 rounded-xl flex gap-1">
                {(["all", "inside", "outside"] as const).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setLocationFilter(loc)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all duration-300 cursor-pointer ${
                      locationFilter === loc ? "bg-primary text-white shadow" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            {/* Room Type Selector */}
            <div>
              <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Occupancy Category</span>
              <div className="bg-[#0f0e15] border border-white/5 p-1 rounded-xl flex gap-1">
                {(["all", "single", "shareable"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all duration-300 cursor-pointer ${
                      typeFilter === type ? "bg-primary text-white shadow" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Stay Plan / Food Selector */}
            <div>
              <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Dining Option</span>
              <div className="bg-[#0f0e15] border border-white/5 p-1 rounded-xl flex gap-1">
                {(["all", "with-food", "without-food"] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setPlanFilter(plan)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all duration-300 cursor-pointer ${
                      planFilter === plan ? "bg-primary text-white shadow" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {plan === "all" ? "All" : plan === "with-food" ? "Food" : "No Food"}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Max Price Budget</span>
                <span className="text-white font-extrabold text-sm">₹{maxPrice.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-600">₹{minAvailablePrice/1000}k</span>
                <input
                  type="range"
                  min={minAvailablePrice}
                  max={maxAvailablePrice}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="flex-grow h-1 bg-[#1c1b26] rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                />
                <span className="text-xs text-gray-600">₹{maxAvailablePrice/1000}k</span>
              </div>
            </div>
          </div>
        </div>

        {/* Listings Count & Reset Option */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-400 text-sm font-medium">
            Showing <span className="text-white font-extrabold">{filteredRooms.length}</span> matching stays
          </p>
          {(searchQuery || locationFilter !== "all" || typeFilter !== "all" || planFilter !== "all" || maxPrice !== 8000) && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-primary-foreground bg-primary/10 hover:bg-primary/20 border border-primary/20 px-3.5 py-1.5 rounded-xl cursor-pointer flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>

        {/* Room Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onViewDetails={handleViewRoomDetails}
                onBookNow={handleSelectRoomForInquiry}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card py-20 px-6 rounded-3xl text-center border border-white/5 max-w-xl mx-auto">
            <Building className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Accommodations Found</h3>
            <p className="text-gray-400 text-sm mb-6">
              There are no listings matching your active filters. Try broadening your budget range or altering location selections.
            </p>
            <button
              onClick={handleClearFilters}
              className="bg-primary hover:bg-primary/80 text-white font-bold py-2.5 px-6 rounded-xl border border-primary-foreground/10 cursor-pointer shadow transition-all duration-300"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* Facilities Showcase Section */}
      <Facilities />

      {/* Photo Gallery Section */}
      <Gallery />

      {/* Lead capture contact section */}
      <ContactForm
        onSuccess={handleInquirySubmitSuccess}
        preselectedRoom={contactPreselect}
      />

      {/* Flat Owners Portal */}
      <OwnerPortal />

      {/* Footer */}
      <footer className="bg-[#08070b] border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row md:justify-between items-center gap-8">
          <div>
            <span className="font-sans font-extrabold text-lg tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              MESS <span className="text-primary font-bold text-base">BARI</span>
            </span>
            <p className="text-gray-500 text-xs mt-2 max-w-sm">
              Helping students and bachelors find housing close to educational campuses and marketplaces since 2026. Made with passion.
            </p>
          </div>
          
          <div className="flex gap-8 text-xs font-semibold text-gray-500">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white transition-all cursor-pointer">Back to Top</button>
            <button onClick={() => handleScrollToSection("rooms")} className="hover:text-white transition-all cursor-pointer">Find Stays</button>
            <button onClick={() => handleScrollToSection("facilities")} className="hover:text-white transition-all cursor-pointer">Facilities</button>
            <button onClick={() => handleScrollToSection("gallery")} className="hover:text-white transition-all cursor-pointer">Gallery</button>
            <button onClick={() => handleScrollToSection("contact")} className="hover:text-white transition-all cursor-pointer">Agent Desk</button>
            <button onClick={() => handleScrollToSection("list-property")} className="hover:text-emerald-400 transition-all cursor-pointer">List Property</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-8 pt-8 text-center text-[10px] text-gray-600">
          &copy; {new Date().getFullYear()} MESS BARI Portal. All rights reserved. Direct client-agent portal.
        </div>
      </footer>

      {/* Detail view Modal */}
      <RoomModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onInquire={handleModalWhatsAppInquiry}
      />

      {/* Toast Alert */}
      <Toast toast={activeToast} onDismiss={() => setActiveToast(null)} />
    </div>
  );
}
