import { create } from 'zustand'
import { tokenStorage } from '@/shared/lib/token-storage'
import type { User, Permission } from '@/entities/user/model'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  permissions: string[]
  setAuth: (user: User, accessToken: string, refreshToken: string) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  logout: () => void
}

function extractPermissions(user: User): string[] {
  return user.roles.flatMap((role) =>
    role.permissions.map((p: Permission) => p.name),
  )
}

function decodeTokenPayload(token: string): Record<string, unknown> | null {
  try {
    const base64 = token.split('.')[1]
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

function buildUserFromToken(token: string): User | null {
  const payload = decodeTokenPayload(token)
  if (!payload || !payload.sub) return null

  return {
    id: payload.sub as string,
    name: '',
    email: '',
    roles: [],
    createdAt: '',
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: tokenStorage.getAccessToken()
    ? buildUserFromToken(tokenStorage.getAccessToken()!)
    : null,
  isAuthenticated: !!tokenStorage.getAccessToken(),
  permissions: [],

  setAuth: (user, accessToken, refreshToken) => {
    tokenStorage.setAccessToken(accessToken)
    tokenStorage.setRefreshToken(refreshToken)
    set({
      user,
      isAuthenticated: true,
      permissions: extractPermissions(user),
    })
  },

  setTokens: (accessToken, refreshToken) => {
    tokenStorage.setAccessToken(accessToken)
    tokenStorage.setRefreshToken(refreshToken)
    set({ isAuthenticated: true })
  },

  logout: () => {
    tokenStorage.clear()
    set({ user: null, isAuthenticated: false, permissions: [] })
  },
}))
