"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const [condition, setCondition] = useState("Used");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");

  const brands = ["Toyota", "Volkswagen", "Mercedes-Benz", "Ford", "Tesla", "BMW", "Lexus", "Hyundai"];
  const models: Record<string, string[]> = {
    "Toyota": ["Camry", "Corolla", "Land Cruiser", "Hilux"],
    "Volkswagen": ["T-Cross", "Golf", "Passat", "Tiguan"],
    "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "G-Class"],
    "Ford": ["Transit", "Mustang", "Explorer", "F-150"],
    "Tesla": ["Model S", "Model 3", "Model X", "Model Y"],
    "BMW": ["M5", "3 Series", "5 Series", "X5"],
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (model) params.set("model", model);
    if (price) params.set("max_price", price);
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto w-full max-w-6xl rounded-lg border border-slate-200 bg-white p-3"
    >
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <div>
          <select
            aria-label="Condition"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
          >
            <option value="Used">Used Cars</option>
            <option value="New">New Cars</option>
          </select>
        </div>

        <div>
          <select
            aria-label="Any Makes"
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel("");
            }}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            aria-label="Any Models"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            disabled={!brand}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none disabled:cursor-not-allowed disabled:text-slate-400"
          >
            <option value="">All Models</option>
            {brand && models[brand]?.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            aria-label="All Prices"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none"
          >
            <option value="">Any Price</option>
            <option value="15000">Up to $15,000</option>
            <option value="25000">Up to $25,000</option>
            <option value="40000">Up to $40,000</option>
            <option value="75000">Up to $75,000</option>
            <option value="100000">Up to $100,000</option>
            <option value="200000">Up to $200,000</option>
          </select>
        </div>

        <button
          type="submit"
          aria-label="Search cars"
          className="h-10 rounded-md bg-slate-900 px-5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Search
        </button>
      </div>
    </form>
  );
}
