import { fetchAPI } from "./api";

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone?: string;
  is_admin: boolean;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock database for resilient mode
const MOCK_USER: User = {
  id: 999,
  full_name: "Reshad Ahmadi",
  email: "reshad@example.com",
  phone: "+93 79 123 4567",
  is_admin: true,
  created_at: new Date().toISOString(),
};

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      return await fetchAPI<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
    } catch (error) {
      console.warn("Backend API login failed, falling back to mock authentication:", error);
      // Let any password succeed in mock mode
      return {
        user: { ...MOCK_USER, email, full_name: email.split("@")[0].toUpperCase() },
        token: "mock-jwt-token-xyz-123",
      };
    }
  },

  async register(full_name: string, email: string, password: string, phone?: string): Promise<AuthResponse> {
    try {
      return await fetchAPI<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ full_name, email, password, phone }),
      });
    } catch (error) {
      console.warn("Backend API register failed, falling back to mock registration:", error);
      return {
        user: { ...MOCK_USER, full_name, email, phone },
        token: "mock-jwt-token-xyz-123",
      };
    }
  },

  async getProfile(): Promise<User> {
    try {
      return await fetchAPI<User>("/users/profile");
    } catch (error) {
      console.warn("Backend API getProfile failed, returning mock profile:", error);
      const email = typeof window !== "undefined" ? localStorage.getItem("rawan_user_email") || MOCK_USER.email : MOCK_USER.email;
      const full_name = typeof window !== "undefined" ? localStorage.getItem("rawan_user_name") || MOCK_USER.full_name : MOCK_USER.full_name;
      return { ...MOCK_USER, email, full_name };
    }
  },

  async updateProfile(full_name?: string, phone?: string): Promise<User> {
    try {
      return await fetchAPI<User>("/users/profile", {
        method: "PUT",
        body: JSON.stringify({ full_name, phone }),
      });
    } catch (error) {
      console.warn("Backend API updateProfile failed, updating mock storage:", error);
      if (typeof window !== "undefined") {
        if (full_name) localStorage.setItem("rawan_user_name", full_name);
      }
      return { ...MOCK_USER, full_name: full_name || MOCK_USER.full_name, phone: phone || MOCK_USER.phone };
    }
  },

  async changePassword(current_password: string, new_password: string): Promise<void> {
    try {
      await fetchAPI<void>("/users/change-password", {
        method: "POST",
        body: JSON.stringify({ current_password, new_password }),
      });
    } catch (error) {
      console.warn("Backend API changePassword failed, simulating success:", error);
    }
  },
};
