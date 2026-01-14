import { z } from 'zod';

/**
 * Password validation requirements (Senior-level standards):
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 */
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/\d/, 'Password must contain at least one number')
  .regex(/[@$!%*?&#]/, 'Password must contain at least one special character (@$!%*?&#)');

/**
 * Email validation schema
 */
const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Invalid email format');

/**
 * Login Form Validation Schema
 * Similar to Flutter's @ReactiveForm() with validators
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Signup Form Validation Schema
 * Includes name, email, and complex password validation
 */
export const signupSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: emailSchema,
  password: passwordSchema,
});

export type SignupFormData = z.infer<typeof signupSchema>;

/**
 * Helper function to validate password strength
 * Returns detailed feedback for UI display
 */
export const getPasswordStrength = (password: string): {
  score: number; // 0-5
  label: string;
  color: string;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
    special: boolean;
  };
} => {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&#]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let label = '';
  let color = '';

  switch (score) {
    case 0:
    case 1:
      label = 'Very Weak';
      color = '#FF3B30';
      break;
    case 2:
      label = 'Weak';
      color = '#FF9500';
      break;
    case 3:
      label = 'Fair';
      color = '#FFCC00';
      break;
    case 4:
      label = 'Good';
      color = '#4CD964';
      break;
    case 5:
      label = 'Strong';
      color = '#34C759';
      break;
  }

  return { score, label, color, checks };
};

/**
 * Validates email format
 */
export const isValidEmail = (email: string): boolean => {
  try {
    emailSchema.parse(email);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validates password complexity
 */
export const isValidPassword = (password: string): { valid: boolean; errors: string[] } => {
  try {
    passwordSchema.parse(password);
    return { valid: true, errors: [] };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { valid: false, errors: error.issues.map((e) => e.message) };
    }
    return { valid: false, errors: ['Invalid password'] };
  }
};
