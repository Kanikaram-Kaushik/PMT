"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, ArrowRight, ArrowLeft, Sparkles, Home, Building2, 
  Briefcase, Utensils, Bed, Tv, Bath, Upload, FileText, 
  Layers, CheckCircle2, Loader2, ShieldCheck, HelpCircle 
} from "lucide-react";

const roomCatalog = [
  { id: "Kitchen", name: "Modular Kitchen", icon: Utensils, desc: "L-shape, Island, Tall Pantry units" },
  { id: "Master Bedroom", name: "Master Bedroom & Suite", icon: Bed, desc: "King Bed, Headboard paneling, Cove LED" },
  { id: "Living Room", name: "Living Lounge & TV Unit", icon: Tv, desc: "Bookmatch stone TV unit, Display louvers" },
  { id: "Wardrobe", name: "Sliding Wardrobes", icon: Layers, desc: "Tinted glass / Matte PU floor-to-ceiling" },
  { id: "Bathroom", name: "Bathroom Vanities", icon: Bath, desc: "Waterproof HDHMR under-counter storage" },
  { id: "Dining", name: "Dining Lounge", icon: Utensils, desc: "Crockery unit, Fluted wall panel" },
  { id: "Office", name: "Executive Home Office", icon: Briefcase, desc: "Study desk, Overhead bookshelf" },
  { id: "Pooja Room", name: "Pooja Room / Mandir", icon: Sparkles, desc: "Backlit onyx stone, CNC jali cutting" },
  { id: "Balcony", name: "Balcony Deck", icon: Home, desc: "Outdoor weather-proof seating" },
  { id: "Kids Room", name: "Kids Bedroom", icon: Bed, desc: "Bunk bed, Study table, Colorful laminates" },
  { id: "Guest Room", name: "Guest Suite", icon: Bed, desc: "Queen bed, Compact wardrobe" }
];

