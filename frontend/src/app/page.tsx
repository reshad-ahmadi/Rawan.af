"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import BrowseByType from "../components/BrowseByType";
import PromoBanners from "../components/PromoBanners";
import WhyChooseUs from "../components/WhyChooseUs";
import CarCard from "../components/CarCard";
import { carService, Car } from "../services/carService";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [activeTab, setActiveTab] = useState("In Stock");
  const [mostSearchedCars, setMostSearchedCars] = useState<Car[]>([]);
  const [latestCars, setLatestCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = ["In Stock", "Sedan", "SUV", "Convertible"];

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        // Load cars for the tab grids
        const mostSearchedResponse = await carService.list({ limit: 4 });
        setMostSearchedCars(mostSearchedResponse.data);

        const latestResponse = await carService.list({ limit: 4 });
        setLatestCars(latestResponse.data);
      } catch (err) {
        console.error("Failed to load homepage cars:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter cars client-side based on tab selection
  const filteredMostSearched = mostSearchedCars.filter((car) => {
    if (activeTab === "In Stock") return car.status === "active";
    if (activeTab === "Sedan") return car.model.toLowerCase() === "camry" || car.model.toLowerCase() === "c-class" || car.brand.toLowerCase() === "toyota" || car.brand.toLowerCase() === "mercedes-benz";
    if (activeTab === "SUV") return car.brand.toLowerCase() === "volkswagen" || car.brand.toLowerCase() === "ford" || car.title.toLowerCase().includes("t-cross") || car.title.toLowerCase().includes("transit");
    if (activeTab === "Convertible") return car.title.toLowerCase().includes("convertible") || car.id === 1; // Fallback matches
    return true;
  });

  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(180deg,#f8fafc_0%,#eef2ff_45%,#ffffff_100%)]">
      <Navbar />

      <header className="relative overflow-hidden border-b border-slate-200/70 bg-[linear-gradient(180deg,#f1f5f9_0%,#f8fafc_45%,#ffffff_100%)] px-4 md:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_82%,rgba(148,163,184,0.14),transparent_30%),radial-gradient(circle_at_88%_26%,rgba(203,213,225,0.14),transparent_28%),radial-gradient(circle_at_50%_-5%,rgba(226,232,240,0.22),transparent_35%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] bg-[linear-gradient(180deg,transparent_0%,rgba(248,250,252,0.95)_100%)]" />

        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] w-full max-w-5xl flex-col items-center justify-center py-14 text-center md:min-h-[88vh] md:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
            <Sparkles size={12} className="text-slate-500" />
            Premium Car Marketplace
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Find Your Dream Car
            <span className="block text-slate-600">
              smarter with every click.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            Describe what you need, compare trusted listings, and connect with verified sellers in seconds.
          </p>

          <div className="mt-8 w-full max-w-4xl rounded-3xl border border-slate-200 bg-white/80 p-3 shadow-[0_20px_55px_rgba(15,23,42,0.09)] backdrop-blur md:p-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 md:p-4">
              <SearchBar />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Browse Cars
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/sell-car"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
            >
              Sell a Car
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-24 px-4 py-16 md:px-8">
        <section className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[
            { label: "Active Listings", value: "12,500+" },
            { label: "Verified Sellers", value: "3,400+" },
            { label: "Monthly Users", value: "250K+" },
            { label: "Across Provinces", value: "34/34" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200/70 bg-white px-4 py-4 text-center shadow-sm">
              <p className="text-xl font-black tracking-tight text-slate-900 md:text-2xl">{item.value}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 md:text-xs">{item.label}</p>
            </div>
          ))}
        </section>

        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-600">Explore Categories</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">Browse by Type</h2>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_16px_45px_rgba(15,23,42,0.05)] md:p-7">
            <BrowseByType />
          </div>
        </section>

        <section>
          <PromoBanners />
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-600">High Demand Listings</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">Most Searched Cars</h2>
              <p className="mt-2 text-sm text-slate-500">Top picks from Kabul to Herat</p>
            </div>

            <div className="flex items-center space-x-1 rounded-2xl border border-slate-200/80 bg-white p-1.5">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    activeTab === tab ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4 rounded-3xl border border-slate-200/70 bg-white p-4 animate-pulse">
                  <div className="aspect-[4/3] w-full rounded-2xl bg-slate-100"></div>
                  <div className="h-5 w-2/3 rounded-lg bg-slate-100"></div>
                  <div className="h-4 w-1/2 rounded-lg bg-slate-100"></div>
                  <div className="h-10 w-full rounded-xl bg-slate-100"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredMostSearched.map((car) => (
                <div key={car.id} className="animate-in fade-in zoom-in-95 duration-500">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-center space-x-3 pt-1">
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-400">
              <ChevronLeft size={18} />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-400">
              <ChevronRight size={18} />
            </button>
          </div>
        </section>

        <section>
          <WhyChooseUs />
        </section>

        <section className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-600">Recently Added</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">Latest Cars</h2>
              <p className="mt-2 text-sm text-slate-500">Fresh inventory from trusted sellers</p>
            </div>
            <Link
              href="/cars"
              className="group inline-flex items-center gap-1 rounded-xl border border-primary-200 bg-primary-50 px-3 py-2 text-xs font-bold text-primary-700 transition-colors hover:bg-primary-100"
            >
              <span>See All Listings</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4 rounded-3xl border border-slate-200/70 bg-white p-4 animate-pulse">
                  <div className="aspect-[4/3] w-full rounded-2xl bg-slate-100"></div>
                  <div className="h-5 w-2/3 rounded-lg bg-slate-100"></div>
                  <div className="h-10 w-full rounded-xl bg-slate-100"></div>
                </div>
              ))
            ) : (
              latestCars.map((car) => <CarCard key={car.id} car={car} />)
            )}
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 px-6 py-12 text-white shadow-[0_28px_80px_rgba(15,23,42,0.22)] md:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-3">
              <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-slate-200">
                Ready to begin?
              </p>
              <h3 className="text-3xl font-black leading-tight tracking-tight md:text-4xl">
                Experience a more professional way to buy and sell cars.
              </h3>
              <p className="max-w-2xl text-sm text-slate-300 md:text-base">
                Join the platform built for trust, speed, and modern automotive commerce across Afghanistan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100">
                Create Account
              </Link>
              <Link
                href="/sell-car"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Sell a Car
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
