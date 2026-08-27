import React, { useState, useEffect } from "react";
import { MessageSquare, MapPin, Users, Utensils, Send, Calendar, CheckCircle2, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactFormProps {
  onSuccess: (formData: any) => void;
  preselectedRoom?: {
    title: string;
    location: "inside" | "outside";
    type: "single" | "shareable";
    plan: "with-food" | "without-food";
    price: number;
  } | null;
}

export default function ContactForm({ onSuccess, preselectedRoom }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState<"inside" | "outside">("inside");
  const [roomType, setRoomType] = useState<"single" | "shareable">("single");
  const [stayPlan, setStayPlan] = useState<"with-food" | "without-food">("with-food");
  const [message, setMessage] = useState("");
  const [priceEstimate, setPriceEstimate] = useState("Approx. ₹6,500/mo");
  
  // Submission receipt states
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState("");

  // Sync state if room is pre-selected
  useEffect(() => {
    if (preselectedRoom) {
      setLocation(preselectedRoom.location);
      setRoomType(preselectedRoom.type);
      setStayPlan(preselectedRoom.plan);
      setMessage(`Hi, I'm interested in booking/visiting "${preselectedRoom.title}". Please advise on availability!`);
      const targetElement = document.getElementById("contact");
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [preselectedRoom]);

  // Recalculate price estimation live
  useEffect(() => {
    if (stayPlan === "with-food") {
      setPriceEstimate("Approx. ₹6,500/mo");
    } else {
      if (roomType === "single") {
        setPriceEstimate("Approx. ₹5,000 - ₹7,000/mo");
      } else {
        setPriceEstimate("Approx. ₹3,000 - ₹4,500/mo");
      }
    }
  }, [roomType, stayPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Generate simulated receipt number
    const randomReceipt = "MB-" + Math.floor(100000 + Math.random() * 900000);
    setReceiptNumber(randomReceipt);
    setIsSubmitted(true);

    onSuccess({
      receiptNumber: randomReceipt,
      name,
      phone,
      location,
      roomType,
      stayPlan,
      message
    });
  };

  const handleLaunchWhatsApp = () => {
    const defaultAgentNum = import.meta.env.VITE_AGENT_PHONE;
    const stayPlanText = stayPlan === "with-food" ? "Room with Food (6.5k approx)" : "Room without Food (3k-7k approx)";
    const campusLocText = location === "inside" ? "Inside Campus" : "Outside Campus";
    const typeText = roomType === "single" ? "Single Room" : "Shareable Room";

    const textPayload = `Hello Mess Bari Agent,
My name is ${name}. I am looking for accommodation with the following preferences:
- Receipt: ${receiptNumber}
- Location: ${campusLocText}
- Room Type: ${typeText}
- Plan: ${stayPlanText}
- Contact Phone: ${phone}
- Additional Message: ${message || "No comments"}
Please let me know when we can arrange a visit.`;

    const encodedText = encodeURIComponent(textPayload);
    window.open(`https://wa.me/${defaultAgentNum}?text=${encodedText}`, "_blank");
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/10">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" /> Direct Agent Line
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Connect with the Agent
          </h2>
          <p className="text-gray-400 md:text-lg">
            Select your preferences below to generate an instant inquiry sheet. You can send it directly to our main agent via WhatsApp.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form-entry"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card p-6 md:p-10 rounded-3xl border border-white/10"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Phone inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Your Full Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter name"
                        className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        WhatsApp Number <span className="text-primary">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  {/* Preference Selectors */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Location */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                        Campus Location
                      </label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setLocation("inside")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            location === "inside"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" /> Inside
                        </button>
                        <button
                          type="button"
                          onClick={() => setLocation("outside")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            location === "outside"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" /> Outside
                        </button>
                      </div>
                    </div>

                    {/* Room Type */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                        Room Type
                      </label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setRoomType("single")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            roomType === "single"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <Users className="w-3.5 h-3.5" /> Single
                        </button>
                        <button
                          type="button"
                          onClick={() => setRoomType("shareable")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            roomType === "shareable"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <Users className="w-3.5 h-3.5" /> Shareable
                        </button>
                      </div>
                    </div>

                    {/* Stay Plan */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                        Boarding Food Plan
                      </label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setStayPlan("with-food")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            stayPlan === "with-food"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <Utensils className="w-3.5 h-3.5" /> With Food
                        </button>
                        <button
                          type="button"
                          onClick={() => setStayPlan("without-food")}
                          className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                            stayPlan === "without-food"
                              ? "bg-primary border-primary text-white"
                              : "bg-white/2 border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                          }`}
                        >
                          <Utensils className="w-3.5 h-3.5" /> No Food
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Pricing feedback indicator */}
                  <div className="bg-[#0f0e15] border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gray-500 font-semibold block uppercase tracking-wider">Estimated Budget Bracket</span>
                      <span className="text-white font-black text-lg">{priceEstimate}</span>
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-400 text-xs px-3 py-1.5 rounded-lg border border-emerald-500/20 font-bold uppercase">
                      Best Value
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Your Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write details or requests (e.g., date of moving in, preferred floor, list of friends...)"
                      className="w-full bg-white/2 hover:bg-white/4 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 text-sm min-h-[100px] outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-3.5 rounded-xl border border-primary-foreground/10 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300 active:scale-95"
                  >
                    <span>Generate Request Sheet</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden max-w-xl mx-auto"
              >
                {/* Decorative glow */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/20 rounded-full blur-[50px] pointer-events-none" />

                {/* Animated check */}
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-2">
                  Request Sheet Generated!
                </h3>
                <p className="text-gray-400 text-sm text-center mb-8">
                  Your inquiry summary card is ready. Please click the WhatsApp button below to sync directly with our middle person/agent.
                </p>

                {/* Receipt Card Visual */}
                <div className="bg-[#0f0e15] border border-white/10 rounded-2xl p-6 relative font-mono text-sm text-gray-300 mb-8 overflow-hidden shadow-inner">
                  {/* Jagged border helper top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-emerald-400 to-indigo-500" />

                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
                    <span className="font-extrabold text-white">MESS BARI INQUIRY</span>
                    <span className="text-primary-foreground text-xs bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase">
                      {receiptNumber}
                    </span>
                  </div>

                  <div className="space-y-2 pb-4 border-b border-white/5 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Applicant:</span>
                      <span className="text-white font-semibold">{name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">WhatsApp:</span>
                      <span className="text-white font-semibold">{phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Stay Location:</span>
                      <span className="text-white font-semibold capitalize">{location} Campus</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Room Category:</span>
                      <span className="text-white font-semibold capitalize">{roomType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Meal Boarding:</span>
                      <span className="text-white font-semibold capitalize">
                        {stayPlan === "with-food" ? "With Food (approx 6.5k)" : "Without Food"}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {new Date().toLocaleDateString()}
                    </span>
                    <span>Status: PENDING CHAT</span>
                  </div>
                </div>

                {/* Primary Contact Actions */}
                <div className="space-y-3">
                  <button
                    onClick={handleLaunchWhatsApp}
                    className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Send Message on WhatsApp</span>
                  </button>

                  <button
                    onClick={handleResetForm}
                    className="w-full bg-white/2 hover:bg-white/5 border border-white/5 text-gray-400 hover:text-white font-semibold py-3 rounded-xl cursor-pointer transition-all duration-300 text-sm active:scale-95"
                  >
                    Submit Another Request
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
