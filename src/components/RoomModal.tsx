import React, { useState } from "react";
import { X, Star, ShieldCheck, Phone, Check } from "lucide-react";
import type { Room } from "../data/rooms";
import { motion, AnimatePresence } from "framer-motion";

interface RoomModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onInquire: (room: Room, extraMessage: string) => void;
}

export default function RoomModal({ room, isOpen, onClose, onInquire }: RoomModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [inquirerMessage, setInquirerMessage] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // Reset active image index when room changes
  React.useEffect(() => {
    setActiveImageIndex(0);
    setInquirerMessage("");
  }, [room]);

  if (!room) return null;

  const handleCopyAgentNumber = () => {
    navigator.clipboard.writeText(room.agentPhone);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    onInquire(room, inquirerMessage || `Hi! I am interested in ${room.title}.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden glass border border-white/10 shadow-2xl z-10 grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] lg:max-h-[85vh]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer hover:rotate-90 duration-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left side: Images gallery (lg:col-span-7) */}
            <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-black/20 border-b lg:border-b-0 lg:border-r border-white/5 overflow-y-auto">
              <div className="flex-grow flex flex-col justify-center">
                {/* Main Active Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-black/40 border border-white/5 shadow-inner">
                  <img
                    src={room.gallery[activeImageIndex] || room.image}
                    alt={room.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Rating Tag */}
                  <div className="absolute top-4 left-4 bg-[#0b0a0f]/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 border border-white/5 text-xs font-semibold text-white shadow-md">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{room.rating}</span>
                    <span className="text-gray-400">({room.reviews} reviews)</span>
                  </div>
                </div>

                {/* Thumbnails list */}
                {room.gallery && room.gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-3 mt-4">
                    {room.gallery.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative rounded-xl overflow-hidden aspect-video border transition-all duration-300 cursor-pointer ${
                          idx === activeImageIndex
                            ? "border-primary scale-95 shadow-md shadow-primary/20"
                            : "border-white/5 opacity-60 hover:opacity-100 hover:border-white/20"
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${room.title} thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Facilities grid in details */}
              <div className="mt-6 border-t border-white/5 pt-6">
                <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                  Standard Room Facilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {room.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2.5 text-sm text-gray-300 bg-white/2 p-2.5 rounded-xl border border-white/5">
                      <div className="w-5 h-5 rounded-md bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Information and Lead capture (lg:col-span-5) */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto bg-[#0c0b11]">
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 border border-primary/20 text-primary-foreground">
                    {room.type === "single" ? "Single Room" : "Shared Room"}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-gray-300 capitalize">
                    {room.location} Campus
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    room.plan === "with-food" 
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                      : "bg-blue-500/10 border border-blue-500/20 text-blue-400"
                  }`}>
                    {room.plan === "with-food" ? "Boarding Food Incl." : "Room Only"}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
                  {room.title}
                </h3>

                {/* Price block */}
                <div className="bg-white/2 border border-white/5 p-4 rounded-2xl flex items-baseline justify-between mb-6">
                  <span className="text-gray-400 text-sm">Monthly Rental</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white">₹{room.price.toLocaleString()}</span>
                    <span className="text-gray-400 text-sm">/mo</span>
                  </div>
                </div>

                {/* Description */}
                <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {room.description}
                </p>
              </div>

              {/* Inquiry and Agent Desk Block */}
              <div className="border-t border-white/5 pt-6 mt-6">
                <div className="flex items-center gap-3 mb-4 bg-white/2 p-3 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h5 className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Assigned Agent</h5>
                    <p className="text-sm font-bold text-white">{room.agentName}</p>
                  </div>
                </div>

                {/* WhatsApp Chat Trigger Form */}
                <form onSubmit={handleWhatsAppSend} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      value={inquirerMessage}
                      onChange={(e) => setInquirerMessage(e.target.value)}
                      placeholder={`I am interested in looking at "${room.title}". Please share details regarding visitation timings.`}
                      className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-2 px-3 text-sm min-h-[80px] outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyAgentNumber}
                      className="bg-secondary hover:bg-secondary/80 text-white border border-white/5 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:border-white/10 active:scale-95"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Phone className="w-4 h-4" />}
                      <span>{isCopied ? "Copied" : "Copy Phone"}</span>
                    </button>
                    
                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary/80 text-white px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] active:scale-95"
                    >
                      <span>Send WhatsApp</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
