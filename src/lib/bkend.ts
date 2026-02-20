// bkend.ai API 클라이언트

const BKEND_API_URL = process.env.NEXT_PUBLIC_BKEND_API_URL || 'https://api.bkend.ai'
const BKEND_PROJECT_ID = process.env.NEXT_PUBLIC_BKEND_PROJECT_ID || ''

export interface User {
  id: string
  email: string
  createdAt: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

export interface BkendError {
  message: string
  code?: string
}

async function bkendFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BKEND_API_URL}/v1/projects/${BKEND_PROJECT_ID}${path}`

  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || '요청 처리 중 오류가 발생했습니다.')
  }

  return data as T
}

export const bkendAuth = {
  async signup(email: string, password: string): Promise<AuthResponse> {
    return bkendFetch<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    return bkendFetch<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  async logout(token: string): Promise<void> {
    await bkendFetch('/auth/logout', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },

  async me(token: string): Promise<User> {
    return bkendFetch<User>('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },
}
