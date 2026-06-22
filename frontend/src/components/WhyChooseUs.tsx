"use client";

import React from "react";
import { BadgePercent, ShieldCheck, BadgeDollarSign, Wrench } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Special Financing Offers",
      description: "Our stress-free finance department is dedicated to finding tailored financial solutions that save you money.",
      icon: <BadgePercent className="w-8 h-8 text-primary-600" />
    },
    {
      title: "Trusted Car Dealership",
      description: "We verify every dealer and private listing so you can make your purchase with absolute peace of mind.",
      icon: <ShieldCheck className="w-8 h-8 text-primary-600" />
    },
    {
      title: "Transparent Pricing",
      description: "No hidden fees. We provide clear, market-backed pricing guidance for every single vehicle listed.",
      icon: <BadgeDollarSign className="w-8 h-8 text-primary-600" />
    },
    {
      title: "Expert Car Service",
      description: "Connect with certified service centers and mechanics to keep your dream car running smoothly.",
      icon: <Wrench className="w-8 h-8 text-primary-600" />
    }
  ];

  return (
    <div className="w-full">
      <div className="mx-auto mb-12 max-w-xl text-center">
        <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Why Choose Us?
        </h2>
        <div className="w-12 h-1 bg-primary-600 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="group relative cursor-default overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_16px_45px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.11)]"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary-100/50 blur-2xl transition-opacity group-hover:opacity-90" />
            <div className="relative mb-5 inline-flex rounded-2xl bg-primary-50 p-4 shadow-inner">
              {feature.icon}
            </div>
            <h3 className="mb-2.5 text-lg font-bold text-slate-900">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
