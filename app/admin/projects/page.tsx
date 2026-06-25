"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  FolderGit2, Eye, Edit3, Send, CheckCircle2, FileText, 
  Clock, ShieldAlert, Sparkles, Building2, User, Loader2, ArrowRight 
} from "lucide-react";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProj, setSelectedProj] = useState<any | null>(null);
  const [editGrandTotal, setEditGrandTotal] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (data.success && data.projects) {
        setProjects(data.projects);
        if (data.projects[0]) setSelectedProj(data.projects[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveAndSend = async (quotationId: string) => {
    if (!confirm("Approve quote and dispatch formal PDF email notification to customer?")) return;
    try {
      const res = await fetch(`/api/quotation/${quotationId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "APPROVED" })
      });
      const data = await res.json();
      if (data.success) {
        alert("✅ Quote approved & delivered to homeowner portal.");
        fetchProjects();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveModifiedPrice = async (quotationId: string) => {
    const val = parseFloat(editGrandTotal);
    if (!val || isNaN(val)) return alert("Enter valid grand total number");
    try {
      const res = await fetch(`/api/quotation/${quotationId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grandTotal: val })
      });
      const data = await res.json();
      if (data.success) {
        alert("⚡ Custom quote price overridden and re-indexed.");
        fetchProjects();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#0d0d12] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-400 mb-1">
              <span>Admin SaaS Pipeline</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Project Management & Approval</h1>
          </div>

          <span className="px-3.5 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            {projects.length} Active Requests
          </span>
        </div>

        {/* Master - Detail Split Layout */}
        {loading ? (
          <div className="py-20 flex justify-center text-gray-400"><Loader2 className="animate-spin" /></div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Project Selector Column */}
            <div className="lg:col-span-1 space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              <h3 className="text-xs uppercase font-mono tracking-wider text-gray-400 mb-2">Submitted Queue</h3>
              {projects.map((p) => {
                const isSel = selectedProj?.id === p.id;
                const q = p.quotations?.[0];
                return (
                  <div
                    key={p.id}
                    onClick={() => { setSelectedProj(p); setEditGrandTotal(q?.grandTotal || ""); }}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      isSel 
                        ? "bg-purple-600/20 border-purple-400 text-white shadow-lg shadow-purple-500/10" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono opacity-80">#{p.id.slice(0, 8)}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-gray-300">{p.status}</span>
                    </div>
                    <h4 className="font-bold text-white text-base truncate">{p.name}</h4>
                    <div className="flex justify-between mt-3 text-xs opacity-90">
                      <span>👤 {p.user?.name || "Customer"}</span>
                      <span className="font-mono text-emerald-400">₹{q?.grandTotal?.toLocaleString() || "N/A"}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Inspector & Approval Column */}
            <div className="lg:col-span-2 glass-panel rounded-3xl p-8 border border-white/10 min-h-[600px] space-y-8">
              {selectedProj ? (
                <>
                  {/* Top bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-6 gap-4">
                    <div>
                      <span className="text-xs text-purple-400 font-mono uppercase">Reviewing Onboarding Package</span>
                      <h2 className="text-2xl font-black text-white">{selectedProj.name}</h2>
                      <p className="text-xs text-gray-400 mt-1">📍 {selectedProj.location} — {selectedProj.propertyType} ({selectedProj.bhk})</p>
                    </div>

                    <div className="flex gap-2">
                      {selectedProj.quotations?.[0] && (
                        <Link href={`/quotation/${selectedProj.quotations[0].id}`} className="apple-btn-secondary text-xs flex items-center gap-1.5 px-4">
                          <Eye size={14} />
                          <span>Full Quote Page</span>
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Customer Questionnaire Answers Inspector */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-blue-400">
                      Submitted Room Questionnaire Configs ({selectedProj.questionnaires?.length || 0})
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProj.questionnaires?.map((q: any) => (
                        <div key={q.id} className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
                          <div className="flex justify-between font-bold text-sm text-white border-b border-white/5 pb-1">
                            <span>Room: {q.roomType}</span>
                            <span className="text-blue-300 font-mono">{q.layout || "Standard"}</span>
                          </div>
                          <div className="text-gray-300"><strong>Core:</strong> {q.cabinetType}</div>
                          <div className="text-gray-300"><strong>Finish:</strong> {q.finish}</div>
                          <div className="text-gray-300"><strong>Countertop:</strong> {q.countertop}</div>
                          <div className="text-gray-300"><strong>Lighting:</strong> {q.lighting}</div>
                          {q.notes && <div className="text-amber-300/90 font-mono text-[11px] bg-amber-950/40 p-2 rounded mt-1">📝 "{q.notes}"</div>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quotation Modifier & Approval Actions */}
                  {selectedProj.quotations?.[0] && (
                    <div className="pt-6 border-t border-white/10 space-y-6">
                      <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-purple-400">
                        Admin Quotation Control & Override
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-[#181824] p-6 rounded-2xl border border-white/10 items-end">
                        <div>
                          <span className="text-xs text-gray-400 block mb-1">System Grand Total (INR)</span>
                          <span className="text-xl font-bold font-mono text-white">₹{selectedProj.quotations[0].grandTotal?.toLocaleString()}</span>
                        </div>

                        <div>
                          <label className="text-xs text-gray-300 font-semibold block mb-1">Override Grand Total</label>
                          <input
                            type="number"
                            value={editGrandTotal}
                            onChange={e => setEditGrandTotal(e.target.value)}
                            placeholder={selectedProj.quotations[0].grandTotal}
                            className="w-full glass-input px-3 py-2 rounded-xl text-xs font-mono"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSaveModifiedPrice(selectedProj.quotations[0].id)}
                          className="apple-btn-secondary text-xs py-2 px-4 h-9 flex items-center justify-center gap-1.5"
                        >
                          <Edit3 size={13} />
                          <span>Modify Quote Total</span>
                        </button>
                      </div>

                      <div className="flex justify-end gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => handleApproveAndSend(selectedProj.quotations[0].id)}
                          className="apple-btn-primary bg-gradient-to-r from-purple-600 to-indigo-600 shadow-purple-600/30 text-sm px-8 py-3.5 font-bold flex items-center gap-2"
                        >
                          <Send size={16} />
                          <span>Approve & Deliver Quote to Customer Portal</span>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-32 text-center text-gray-500">Select a project request on the left to review.</div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
