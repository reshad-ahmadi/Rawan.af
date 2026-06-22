"use client";

import React from "react";
import Link from "next/link";
import { Car, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

// Inline SVG social icons (lucide-react removed brand icons in newer versions)
const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[linear-gradient(180deg,#0f172a_0%,#020617_100%)] pb-8 pt-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tight text-white">
            <div className="bg-primary-600 p-1.5 rounded-xl text-white">
              <Car size={20} className="transform -scale-x-100" />
            </div>
            <span>
              Rawan<span className="text-primary-600 font-extrabold">.af</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
            Rawan.af is Afghanistan&apos;s premier car marketplace. We connect buyers and sellers nationwide with transparency, safety, and an exceptional user experience.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="rounded-xl bg-slate-800 p-2.5 text-white shadow-sm transition-colors hover:bg-slate-700 hover:text-primary-400">
              <FacebookIcon size={18} />
            </a>
            <a href="#" className="rounded-xl bg-slate-800 p-2.5 text-white shadow-sm transition-colors hover:bg-slate-700 hover:text-primary-400">
              <XIcon size={18} />
            </a>
            <a href="#" className="rounded-xl bg-slate-800 p-2.5 text-white shadow-sm transition-colors hover:bg-slate-700 hover:text-primary-400">
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase">Quick Links</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li>
              <Link href="/cars" className="hover:text-white transition-colors flex items-center group">
                <span>Browse Cars</span>
                <ArrowUpRight size={14} className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-1" />
              </Link>
            </li>
            <li>
              <Link href="/sell-car" className="hover:text-white transition-colors flex items-center group">
                <span>Sell a Car</span>
                <ArrowUpRight size={14} className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-1" />
              </Link>
            </li>
            <li>
              <Link href="/profile" className="hover:text-white transition-colors flex items-center group">
                <span>My Listings</span>
                <ArrowUpRight size={14} className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-1" />
              </Link>
            </li>
          </ul>
        </div>

        {/* About Column */}
        <div>
          <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase">About</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><a href="#" className="hover:text-white transition-colors">Why Choose Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing & Plans</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Safety Guidelines</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="space-y-4 text-sm">
          <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase">Contact Info</h3>
          <div className="flex items-start space-x-3">
            <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
            <span>Kabul, Afghanistan</span>
          </div>
          <div className="flex items-center space-x-3">
            <Phone size={18} className="text-primary-500 shrink-0" />
            <span>+93 79 123 4567</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail size={18} className="text-primary-500 shrink-0" />
            <span>support@rawan.af</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-medium">
        <div>
          &copy; {currentYear} Rawan.af. All rights reserved.
        </div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Support Portal</a>
        </div>
      </div>
    </footer>
  );
}
