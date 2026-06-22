"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface CarType {
  name: string;
  slug: string;
  icon: React.ReactNode;
}

export default function BrowseByType() {
  const router = useRouter();

  const handleTypeClick = (slug: string) => {
    // Navigate to browse page with fuel/type filters
    if (slug === "electric" || slug === "hybrid") {
      router.push(`/cars?fuel_type=${slug}`);
    } else {
      router.push(`/cars?search=${slug}`);
    }
  };

  const carTypes: CarType[] = [
    {
      name: "SUV",
      slug: "suv",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M2 9h20M2 9v1.5a1.5 1.5 0 001.5 1.5h1.5a1.5 1.5 0 003 0h8a1.5 1.5 0 003 0h1.5A1.5 1.5 0 0022 10.5V9M3 9V5.5A1.5 1.5 0 014.5 4h5.75L12 1.5h5.5l2 4V9" />
          <circle cx="6.5" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="17.5" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Sedan",
      slug: "sedan",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M1 9h22M2.5 9v1.5A1.5 1.5 0 004 12h1.5a1.5 1.5 0 003 0h8a1.5 1.5 0 003 0H21a1.5 1.5 0 001.5-1.5V9M4.5 9V5.5A1.5 1.5 0 016 4h3l2-2.5h4.5L18 5.5v3.5" />
          <circle cx="7" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16.5" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Hatchback",
      slug: "hatchback",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M1 9h22M2.5 9v1.5A1.5 1.5 0 004 12h1.5a1.5 1.5 0 003 0h8a1.5 1.5 0 003 0H20a1.5 1.5 0 001.5-1.5V9M4 9V5.5A1.5 1.5 0 015.5 4h4.5l2-2.5h3.5L19 6v3" />
          <circle cx="7" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16.5" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Coupe",
      slug: "coupe",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M2 9h20M3.5 9v1.5a1.5 1.5 0 001.5 1.5h1.5a1.5 1.5 0 003 0h6.5a1.5 1.5 0 003 0H20a1.5 1.5 0 001.5-1.5V9M5.5 9V6A1.5 1.5 0 017 4.5h3l2.5-3H16.5L19 6v3" />
          <circle cx="8" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Hybrid",
      slug: "hybrid",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M2 9h20M3.5 9v1.5a1.5 1.5 0 001.5 1.5h1.5a1.5 1.5 0 003 0h6.5a1.5 1.5 0 003 0H20a1.5 1.5 0 001.5-1.5V9M5.5 9V6A1.5 1.5 0 017 4.5h3l2.5-3H16.5L19 6v3" />
          <circle cx="8" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16" cy="10.5" r="1.5" className="fill-slate-100" />
          <path d="M12 1.5v3M10.5 3h3" strokeWidth={1} />
        </svg>
      )
    },
    {
      name: "Convertible",
      slug: "convertible",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M2 9h20M3.5 9v1.5a1.5 1.5 0 001.5 1.5h1.5a1.5 1.5 0 003 0h6.5a1.5 1.5 0 003 0H20a1.5 1.5 0 001.5-1.5V9M5.5 9V6.5c0-.8.7-1.5 1.5-1.5h9c.8 0 1.5.7 1.5 1.5V9" />
          <circle cx="8" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Van",
      slug: "van",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M1 9h22M2 9v1.5A1.5 1.5 0 003.5 12h1.5a1.5 1.5 0 003 0h10a1.5 1.5 0 003 0h1.5a1.5 1.5 0 001.5-1.5V6.5A1.5 1.5 0 0022.5 5h-4.5L16.5 2H3.5a1.5 1.5 0 00-1.5 1.5V9z" />
          <circle cx="6.5" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="18" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Truck",
      slug: "truck",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M1 9h22M2 9v1.5A1.5 1.5 0 003.5 12h1.5a1.5 1.5 0 003 0h8.5a1.5 1.5 0 003 0H21a1.5 1.5 0 001.5-1.5V6.5a1.5 1.5 0 00-1.5-1.5H16V3.5A1.5 1.5 0 0014.5 2h-11A1.5 1.5 0 002 3.5V9z" />
          <circle cx="6.5" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="18" cy="10.5" r="1.5" className="fill-slate-100" />
        </svg>
      )
    },
    {
      name: "Electric",
      slug: "electric",
      icon: (
        <svg className="w-10 h-6 stroke-slate-500 fill-none stroke-[1.5]" viewBox="0 0 24 12">
          <path d="M2 9h20M3.5 9v1.5a1.5 1.5 0 001.5 1.5h1.5a1.5 1.5 0 003 0h6.5a1.5 1.5 0 003 0H20a1.5 1.5 0 001.5-1.5V9M5.5 9V6A1.5 1.5 0 017 4.5h3l2.5-3H16.5L19 6v3" />
          <circle cx="8" cy="10.5" r="1.5" className="fill-slate-100" />
          <circle cx="16" cy="10.5" r="1.5" className="fill-slate-100" />
          <path d="M11 2.5l2 3h-3l2 3" strokeWidth={1} stroke="currentColor" className="stroke-primary-500" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
        {carTypes.map((type) => (
          <button
            key={type.slug}
            onClick={() => handleTypeClick(type.slug)}
            className="group flex aspect-square w-full flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-[0_14px_34px_rgba(37,99,235,0.16)]"
          >
            <div className="flex h-10 items-center justify-center transition-transform duration-200 group-hover:scale-110">
              {type.icon}
            </div>
            <span className="mt-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 transition-colors group-hover:text-primary-600">
              {type.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
