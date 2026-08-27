import { MapPin, Star, ArrowRight, ShieldCheck } from "lucide-react";
import type { Room } from "../data/rooms";

interface RoomCardProps {
  room: Room;
  onViewDetails: (room: Room) => void;
  onBookNow: (room: Room) => void;
}

export default function RoomCard({ room, onViewDetails, onBookNow }: RoomCardProps) {
  return (
    <div className="glass-card rounded-3xl overflow-hidden group hover:border-primary/40 transition-all duration-500 flex flex-col h-full shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.image}
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 border border-white/10 text-xs font-semibold text-white shadow-md">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{room.rating}</span>
          <span className="text-gray-400">({room.reviews})</span>
        </div>

        {/* Location Badge */}
        <div className="absolute bottom-4 left-4 bg-[#0b0a0f]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-1 border border-white/5 text-xs font-medium text-white shadow-md">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span className="capitalize">{room.location} Campus</span>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Tag Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 border border-primary/20 text-primary-foreground">
              {room.type === "single" ? "Single Occupancy" : "Shareable Stay"}
            </span>
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
              room.plan === "with-food" 
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                : "bg-blue-500/10 border border-blue-500/20 text-blue-400"
            }`}>
              {room.plan === "with-food" ? "Food Included" : "No Food"}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
            {room.title}
          </h3>

          {/* Short description */}
          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {room.description}
          </p>

          {/* Mini Facilities List */}
          <div className="border-t border-white/5 pt-4 mb-6">
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {room.facilities.slice(0, 4).map((facility, index) => (
                <div key={index} className="flex items-center gap-1.5 text-xs text-gray-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="truncate">{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold text-white">
              ₹{room.price.toLocaleString()}
            </span>
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">
              per {room.period}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onViewDetails(room)}
              className="bg-secondary hover:bg-secondary/80 text-white border border-white/5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer hover:border-white/10 active:scale-95"
            >
              Details
            </button>
            <button
              onClick={() => onBookNow(room)}
              className="bg-primary hover:bg-primary/80 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_10px_rgba(139,92,246,0.2)] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300 cursor-pointer active:scale-95"
            >
              <span>Inquire</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
