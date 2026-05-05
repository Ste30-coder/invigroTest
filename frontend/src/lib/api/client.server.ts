import 'server-only'
import { cookies } from 'next/headers'
import { env } from '@/config/env'
import { ApiError } from './client'

export async function apiServer<TResponse = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<TResponse> {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get('access_token')?.value

  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken && { Cookie: `access_token=${accessToken}` }),
      ...options.headers,
    },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: 'Request failed' }))
    throw new ApiError(res.status, body.message ?? 'Request failed', body)
  }

  if (res.status === 204) return undefined as TResponse
  return res.json() as Promise<TResponse>
}
