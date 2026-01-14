/**
 * Password Encryption Utilities
 *
 * 🚨 IMPORTANT: This is for DEMO purposes only!
 *
 * This implementation uses SHA-256 hashing client-side to demonstrate
 * security awareness. However, this is NOT production-ready:
 *
 * ❌ No salt (vulnerable to rainbow table attacks)
 * ❌ Client-side hashing (user can bypass)
 * ❌ Still stored on device (can be extracted)
 *
 * Production approach:
 * ✅ Backend API with bcrypt/argon2 (includes salt)
 * ✅ Server-side password hashing
 * ✅ JWT tokens stored in secure storage
 * ✅ Never store passwords client-side
 */

import * as Crypto from 'expo-crypto';

/**
 * Hash password using SHA-256
 *
 * @param password - Plain text password
 * @returns Promise<string> - Hashed password (64 character hex string)
 *
 * Example:
 *   hashPassword("MyPassword123!") → "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3"
 */
export async function hashPassword(password: string): Promise<string> {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password
  );
  return hash;
}

/**
 * Verify password against stored hash
 *
 * @param password - Plain text password to verify
 * @param hash - Stored hash to compare against
 * @returns Promise<boolean> - True if password matches hash
 *
 * Example:
 *   const isValid = await verifyPassword("MyPassword123!", storedHash);
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  const newHash = await hashPassword(password);
  return newHash === hash;
}

/**
 * Example usage:
 *
 * // During signup:
 * const hashedPassword = await hashPassword(userPassword);
 * saveToStorage({ email, password: hashedPassword });
 *
 * // During login:
 * const user = getFromStorage(email);
 * const isValid = await verifyPassword(userPassword, user.password);
 */
