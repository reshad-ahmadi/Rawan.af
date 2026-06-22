"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { carService, Car } from "../../../services/carService";
import { useAuth } from "../../../context/AuthContext";
import {
  Calendar,
  Gauge,
  Fuel,
  Milestone,
  Palette,
  MapPin,
  Heart,
  User,
  Phone,
  Mail,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

export default function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = use(params);
  const id = parseInt(rawId);

  const { isAuthenticated } = useAuth();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  useEffect(() => {
    async function loadCar() {
      try {
        setLoading(true);
        const data = await carService.getById(id);
        setCar(data);
        setIsFavorite(data.is_favorite || false);
      } catch (err: any) {
        console.error("Failed to load car details:", err);
        setError(err.message || "Failed to load car details. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadCar();
  }, [id]);

  const handleFavoriteClick = async () => {
    if (!car || isLiking) return;
    setIsLiking(true);
    const nextState = !isFavorite;
    setIsFavorite(nextState);

    try {
      if (nextState) {
        await carService.addFavorite(car.id);
      } else {
        await carService.removeFavorite(car.id);
      }
    } catch (err) {
      console.error("Failed to update favorite status:", err);
      setIsFavorite(!nextState); // Rollback
    } finally {
      setIsLiking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col justify-between">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 w-full flex-1 space-y-8 animate-pulse">
          <div className="h-6 bg-slate-200 rounded w-24"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-[400px] bg-slate-200 rounded-3xl w-full"></div>
              <div className="h-8 bg-slate-200 rounded w-1/3"></div>
              <div className="h-20 bg-slate-200 rounded w-full"></div>
            </div>
            <div className="h-[300px] bg-slate-200 rounded-3xl w-full"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col justify-between">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6 flex-1">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <XIcon />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Car Not Found</h2>
          <p className="text-slate-500 text-sm">{error || "The requested listing does not exist or has been deleted."}</p>
          <Link
            href="/cars"
            className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
          >
            <ArrowLeft size={16} />
            <span>Back to Browse</span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Set up images list
  const carImages = car.images && car.images.length > 0
    ? car.images.map(img => img.image_url.startsWith("/uploads") ? `http://localhost:5001${img.image_url}` : img.image_url)
    : ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"];

  const activeImage = carImages[activeImageIndex];

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: car.currency === "AFN" ? "AFN" : "USD",
    maximumFractionDigits: 0
  }).format(parseFloat(car.price));

  const specs = [
    { label: "Year", value: car.year, icon: <Calendar size={18} /> },
    { label: "Mileage", value: `${car.mileage.toLocaleString()} mi`, icon: <Gauge size={18} /> },
    { label: "Fuel Type", value: car.fuel_type, icon: <Fuel size={18} />, className: "capitalize" },
    { label: "Transmission", value: car.transmission.replace("-", " "), icon: <Milestone size={18} />, className: "capitalize" },
    { label: "Color", value: car.color, icon: <Palette size={18} /> },
    { label: "Location", value: car.location, icon: <MapPin size={18} /> }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex-1 w-full space-y-8">
        {/* Back Link */}
        <div>
          <Link
            href="/cars"
            className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-primary-600 transition-colors font-bold text-sm"
          >
            <ArrowLeft size={16} />
            <span>Back to listings</span>
          </Link>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left: Images & Specs */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery Section */}
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-100 custom-shadow group">
                <img
                  src={activeImage}
                  alt={car.title}
                  className="w-full h-full object-cover"
                />

                {/* Arrow Controls */}
                {carImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev === 0 ? carImages.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev === carImages.length - 1 ? 0 : prev + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Save Heart Button */}
                <button
                  onClick={handleFavoriteClick}
                  disabled={isLiking}
                  className={`absolute top-4 right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                    isFavorite
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                      : "bg-white/80 hover:bg-white text-slate-700 hover:text-red-500 shadow-sm"
                  }`}
                >
                  <Heart size={20} className={isFavorite ? "fill-current" : ""} />
                </button>
              </div>

              {/* Thumbnails list */}
              {carImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-thin">
                  {carImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative aspect-[4/3] w-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        idx === activeImageIndex ? "border-primary-600 scale-[1.03]" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications Cards Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Key Specifications</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {specs.map((spec, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-3.5 custom-shadow">
                    <div className="bg-primary-50 p-2.5 rounded-xl text-primary-600 shadow-sm shrink-0">
                      {spec.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{spec.label}</div>
                      <div className={`text-sm font-black text-slate-800 truncate ${spec.className || ""}`}>
                        {spec.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description details */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Seller Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {car.description || "No description details provided for this listing."}
              </p>
            </div>
          </div>

          {/* Right: Price & Seller Box */}
          <div className="space-y-6 lg:sticky lg:top-24">
            
            {/* Price Box */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow flex flex-col justify-between items-stretch gap-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Asking Price</span>
                <div className="text-3xl font-black text-slate-900 tracking-tight mt-1">{formattedPrice}</div>
              </div>
              
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3.5 py-2.5 rounded-xl text-slate-500 text-xs font-semibold">
                <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
                <span>Price verified under Rawan pricing guidance.</span>
              </div>
            </div>

            {/* Seller Card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4">
                Seller Information
              </h3>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary-100 text-primary-700 flex items-center justify-center rounded-2xl font-bold uppercase text-lg">
                  S
                </div>
                <div>
                  <div className="font-extrabold text-slate-900">Rawan Seller</div>
                  <div className="text-xs text-slate-400 font-semibold uppercase mt-0.5">Verified Account</div>
                </div>
              </div>

              <div className="space-y-3.5 text-slate-600 font-semibold text-sm">
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-slate-400" />
                  <a href="tel:+93791234567" className="hover:text-primary-600 transition-colors">
                    +93 79 123 4567
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-slate-400" />
                  <a href="mailto:seller@rawan.af" className="hover:text-primary-600 transition-colors truncate">
                    seller@rawan.af
                  </a>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href="tel:+93791234567"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Phone size={16} />
                  <span>Call Seller</span>
                </a>
                <a
                  href="https://wa.me/93791234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-3.5 rounded-xl transition-all hover:bg-slate-50 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function XIcon() {
  return (
    <svg className="w-8 h-8 stroke-current fill-none stroke-[2]" viewBox="0 0 24 24">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
