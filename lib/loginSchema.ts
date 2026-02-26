// ============================================
// 📚 WHAT IS ZOD?
// ============================================
// Zod is a validation library for JavaScript/TypeScript
// It helps us check if user input is correct BEFORE we use it
//
// 🤔 WHY USE ZOD?
// - Users can type ANYTHING in a form (even bad/dangerous data)
// - We need to validate (check) the data before saving it
// - Zod makes validation easy with simple, readable code
// - It works on both client (browser) AND server
//
// 📦 Install Zod: npm install zod
// ============================================

// Import the 'z' object from Zod library
// 'z' contains all the validation methods we need
import { z } from "zod";

// Create a validation schema (a set of rules) for login
// z.object() means we're validating an object with specific fields
export const loginSchema = z.object({
  // EMAIL VALIDATION:
  // z.string() = must be a string (text)
  // .email() = must be a valid email format (has @ and domain)
  email: z.string().email("Invalid email address"),

  // PASSWORD VALIDATION:
  // z.string() = must be a string
  // .min(6) = must be at least 6 characters long
  // .regex() = must match a pattern (regular expression)
  //
  // 🔍 WHAT IS REGEX?
  // Regex (Regular Expression) is a pattern to match text
  // /[A-Z]/ means "must contain at least one uppercase letter A-Z"
  // /[0-9]/ means "must contain at least one number 0-9"
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

// ============================================
// 💡 HOW TO USE THIS SCHEMA:
// ============================================
// const result = loginSchema.safeParse(userInput);
//
// if (result.success) {
//   // Data is valid! Use result.data
// } else {
//   // Data is invalid! Show result.error.issues[0].message
// }
// ============================================
