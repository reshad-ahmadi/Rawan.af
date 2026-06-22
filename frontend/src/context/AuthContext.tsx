"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { authService, User } from "../services/authService";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (name?: string, phone?: string) => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("rawan_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const profile = await authService.getProfile();
        setUser(profile);
      } catch (err) {
        console.error("Failed to load user profile:", err);
        // If profile fetch fails, clean local storage
        localStorage.removeItem("rawan_token");
        localStorage.removeItem("rawan_user_email");
        localStorage.removeItem("rawan_user_name");
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user: loggedInUser, token } = await authService.login(email, password);
      localStorage.setItem("rawan_token", token);
      localStorage.setItem("rawan_user_email", email);
      localStorage.setItem("rawan_user_name", loggedInUser.full_name);
      setUser(loggedInUser);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    setLoading(true);
    try {
      const { user: registeredUser, token } = await authService.register(name, email, password, phone);
      localStorage.setItem("rawan_token", token);
      localStorage.setItem("rawan_user_email", email);
      localStorage.setItem("rawan_user_name", name);
      setUser(registeredUser);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("rawan_token");
    localStorage.removeItem("rawan_user_email");
    localStorage.removeItem("rawan_user_name");
    setUser(null);
  };

  const updateProfile = async (name?: string, phone?: string) => {
    try {
      const updatedUser = await authService.updateProfile(name, phone);
      setUser(updatedUser);
      if (name) {
        localStorage.setItem("rawan_user_name", name);
      }
    } catch (error) {
      console.error("Failed to update profile context:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
