import React, { useState } from "react";
import {
  Building2,
  User,
  Phone,
  MapPin,
  Users,
  Utensils,
  IndianRupee,
  CheckCircle2,
  Send,
  Calendar,
  Tag,
  FileText,
  Wifi,
  Droplets,
  Zap,
  ShieldCheck,
  UtensilsCrossed,
  Bike,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ───────────── Facility options ───────────── */
const FACILITY_OPTIONS = [
  { id: "electricity", label: "24hr Electricity", icon: Zap },
  { id: "water", label: "24hr Water Supply", icon: Droplets },
  { id: "wifi", label: "High-Speed Wi-Fi", icon: Wifi },
  { id: "security", label: "24hr Security", icon: ShieldCheck },
  { id: "food", label: "Meal Service", icon: UtensilsCrossed },
  { id: "parking", label: "Parking / Bike Stand", icon: Bike },
];

export default function OwnerPortal() {
  /* ── Owner details ── */
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");

  /* ── Property details ── */
  const [propertyTitle, setPropertyTitle] = useState("");
  const [location, setLocation] = useState<"inside" | "outside">("inside");
  const [roomType, setRoomType] = useState<"single" | "shareable">("single");
  const [sharingCount, setSharingCount] = useState(2);
  const [mealPlan, setMealPlan] = useState<"with-food" | "without-food">("without-food");
  const [price, setPrice] = useState("");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  /* ── Flow state ── */
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [listingCode, setListingCode] = useState("");

  const toggleFacility = (id: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !ownerPhone || !propertyTitle || !price) return;
    const code = "OWN-" + Math.floor(100000 + Math.random() * 900000);
    setListingCode(code);
    setIsSubmitted(true);
  };

  const handleSendWhatsApp = () => {
    const agentNum = import.meta.env.VITE_AGENT_PHONE;
    const campusText = location === "inside" ? "Inside Campus" : "Outside Campus";
    const typeText = roomType === "single" ? "Single Room" : `Shared Room (${sharingCount} sharing)`;
    const mealText = mealPlan === "with-food" ? "Included" : "Not Included";
    const facilitiesText =
      selectedFacilities.length > 0
        ? FACILITY_OPTIONS.filter((f) => selectedFacilities.includes(f.id))
            .map((f) => f.label)
            .join(", ")
        : "Not specified";

    const message = `🏠 *NEW PROPERTY LISTING — MESS BARI*
Listing Ref: ${listingCode}

👤 *Owner Details*
Name: ${ownerName}
WhatsApp: ${ownerPhone}

🏘️ *Property Details*
Title: ${propertyTitle}
Location: ${campusText}
Room Type: ${typeText}
Meal Plan: ${mealText}
Asking Price: ₹${price}/month

🔧 *Facilities Offered*
${facilitiesText}

📝 *Description*
${description || "No additional description provided."}

Please review and get back to me. Thank you!`;

    window.open(
      `https://wa.me/${agentNum}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setOwnerName("");
    setOwnerPhone("");
    setPropertyTitle("");
    setLocation("inside");
    setRoomType("single");
    setSharingCount(2);
    setMealPlan("without-food");
    setPrice("");
    setSelectedFacilities([]);
    setDescription("");
    setListingCode("");
  };

  /* ── Helpers ── */
  const selectedFacilityLabels = FACILITY_OPTIONS.filter((f) =>
    selectedFacilities.includes(f.id)
  ).map((f) => f.label);

  return (
    <section id="list-property" className="py-24 relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" /> Flat Owners Portal
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-b from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            List Your Property
          </h2>
          <p className="text-gray-400 md:text-lg leading-relaxed">
            Are you a property owner near the campus? Fill in your details below to submit your listing directly to our agent via WhatsApp — completely free, no middlemen.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="owner-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card p-6 md:p-10 rounded-3xl border border-white/10"
              >
                <form onSubmit={handleSubmit} className="space-y-8">

                  {/* ── Section 1: Owner Info ── */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs font-black">1</div>
                      <span className="text-white font-bold text-sm uppercase tracking-wider">Owner Information</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Owner Full Name <span className="text-primary">*</span></span>
                        </label>
                        <input
                          type="text"
                          required
                          value={ownerName}
                          onChange={(e) => setOwnerName(e.target.value)}
                          placeholder="e.g. Mohammed Salim"
                          className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> WhatsApp Number <span className="text-primary">*</span></span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={ownerPhone}
                          onChange={(e) => setOwnerPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ── Section 2: Property Details ── */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs font-black">2</div>
                      <span className="text-white font-bold text-sm uppercase tracking-wider">Property Details</span>
                    </div>

                    {/* Property title */}
                    <div className="mb-6">
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" /> Property / Flat Title <span className="text-primary">*</span></span>
                      </label>
                      <input
                        type="text"
                        required
                        value={propertyTitle}
                        onChange={(e) => setPropertyTitle(e.target.value)}
                        placeholder="e.g. Bright 2BHK Near Main Gate"
                        className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      {/* Location */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Campus Location</span>
                        </label>
                        <div className="flex gap-2">
                          {(["inside", "outside"] as const).map((loc) => (
                            <button
                              key={loc}
                              type="button"
                              onClick={() => setLocation(loc)}
                              className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer capitalize ${
                                location === loc
                                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                                  : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                              }`}
                            >
                              {loc}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Room Type */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Room Category</span>
                        </label>
                        <div className="flex gap-2">
                          {(["single", "shareable"] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setRoomType(type)}
                              className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer capitalize ${
                                roomType === type
                                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                                  : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Meal Plan */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                          <span className="flex items-center gap-1.5"><Utensils className="w-3.5 h-3.5" /> Meal Plan</span>
                        </label>
                        <div className="flex gap-2">
                          {(["with-food", "without-food"] as const).map((plan) => (
                            <button
                              key={plan}
                              type="button"
                              onClick={() => setMealPlan(plan)}
                              className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer ${
                                mealPlan === plan
                                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                                  : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                              }`}
                            >
                              {plan === "with-food" ? "Food ✓" : "No Food"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Sharing count (conditional) */}
                    <AnimatePresence>
                      {roomType === "shareable" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mb-6"
                        >
                          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Number of Sharing Occupants
                          </label>
                          <div className="flex gap-2">
                            {[2, 3, 4].map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setSharingCount(n)}
                                className={`flex-1 py-2.5 rounded-xl border text-sm font-black transition-all duration-300 cursor-pointer ${
                                  sharingCount === n
                                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                                    : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                                }`}
                              >
                                {n} Sharing
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Price */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        <span className="flex items-center gap-1.5"><IndianRupee className="w-3.5 h-3.5" /> Asking Rent / Month (₹) <span className="text-primary">*</span></span>
                      </label>
                      <input
                        type="number"
                        required
                        min={1000}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="e.g. 5500"
                        className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  {/* ── Section 3: Facilities ── */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs font-black">3</div>
                      <span className="text-white font-bold text-sm uppercase tracking-wider">Facilities Offered</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {FACILITY_OPTIONS.map(({ id, label, icon: Icon }) => {
                        const active = selectedFacilities.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => toggleFacility(id)}
                            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer text-left ${
                              active
                                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                                : "bg-white/2 border-white/8 hover:border-white/20 text-gray-400 hover:text-white"
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${active ? "text-emerald-400" : "text-gray-600"}`} />
                            {label}
                            {active && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 ml-auto shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── Section 4: Description ── */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs font-black">4</div>
                      <span className="text-white font-bold text-sm uppercase tracking-wider">Property Description</span>
                    </div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" /> Additional Details (optional)</span>
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe your property — floor, building age, nearby landmarks, special features, availability date..."
                      className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-white rounded-xl py-3 px-4 text-sm min-h-[110px] outline-none transition-all placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.45)] transition-all duration-300 active:scale-95 border border-emerald-400/20"
                  >
                    <span>Generate Listing Sheet</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            ) : (
              /* ── Success / Receipt state ── */
              <motion.div
                key="owner-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden max-w-xl mx-auto"
              >
                {/* Glow */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/20 rounded-full blur-[50px] pointer-events-none" />

                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-2">
                  Listing Sheet Ready!
                </h3>
                <p className="text-gray-400 text-sm text-center mb-8">
                  Your property listing summary is prepared. Click the button below to send it to our agent via WhatsApp — they'll reach out to you shortly.
                </p>

                {/* Receipt Card */}
                <div className="bg-[#0f0e15] border border-white/10 rounded-2xl p-6 relative font-mono text-sm text-gray-300 mb-8 overflow-hidden shadow-inner">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />

                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
                    <span className="font-extrabold text-white">MESS BARI — OWNER LISTING</span>
                    <span className="text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                      {listingCode}
                    </span>
                  </div>

                  <div className="space-y-2 pb-4 border-b border-white/5 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Owner:</span>
                      <span className="text-white font-semibold">{ownerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">WhatsApp:</span>
                      <span className="text-white font-semibold">{ownerPhone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Property:</span>
                      <span className="text-white font-semibold truncate max-w-[55%] text-right">{propertyTitle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span className="text-white font-semibold capitalize">{location} Campus</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Category:</span>
                      <span className="text-white font-semibold capitalize">
                        {roomType === "single" ? "Single Room" : `Shared (${sharingCount} occ.)`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Meal Plan:</span>
                      <span className="text-white font-semibold">
                        {mealPlan === "with-food" ? "Included ✓" : "Not Included"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Asking Rent:</span>
                      <span className="text-emerald-400 font-black">₹{Number(price).toLocaleString()}/mo</span>
                    </div>
                    {selectedFacilityLabels.length > 0 && (
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-gray-500 shrink-0">Facilities:</span>
                        <span className="text-white font-semibold text-right text-xs leading-relaxed">
                          {selectedFacilityLabels.join(" · ")}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {new Date().toLocaleDateString()}
                    </span>
                    <span>Status: PENDING REVIEW</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.45)] transition-all duration-300 active:scale-95"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Send Listing on WhatsApp</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="w-full bg-white/2 hover:bg-white/5 border border-white/5 text-gray-400 hover:text-white font-semibold py-3 rounded-xl cursor-pointer transition-all duration-300 text-sm active:scale-95"
                  >
                    Submit Another Listing
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
