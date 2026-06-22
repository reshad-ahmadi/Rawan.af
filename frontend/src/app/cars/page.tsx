"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CarCard from "../../components/CarCard";
import { carService, Car, CarFilters } from "../../services/carService";
import { AFGHAN_PROVINCES, FUEL_TYPES, TRANSMISSION_TYPES } from "../../constants/afghanistan";
import { Filter, SlidersHorizontal, Search, RotateCcw, X, ChevronLeft, ChevronRight } from "lucide-react";

function CarsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Filters State
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [brand, setBrand] = useState(searchParams.get("brand") || "");
  const [model, setModel] = useState(searchParams.get("model") || "");
  const [fuelType, setFuelType] = useState(searchParams.get("fuel_type") || "");
  const [transmission, setTransmission] = useState(searchParams.get("transmission") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("min_price") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max_price") || "");
  const [year, setYear] = useState(searchParams.get("year") || "");

  // Pagination & Loading
  const [cars, setCars] = useState<Car[]>([]);
  const [page, setPage] = useState(parseInt(searchParams.get("page") || "1"));
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Cascading Models list
  const modelsMap: Record<string, string[]> = {
    "Toyota": ["Camry", "Corolla", "Land Cruiser", "Hilux"],
    "Volkswagen": ["T-Cross", "Golf", "Passat", "Tiguan"],
    "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "G-Class"],
    "Ford": ["Transit", "Mustang", "Explorer", "F-150"],
    "Tesla": ["Model S", "Model 3", "Model X", "Model Y"],
    "BMW": ["M5", "3 Series", "5 Series", "X5"],
  };

  useEffect(() => {
    async function loadCars() {
      setLoading(true);
      const filters: CarFilters = {
        page,
        limit: 9,
      };

      if (search) filters.search = search;
      if (brand) filters.brand = brand;
      if (model) filters.model = model;
      if (fuelType) filters.fuel_type = fuelType;
      if (transmission) filters.transmission = transmission;
      if (location) filters.location = location;
      if (minPrice) filters.min_price = parseFloat(minPrice);
      if (maxPrice) filters.max_price = parseFloat(maxPrice);
      if (year) filters.year = parseInt(year);

      try {
        const response = await carService.list(filters);
        setCars(response.data);
        setTotalPages(response.meta.totalPages);
        setTotalCount(response.meta.total);
      } catch (err) {
        console.error("Failed to load cars list:", err);
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, [searchParams, page]);

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (brand) params.set("brand", brand);
    if (model) params.set("model", model);
    if (fuelType) params.set("fuel_type", fuelType);
    if (transmission) params.set("transmission", transmission);
    if (location) params.set("location", location);
    if (minPrice) params.set("min_price", minPrice);
    if (maxPrice) params.set("max_price", maxPrice);
    if (year) params.set("year", year);
    params.set("page", "1"); // reset to page 1 on search change
    
    setPage(1);
    router.push(`/cars?${params.toString()}`);
    setMobileFiltersOpen(false);
  };

  const clearFilters = () => {
    setSearch("");
    setBrand("");
    setModel("");
    setFuelType("");
    setTransmission("");
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setYear("");
    setPage(1);
    router.push("/cars");
    setMobileFiltersOpen(false);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`/cars?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex-1 w-full space-y-6">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Browse Cars</h1>
            <p className="text-slate-400 text-sm font-medium tracking-wide uppercase mt-1">
              {totalCount} available cars matching
            </p>
          </div>

          {/* Search bar & filter toggle */}
          <div className="flex items-center gap-2 max-w-md w-full">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search brand, model, title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyFilters()}
                className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 font-semibold"
              />
              <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
            </div>
            <button
              onClick={applyFilters}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-primary-600/10 active:scale-95 cursor-pointer"
            >
              Search
            </button>
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="md:hidden border border-slate-200 hover:border-slate-300 bg-white p-2.5 rounded-xl text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        {/* Filters and Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden md:block bg-white border border-slate-100 rounded-3xl p-6 custom-shadow space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-base uppercase tracking-wider">
                <Filter size={18} className="text-primary-600" />
                <span>Filters</span>
              </div>
              <button
                onClick={clearFilters}
                className="text-slate-400 hover:text-slate-600 font-semibold text-xs flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 text-xs font-bold text-slate-400 tracking-wider uppercase">
              {/* Brand */}
              <div className="flex flex-col space-y-1.5">
                <label>Brand</label>
                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setModel("");
                  }}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                >
                  <option value="">All Brands</option>
                  {Object.keys(modelsMap).map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div className="flex flex-col space-y-1.5">
                <label>Model</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  disabled={!brand}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 disabled:opacity-50"
                >
                  <option value="">All Models</option>
                  {brand && modelsMap[brand]?.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Price Ranges */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col space-y-1.5">
                  <label>Min Price ($)</label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="0"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label>Max Price ($)</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              {/* Year */}
              <div className="flex flex-col space-y-1.5">
                <label>Year</label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="e.g. 2023"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                />
              </div>

              {/* Fuel Type */}
              <div className="flex flex-col space-y-1.5">
                <label>Fuel Type</label>
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 capitalize"
                >
                  <option value="">All Fuel Types</option>
                  {FUEL_TYPES.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Transmission */}
              <div className="flex flex-col space-y-1.5">
                <label>Transmission</label>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 capitalize"
                >
                  <option value="">All Transmissions</option>
                  {TRANSMISSION_TYPES.map((t) => (
                    <option key={t} value={t}>{t.replace("-", " ")}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="flex flex-col space-y-1.5">
                <label>Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                >
                  <option value="">All Locations</option>
                  {AFGHAN_PROVINCES.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={applyFilters}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-2xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
            >
              Apply Filters
            </button>
          </aside>

          {/* Cars Grid */}
          <div className="md:col-span-3 space-y-8">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-3xl border border-slate-100 p-4 space-y-4 animate-pulse h-[360px]">
                    <div className="aspect-[4/3] bg-slate-100 rounded-2xl w-full"></div>
                    <div className="h-5 bg-slate-100 rounded-lg w-2/3"></div>
                    <div className="h-10 bg-slate-100 rounded-xl w-full"></div>
                  </div>
                ))}
              </div>
            ) : cars.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center custom-shadow max-w-xl mx-auto space-y-4">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Search size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No Cars Found</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto">
                  We couldn't find any vehicles matching your filter criteria. Try resetting filters or broadening your search terms.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 pt-6">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-slate-400 disabled:opacity-40 disabled:hover:border-slate-200 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                {[...Array(totalPages)].map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => handlePageChange(pNum)}
                      className={`w-10 h-10 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                        page === pNum
                          ? "bg-primary-600 text-white shadow-md shadow-primary-600/10"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-slate-400 disabled:opacity-40 disabled:hover:border-slate-200 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filters Drawer Overlay */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto p-6 flex flex-col justify-between animate-in slide-in-from-right duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-base uppercase tracking-wider">
                  <Filter size={18} className="text-primary-600" />
                  <span>Filters</span>
                </div>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Fields */}
              <div className="space-y-4 text-xs font-bold text-slate-400 tracking-wider uppercase">
                <div className="flex flex-col space-y-1.5">
                  <label>Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => {
                      setBrand(e.target.value);
                      setModel("");
                    }}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none"
                  >
                    <option value="">All Brands</option>
                    {Object.keys(modelsMap).map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label>Model</label>
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    disabled={!brand}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none disabled:opacity-50"
                  >
                    <option value="">All Models</option>
                    {brand && modelsMap[brand]?.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col space-y-1.5">
                    <label>Min Price ($)</label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="0"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label>Max Price ($)</label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label>Year</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="e.g. 2023"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label>Fuel Type</label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none capitalize"
                  >
                    <option value="">All Fuel Types</option>
                    {FUEL_TYPES.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label>Transmission</label>
                  <select
                    value={transmission}
                    onChange={(e) => setTransmission(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none capitalize"
                  >
                    <option value="">All Transmissions</option>
                    {TRANSMISSION_TYPES.map((t) => (
                      <option key={t} value={t}>{t.replace("-", " ")}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label>Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-700 focus:outline-none"
                  >
                    <option value="">All Locations</option>
                    {AFGHAN_PROVINCES.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-slate-100">
              <button
                onClick={clearFilters}
                className="flex-1 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-all cursor-pointer text-center text-sm"
              >
                Reset
              </button>
              <button
                onClick={applyFilters}
                className="flex-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl shadow-md transition-all cursor-pointer text-center text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-bg-primary flex flex-col justify-between">
        <Navbar />
        <div className="flex items-center justify-center p-20 flex-1">
          <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    }>
      <CarsContent />
    </Suspense>
  );
}
