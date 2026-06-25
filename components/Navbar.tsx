"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/context/RoleContext";
import { RoleSwitcher } from "./RoleSwitcher";
import { Layers, PlusCircle, LayoutDashboard, Sparkles, Home, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { role } = useRole();

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Niveli
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-blue-400">
              Quotation Engine
            </span>
          </div>
        </Link>

        {/* Dynamic Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/" ? "text-blue-400" : "text-gray-300 hover:text-white"
            }`}
          >
            Home
          </Link>

          {role === "CUSTOMER" && (
            <>
              <Link
                href="/customer/dashboard"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  pathname.includes("/customer/dashboard") ? "text-blue-400" : "text-gray-300 hover:text-white"
                }`}
              >
                <LayoutDashboard size={16} />
                <span>My Projects</span>
              </Link>
              <Link
                href="/customer/project/new"
                className="apple-btn-primary text-xs flex items-center gap-1.5"
              >
                <PlusCircle size={15} />
                <span>New Design Project</span>
              </Link>
            </>
          )}

          {role === "ADMIN" && (
            <>
              <Link
                href="/admin/dashboard"
                className={`text-sm font-medium transition-colors ${
                  pathname === "/admin/dashboard" ? "text-purple-400" : "text-gray-300 hover:text-white"
                }`}
              >
                Analytics
              </Link>
              <Link
                href="/admin/projects"
                className={`text-sm font-medium transition-colors ${
                  pathname === "/admin/projects" ? "text-purple-400" : "text-gray-300 hover:text-white"
                }`}
              >
                Project Requests
              </Link>
              <Link
                href="/admin/catalogue"
                className={`text-sm font-medium transition-colors ${
                  pathname === "/admin/catalogue" ? "text-purple-400" : "text-gray-300 hover:text-white"
                }`}
              >
                Catalogue CRUD
              </Link>
              <Link
                href="/admin/ai-features"
                className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-medium hover:bg-purple-500/20 transition-colors ${
                  pathname === "/admin/ai-features" ? "border-purple-400 text-purple-200" : ""
                }`}
              >
                <Sparkles size={12} className="text-purple-400 animate-spin" style={{ animationDuration: '4s' }} />
                <span>AI Architecture</span>
              </Link>
            </>
          )}
        </nav>

        {/* Right Action: Role Switcher */}
        <div className="flex items-center gap-3">
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
};
