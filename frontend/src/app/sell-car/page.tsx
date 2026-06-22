"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { carService } from "../../services/carService";
import { useAuth } from "../../context/AuthContext";
import { AFGHAN_PROVINCES, FUEL_TYPES, TRANSMISSION_TYPES } from "../../constants/afghanistan";
import { Upload, X, CheckCircle, AlertTriangle } from "lucide-react";

export default function SellCarPage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Form Fields State
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [price, setPrice] = useState("");
  const [mileage, setMileage] = useState("");
  const [fuelType, setFuelType] = useState("petrol");
  const [transmission, setTransmission] = useState("automatic");
  const [color, setColor] = useState("");
  const [location, setLocation] = useState("Kabul");
  const [description, setDescription] = useState("");

  // Upload Images State
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successCarId, setSuccessCarId] = useState<number | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      const totalImages = images.length + filesArr.length;
      
      if (totalImages > 8) {
        setError("You can only upload up to 8 images.");
        return;
      }
      
      const nextImages = [...images, ...filesArr];
      setImages(nextImages);

      const nextPreviews = filesArr.map(file => URL.createObjectURL(file));
      setImagePreviews([...imagePreviews, ...nextPreviews]);
      setError(null);
    }
  };

  const removeImage = (idx: number) => {
    const nextImages = images.filter((_, i) => i !== idx);
    setImages(nextImages);
    
    URL.revokeObjectURL(imagePreviews[idx]);
    const nextPreviews = imagePreviews.filter((_, i) => i !== idx);
    setImagePreviews(nextPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !brand || !model || !price || !mileage || !color) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setUploadProgress(true);
      setError(null);

      // Create car listing
      const car = await carService.create({
        title,
        brand,
        model,
        year: Number(year),
        price: price, // String representation
        currency: "USD",
        mileage: Number(mileage),
        fuel_type: fuelType,
        transmission,
        color,
        description,
        location,
      });

      // Upload images if any
      if (images.length > 0) {
        await carService.uploadImages(car.id, images);
      }

      setSuccessCarId(car.id);
    } catch (err: any) {
      console.error("Failed to create listing:", err);
      setError(err.message || "An error occurred while creating the listing. Please try again.");
    } finally {
      setUploadProgress(false);
    }
  };

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login?redirect=/sell-car");
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col justify-between">
        <Navbar />
        <div className="flex items-center justify-center p-20 flex-1">
          <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (successCarId) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col justify-between">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6 flex-1 flex flex-col justify-center">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
            <CheckCircle size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Listing Created!</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Your car listing has been successfully published. Buyers can now view details, photos, and contact you directly.
          </p>
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => router.push(`/cars/${successCarId}`)}
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer text-sm"
            >
              View Listing
            </button>
            <button
              onClick={() => router.push("/profile")}
              className="flex-1 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-3.5 rounded-xl transition-all cursor-pointer text-sm"
            >
              My Dashboard
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-10 flex-1 w-full space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Sell Your Car</h1>
          <p className="text-slate-400 text-sm font-medium mt-1">
            Fill out the details below to list your vehicle on Rawan.af
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center space-x-3 text-sm">
            <AlertTriangle className="shrink-0" size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General Specs Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4">
              Vehicle Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-bold text-xs text-slate-400 uppercase tracking-wider">
              {/* Title */}
              <div className="flex flex-col space-y-1.5 md:col-span-2">
                <label>Listing Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Toyota Camry 2023 New"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Brand */}
              <div className="flex flex-col space-y-1.5">
                <label>Brand / Make *</label>
                <input
                  type="text"
                  placeholder="e.g. Toyota"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Model */}
              <div className="flex flex-col space-y-1.5">
                <label>Model *</label>
                <input
                  type="text"
                  placeholder="e.g. Camry"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Price */}
              <div className="flex flex-col space-y-1.5">
                <label>Price ($ USD) *</label>
                <input
                  type="number"
                  placeholder="e.g. 40000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Mileage */}
              <div className="flex flex-col space-y-1.5">
                <label>Mileage (Miles) *</label>
                <input
                  type="number"
                  placeholder="e.g. 15000"
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Year */}
              <div className="flex flex-col space-y-1.5">
                <label>Year *</label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Color */}
              <div className="flex flex-col space-y-1.5">
                <label>Color *</label>
                <input
                  type="text"
                  placeholder="e.g. White"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case"
                  required
                />
              </div>

              {/* Fuel Type */}
              <div className="flex flex-col space-y-1.5">
                <label>Fuel Type</label>
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 capitalize"
                >
                  {FUEL_TYPES.map(f => (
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
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 capitalize"
                >
                  {TRANSMISSION_TYPES.map(t => (
                    <option key={t} value={t}>{t.replace("-", " ")}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="flex flex-col space-y-1.5">
                <label>Location (Province)</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 focus:outline-none focus:border-primary-500"
                >
                  {AFGHAN_PROVINCES.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Description Details Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4">
              Detailed Description
            </h3>
            <div className="flex flex-col space-y-1.5 font-bold text-xs text-slate-400 uppercase tracking-wider">
              <label>Description Details</label>
              <textarea
                rows={5}
                placeholder="Describe your car's condition, upgrades, history, servicing details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 focus:outline-none focus:border-primary-500 normal-case resize-none"
              ></textarea>
            </div>
          </div>

          {/* Images Upload Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4">
              Upload Images
            </h3>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 hover:border-primary-300 transition-colors relative cursor-pointer group">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center space-y-3">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-slate-400 group-hover:text-primary-600 transition-colors">
                  <Upload size={24} />
                </div>
                <div className="text-sm font-bold text-slate-700">Click to upload or drag & drop</div>
                <div className="text-xs text-slate-400 font-medium">Upload up to 8 images. Only .jpg, .png formats.</div>
              </div>
            </div>

            {/* Previews Row */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                {imagePreviews.map((preview, idx) => (
                  <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-100 bg-slate-100 group">
                    <img src={preview} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={uploadProgress}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-10 rounded-2xl shadow-lg shadow-primary-600/10 hover:shadow-primary-600/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center space-x-2"
            >
              {uploadProgress ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Listing...</span>
                </>
              ) : (
                <span>Publish Listing</span>
              )}
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
