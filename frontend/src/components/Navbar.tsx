"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Car, LogOut, Menu, X, PlusCircle } from "lucide-react";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Cars", href: "/cars" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 px-4 py-3 backdrop-blur-xl md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-90">
          <div className="rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 p-1.5 text-white shadow-md shadow-primary-600/30">
            <Car size={20} className="transform -scale-x-100" />
          </div>
          <span>
            Rawan<span className="text-primary-600 font-extrabold">.af</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-primary-600 ${
                isActive(link.href) ? "text-primary-600" : "text-slate-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated && (
            <Link
              href="/profile"
              className={`text-sm font-semibold transition-colors hover:text-primary-600 ${
                isActive("/profile") ? "text-primary-600" : "text-slate-600"
              }`}
            >
              My Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <Link
            href="/sell-car"
            className="flex items-center space-x-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-slate-950/20 transition-all hover:scale-[1.02] hover:bg-slate-800"
          >
            <PlusCircle size={16} />
            <span>Sell a Car</span>
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-3">
              <Link
                href="/profile"
                className="flex items-center space-x-2 text-sm font-semibold text-slate-700 transition-colors hover:text-primary-600"
              >
                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm uppercase">
                  {user?.full_name.charAt(0)}
                </div>
                <span className="max-w-[120px] truncate">{user?.full_name}</span>
              </Link>
              <button
                onClick={logout}
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2 border-l border-slate-200 pl-3">
              <Link
                href="/login"
                className="px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-primary-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-primary-600/20 transition-all hover:scale-[1.02] hover:bg-primary-700"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-1 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full flex flex-col space-y-4 border-b border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-semibold py-2 transition-colors ${
                isActive(link.href) ? "text-primary-600" : "text-slate-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated && (
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-semibold py-2 transition-colors ${
                isActive("/profile") ? "text-primary-600" : "text-slate-700"
              }`}
            >
              My Dashboard
            </Link>
          )}

          <hr className="border-slate-200" />

          <Link
            href="/sell-car"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl shadow-md transition-transform"
          >
            <PlusCircle size={18} />
            <span>Sell a Car</span>
          </Link>

          {isAuthenticated ? (
            <div className="flex flex-col space-y-3 pt-2">
              <div className="flex items-center space-x-3 text-slate-800 py-1 font-semibold">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold uppercase">
                  {user?.full_name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{user?.full_name}</div>
                  <div className="text-xs text-slate-500">{user?.email}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 border border-red-200 hover:bg-red-50 text-red-600 font-bold py-3 rounded-xl transition-all"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col space-y-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl shadow-md shadow-primary-600/20 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
