import { Types, Document } from "mongoose";

// ─── User Types ────────────────────────────────────────────────────────────

export type UserRole = "superadmin" | "owner";

export interface IUser {
  name: string;
  phone: string;
  email?: string;
  password: string;
  role: UserRole;
  messId?: Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends IUser, Document {
  _id: Types.ObjectId;
}

// ─── Mess Types ────────────────────────────────────────────────────────────

export interface IMess {
  name: string;
  address: string;
  ownerId: Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMessDocument extends IMess, Document {
  _id: Types.ObjectId;
}

// ─── Auth Types ────────────────────────────────────────────────────────────

export interface JWTPayload {
  userId: string;
  role: UserRole;
  messId?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: Omit<IUser, "password">;
}

// ─── API Response Types ────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}
