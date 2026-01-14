import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { z } from 'zod';
import { loginSchema, signupSchema } from '../utils/validation';
import { hashPassword, verifyPassword } from '../utils/encryption';

// Define the User type
export interface User {
  name: string;
  email: string;
  password: string;
}

// Define the shape of our Auth Context
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

// Create the context with undefined as default (will be provided by AuthProvider)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const USER_STORAGE_KEY = '@auth_user';
const USERS_DB_KEY = '@users_db';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from AsyncStorage on app start
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(USER_STORAGE_KEY);
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } catch (parseError) {
          // Corrupted data - clear storage and log user out
          console.error('Corrupted user data, clearing storage:', parseError);
          await AsyncStorage.removeItem(USER_STORAGE_KEY);
          setUser(null);
        }
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to get all registered users from AsyncStorage (mock database)
  const getAllUsers = async (): Promise<User[]> => {
    try {
      const usersJson = await AsyncStorage.getItem(USERS_DB_KEY);
      if (!usersJson) return [];

      try {
        return JSON.parse(usersJson);
      } catch (parseError) {
        // Corrupted database - clear and return empty
        console.error('Corrupted users database, clearing:', parseError);
        await AsyncStorage.removeItem(USERS_DB_KEY);
        return [];
      }
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  };

  // Helper function to save users to AsyncStorage
  const saveUsers = async (users: User[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users:', error);
    }
  };

  /**
   * Login function (Senior-level with Zod validation)
   * - Validates using Zod schema
   * - Checks credentials against stored users
   * - Saves user to AsyncStorage on success
   */
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Validate using Zod schema
    try {
      loginSchema.parse({ email: email.trim(), password });
    } catch (error) {
      // Return first validation error
      if (error instanceof z.ZodError && error.issues.length > 0) {
        return { success: false, error: error.issues[0].message };
      }
      return { success: false, error: 'Validation failed' };
    }

    // Get all registered users
    const users = await getAllUsers();

    // Find user with matching email
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      return { success: false, error: 'Incorrect email or password' };
    }

    // Verify password against stored hash
    const isPasswordValid = await verifyPassword(password, foundUser.password);

    if (!isPasswordValid) {
      return { success: false, error: 'Incorrect email or password' };
    }

    // Login successful - save user to state and storage (without password)
    const userSession = {
      name: foundUser.name,
      email: foundUser.email,
      password: '[HIDDEN]',
    };
    setUser(userSession);
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userSession));

    return { success: true };
  };

  /**
   * Signup function (Senior-level with complex password validation)
   * - Validates using Zod schema (name, email format, complex password)
   * - Checks if email already exists
   * - Creates new user and saves to AsyncStorage
   */
  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Validate using Zod schema with complex password rules
    try {
      signupSchema.parse({ name: name.trim(), email: email.trim(), password });
    } catch (error) {
      // Return first validation error
      if (error instanceof z.ZodError && error.issues.length > 0) {
        return { success: false, error: error.issues[0].message };
      }
      return { success: false, error: 'Validation failed' };
    }

    // Get all registered users
    const users = await getAllUsers();

    // Check if email already exists
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return { success: false, error: 'Email already registered' };
    }

    /**
     * 🚨 SECURITY NOTE - FOR DEMO/MOCK PURPOSES ONLY
     *
     * This implementation uses SHA-256 client-side hashing for demonstration.
     * This is better than plain text but still NOT production-ready:
     *
     * ❌ No salt (vulnerable to rainbow table attacks)
     * ❌ Client-side hashing (user can bypass)
     * ❌ Still stored on device (can be extracted)
     *
     * Production approach:
     * ✅ Backend API with bcrypt/argon2 (includes salt + adaptive cost)
     * ✅ Server-side password hashing (never trust client)
     * ✅ Return JWT access/refresh tokens
     * ✅ Store tokens in secure storage (expo-secure-store using Keychain/Keystore)
     * ✅ Implement token refresh and expiration
     * ✅ Add rate limiting and account lockout protection
     *
     * Current demo flow:
     * User -> SHA-256 hash -> AsyncStorage (local device only)
     *
     * Production flow:
     * User -> React Native -> HTTPS API -> bcrypt hash -> Database
     *                 ↓
     *         JWT token stored securely
     */

    // Hash password before storing (demo security)
    const hashedPassword = await hashPassword(password);

    const newUser: User = { name, email, password: hashedPassword };

    // Add to users database with hashed password
    users.push(newUser);
    await saveUsers(users);

    // Auto-login the new user (store without password for session)
    const userSession = { name, email, password: '[HIDDEN]' };
    setUser(userSession);
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userSession));

    return { success: true };
  };

  /**
   * Logout function
   * - Clears user from state
   * - Removes user from AsyncStorage
   */
  const logout = async (): Promise<void> => {
    setUser(null);
    await AsyncStorage.removeItem(USER_STORAGE_KEY);
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use the Auth Context
 * Throws error if used outside of AuthProvider
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
