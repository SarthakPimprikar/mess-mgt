import { z } from "zod";

// ─── Shared Enums ──────────────────────────────────────────────────────────

export const UserRole = z.enum(["superadmin", "owner"]);
export type UserRole = z.infer<typeof UserRole>;

// ─── User Schema ───────────────────────────────────────────────────────────

export const userSchemaZod = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password must be at most 128 characters"),
  role: UserRole.default("owner"),
  messId: z.string().optional(),
  isActive: z.boolean().default(true),
});

export type UserInput = z.infer<typeof userSchemaZod>;

// ─── Mess Schema ───────────────────────────────────────────────────────────

export const messSchemaZod = z.object({
  name: z
    .string()
    .min(2, "Mess name must be at least 2 characters")
    .max(200, "Mess name must be at most 200 characters")
    .trim(),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address must be at most 500 characters")
    .trim(),
  ownerId: z.string(),
  isActive: z.boolean().default(true),
});

export type MessInput = z.infer<typeof messSchemaZod>;

// ─── Auth Schemas ──────────────────────────────────────────────────────────

export const loginSchema = z.object({
  phone: z
    .string()
    .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = userSchemaZod
  .pick({
    name: true,
    phone: true,
    email: true,
    password: true,
  })
  .extend({
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

// ─── Superadmin Schemas ────────────────────────────────────────────────────

export const createMessSchema = z.object({
  messName: z
    .string()
    .min(2, "Mess name must be at least 2 characters")
    .max(200, "Mess name must be at most 200 characters")
    .trim(),
  address: z
    .string()
    .max(500, "Address must be at most 500 characters")
    .optional()
    .or(z.literal("")),
  ownerName: z
    .string()
    .min(2, "Owner name must be at least 2 characters")
    .max(100, "Owner name must be at most 100 characters")
    .trim(),
  phone: z
    .string()
    .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type CreateMessInput = z.infer<typeof createMessSchema>;

// ─── Owner (Member) Schemas ────────────────────────────────────────────────

export const PaymentTypeEnum = z.enum(["monthly", "weekly", "daily", "oneTime"]);
export const MealPackageEnum = z.enum(["lunch", "dinner", "both"]);

export const memberSchemaZod = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  phone: z
    .string()
    .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  roomNumber: z
    .string()
    .max(20, "Room number must be at most 20 characters")
    .optional()
    .or(z.literal("")),
  paymentType: PaymentTypeEnum,
  mealPackage: MealPackageEnum,
  feeAmount: z
    .coerce
    .number()
    .min(0, "Fee cannot be negative"),
  joiningDate: z.coerce.date(),
  notes: z
    .string()
    .max(500, "Notes must be at most 500 characters")
    .optional()
    .or(z.literal("")),
  isActive: z.boolean().default(true),
});

export type MemberInput = z.infer<typeof memberSchemaZod>;

// ─── Attendance Schemas ──────────────────────────────────────────────────

export const saveAttendanceSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format, use YYYY-MM-DD"),
  mealType: z.enum(["lunch", "dinner"]),
  records: z.array(
    z.object({
      memberId: z.string().min(1, "Member ID is required"),
      present: z.boolean(),
    })
  ),
});

export type SaveAttendanceInput = z.infer<typeof saveAttendanceSchema>;

// ─── Payment Schemas ─────────────────────────────────────────────────────

export const receivePaymentSchema = z.object({
  memberId: z.string().min(1, "Member ID is required"),
  amount: z.coerce.number().min(1, "Amount must be at least 1"),
  paymentMethod: z.enum(["cash", "upi", "bank"]),
  notes: z.string().max(200, "Notes must be at most 200 characters").optional().or(z.literal("")),
});

export type ReceivePaymentInput = z.infer<typeof receivePaymentSchema>;

// ─── Extra Meal Schemas ──────────────────────────────────────────────────

export const extraMealSchema = z.object({
  date: z.coerce.date(),
  mealType: z.enum(["lunch", "dinner"]),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  amount: z.coerce.number().min(0, "Amount cannot be negative"),
  paymentMethod: z.enum(["cash", "upi", "bank"]),
  notes: z.string().max(200, "Notes must be at most 200 characters").optional().or(z.literal("")),
});

export type ExtraMealInput = z.infer<typeof extraMealSchema>;

// ─── Menu Schemas ────────────────────────────────────────────────────────

export const menuSchema = z.object({
  lunchItems: z.array(z.string()).default([]),
  dinnerItems: z.array(z.string()).default([]),
});

export type MenuInput = z.infer<typeof menuSchema>;
