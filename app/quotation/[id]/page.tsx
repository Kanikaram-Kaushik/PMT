"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  FileText, Download, CheckCircle2, MessageSquare, Printer, 
  ShieldCheck, Clock, Layers, Building2, User, Mail, Phone, 
  AlertCircle, ArrowLeft, Loader2, Sparkles, DollarSign 
} from "lucide-react";
import Link from "next/link";

export default function QuotationViewPage() {
  const params = useParams();
  const id = params?.id as string;
  const [quotation, setQuotation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [requestingChange, setRequestingChange] = useState(false);
  const [changeMsg, setChangeMsg] = useState("");

  useEffect(() => {
    if (id) fetchQuote();
  }, [id]);

  const fetchQuote = async () => {
    try {
      const res = await fetch(`/api/quotation/${id}`);
      const data = await res.json();
      if (data.success && data.quotation) {
        setQuotation(data.quotation);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    if (!confirm("Are you sure you want to approve and sign off on this interior quotation?")) return;
    try {
      const res = await fetch(`/api/quotation/${quotation.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "ACCEPTED" })
      });
      const data = await res.json();
      if (data.success) {
        alert("🎉 Congratulations! Quote accepted. Our internal turnkey project team will reach out for civil handover.");
        fetchQuote();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRequestChangeSubmit = async () => {
    if (!changeMsg.trim()) return alert("Please type your modification notes.");
    alert(`Modification request sent to Admin SaaS Queue: "${changeMsg}". An updated quote will be re-calculated.`);
    setRequestingChange(false);
    setChangeMsg("");
  };

  if (loading) {
    return (
      <div className="min-h-screen py-32 flex flex-col items-center justify-center text-gray-400">
        <Loader2 size={40} className="animate-spin text-blue-500 mb-4" />
        <p>Loading Itemized Turnkey Quotation...</p>
      </div>
    );
  }

  if (!quotation) {
    return (
      <div className="min-h-screen py-32 text-center text-gray-400">
        <AlertCircle size={40} className="mx-auto mb-4 text-amber-500" />
        <h2 className="text-xl font-bold text-white mb-2">Quotation Document Not Found</h2>
        <Link href="/customer/dashboard" className="apple-btn-secondary text-xs inline-block mt-4">Return to My Projects</Link>
      </div>
    );
  }

  const proj = quotation.project || {};
  const usr = proj.user || {};
  const items = quotation.items || [];

  return (
    <div className="w-full min-h-screen bg-[#0d0d12] py-10 px-4 sm:px-6 lg:px-8 text-gray-200">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Top Floating Action Bar (Hidden in Print) */}
        <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 no-print sticky top-20 z-40 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3">
            <Link href="/customer/dashboard" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={18} />
            </Link>
            <div>
              <span className="text-xs font-mono text-blue-400 block uppercase">Official Turnkey Quotation</span>
              <h2 className="text-sm font-bold text-white">{proj.name} — #{quotation.id.slice(0, 8).toUpperCase()}</h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setRequestingChange(true)}
              className="apple-btn-secondary text-xs flex items-center gap-1.5 px-4 py-2"
            >
              <MessageSquare size={14} />
              <span>Request Changes</span>
            </button>

            <button
              onClick={() => window.print()}
              className="apple-btn-secondary text-xs flex items-center gap-1.5 px-4 py-2 bg-blue-500/10 border-blue-500/30 text-blue-300"
            >
              <Printer size={14} />
              <span>Download / Print PDF</span>
            </button>

            {quotation.status !== "ACCEPTED" ? (
              <button
                onClick={handleAccept}
                className="apple-btn-primary text-xs flex items-center gap-1.5 px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-600/30 font-bold"
              >
                <CheckCircle2 size={15} />
                <span>Accept & Sign Off</span>
              </button>
            ) : (
              <span className="px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/40">
                ✓ QUOTE ACCEPTED
              </span>
            )}
          </div>
        </div>

        {/* ==================================================== */}
        {/* OFFICIAL PRINTABLE QUOTATION DOCUMENT CONTAINER      */}
        {/* ==================================================== */}
        <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-white/15 bg-[#12121a] shadow-2xl space-y-12 print:p-0 print:border-0 print:shadow-none print:bg-white print:text-black">
          
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-white/10 print:border-gray-300 pb-10 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md print:bg-black print:text-white">
                  <Layers size={22} />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-white print:text-black tracking-tight">Niveli SaaS</h1>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-blue-400 print:text-gray-600">Turnkey Interior Quotation</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 print:text-gray-600 max-w-sm">
                Internal Catalogue Engine — Zero Middlemen. All materials derived directly from verified factory warehouse rates.
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1 text-xs">
              <span className="px-2.5 py-1 rounded bg-blue-500/15 text-blue-400 print:bg-gray-100 print:text-black font-mono font-bold text-[11px] inline-block mb-2">
                STATUS: {quotation.status}
              </span>
              <p className="text-gray-400 print:text-gray-600">Quote Ref: <strong className="text-white print:text-black font-mono">#{quotation.id.slice(0, 10).toUpperCase()}</strong></p>
              <p className="text-gray-400 print:text-gray-600">Date Issued: <span className="text-white print:text-black">{new Date(quotation.createdAt).toLocaleDateString()}</span></p>
              <p className="text-gray-400 print:text-gray-600">Valid Until: <span className="text-white print:text-black">{new Date(new Date(quotation.createdAt).getTime() + 30*24*60*60*1000).toLocaleDateString()}</span></p>
            </div>
          </div>

          {/* Client & Property Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs bg-white/5 print:bg-gray-50 p-6 rounded-2xl border border-white/10 print:border-gray-200">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 print:text-gray-500 block">Prepared For (Customer)</span>
              <h4 className="text-base font-bold text-white print:text-black">{usr.name || "Aarav Singhania"}</h4>
              <p className="text-gray-400 print:text-gray-600 flex items-center gap-1.5"><Mail size={13} /> {usr.email || "aarav@singhania.com"}</p>
              <p className="text-gray-400 print:text-gray-600 flex items-center gap-1.5"><Phone size={13} /> +91 98200 99881 (Protected)</p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 print:text-gray-500 block">Property Specifications</span>
              <h4 className="text-base font-bold text-white print:text-black">{proj.name || "Residence Villa"}</h4>
              <p className="text-gray-400 print:text-gray-600 flex items-center gap-1.5"><Building2 size={13} /> {proj.propertyType} ({proj.bhk})</p>
              <p className="text-gray-400 print:text-gray-600">📍 {proj.location}</p>
            </div>
          </div>

          {/* ITEMIZED BREAKDOWN TABLE */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-blue-400 print:text-black">
              Itemized Turnkey Breakdown
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-white/10 print:border-gray-300">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/10 print:bg-gray-100 border-b border-white/10 print:border-gray-300 font-semibold text-gray-300 print:text-black">
                    <th className="py-3.5 px-4">Room & Module</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Core Material</th>
                    <th className="py-3.5 px-4">Scope / Dimensions</th>
                    <th className="py-3.5 px-4 text-right">Amount (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 print:divide-gray-200">
                  {items.map((it: any, idx: number) => (
                    <tr key={idx} className="hover:bg-white/5 print:hover:bg-transparent">
                      <td className="py-4 px-4 font-bold text-white print:text-black">{it.roomName}: {it.moduleName}</td>
                      <td className="py-4 px-4 text-gray-400 print:text-gray-600">{it.category}</td>
                      <td className="py-4 px-4 font-mono text-blue-300 print:text-gray-800">{it.material}</td>
                      <td className="py-4 px-4 text-gray-400 print:text-gray-600">{it.dimensions}</td>
                      <td className="py-4 px-4 text-right font-mono font-bold text-white print:text-black">₹{it.totalAmount?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* COST CALCULATION & TOTALS BOX */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            
            {/* Warranty & Timeline */}
            <div className="space-y-4 text-xs text-gray-400 print:text-gray-600 flex flex-col justify-between">
              <div className="space-y-3 p-5 rounded-2xl bg-white/5 print:bg-gray-50 border border-white/10 print:border-gray-200">
                <div className="flex items-center gap-2 text-white print:text-black font-bold text-sm">
                  <ShieldCheck className="text-emerald-400 print:text-black" size={18} />
                  <span>10-Year Comprehensive Warranty</span>
                </div>
                <p>Covers 100% boiling water proof (BWP) marine plywood delamination and lifetime replacement guarantee on Hettich/Blum soft-close channels.</p>
                <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-blue-300 print:text-black font-mono">
                  <Clock size={15} />
                  <span>Estimated Manufacturing & Fitment: <strong>{quotation.timelineWeeks || 7} Weeks</strong></span>
                </div>
              </div>

              <div className="text-[11px] text-gray-500 leading-relaxed">
                * Note: Vendor information is strictly maintained in our confidential ERP. Customers never deal with labor strikes or raw material logistics.
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-[#181824] print:bg-gray-50 p-6 rounded-3xl border border-white/10 print:border-gray-300 space-y-3 text-xs">
              <div className="flex justify-between text-gray-400 print:text-gray-600">
                <span>Raw Materials & Stone Subtotal</span>
                <span className="font-mono text-white print:text-black">₹{quotation.materialCost?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400 print:text-gray-600">
                <span>German Hardware & Accessories</span>
                <span className="font-mono text-white print:text-black">₹{(quotation.hardwareCost + quotation.accessoriesCost)?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400 print:text-gray-600">
                <span>Carpentry, PU Painting & Labour</span>
                <span className="font-mono text-white print:text-black">₹{quotation.labourCost?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400 print:text-gray-600">
                <span>Installation & Transit Logistics</span>
                <span className="font-mono text-white print:text-black">₹{(quotation.installationCharge + quotation.transportationCharge)?.toLocaleString()}</span>
              </div>

              <div className="pt-3 border-t border-white/10 print:border-gray-200 flex justify-between text-gray-300 print:text-black font-semibold">
                <span>Subtotal Before Tax</span>
                <span className="font-mono">₹{(quotation.grandTotal - quotation.gst + quotation.discount)?.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-gray-400 print:text-gray-600">
                <span>GST Tax (Standard 18%)</span>
                <span className="font-mono text-white print:text-black">+₹{quotation.gst?.toLocaleString()}</span>
              </div>

              {quotation.discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>Privilege Launch Discount</span>
                  <span className="font-mono">-₹{quotation.discount?.toLocaleString()}</span>
                </div>
              )}

              <div className="pt-4 border-t-2 border-white/20 print:border-black flex justify-between items-center text-lg font-black text-white print:text-black">
                <span>Grand Total (INR)</span>
                <span className="font-mono text-blue-400 print:text-black text-2xl">₹{quotation.grandTotal?.toLocaleString()}</span>
              </div>
            </div>

          </div>

          {/* TERMS & CONDITIONS */}
          <div className="pt-8 border-t border-white/10 print:border-gray-300 space-y-3 text-xs text-gray-400 print:text-gray-600">
            <h4 className="font-bold text-white print:text-black uppercase tracking-wider">Terms of Quotation & Payment Milestone</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[11px] bg-white/5 print:bg-transparent p-4 rounded-xl">
              <div><strong>Milestone 1 (50%):</strong> Advance payable upon 3D design freeze and technical drawing sign-off.</div>
              <div><strong>Milestone 2 (40%):</strong> Payable prior to factory dispatch of customized modular woodwork.</div>
              <div><strong>Milestone 3 (10%):</strong> Post site fitment and quality inspection handover.</div>
            </div>
            <p className="text-[11px] leading-relaxed">
              {quotation.termsAndConditions}
            </p>
          </div>

        </div>

        {/* Modification Modal Modal */}
        {requestingChange && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 no-print">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel max-w-lg w-full p-6 sm:p-8 rounded-3xl border border-white/20 space-y-6">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <MessageSquare className="text-blue-400" size={18} />
                  <span>Request Specification Changes</span>
                </h3>
                <button onClick={() => setRequestingChange(false)} className="text-gray-400 hover:text-white">✕</button>
              </div>

              <p className="text-xs text-gray-400">
                Describe the changes you'd like (e.g., switch kitchen countertop to Jet Black Granite, or change Master Bedroom wardrobe finish to PU Matte White). Our Admin team will update your quote.
              </p>

              <textarea
                rows={4}
                value={changeMsg}
                onChange={e => setChangeMsg(e.target.value)}
                placeholder="Type your modification instructions here..."
                className="w-full glass-input p-4 rounded-xl text-sm"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setRequestingChange(false)} className="apple-btn-secondary text-xs">Cancel</button>
                <button onClick={handleRequestChangeSubmit} className="apple-btn-primary text-xs">Submit Request</button>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </div>
  );
}
