"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, Sparkles, Shield, Cpu, Layers, CheckCircle2, 
  ChevronDown, Star, Lock, Clock, DollarSign, Home 
} from "lucide-react";

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const categories = [
    { title: "Modular Kitchen", count: "32 Layouts", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80", tag: "Marine Plywood Core" },
    { title: "Master Suite & Wardrobes", count: "48 Finishes", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80", tag: "Soft-Close Blum Hardware" },
    { title: "Living Room Consoles", count: "18 Modules", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80", tag: "Fluted Veneer Paneling" },
    { title: "Bathroom Vanities", count: "14 Units", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80", tag: "100% Waterproof HDHMR" },
    { title: "Dining & Bar Lounges", count: "20 Designs", img: "https://images.unsplash.com/photo-1617806118233-18e1c0955213?auto=format&fit=crop&w=600&q=80", tag: "Integrated Warm LED" },
    { title: "Executive Home Office", count: "12 Layouts", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80", tag: "Ergonomic Cable Conceal" }
  ];

  const faqs = [
    { question: "How does Niveli generate quotations without contacting vendors?", answer: "Unlike marketplaces where your phone number is sold to dozens of contractors, Niveli maintains an internal database of raw material costs, hardware pricing, and standardized labour rates. Our algorithm calculates your exact quote automatically based on your room dimensions and material preferences." },
    { question: "Will local contractors or vendors ever call me?", answer: "Never. We guarantee 100% customer privacy. You interact solely with our SaaS quotation engine. Once you approve a quote, our internal verified project team handles manufacturing and installation." },
    { question: "Can I customize every single room specification?", answer: "Yes! When creating a project, you can select specific rooms (Kitchen, Wardrobes, Pooja Room, Balcony) and configure layouts (L-shape, Island), countertop materials (Quartz, Granite), cabinet cores (BWP Marine Plywood), and lighting finishes." },
    { question: "Are the prices deterministic and transparent?", answer: "Absolutely. Every line item breaks down raw material cost, hardware cost, accessories, transportation, and GST (18%). There are zero hidden markups." }
  ];

  return (
    <div className="w-full relative overflow-hidden bg-[#0d0d12]">
      {/* Subtle Background Glows */}
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="flex flex-col items-center max-w-4xl"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-8 shadow-inner">
            <Sparkles size={14} className="animate-pulse" />
            <span>Proprietary Internal Database Architecture v2.0</span>
          </motion.div>

          <motion.h1 
            variants={fadeUp}
            id="hero-heading"
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6 font-sans"
          >
            Design Your Dream Home <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Without Visiting Multiple Vendors.
            </span>
          </motion.h1>

          <motion.p 
            variants={fadeUp}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl font-normal leading-relaxed mb-10"
          >
            Submit your requirements once and receive a professional quotation generated from our curated database. Zero cold calls, 100% transparent pricing.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link 
              href="/customer/project/new" 
              id="get-started-btn"
              className="w-full sm:w-auto apple-btn-primary text-base font-medium flex items-center justify-center gap-2 px-8 py-3.5 shadow-xl shadow-blue-600/30"
            >
              <span>Get Started</span>
              <ArrowRight size={18} />
            </Link>
            <a 
              href="#how-it-works" 
              id="learn-more-btn"
              className="w-full sm:w-auto apple-btn-secondary text-base font-medium flex items-center justify-center px-8 py-3.5"
            >
              Learn More
            </a>
          </motion.div>

          {/* Guarantee Badges */}
          <motion.div variants={fadeUp} className="mt-16 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-3xl text-gray-400 text-xs">
            <div className="flex items-center justify-center gap-2">
              <Shield className="text-blue-400" size={16} />
              <span>Vendors Never See Customers</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Lock className="text-emerald-400" size={16} />
              <span>Itemized Transparent GST Quotes</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex items-center justify-center gap-2">
              <Clock className="text-purple-400" size={16} />
              <span>Generated in Under 10 Seconds</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs uppercase font-mono tracking-widest text-blue-400 mb-3">Workflow</h2>
          <h3 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">How Niveli Eliminates Middlemen</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {[
            { step: "01", title: "Submit Requirements", desc: "Select property type (Villa, Apartment) and configure interactive room questionnaires for kitchen, wardrobes, and living units.", icon: Home },
            { step: "02", title: "Automated Engine Matches Data", desc: "Our deterministic engine checks verified plywood costs, countertop stone rates, and Blum hardware prices inside our internal catalogue.", icon: Cpu },
            { step: "03", title: "Receive Professional Quote", desc: "Instantly download a comprehensive PDF breakdown with material costs, labour charges, timeline estimates, and 10-year warranty.", icon: CheckCircle2 }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl relative flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl font-mono font-bold text-white/10 group-hover:text-blue-500/30 transition-colors">{item.step}</span>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center text-xs text-blue-400 font-medium gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Explore Step</span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interior Categories Lookbook */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-xs uppercase font-mono tracking-widest text-purple-400 mb-3">Curated Database</h2>
            <h3 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">Standardized Interior Modules</h3>
          </div>
          <Link href="/customer/project/new" className="mt-4 md:mt-0 text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1.5">
            <span>Configure All 12 Rooms</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <Link href="/customer/project/new" key={idx} className="group relative rounded-3xl overflow-hidden glass-card aspect-[4/3] flex flex-col justify-end p-6 border border-white/10">
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-[#0d0d12]/40 to-transparent" />
              
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-mono uppercase text-blue-300 border border-white/10 mb-3">
                  {cat.tag}
                </span>
                <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{cat.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{cat.count} stored in catalogue</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Designs Lookbook Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl p-8 sm:p-16 bg-gradient-to-r from-blue-900/40 via-indigo-950/40 to-purple-950/40 border border-blue-500/20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-[10px] uppercase font-mono tracking-wider font-bold mb-6 inline-block">
              Quotation Engine Core
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Experience Instant Itemized Turnkey Quotes
            </h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
              No more vague lump-sum estimates. See exactly how much your marine plywood cabinetry, Calacatta quartz countertop, and Hettich hardware cost down to the last square foot.
            </p>
            <Link href="/customer/project/new" className="apple-btn-primary inline-flex items-center gap-2 text-sm">
              <span>Start Interactive Questionnaire</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Floating Mock Preview Card */}
          <div className="w-full md:w-96 glass-panel p-6 rounded-2xl border border-white/20 relative z-10 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <span className="text-xs font-semibold text-gray-300">Quote Preview #NV-9482</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-mono">APPROVED</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Kitchen Woodwork (Marine BWP)</span>
                <span className="text-white font-mono">₹2,22,000</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Caesarstone Quartz Slab</span>
                <span className="text-white font-mono">₹89,900</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Blum Legrabox Hardware</span>
                <span className="text-white font-mono">₹51,000</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Carpentry & PU Painting</span>
                <span className="text-white font-mono">₹1,85,000</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between font-bold text-sm text-blue-400">
                <span>Grand Total (+18% GST)</span>
                <span className="font-mono">₹12,40,700</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-mono tracking-widest text-emerald-400 mb-3">Customer Privacy</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Loved by Homeowners</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Siddharth Verma", role: "Villa Owner, Bangalore", quote: "I submitted my 4BHK requirements on a Sunday night and had a 15-page itemized quotation with 3D timeline estimates in 8 seconds. Best part? Zero spam calls.", stars: 5 },
            { name: "Meera Kapoor", role: "Apartment Buyer, Mumbai", quote: "Every contractor I visited gave me wildly different quotes. Niveli showed me exact factory material rates for HDHMR boards and Hettich tandem drawers.", stars: 5 },
            { name: "Karan Johar", role: "Commercial Studio, Delhi", quote: "The SaaS interface feels like an Apple product. The admin approval pipeline was super smooth when I requested a countertop material switch.", stars: 5 }
          ].map((t, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(t.stars)].map((_, s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-8">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center font-bold text-white text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">{t.name}</h5>
                  <span className="text-xs text-gray-400">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase font-mono tracking-widest text-blue-400 mb-3">Answers</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <div key={idx} className="glass-card rounded-2xl overflow-hidden border border-white/10">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between text-white font-medium sm:text-lg focus:outline-none"
              >
                <span>{f.question}</span>
                <ChevronDown size={20} className={`text-blue-400 transition-transform duration-300 flex-shrink-0 ml-4 ${activeFaq === idx ? "rotate-180" : ""}`} />
              </button>
              {activeFaq === idx && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="px-6 pb-6 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                  {f.answer}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
