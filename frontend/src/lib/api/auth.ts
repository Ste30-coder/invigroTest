import type { LoginInput, SignupInput, AuthResponse, AuthUser } from '@invigro/shared'
import { api } from './client'

// Query key factory — single source of truth for auth cache keys.
// Use authKeys.all to invalidate everything auth-related at once.
// Use authKeys.currentUser() for the logged-in user's profile.
export const authKeys = {
  all: ['auth'] as const,
  currentUser: () => [...authKeys.all, 'current-user'] as const,
}

// Domain functions — thin wrappers around the api() client.
// No caching, no error handling here — those live in the wrapper and React Query hooks.

export const login = (input: LoginInput) =>
  api<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  })

export const signup = (input: SignupInput) =>
  api<AuthResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(input),
  })

export const logout = () =>
  api<void>('/auth/logout', {
    method: 'POST',
  })

export const getCurrentUser = () => api<AuthUser>('/me')