export default function NewProjectWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [projectData, setProjectData] = useState({
    name: "",
    location: "Mumbai",
    propertyType: "Villa",
    bhk: "3 BHK",
    budget: "1500000",
    possessionDate: "Ready to Move",
    preferredStyle: "Modern Apple Minimalist",
    floorPlanUrl: "",
    measurements: "Ceiling height: 11ft. Standard civil layout."
  });

  const [selectedRooms, setSelectedRooms] = useState<string[]>(["Kitchen", "Master Bedroom", "Living Room"]);
  
  // Questionnaires per room
  const [roomConfigs, setRoomConfigs] = useState<{ [key: string]: any }>({
    Kitchen: { layout: "L Shape + Breakfast Bar", finish: "High-Gloss Acrylic", cabinetType: "BWP Marine Plywood", countertop: "Engineered Quartz", lighting: "Profile LED + Sensor", storage: "Tall Pantry + Tandem Drawers", notes: "Soft-close Blum hardware only." },
    "Master Bedroom": { bedType: "King Size Hydraulic", tvUnit: "Floating Fluted Console", falseCeiling: "Cove Lighting + Pendants", finish: "PU Matte Paint", notes: "" },
    "Living Room": { tvUnit: "Italian Marble Backdrop", seating: "L-Shape Sectional Space", lighting: "Chandelier + Warm Spotlights", notes: "" }
  });

  const [activeRoomTab, setActiveRoomTab] = useState("Kitchen");

  const toggleRoomSelection = (roomId: string) => {
    if (selectedRooms.includes(roomId)) {
      if (selectedRooms.length > 1) {
        setSelectedRooms(selectedRooms.filter(r => r !== roomId));
        if (activeRoomTab === roomId) {
          setActiveRoomTab(selectedRooms.filter(r => r !== roomId)[0] || "");
        }
      }
    } else {
      setSelectedRooms([...selectedRooms, roomId]);
      if (!roomConfigs[roomId]) {
        setRoomConfigs({
          ...roomConfigs,
          [roomId]: { layout: "Standard", finish: "Matte Laminate", cabinetType: "HDHMR", lighting: "Concealed LED", notes: "" }
        });
      }
    }
  };

  const handleConfigChange = (roomId: string, field: string, value: string) => {
    setRoomConfigs({
      ...roomConfigs,
      [roomId]: {
        ...(roomConfigs[roomId] || {}),
        [field]: value
      }
    });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const roomQuestionnairesList = selectedRooms.map(room => ({
        roomType: room,
        ...(roomConfigs[room] || {})
      }));

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...projectData,
          roomQuestionnaires: roomQuestionnairesList
        })
      });

      const data = await res.json();
      if (data.success && data.quotationId) {
        router.push(`/quotation/${data.quotationId}`);
      } else {
        alert("Error generating quote: " + (data.error || "Unknown error"));
        setSubmitting(false);
      }
    } catch (err: any) {
      console.error(err);
      alert("Submission error: " + err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#0d0d12] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex flex-col justify-between">
      <div className="max-w-4xl mx-auto w-full">
        
        {/* Progress Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between text-xs font-mono uppercase text-gray-400 mb-3">
            <span>Customer Design Onboarding</span>
            <span className="text-blue-400 font-bold">Step {step} of 5</span>
          </div>
          
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden flex">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
              initial={{ width: `${((step - 1) / 5) * 100}%` }}
              animate={{ width: `${(step / 5) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <div className="flex justify-between mt-3 text-[11px] text-gray-500 font-medium">
            <span className={step >= 1 ? "text-white font-bold" : ""}>1. Property Specs</span>
            <span className={step >= 2 ? "text-white font-bold" : ""}>2. Select Rooms</span>
            <span className={step >= 3 ? "text-white font-bold" : ""}>3. Config Questionnaires</span>
            <span className={step >= 4 ? "text-white font-bold" : ""}>4. Floor Plan & Files</span>
            <span className={step >= 5 ? "text-white font-bold" : ""}>5. Review & Submit</span>
          </div>
        </div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          
          {/* STEP 1: PROPERTY SPECS */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel p-8 sm:p-10 rounded-3xl space-y-8 border border-white/10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Property Foundation</h2>
                <p className="text-sm text-gray-400 mt-1">Tell us about your home so our quotation engine can calculate accurate civil and carpentry requirements.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300">Project Nickname</label>
                  <input
                    type="text"
                    value={projectData.name}
                    onChange={e => setProjectData({...projectData, name: e.target.value})}
                    placeholder="e.g. Emerald Heights Villa 402"
                    className="w-full glass-input px-4 py-3 rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300">City / Location</label>
                  <select
                    value={projectData.location}
                    onChange={e => setProjectData({...projectData, location: e.target.value})}
                    className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                  >
                    <option value="Mumbai">Mumbai & MMR</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Delhi NCR">Delhi NCR & Gurugram</option>
                    <option value="Pune">Pune</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-300">Property Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["Apartment", "Villa", "Commercial", "Office"].map((t) => (
                      <button
                        key={t} type="button"
                        onClick={() => setProjectData({...projectData, propertyType: t})}
                        className={`p-4 rounded-2xl border text-left flex flex-col items-start gap-2 transition-all ${
                          projectData.propertyType === t 
                            ? "bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-500/10" 
                            : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                        }`}
                      >
                        {t === "Villa" ? <Home size={20} className="text-blue-400" /> : <Building2 size={20} className="text-blue-400" />}
                        <span className="font-bold text-sm">{t}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300">Property Size (BHK)</label>
                  <select
                    value={projectData.bhk}
                    onChange={e => setProjectData({...projectData, bhk: e.target.value})}
                    className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                  >
                    <option value="1 BHK">1 BHK Apartment</option>
                    <option value="2 BHK">2 BHK Residence</option>
                    <option value="3 BHK">3 BHK Premium Suite</option>
                    <option value="4 BHK">4 BHK Luxury Triplex</option>
                    <option value="5+ BHK">5+ BHK Grand Estate</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300">Estimated Turnkey Budget (INR)</label>
                  <select
                    value={projectData.budget}
                    onChange={e => setProjectData({...projectData, budget: e.target.value})}
                    className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                  >
                    <option value="500000">₹5 Lakhs - ₹8 Lakhs (Essential)</option>
                    <option value="1000000">₹8 Lakhs - ₹15 Lakhs (Premium)</option>
                    <option value="1500000">₹15 Lakhs - ₹25 Lakhs (Luxury)</option>
                    <option value="3000000">₹25 Lakhs+ (Ultra-Bespoke)</option>
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-300">Possession & Timeline</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Ready to Move", "Within 3 Months", "6+ Months Away"].map((dt) => (
                      <button
                        key={dt} type="button"
                        onClick={() => setProjectData({...projectData, possessionDate: dt})}
                        className={`py-3 px-4 rounded-xl border text-center text-xs font-medium transition-all ${
                          projectData.possessionDate === dt 
                            ? "bg-purple-600/20 border-purple-400 text-white" 
                            : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                        }`}
                      >
                        {dt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="apple-btn-primary flex items-center gap-2 text-sm"
                >
                  <span>Continue to Rooms</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: CHOOSE ROOMS */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel p-8 sm:p-10 rounded-3xl space-y-8 border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Select Rooms to Design</h2>
                  <p className="text-sm text-gray-400 mt-1">Check every room that requires cabinetry, false ceiling, or modular turnkey styling.</p>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-mono">
                  {selectedRooms.length} Rooms Selected
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {roomCatalog.map((rm) => {
                  const isSel = selectedRooms.includes(rm.id);
                  return (
                    <div
                      key={rm.id}
                      onClick={() => toggleRoomSelection(rm.id)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 relative flex flex-col justify-between ${
                        isSel 
                          ? "bg-blue-600/15 border-blue-500 shadow-md shadow-blue-500/10" 
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSel ? "bg-blue-500 text-white" : "bg-white/10 text-gray-400"}`}>
                          <rm.icon size={20} />
                        </div>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${isSel ? "bg-blue-500 border-blue-400 text-white" : "border-white/20"}`}>
                          {isSel && <Check size={14} strokeWidth={3} />}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-white text-base">{rm.name}</h4>
                        <p className="text-xs text-gray-400 mt-1">{rm.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-between">
                <button type="button" onClick={() => setStep(1)} className="apple-btn-secondary flex items-center gap-2 text-sm">
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button type="button" onClick={() => { setActiveRoomTab(selectedRooms[0] || "Kitchen"); setStep(3); }} className="apple-btn-primary flex items-center gap-2 text-sm">
                  <span>Configure Questionnaires</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: DYNAMIC ROOM QUESTIONNAIRES */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel p-8 sm:p-10 rounded-3xl space-y-8 border border-white/10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Detailed Room Questionnaires</h2>
                <p className="text-sm text-gray-400 mt-1">Configure specific finishes and hardware preferences per room for exact database pricing calculation.</p>
              </div>

              {/* Room Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 border-b border-white/10">
                {selectedRooms.map((rm) => (
                  <button
                    key={rm} type="button"
                    onClick={() => setActiveRoomTab(rm)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      activeRoomTab === rm 
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" 
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {rm} Specification
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="py-2">
                {activeRoomTab === "Kitchen" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Kitchen Layout</label>
                        <select
                          value={roomConfigs.Kitchen?.layout || "L Shape"}
                          onChange={e => handleConfigChange("Kitchen", "layout", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="L Shape">L Shape (Most Popular)</option>
                          <option value="U Shape">U Shape (High Storage)</option>
                          <option value="Straight Line">Straight Line Wall</option>
                          <option value="L Shape + Breakfast Island">L Shape + Monolithic Quartz Island</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Cabinet Core Material</label>
                        <select
                          value={roomConfigs.Kitchen?.cabinetType || "BWP Marine Plywood"}
                          onChange={e => handleConfigChange("Kitchen", "cabinetType", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="BWP Marine Plywood">BWP Marine Grade Plywood (Boiling Water Proof)</option>
                          <option value="HDHMR Action Tesa">Action Tesa HDHMR Moisture Resistant</option>
                          <option value="Commercial BWR Plywood">Commercial BWR Plywood</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Shutters & Outer Finish</label>
                        <select
                          value={roomConfigs.Kitchen?.finish || "High-Gloss Acrylic"}
                          onChange={e => handleConfigChange("Kitchen", "finish", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="High-Gloss Seamless Acrylic">High-Gloss Seamless 1.5mm Acrylic</option>
                          <option value="PU Matte Spray Paint">Polyurethane (PU) Matte Spray Paint</option>
                          <option value="Scratch-Resistant Matte Laminate">Scratch-Resistant Matte Laminate</option>
                          <option value="Natural Oak Wood Veneer">Natural Oak Wood Veneer</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Countertop Stone</label>
                        <select
                          value={roomConfigs.Kitchen?.countertop || "Engineered Quartz"}
                          onChange={e => handleConfigChange("Kitchen", "countertop", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="Engineered Calacatta Quartz">Engineered Calacatta Quartz Stone</option>
                          <option value="Jet Black Granite">Premium Jet Black Granite</option>
                          <option value="Italian White Carrara Marble">Italian White Carrara Marble</option>
                          <option value="None">None (Contractor Providing)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Integrated Appliances & Hardware Notes</label>
                      <input
                        type="text"
                        value={roomConfigs.Kitchen?.notes || ""}
                        onChange={e => handleConfigChange("Kitchen", "notes", e.target.value)}
                        placeholder="e.g. Include built-in microwave tower, downdraft chimney, and Blum Legrabox soft-close channels."
                        className="w-full glass-input px-4 py-3 rounded-xl text-sm"
                      >
                      </input>
                    </div>
                  </div>
                )}

                {activeRoomTab !== "Kitchen" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">{activeRoomTab} Woodwork Finish</label>
                        <select
                          value={roomConfigs[activeRoomTab]?.finish || "Matte Laminate"}
                          onChange={e => handleConfigChange(activeRoomTab, "finish", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="Matte Laminate">Premium Matte Laminate</option>
                          <option value="PU Matte Paint">PU Matte Spray Paint</option>
                          <option value="Fluted Wood Veneer">Fluted Wood Paneling Veneer</option>
                          <option value="Tinted Glass Profile">Tinted Bronze Glass Profile</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Ceiling & Lighting Design</label>
                        <select
                          value={roomConfigs[activeRoomTab]?.lighting || "Concealed Cove LED"}
                          onChange={e => handleConfigChange(activeRoomTab, "lighting", e.target.value)}
                          className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-[#151520]"
                        >
                          <option value="Concealed Cove LED">Gypsum False Ceiling + Warm Cove LED</option>
                          <option value="Magnetic Track Lights">Architectural Magnetic Track Lights</option>
                          <option value="Standard COB Spotlights">Standard COB Spotlights</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Room Specific Custom Requirements</label>
                      <textarea
                        rows={3}
                        value={roomConfigs[activeRoomTab]?.notes || ""}
                        onChange={e => handleConfigChange(activeRoomTab, "notes", e.target.value)}
                        placeholder={`Describe wardrobe partition layout, study desk placement, or TV unit wall backdrop for ${activeRoomTab}...`}
                        className="w-full glass-input p-4 rounded-xl text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-between">
                <button type="button" onClick={() => setStep(2)} className="apple-btn-secondary flex items-center gap-2 text-sm">
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button type="button" onClick={() => setStep(4)} className="apple-btn-primary flex items-center gap-2 text-sm">
                  <span>Continue to Uploads</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: UPLOAD FLOOR PLANS & MEASUREMENTS */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel p-8 sm:p-10 rounded-3xl space-y-8 border border-white/10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Upload Floor Plan & Files</h2>
                <p className="text-sm text-gray-400 mt-1">Attach your architect's PDF drawing or site measurement photos for precise quotation validation.</p>
              </div>

              <div className="border-2 border-dashed border-white/20 rounded-3xl p-10 flex flex-col items-center justify-center text-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={28} />
                </div>
                <h4 className="font-bold text-white text-base">Click to upload architectural plans or reference images</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-sm">Supports PDF, PNG, JPG, CAD (Max file size 25MB)</p>
                <span className="mt-4 px-4 py-1.5 rounded-full bg-white/10 text-xs text-gray-300 font-mono">
                  Sample_Floor_Plan_Triplex.pdf attached (Simulated)
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300">Site Measurements Summary & Possession Notes</label>
                <textarea
                  rows={3}
                  value={projectData.measurements}
                  onChange={e => setProjectData({...projectData, measurements: e.target.value})}
                  className="w-full glass-input p-4 rounded-xl text-sm"
                  placeholder="Mention exact wall dimensions, window beam obstructions, or contractor handover timeline..."
                />
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-between">
                <button type="button" onClick={() => setStep(3)} className="apple-btn-secondary flex items-center gap-2 text-sm">
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button type="button" onClick={() => setStep(5)} className="apple-btn-primary flex items-center gap-2 text-sm">
                  <span>Review Project Summary</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: REVIEW SUMMARY & SUBMIT */}
          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-panel p-8 sm:p-10 rounded-3xl space-y-8 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Project Summary Review</h2>
                  <p className="text-sm text-gray-400">Ready to trigger our internal pricing calculation engine.</p>
                </div>
              </div>

              {/* Specs Card */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4 text-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs text-gray-400 block">Project Name</span>
                    <span className="font-bold text-white">{projectData.name || "Modern Luxury Residence"}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Property</span>
                    <span className="font-bold text-white">{projectData.propertyType} ({projectData.bhk})</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Location</span>
                    <span className="font-bold text-white">{projectData.location}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Est. Budget</span>
                    <span className="font-bold text-blue-400 font-mono">₹{parseInt(projectData.budget).toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-400 block mb-2">Configured Rooms ({selectedRooms.length})</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedRooms.map(rm => (
                      <span key={rm} className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono">
                        ✓ {rm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Engine Guarantee Guarantee Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/20 flex items-start gap-3">
                <Sparkles className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                <div className="text-xs text-gray-300 leading-relaxed">
                  <strong className="text-white block text-sm mb-0.5">Instant Automated Quotation Guarantee</strong>
                  Upon clicking submit, our proprietary engine will query over 120 internal catalogue records, evaluate material sq.ft requirements, compute GST taxes, apply discount privileges, and generate a downloadable itemized quotation.
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <button type="button" disabled={submitting} onClick={() => setStep(4)} className="apple-btn-secondary flex items-center gap-2 text-sm">
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit}
                  id="submit-project-btn"
                  className="apple-btn-primary flex items-center justify-center gap-2.5 px-10 py-4 text-base font-bold min-w-[240px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      <span>Generating Quote...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Professional Quote</span>
                      <Sparkles size={18} />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
