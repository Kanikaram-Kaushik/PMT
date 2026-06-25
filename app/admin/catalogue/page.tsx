"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Database, Plus, Trash2, Edit, Save, ShieldAlert, 
  Layers, DollarSign, Tag, Users, Percent, Loader2, Check 
} from "lucide-react";

export default function AdminCataloguePage() {
  const [activeTab, setActiveTab] = useState("MATERIALS");
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  // New item form state
  const [newMatName, setNewMatName] = useState("");
  const [newMatPrice, setNewMatPrice] = useState("");

  useEffect(() => {
    fetchCatalogue();
  }, []);

  const fetchCatalogue = async () => {
    try {
      const res = await fetch("/api/admin/catalogue");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMaterial = async () => {
    if (!newMatName.trim() || !newMatPrice) return alert("Enter material name and cost per sq.ft");
    try {
      const res = await fetch("/api/admin/catalogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "MATERIAL",
          action: "CREATE",
          data: {
            name: newMatName,
            baseCostSqFt: parseFloat(newMatPrice)
          }
        })
      });
      const json = await res.json();
      if (json.success) {
        setNewMatName("");
        setNewMatPrice("");
        fetchCatalogue();
      } else {
        alert("Error creating material: " + json.error);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteMaterial = async (id: string) => {
    if (!confirm("Delete this raw material from internal database?")) return;
    try {
      await fetch("/api/admin/catalogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "MATERIAL", action: "DELETE", id })
      });
      fetchCatalogue();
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
              <span>Internal Database Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Catalogue & Pricing CRUD</h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono bg-emerald-950/30 border border-emerald-800/40 px-3 py-1.5 rounded-xl">
            <Database size={14} />
            <span>Vendors Hidden from Customers</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-white/10">
          {["MATERIALS", "PRODUCTS", "VENDORS (INTERNAL)", "TAXES & DISCOUNTS"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        {loading ? (
          <div className="py-20 flex justify-center text-gray-400"><Loader2 className="animate-spin" /></div>
        ) : (
          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-8">
            
            {/* MATERIALS CRUD */}
            {activeTab === "MATERIALS" && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div>
                    <h3 className="font-bold text-white text-base">Add New Raw Material</h3>
                    <p className="text-xs text-gray-400">Instantly indexed in automated quotation calculation engine.</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <input
                      type="text"
                      placeholder="Material Name (e.g. BWP Teak Core)"
                      value={newMatName}
                      onChange={e => setNewMatName(e.target.value)}
                      className="glass-input px-3 py-2 rounded-xl text-xs w-full sm:w-48"
                    />
                    <input
                      type="number"
                      placeholder="Base Rate ₹/sq.ft"
                      value={newMatPrice}
                      onChange={e => setNewMatPrice(e.target.value)}
                      className="glass-input px-3 py-2 rounded-xl text-xs w-full sm:w-36 font-mono"
                    />
                    <button onClick={handleCreateMaterial} className="apple-btn-primary bg-purple-600 text-xs px-4 py-2 w-full sm:w-auto flex items-center justify-center gap-1.5">
                      <Plus size={14} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 uppercase font-mono">
                        <th className="pb-3 px-4">Material ID & Name</th>
                        <th className="pb-3 px-4">Supplied By Vendor</th>
                        <th className="pb-3 px-4">Warehouse Cost</th>
                        <th className="pb-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-200">
                      {data.materials?.map((m: any) => (
                        <tr key={m.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 px-4 font-bold text-white">{m.name} <span className="text-[10px] text-gray-500 font-mono block">#{m.id.slice(0, 8)}</span></td>
                          <td className="py-4 px-4 font-mono text-purple-300">{m.vendor?.companyName || "Apex Timber Internal"}</td>
                          <td className="py-4 px-4 font-mono font-bold text-emerald-400">₹{m.baseCostSqFt} / sq.ft</td>
                          <td className="py-4 px-4 text-right">
                            <button onClick={() => handleDeleteMaterial(m.id)} className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors">
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PRODUCTS */}
            {activeTab === "PRODUCTS" && (
              <div className="space-y-6">
                <h3 className="font-bold text-white text-base">Standardized Modular Products Catalogue ({data.products?.length || 0})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.products?.map((pr: any) => (
                    <div key={pr.id} className="bg-white/5 p-5 rounded-2xl border border-white/10 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-mono text-blue-400 block uppercase">{pr.sku}</span>
                        <h4 className="font-bold text-white text-sm mt-0.5">{pr.name}</h4>
                        <span className="text-xs text-gray-400">Brand: {pr.brand?.name || "Greenply"}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-bold font-mono text-white">₹{pr.unitPrice?.toLocaleString()}</span>
                        <span className="block text-[10px] text-emerald-400">IN STOCK</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VENDORS INTERNAL */}
            {activeTab === "VENDORS (INTERNAL)" && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2 font-medium">
                  <ShieldAlert size={16} />
                  <span>Confidential Internal Database — Customers never contact these wholesale timber and German hardware importers.</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data.vendors?.map((v: any) => (
                    <div key={v.id} className="bg-[#181824] p-6 rounded-3xl border border-white/10 space-y-3 text-xs">
                      <div className="flex justify-between items-start">
                        <h4 className="text-base font-bold text-white">{v.companyName}</h4>
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">⭐ {v.rating}</span>
                      </div>
                      <p className="text-gray-400">👤 Contact: <strong className="text-white">{v.contactPerson} ({v.phone})</strong></p>
                      <p className="text-gray-400">📍 Warehouse: {v.address}</p>
                      <p className="text-gray-400 font-mono">GSTIN: {v.gstNumber}</p>
                      <div className="pt-2 border-t border-white/5 text-[11px] text-blue-400 font-mono">
                        Terms: {v.paymentTerms}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAXES & DISCOUNTS */}
            {activeTab === "TAXES & DISCOUNTS" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-white text-sm uppercase font-mono tracking-wider">Active Tax Slabs</h4>
                  {data.taxes?.map((tx: any) => (
                    <div key={tx.id} className="bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between items-center text-xs">
                      <span className="font-bold text-white">{tx.name}</span>
                      <span className="font-mono text-blue-400 font-bold">{tx.percentage}%</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-white text-sm uppercase font-mono tracking-wider">Automated Promotional Discount Privileges</h4>
                  {data.discounts?.map((dc: any) => (
                    <div key={dc.id} className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-1 text-xs">
                      <div className="flex justify-between font-bold text-white">
                        <span>{dc.name}</span>
                        <span className="font-mono text-emerald-400">{dc.discountPct}% OFF</span>
                      </div>
                      <span className="text-gray-400 text-[11px] block">Triggered on budgets ≥ ₹{dc.minBudget?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
