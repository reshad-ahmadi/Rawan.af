"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Gauge, Fuel, Milestone, ArrowUpRight, MapPin } from "lucide-react";
import { Car, carService } from "../services/carService";
import { UPLOADS_URL } from "../services/api";

interface CarCardProps {
  car: Car;
  onFavoriteToggle?: (carId: number, isFav: boolean) => void;
}

export default function CarCard({ car, onFavoriteToggle }: CarCardProps) {
  const [isFavorite, setIsFavorite] = useState(car.is_favorite || false);
  const [isLiking, setIsLiking] = useState(false);

  // Format price
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: car.currency === "AFN" ? "AFN" : "USD",
    maximumFractionDigits: 0
  }).format(parseFloat(car.price));

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiking) return;

    setIsLiking(true);
    const nextState = !isFavorite;
    setIsFavorite(nextState);

    try {
      if (nextState) {
        await carService.addFavorite(car.id);
      } else {
        await carService.removeFavorite(car.id);
      }
      if (onFavoriteToggle) {
        onFavoriteToggle(car.id, nextState);
      }
    } catch (err) {
      console.error("Failed to toggle favorite:", err);
      // Rollback on failure
      setIsFavorite(!nextState);
    } finally {
      setIsLiking(false);
    }
  };

  // Get display image (first uploaded image, or default fallback)
  const displayImage = car.images && car.images.length > 0 
    ? car.images[0].image_url.startsWith("/uploads") 
      ? `${UPLOADS_URL}${car.images[0].image_url}` 
      : car.images[0].image_url
    : "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_28px_65px_rgba(15,23,42,0.12)]">
      {/* Thumbnail Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={displayImage}
          alt={car.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute left-4 top-4 z-10">
          <span className="rounded-full bg-emerald-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
            Great Price
          </span>
        </div>

        {/* Heart/Like Button */}
        <button
          onClick={handleFavoriteClick}
          disabled={isLiking}
          className={`absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all ${
            isFavorite 
              ? "bg-red-500 text-white shadow-md shadow-red-500/20" 
              : "bg-white/80 hover:bg-white text-slate-700 hover:text-red-500 shadow-sm"
          }`}
        >
          <Heart size={16} className={isFavorite ? "fill-current" : ""} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
        <div>
          {/* Title */}
          <Link href={`/cars/${car.id}`} className="hover:text-primary-600 transition-colors">
            <h4 className="text-lg font-extrabold text-slate-900 tracking-tight line-clamp-1">
              {car.title}
            </h4>
          </Link>

          {/* Subtitle / Model details */}
          <p className="mt-1.5 line-clamp-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            {car.brand} &bull; {car.model} &bull; {car.year}
          </p>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {car.description || `${car.title} in pristine condition located in ${car.location}.`}
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
            <MapPin size={12} />
            {car.location}
          </div>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-3 gap-2 border-y border-slate-100 py-3 text-[11px] font-semibold text-slate-500">
          <div className="flex items-center justify-center space-x-1.5">
            <Gauge size={14} className="text-slate-400" />
            <span className="truncate">{car.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center justify-center space-x-1.5 border-x border-slate-100 px-1">
            <Fuel size={14} className="text-slate-400" />
            <span className="truncate capitalize">{car.fuel_type}</span>
          </div>
          <div className="flex items-center justify-center space-x-1.5">
            <Milestone size={14} className="text-slate-400" />
            <span className="truncate capitalize">{car.transmission.replace("-", " ")}</span>
          </div>
        </div>

        {/* Footer Row */}
        <div className="flex items-center justify-between pt-1.5">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Price</span>
            <span className="text-xl font-black tracking-tight text-slate-900">
              {formattedPrice}
            </span>
          </div>
          <Link
            href={`/cars/${car.id}`}
            className="group/link inline-flex items-center gap-1 rounded-xl border border-primary-100 bg-primary-50 px-3 py-2 text-xs font-bold tracking-tight text-primary-700 transition-colors hover:border-primary-200 hover:bg-primary-100"
          >
            <span>View Details</span>
            <ArrowUpRight size={16} className="transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
