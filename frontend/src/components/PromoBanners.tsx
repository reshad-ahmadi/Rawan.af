"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PromoBanners() {
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
      {/* Banner 1: Buying */}
      <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-blue-100/60 bg-[linear-gradient(145deg,#eff6ff_0%,#dbeafe_100%)] p-8 shadow-[0_20px_60px_rgba(59,130,246,0.12)] transition-all hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(59,130,246,0.18)] md:p-10">
        <div className="relative z-10 max-w-[72%] space-y-3">
          <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
            Are You Looking <br />
            For a Car?
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            We are committed to providing our customers with exceptional service and a smooth buying experience.
          </p>
        </div>
        <div className="relative z-10 mt-8">
          <Link
            href="/cars"
            className="inline-flex items-center space-x-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-primary-600/20 transition-all hover:scale-[1.02] hover:bg-primary-700 active:scale-95"
          >
            <span>Get Started</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Large Decorative Car Charging Outline Icon */}
        <div className="pointer-events-none absolute bottom-4 right-6 select-none text-primary-200/90 md:bottom-6 md:right-8">
          <svg className="h-24 w-24 fill-none stroke-current stroke-[1.25]" viewBox="0 0 24 24">
            <path d="M19 13h2M19 9h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2h-2m-11 0h8m-10 0v1.5A1.5 1.5 0 004.5 18h1.5a1.5 1.5 0 003 0h4a1.5 1.5 0 003 0h1.5A1.5 1.5 0 0019 16.5V13" />
            <path d="M4.5 13v-3A1.5 1.5 0 016 8.5h2.5L11 5.5h4L17.5 9v4" />
            <circle cx="6" cy="18" r="1.5" />
            <circle cx="16" cy="18" r="1.5" />
            <path d="M12 9.5V12M10.5 11h3" />
          </svg>
        </div>
      </div>

      {/* Banner 2: Selling */}
      <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-pink-100/70 bg-[linear-gradient(145deg,#fdf2f8_0%,#fae8ff_100%)] p-8 shadow-[0_20px_60px_rgba(236,72,153,0.10)] transition-all hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(236,72,153,0.16)] md:p-10">
        <div className="relative z-10 max-w-[72%] space-y-3">
          <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
            Do You Want to <br />
            Sell a Car?
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            We are committed to providing our customers with exceptional service and maximum market exposure.
          </p>
        </div>
        <div className="relative z-10 mt-8">
          <Link
            href="/sell-car"
            className="inline-flex items-center space-x-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/20 transition-all hover:scale-[1.02] hover:bg-slate-800 active:scale-95"
          >
            <span>Get Started</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Large Decorative Car Sale Outline Icon */}
        <div className="pointer-events-none absolute bottom-4 right-6 select-none text-pink-200/90 md:bottom-6 md:right-8">
          <svg className="h-24 w-24 fill-none stroke-current stroke-[1.25]" viewBox="0 0 24 24">
            <path d="M3 13h14M3 13v1.5A1.5 1.5 0 004.5 16h1.5a1.5 1.5 0 003 0h4a1.5 1.5 0 003 0h1" />
            <path d="M4.5 13v-3A1.5 1.5 0 016 8.5h2.5L11 5.5h4L17.5 9v4" />
            <circle cx="6" cy="16" r="1.5" />
            <circle cx="15" cy="16" r="1.5" />
            <path d="M19 5.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM19 12v3.5M17.5 14h3M19 7.5V9M18 8.5h2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
