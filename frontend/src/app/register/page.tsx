"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { Car, User, Mail, Phone, Lock, AlertCircle } from "lucide-react";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await register(fullName, email, password, phone || undefined);
      router.push(redirect);
    } catch (err: any) {
      console.error("Registration failed:", err);
      setError(err.message || "Registration failed. Please check details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        {/* Brand Header */}
        <div className="flex flex-col items-center space-y-4">
          <Link href="/" className="flex items-center space-x-2 text-3xl font-bold tracking-tight text-white">
            <div className="bg-primary-600 p-2 rounded-2xl text-white shadow-lg shadow-primary-600/30">
              <Car size={24} className="transform -scale-x-100" />
            </div>
            <span>
              Rawan<span className="text-primary-600 font-extrabold">.af</span>
            </span>
          </Link>
          <div className="text-center">
            <h2 className="text-xl font-extrabold text-white tracking-tight">Create an Account</h2>
            <p className="text-slate-400 text-xs mt-1 font-semibold">Join Afghanistan's leading vehicle marketplace</p>
          </div>
        </div>

        {/* Card */}
        <div className="glass-dark rounded-3xl p-8 border border-white/5 shadow-2xl space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl flex items-center space-x-2.5 text-xs font-semibold leading-relaxed">
              <AlertCircle className="shrink-0" size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 font-bold text-[10px] text-slate-400 uppercase tracking-wider">
            {/* Full Name */}
            <div className="flex flex-col space-y-1.5">
              <label>Full Name *</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Reshad Ahmadi"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 focus:border-primary-500 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none placeholder-slate-600 normal-case"
                  required
                />
                <User className="absolute left-3.5 top-3.5 text-slate-600" size={16} />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col space-y-1.5">
              <label>Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 focus:border-primary-500 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none placeholder-slate-600 normal-case"
                  required
                />
                <Mail className="absolute left-3.5 top-3.5 text-slate-600" size={16} />
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col space-y-1.5">
              <label>Phone Number (Optional)</label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="+93 79 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 focus:border-primary-500 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none placeholder-slate-600 normal-case"
                />
                <Phone className="absolute left-3.5 top-3.5 text-slate-600" size={16} />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1.5">
              <label>Password *</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 focus:border-primary-500 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none placeholder-slate-600 normal-case"
                  required
                />
                <Lock className="absolute left-3.5 top-3.5 text-slate-600" size={16} />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col space-y-1.5">
              <label>Confirm Password *</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 focus:border-primary-500 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-white focus:outline-none placeholder-slate-600 normal-case"
                  required
                />
                <Lock className="absolute left-3.5 top-3.5 text-slate-600" size={16} />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-md shadow-primary-600/10 hover:shadow-primary-600/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center space-x-2 pt-4"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Register</span>
              )}
            </button>
          </form>

          {/* Redirect Login */}
          <div className="text-center pt-2">
            <span className="text-xs text-slate-400 font-medium">Already have an account? </span>
            <Link
              href={redirect !== "/" ? `/login?redirect=${encodeURIComponent(redirect)}` : "/login"}
              className="text-xs text-primary-500 hover:text-primary-400 font-bold hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
        <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}
