/**
 * User and authentication related TypeScript types
 */

import type { Address } from "./order";

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;

  // Preferences
  newsletter: boolean;
  marketingEmails: boolean;

  // Metadata
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;

  // Relations
  addresses?: SavedAddress[];
  wishlist?: string[]; // Product IDs
}

export interface SavedAddress extends Address {
  id: string;
  label?: string; // e.g., "Home", "Work"
  isDefault: boolean;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  expiresAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  newsletter?: boolean;
  acceptTerms: boolean;
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  newsletter?: boolean;
  marketingEmails?: boolean;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordData {
  email: string;
}

export interface ResetPasswordConfirmData {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

// Wishlist
export interface WishlistItem {
  productId: string;
  addedAt: string;
}
