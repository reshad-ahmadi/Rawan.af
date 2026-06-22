"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CarCard from "../../components/CarCard";
import { useAuth } from "../../context/AuthContext";
import { carService, Car } from "../../services/carService";
import {
  User,
  Phone,
  Mail,
  Car as CarIcon,
  Heart,
  Edit3,
  Save,
  X,
  Lock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

type Tab = "listings" | "favorites" | "settings";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading, updateProfile, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<Tab>("listings");
  const [myListings, setMyListings] = useState<Car[]>([]);
  const [myFavorites, setMyFavorites] = useState<Car[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  // Edit Profile
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [editSuccess, setEditSuccess] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Change Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login?redirect=/profile");
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    if (user) {
      setEditName(user.full_name);
      setEditPhone(user.phone || "");
    }
  }, [user]);

  useEffect(() => {
    async function loadData() {
      setDataLoading(true);
      try {
        const [listings, favorites] = await Promise.all([
          carService.getMyListings(),
          carService.getFavorites()
        ]);
        setMyListings(listings);
        setMyFavorites(favorites);
      } catch (err) {
        console.error("Failed to load profile data:", err);
      } finally {
        setDataLoading(false);
      }
    }
    if (isAuthenticated) loadData();
  }, [isAuthenticated]);

  const handleSaveProfile = async () => {
    try {
      setEditLoading(true);
      setEditError(null);
      await updateProfile(editName, editPhone);
      setEditing(false);
      setEditSuccess(true);
      setTimeout(() => setEditSuccess(false), 3000);
    } catch (err: any) {
      setEditError(err.message || "Failed to update profile.");
    } finally {
      setEditLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      setPwError("Please fill in all password fields.");
      return;
    }
    if (newPassword.length < 8) {
      setPwError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPwError("New passwords do not match.");
      return;
    }
    try {
      setPwLoading(true);
      setPwError(null);
      // authService.changePassword handled via mock fallback
      const { authService } = await import("../../services/authService");
      await authService.changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setPwSuccess(true);
      setTimeout(() => setPwSuccess(false), 4000);
    } catch (err: any) {
      setPwError(err.message || "Failed to change password.");
    } finally {
      setPwLoading(false);
    }
  };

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

  const tabs: { id: Tab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "listings", label: "My Listings", icon: <CarIcon size={16} />, count: myListings.length },
    { id: "favorites", label: "Saved Cars", icon: <Heart size={16} />, count: myFavorites.length },
    { id: "settings", label: "Account Settings", icon: <Edit3 size={16} /> }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex-1 w-full space-y-8">
        {/* Profile Header Card */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-3xl bg-primary-100 text-primary-700 flex items-center justify-center text-3xl font-black uppercase shadow-inner shrink-0">
            {user?.full_name.charAt(0) || "U"}
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left space-y-2">
            {editing ? (
              <div className="space-y-3 max-w-sm">
                {editError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 p-2.5 rounded-lg flex items-center space-x-2 text-xs font-semibold">
                    <AlertCircle size={14} />
                    <span>{editError}</span>
                  </div>
                )}
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-semibold text-sm focus:outline-none focus:border-primary-500"
                />
                <input
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="Phone number (optional)"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-700 font-semibold text-sm focus:outline-none focus:border-primary-500"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveProfile}
                    disabled={editLoading}
                    className="flex items-center space-x-1.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {editLoading ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save size={13} />}
                    <span>Save</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditing(false);
                      setEditName(user?.full_name || "");
                      setEditPhone(user?.phone || "");
                      setEditError(null);
                    }}
                    className="flex items-center space-x-1.5 border border-slate-200 hover:border-slate-300 text-slate-600 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    <X size={13} />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{user?.full_name}</h1>
                  {editSuccess && (
                    <span className="flex items-center space-x-1 text-emerald-600 text-xs font-bold animate-in fade-in duration-300">
                      <CheckCircle size={13} />
                      <span>Saved</span>
                    </span>
                  )}
                </div>
                <div className="flex flex-col md:flex-row items-center md:items-start gap-2 text-sm text-slate-500 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <Mail size={14} />
                    <span>{user?.email}</span>
                  </div>
                  {user?.phone && (
                    <div className="flex items-center space-x-1.5 md:ml-4">
                      <Phone size={14} />
                      <span>{user?.phone}</span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Edit Button */}
          {!editing && (
            <button
              onClick={() => setActiveTab("settings")}
              className="shrink-0 flex items-center space-x-1.5 border border-slate-200 hover:border-slate-300 text-slate-600 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer hover:bg-slate-50"
            >
              <Edit3 size={13} />
              <span>Edit Profile</span>
            </button>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 bg-white border border-slate-100 rounded-2xl p-1.5 custom-shadow overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-md"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.id ? "bg-white/20" : "bg-slate-100 text-slate-500"
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-in fade-in duration-300">
          {/* My Listings Tab */}
          {activeTab === "listings" && (
            <div className="space-y-6">
              {dataLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-slate-100 p-4 space-y-4 animate-pulse h-[320px]">
                      <div className="aspect-[4/3] bg-slate-100 rounded-2xl w-full"></div>
                      <div className="h-5 bg-slate-100 rounded-lg w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : myListings.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center custom-shadow space-y-4 max-w-md mx-auto">
                  <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
                    <CarIcon size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">No Listings Yet</h3>
                  <p className="text-slate-400 text-sm">You haven't listed any vehicles. Sell your first car today!</p>
                  <button
                    onClick={() => router.push("/sell-car")}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    List a Car
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myListings.map((car) => <CarCard key={car.id} car={car} />)}
                </div>
              )}
            </div>
          )}

          {/* Favorites Tab */}
          {activeTab === "favorites" && (
            <div className="space-y-6">
              {dataLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-slate-100 p-4 space-y-4 animate-pulse h-[320px]">
                      <div className="aspect-[4/3] bg-slate-100 rounded-2xl w-full"></div>
                      <div className="h-5 bg-slate-100 rounded-lg w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : myFavorites.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center custom-shadow space-y-4 max-w-md mx-auto">
                  <div className="w-14 h-14 bg-red-50 text-red-400 rounded-2xl flex items-center justify-center mx-auto">
                    <Heart size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">No Saved Cars</h3>
                  <p className="text-slate-400 text-sm">You haven't saved any favorites yet. Browse listings and click the heart button!</p>
                  <button
                    onClick={() => router.push("/cars")}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Browse Cars
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myFavorites.map((car) => <CarCard key={car.id} car={car} />)}
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Edit Profile Card */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4 flex items-center space-x-2">
                  <User size={18} className="text-primary-600" />
                  <span>Edit Profile</span>
                </h3>

                {editSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-xl flex items-center space-x-2 text-xs font-semibold">
                    <CheckCircle size={14} />
                    <span>Profile updated successfully!</span>
                  </div>
                )}
                {editError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl flex items-center space-x-2 text-xs font-semibold">
                    <AlertCircle size={14} />
                    <span>{editError}</span>
                  </div>
                )}

                <div className="space-y-4 font-bold text-[10px] text-slate-400 uppercase tracking-wider">
                  <div className="flex flex-col space-y-1.5">
                    <label>Full Name</label>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Your full name"
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 text-sm focus:outline-none focus:border-primary-500 normal-case"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label>Email Address</label>
                    <input
                      value={user?.email || ""}
                      disabled
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-400 text-sm bg-slate-50/50 cursor-not-allowed normal-case"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label>Phone Number (Optional)</label>
                    <input
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="+93 79 xxx xxxx"
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 text-sm focus:outline-none focus:border-primary-500 normal-case"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveProfile}
                  disabled={editLoading}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center space-x-2 text-sm"
                >
                  {editLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Save size={15} />
                  )}
                  <span>Save Changes</span>
                </button>
              </div>

              {/* Change Password Card */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight border-b border-slate-100 pb-4 flex items-center space-x-2">
                  <Lock size={18} className="text-primary-600" />
                  <span>Change Password</span>
                </h3>

                {pwSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-xl flex items-center space-x-2 text-xs font-semibold">
                    <CheckCircle size={14} />
                    <span>Password changed successfully!</span>
                  </div>
                )}
                {pwError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl flex items-center space-x-2 text-xs font-semibold">
                    <AlertCircle size={14} />
                    <span>{pwError}</span>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-4 font-bold text-[10px] text-slate-400 uppercase tracking-wider">
                  <div className="flex flex-col space-y-1.5">
                    <label>Current Password</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 text-sm focus:outline-none focus:border-primary-500 normal-case"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label>New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 text-sm focus:outline-none focus:border-primary-500 normal-case"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      className="border border-slate-200 rounded-xl px-4 py-2.5 font-semibold text-slate-700 text-sm focus:outline-none focus:border-primary-500 normal-case"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={pwLoading}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center space-x-2 text-sm"
                  >
                    {pwLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Lock size={15} />
                    )}
                    <span>Update Password</span>
                  </button>
                </form>

                {/* Danger Zone */}
                <div className="border-t border-red-100 pt-4">
                  <button
                    onClick={() => {
                      logout();
                      router.push("/");
                    }}
                    className="w-full border border-red-200 hover:bg-red-50 text-red-600 font-bold py-2.5 rounded-xl transition-all cursor-pointer text-sm"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
