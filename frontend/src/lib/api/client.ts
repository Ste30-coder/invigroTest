import { env } from '@/config/env'

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// In-flight refresh promise. If many requests hit 401 at the same time,
// only ONE /auth/refresh call happens — others await this same promise.
let refreshPromise: Promise<boolean> | null = null

async function doRefresh(): Promise<boolean> {
  try {
    const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
    return res.ok
  } catch {
    return false
  }
}

async function refreshAccessToken(): Promise<boolean> {
  if (refreshPromise) return refreshPromise

  refreshPromise = doRefresh()

  try {
    return await refreshPromise
  } finally {
    refreshPromise = null
  }
}

export async function api<TResponse = unknown>(
  path: string,
  options: RequestInit = {},
  isRetry = false,
): Promise<TResponse> {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  // Auto-refresh on 401 (skip for auth endpoints and retry calls to prevent loops)
  const isAuthEndpoint = path.includes('/auth/')
  if (res.status === 401 && !isRetry && !isAuthEndpoint) {
    const refreshed = await refreshAccessToken()
    if (refreshed) return api<TResponse>(path, options, true)
    throw new ApiError(401, 'Session expired')
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: 'Request failed' }))
    throw new ApiError(res.status, body.message ?? 'Request failed', body)
  }

  if (res.status === 204) return undefined as TResponse
  return res.json() as Promise<TResponse>
}
