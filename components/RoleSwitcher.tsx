"use client";

import React from "react";
import { useRole } from "@/context/RoleContext";
import { ShieldAlert, User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const RoleSwitcher: React.FC = () => {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center bg-[#181824] p-1 rounded-full border border-white/10 text-xs font-medium shadow-inner">
      <button
        onClick={() => setRole("CUSTOMER")}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
          role === "CUSTOMER"
            ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
            : "text-gray-400 hover:text-white"
        }`}
      >
        <User size={13} />
        <span>Customer View</span>
      </button>

      <button
        onClick={() => setRole("ADMIN")}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
          role === "ADMIN"
            ? "bg-purple-600 text-white shadow-md shadow-purple-500/30"
            : "text-gray-400 hover:text-white"
        }`}
      >
        <Sparkles size={13} className={role === "ADMIN" ? "animate-pulse" : ""} />
        <span>Admin SaaS Panel</span>
      </button>
    </div>
  );
};
