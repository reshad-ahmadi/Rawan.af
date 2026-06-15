export interface PublicUser {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  is_admin: boolean;
  is_blocked: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface JwtPayload {
  id: number;
  email: string;
  is_admin: boolean;
}

export interface AuthResponse {
  token: string;
  user: PublicUser;
}
