import { computed } from 'vue'
import type { AuthUser, LoginResponse } from '~/model'

export function useAuth() {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase || 'http://localhost:3001/api'

  // Persist token in cookie (7 days expiry, accessible across SSR and client)
  const token = useCookie<string | null>('auth_token', {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax',
  })

  // Persist user cache in cookie
  const userCookie = useCookie<AuthUser | null>('auth_user_data', {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax',
  })

  // Reactive state
  const user = useState<AuthUser | null>('auth_user', () => userCookie.value || null)

  const isAuthenticated = computed(() => !!token.value)

  /**
   * Log in user with email & password
   */
  const login = async (email: string, password: string): Promise<LoginResponse> => {
    try {
      const res = await $fetch<LoginResponse>(`${apiBase}/auth/login`, {
        method: 'POST',
        body: { email, password },
        timeout: 4000,
      })

      if (res && res.accessToken) {
        token.value = res.accessToken
        user.value = res.user
        userCookie.value = res.user
        return res
      }
      throw new Error('Invalid response from authentication server')
    } catch (err: any) {
      // Offline fallback: if backend is unreachable, allow demo admin login
      const isConnectionError =
        err?.name === 'FetchError' ||
        err?.message?.includes('fetch failed') ||
        err?.message?.includes('Failed to fetch')

      if (isConnectionError) {
        if (
          email.trim().toLowerCase() === 'admin@portfolio.com' &&
          password === 'admin123'
        ) {
          const fallbackUser: AuthUser = {
            id: 1,
            email: 'admin@portfolio.com',
            name: 'Portfolio Admin (Offline)',
            role: 'admin',
          }
          const dummyToken = 'offline-demo-jwt-token'
          token.value = dummyToken
          user.value = fallbackUser
          userCookie.value = fallbackUser
          return {
            accessToken: dummyToken,
            user: fallbackUser,
          }
        }
      }

      // Re-throw server error message (e.g. 401 Unauthorized)
      const errorMsg =
        err?.data?.message || err?.message || 'Login failed. Please check your credentials.'
      throw new Error(errorMsg)
    }
  }

  /**
   * Log out user and clear stored authentication state
   */
  const logout = async () => {
    try {
      if (token.value && token.value !== 'offline-demo-jwt-token') {
        await $fetch(`${apiBase}/auth/logout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
          timeout: 2000,
        }).catch(() => {})
      }
    } finally {
      token.value = null
      user.value = null
      userCookie.value = null
      await navigateTo('/admin/login')
    }
  }

  /**
   * Fetch current user profile from server using stored JWT
   */
  const fetchUser = async (): Promise<AuthUser | null> => {
    if (!token.value) {
      user.value = null
      return null
    }

    if (token.value === 'offline-demo-jwt-token') {
      return user.value
    }

    try {
      const res = await $fetch<AuthUser>(`${apiBase}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
        timeout: 3500,
      })

      if (res && res.email) {
        user.value = res
        userCookie.value = res
        return res
      }
    } catch {
      // If token is invalid or expired, clear session
      token.value = null
      user.value = null
      userCookie.value = null
    }

    return null
  }

  /**
   * Helper to get Authorization header object
   */
  const getAuthHeader = () => {
    return token.value ? { Authorization: `Bearer ${token.value}` } : {}
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    logout,
    fetchUser,
    getAuthHeader,
  }
}
