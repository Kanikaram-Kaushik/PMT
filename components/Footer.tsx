import React from "react";
import Link from "next/link";
import { Layers, ShieldCheck, Lock, Database } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0a0a0f] border-t border-white/10 pt-16 pb-12 text-gray-400 text-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
        {/* Brand */}
        <div className="flex flex-col space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Layers size={18} />
            </div>
            <span className="text-white font-bold text-lg">Niveli SaaS</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Revolutionizing interior design quotations with our proprietary curated catalogue. Zero vendor cold-calls, 100% transparent pricing.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-800/50 px-3 py-1.5 rounded-lg w-fit">
            <Database size={13} />
            <span>Internal Database Engine v2.4</span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-col space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Interior Modules</h4>
          <Link href="/customer/project/new" className="hover:text-blue-400 transition-colors">Modular Kitchens</Link>
          <Link href="/customer/project/new" className="hover:text-blue-400 transition-colors">Sliding Wardrobes</Link>
          <Link href="/customer/project/new" className="hover:text-blue-400 transition-colors">Living Room TV Consoles</Link>
          <Link href="/customer/project/new" className="hover:text-blue-400 transition-colors">Bathroom Vanities</Link>
          <Link href="/customer/project/new" className="hover:text-blue-400 transition-colors">False Ceiling & Lighting</Link>
        </div>

        {/* Roles & Platform */}
        <div className="flex flex-col space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Platform Roles</h4>
          <Link href="/customer/dashboard" className="hover:text-blue-400 transition-colors">Customer Portal</Link>
          <Link href="/admin/dashboard" className="hover:text-blue-400 transition-colors">Admin SaaS Control Panel</Link>
          <Link href="/admin/catalogue" className="hover:text-blue-400 transition-colors">Catalogue Pricing Engine</Link>
          <Link href="/admin/ai-features" className="hover:text-blue-400 transition-colors">AI Architectural Sandbox</Link>
        </div>

        {/* Privacy & Guarantee */}
        <div className="flex flex-col space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Our Promise</h4>
          <div className="flex items-start gap-2.5 text-xs text-gray-300">
            <ShieldCheck className="text-blue-500 mt-0.5 flex-shrink-0" size={16} />
            <span>Customers never contact vendors directly. Your personal details are strictly protected.</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-gray-300">
            <Lock className="text-purple-500 mt-0.5 flex-shrink-0" size={16} />
            <span>Automated deterministic pricing derived directly from verified raw material costs.</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
        <p>© 2026 Niveli Technologies Inc. All rights reserved.</p>
        <div className="flex gap-6 mt-4 sm:mt-0">
          <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gray-400 cursor-pointer">Terms of Quotation</span>
          <span className="hover:text-gray-400 cursor-pointer">System Status</span>
        </div>
      </div>
    </footer>
  );
};
