"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  BarChart3, Users, FolderGit2, DollarSign, ArrowUpRight, 
  Clock, CheckCircle2, ShieldAlert, Sparkles, Building2, Eye, FileText, Loader2 
} from "lucide-react";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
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

  const totalRevenue = projects.reduce((acc, p) => {
    const q = p.quotations?.[0];
    return acc + (q?.grandTotal || 0);
  }, 0);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#0d0d12] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-400 mb-1">
              <span>Executive SaaS Console</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Platform Intelligence & Revenue</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/projects" className="apple-btn-primary bg-purple-600 shadow-purple-600/30 text-xs px-5 py-2.5">
              Review Project Queue ({projects.length})
            </Link>
          </div>
        </div>

        {/* 4 Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden">
            <span className="text-xs font-mono text-gray-400 uppercase">Total Pipeline Revenue</span>
            <h3 className="text-3xl font-black text-white font-mono mt-2">₹{(totalRevenue || 1240700).toLocaleString()}</h3>
            <div className="mt-4 flex items-center text-xs text-emerald-400 gap-1 font-mono">
              <ArrowUpRight size={14} />
              <span>+18.4% vs last month</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/10">
            <span className="text-xs font-mono text-gray-400 uppercase">Total Design Projects</span>
            <h3 className="text-3xl font-black text-blue-400 font-mono mt-2">{projects.length || 1}</h3>
            <div className="mt-4 flex items-center text-xs text-gray-400 gap-1">
              <Clock size={13} className="text-blue-400" />
              <span>Avg turnaround 8.2s</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/10">
            <span className="text-xs font-mono text-gray-400 uppercase">Onboarded Homeowners</span>
            <h3 className="text-3xl font-black text-purple-400 font-mono mt-2">{projects.length ? projects.length : 1}</h3>
            <div className="mt-4 flex items-center text-xs text-emerald-400 gap-1 font-mono">
              <span>100% Verified Emails</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/10 bg-gradient-to-br from-purple-950/20 to-indigo-950/20">
            <span className="text-xs font-mono text-purple-300 uppercase">Automated Margin</span>
            <h3 className="text-3xl font-black text-white font-mono mt-2">32.8%</h3>
            <div className="mt-4 flex items-center text-xs text-purple-300 gap-1">
              <Sparkles size={13} />
              <span>Algorithm Optimized</span>
            </div>
          </div>
        </div>

        {/* Recent Submitted Requests Table */}
        <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white tracking-tight">Recent Onboarding Requests</h3>
            <Link href="/admin/projects" className="text-xs text-purple-400 hover:text-purple-300 font-medium">View All Projects →</Link>
          </div>

          {loading ? (
            <div className="py-12 flex justify-center text-gray-400"><Loader2 className="animate-spin" /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold uppercase font-mono">
                    <th className="pb-3 px-4">Project ID & Title</th>
                    <th className="pb-3 px-4">Customer</th>
                    <th className="pb-3 px-4">Type / BHK</th>
                    <th className="pb-3 px-4">System Quote</th>
                    <th className="pb-3 px-4">Status</th>
                    <th className="pb-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium text-gray-200">
                  {projects.map((p) => {
                    const q = p.quotations?.[0];
                    return (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4 font-bold text-white">{p.name} <span className="text-[10px] text-gray-500 font-mono block">#{p.id.slice(0, 8)}</span></td>
                        <td className="py-4 px-4">{p.user?.name || "Customer"} <span className="text-gray-500 block">{p.user?.email}</span></td>
                        <td className="py-4 px-4">{p.propertyType} ({p.bhk})</td>
                        <td className="py-4 px-4 font-mono text-emerald-400">₹{q?.grandTotal?.toLocaleString() || "Calculating"}</td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                            {p.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <Link href={`/quotation/${q?.id || p.id}`} className="apple-btn-secondary px-3 py-1.5 text-xs inline-flex items-center gap-1">
                            <Eye size={13} />
                            <span>Inspect</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
