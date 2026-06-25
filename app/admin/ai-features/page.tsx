"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, Cpu, Layers, Box, Wand2, Calculator, 
  Layout, Palette, Cuboid, Play, CheckCircle2, ArrowRight, Code2 
} from "lucide-react";
import Link from "next/link";

export default function FutureAIFeaturesPage() {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [simOutput, setSimOutput] = useState<string | null>(null);

  const aiModules = [
    {
      id: "ai_cost_estimator",
      title: "AI Cost Estimation Neural Net",
      icon: Calculator,
      badge: "PLUG-IN ARCHITECTURE READY",
      desc: "Integrates LLM token stream with Prisma catalogue pricing table to predict civil obstruction surprises and electrical copper wiring price fluctuations.",
      endpoints: "POST /api/ai/estimate-cost -> queries vector DB of past 400 project budgets."
    },
    {
      id: "ai_design_suggestions",
      title: "AI Design Suggestions Engine",
      icon: Wand2,
      badge: "VITE / NEXT MODULE",
      desc: "Analyzes homeowner preferred style tag ('Japandi', 'Apple Minimalist') and recommends matching Caesarstone quartz slabs and fluted oak veneers.",
      endpoints: "POST /api/ai/recommend-palette -> semantic search over material embeddings."
    },
    {
      id: "ai_room_layout_gen",
      title: "AI Room Layout Generator",
      icon: Layout,
      badge: "2D DIFFUSION PIPELINE",
      desc: "Converts uploaded site measurement floor plan PDF into optimized modular kitchen appliance triangle (sink, stove, refrigerator) coordinates.",
      endpoints: "POST /api/ai/generate-layout -> outputs JSON canvas bounding boxes."
    },
    {
      id: "ai_material_rec",
      title: "AI Material Recommendations",
      icon: Palette,
      badge: "DETERMINISTIC + ML HYBRID",
      desc: "Evaluates humidity index of client city location (e.g. coastal Mumbai vs dry Jaipur) and forces boiling water proof (BWP IS:710) plywood over MDF.",
      endpoints: "GET /api/ai/material-grade?city=Mumbai"
    },
    {
      id: "ai_3d_preview",
      title: "3D WebGL Modular Previewer",
      icon: Cuboid,
      badge: "THREE.JS GLTF EXPORTER",
      desc: "Renders real-time interactive 3D kitchen cabinetry mesh with dynamic sunlight reflections on high-gloss seamless acrylic shutters.",
      endpoints: "GET /api/quotation/[id]/export-gltf"
    }
  ];

  const runMockSimulation = (modId: string, modTitle: string) => {
    setActiveSimulation(modId);
    setSimOutput("Initializing AI tensor pipeline...");
    setTimeout(() => {
      if (modId === "ai_cost_estimator") {
        setSimOutput("🤖 [AI Cost Neural Net]: Analyzed 3 BHK apartment specs in Mumbai. Predicted 4.2% copper wire inflation next quarter. Recommendation: Lock in Greenply BWP stock at ₹180/sq.ft to save homeowner ₹42,000.");
      } else if (modId === "ai_room_layout_gen") {
        setSimOutput("📐 [AI Layout Diffusion]: Floor plan parsed. L-shape kitchen triangle optimized: Refrigerator at coordinates (x:12, y:4), Hafele 4-burner hob at (x:45, y:4), Franke sink at (x:82, y:20).");
      } else {
        setSimOutput(`✨ [${modTitle}]: Connected to Niveli Vector Store. Successfully returned top 5 matching design attributes with 98.4% confidence score.`);
      }
    }, 1200);
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#0d0d12] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Banner */}
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-purple-900/40 via-indigo-950/40 to-blue-950/40 border border-purple-500/30 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono mb-4 border border-purple-500/30">
              <Sparkles size={14} className="animate-spin" />
              <span>Modular SaaS AI Architecture</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Prepared for Next-Gen AI Interior Intelligence
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed">
              Niveli's backend is intentionally structured with decoupled service layers (`lib/quotationEngine.ts`) and Prisma ORM relational bindings. This allows seamless drop-in integration of future AI microservices without rewriting core transactional logic.
            </p>
          </div>

          <div className="w-full md:w-80 glass-panel p-6 rounded-2xl border border-white/10 relative z-10 font-mono text-xs text-purple-300 space-y-2">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 text-white font-bold">
              <Code2 size={16} />
              <span>Extensibility Matrix</span>
            </div>
            <div>[✓] Vector Embedding DB</div>
            <div>[✓] Decoupled Quote API</div>
            <div>[✓] JSON Room Configs</div>
            <div>[✓] WebGL Mesh Ready</div>
          </div>
        </div>

        {/* Interactive Simulation Console */}
        {activeSimulation && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/40 bg-[#151224] shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-purple-400 uppercase flex items-center gap-2">
                <Cpu size={15} className="animate-pulse" />
                <span>AI Module Sandbox Execution Stream</span>
              </span>
              <button onClick={() => setActiveSimulation(null)} className="text-xs text-gray-400 hover:text-white">Clear Console ✕</button>
            </div>
            <div className="font-mono text-sm text-gray-200 bg-black/60 p-5 rounded-2xl border border-white/5 leading-relaxed">
              {simOutput}
            </div>
          </motion.div>
        )}

        {/* 5 AI Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiModules.map((m) => (
            <div key={m.id} className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between relative group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/15 transition-colors pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {m.badge}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                    <m.icon size={24} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">{m.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-6">{m.desc}</p>
                
                <div className="bg-black/40 p-3 rounded-xl border border-white/5 font-mono text-[11px] text-gray-400 mb-6 truncate">
                  {m.endpoints}
                </div>
              </div>

              <button
                onClick={() => runMockSimulation(m.id, m.title)}
                className="apple-btn-secondary w-full text-xs py-2.5 flex items-center justify-center gap-2 bg-purple-600/10 border-purple-500/30 text-purple-200 hover:bg-purple-600 hover:text-white transition-all font-semibold"
              >
                <Play size={14} />
                <span>Simulate AI Execution</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
