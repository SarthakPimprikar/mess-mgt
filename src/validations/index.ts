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
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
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
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type CreateMessInput = z.infer<typeof createMessSchema>;
