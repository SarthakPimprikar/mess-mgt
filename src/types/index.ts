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

// ─── Member Types ──────────────────────────────────────────────────────────

export type PaymentType = "monthly" | "weekly" | "daily" | "oneTime";
export type MealPackage = "lunch" | "dinner" | "both";

export interface IMember {
  name: string;
  phone: string;
  roomNumber?: string;
  planType?: string; // Legacy
  monthlyFee?: number; // Legacy
  paymentType: PaymentType;
  mealPackage: MealPackage;
  feeAmount: number;
  joiningDate: Date;
  notes?: string;
  photo?: string;
  messId: Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMemberDocument extends IMember, Document {
  _id: Types.ObjectId;
}

// ─── Attendance Types ──────────────────────────────────────────────────────

export type MealType = "lunch" | "dinner";

export interface IAttendance {
  memberId: Types.ObjectId;
  messId: Types.ObjectId;
  date: string; // Storing as YYYY-MM-DD to avoid timezone issues
  mealType: MealType;
  present: boolean;
  markedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAttendanceDocument extends IAttendance, Document {
  _id: Types.ObjectId;
}

// ─── Payment Types ─────────────────────────────────────────────────────────

export type PaymentMethod = "cash" | "upi" | "bank";

export interface IPayment {
  memberId: Types.ObjectId;
  messId: Types.ObjectId;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate: Date;
  notes?: string;
  receivedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaymentDocument extends IPayment, Document {
  _id: Types.ObjectId;
}

// ─── Extra Meal Types ──────────────────────────────────────────────────────

export interface IExtraMeal {
  messId: Types.ObjectId;
  date: Date;
  mealType: MealType;
  quantity: number;
  amount: number;
  paymentMethod: PaymentMethod;
  notes?: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExtraMealDocument extends IExtraMeal, Document {
  _id: Types.ObjectId;
}

// ─── Menu Types ────────────────────────────────────────────────────────────

export interface IMenu {
  messId: Types.ObjectId;
  date: Date;
  lunchItems: string[];
  dinnerItems: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IMenuDocument extends IMenu, Document {
  _id: Types.ObjectId;
}






