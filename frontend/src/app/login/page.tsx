"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { Car, Mail, Lock, AlertCircle } from "lucide-react";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await login(email, password);
      router.push(redirect);
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Dynamic background lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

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
            <h2 className="text-xl font-extrabold text-white tracking-tight">Welcome Back</h2>
            <p className="text-slate-400 text-xs mt-1 font-semibold">Sign in to list vehicles and save favorites</p>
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
            {/* Email */}
            <div className="flex flex-col space-y-1.5">
              <label>Email Address</label>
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

            {/* Password */}
            <div className="flex flex-col space-y-1.5">
              <div className="flex items-center justify-between">
                <label>Password</label>
                <a href="#" className="text-[10px] font-bold text-primary-500 hover:text-primary-400 normal-case">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          {/* Redirect Register */}
          <div className="text-center pt-2">
            <span className="text-xs text-slate-400 font-medium">Don't have an account? </span>
            <Link
              href={redirect !== "/" ? `/register?redirect=${encodeURIComponent(redirect)}` : "/register"}
              className="text-xs text-primary-500 hover:text-primary-400 font-bold hover:underline"
            >
              Register Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
        <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
