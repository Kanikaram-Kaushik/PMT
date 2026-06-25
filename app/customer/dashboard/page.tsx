"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  FolderGit2, PlusCircle, FileText, Download, ArrowRight, 
  Clock, CheckCircle2, ShieldAlert, Sparkles, Building2, Home, Loader2 
} from "lucide-react";

export default function CustomerDashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (data.success && data.projects) {
        setProjects(data.projects);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
      case "COMPLETED":
        return <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">APPROVED & READY</span>;
      case "QUOTATION_GENERATED":
        return <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">QUOTATION GENERATED</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">UNDER REVIEW</span>;
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#0d0d12] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-white/10 gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-400 mb-1">
              <span>Customer Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">My Interior Projects</h1>
          </div>

          <Link
            href="/customer/project/new"
            className="apple-btn-primary flex items-center justify-center gap-2 text-sm px-6 py-3 shadow-lg shadow-blue-500/20"
          >
            <PlusCircle size={18} />
            <span>Create New Project</span>
          </Link>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 uppercase font-mono">Active Projects</span>
              <h3 className="text-3xl font-extrabold text-white mt-1">{projects.length || 1}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <FolderGit2 size={24} />
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 uppercase font-mono">Quotations Generated</span>
              <h3 className="text-3xl font-extrabold text-blue-400 mt-1">{projects.filter(p => p.quotations?.length > 0).length || 1}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <FileText size={24} />
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 uppercase font-mono">Middlemen Contacted</span>
              <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">0</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono font-bold">
              100%
            </div>
          </div>
        </div>

        {/* Projects List */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-gray-400">
            <Loader2 size={36} className="animate-spin text-blue-500 mb-4" />
            <p className="text-sm">Retrieving your project specifications...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="glass-panel rounded-3xl p-16 text-center max-w-2xl mx-auto border border-white/10">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 mx-auto mb-6">
              <Building2 size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No Interior Projects Yet</h3>
            <p className="text-sm text-gray-400 mb-8 max-w-md mx-auto">
              Submit your property details and room preferences once. Our system will generate a comprehensive itemized quotation.
            </p>
            <Link href="/customer/project/new" className="apple-btn-primary inline-flex items-center gap-2 text-sm">
              <PlusCircle size={18} />
              <span>Start Onboarding Questionnaire</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {projects.map((proj) => {
              const quote = proj.quotations?.[0];
              return (
                <motion.div
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                  key={proj.id}
                  className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-8 group"
                >
                  {/* Left info */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono text-gray-400">#{proj.id.slice(0, 8).toUpperCase()}</span>
                      {getStatusBadge(proj.status)}
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={12} />
                        <span>Submitted {new Date(proj.createdAt).toLocaleDateString()}</span>
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {proj.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300">
                      <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-lg">
                        <Building2 size={14} className="text-blue-400" />
                        <span>{proj.propertyType} ({proj.bhk})</span>
                      </span>
                      <span className="bg-white/5 px-3 py-1 rounded-lg">📍 {proj.location}</span>
                      <span className="bg-white/5 px-3 py-1 rounded-lg">Rooms: {proj.questionnaires?.length || 3} configured</span>
                    </div>
                  </div>

                  {/* Right Pricing & CTAs */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-6 md:pt-0 border-t md:border-t-0 border-white/10">
                    {quote ? (
                      <div className="text-left sm:text-right">
                        <span className="text-xs text-gray-400 block uppercase font-mono">Turnkey Quote Total</span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono block">
                          ₹{quote.grandTotal?.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-mono">+18% GST Included</span>
                      </div>
                    ) : (
                      <div className="text-left sm:text-right">
                        <span className="text-xs text-amber-400 font-mono">Calculating Quote...</span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      {quote && (
                        <Link
                          href={`/quotation/${quote.id}`}
                          className="w-full sm:w-auto apple-btn-primary text-xs flex items-center justify-center gap-1.5 px-5 py-3"
                        >
                          <FileText size={15} />
                          <span>View Quotation</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
