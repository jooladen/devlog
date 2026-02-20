// bkend.ai API 클라이언트

const BKEND_API_URL = process.env.NEXT_PUBLIC_BKEND_API_URL || ''
const BKEND_PROJECT_ID = process.env.NEXT_PUBLIC_BKEND_PROJECT_ID || ''

// bkend.ai 설정이 없으면 Mock 모드 사용
const IS_MOCK = !BKEND_PROJECT_ID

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

export interface Post {
  id: string
  title: string
  content: string
  authorId: string
  authorEmail: string
  createdAt: string
  updatedAt: string
}

// ─── Mock 구현 (브라우저 localStorage 사용) ──────────────────────────────────

const MOCK_USERS_KEY = 'mock_users'
const MOCK_POSTS_KEY = 'mock_posts'

function mockGetUsers(): Record<string, { password: string; user: User }> {
  if (typeof window === 'undefined') return {}
  return JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '{}')
}

function mockSaveUsers(users: Record<string, { password: string; user: User }>) {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
}

function mockGetPosts(): Post[] {
  if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem(MOCK_POSTS_KEY) || '[]')
}

function mockSavePosts(posts: Post[]) {
  localStorage.setItem(MOCK_POSTS_KEY, JSON.stringify(posts))
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

const mockAuth = {
  async signup(email: string, password: string): Promise<AuthResponse> {
    const users = mockGetUsers()
    if (users[email]) throw new Error('이미 사용 중인 이메일입니다.')
    const user: User = { id: generateId(), email, createdAt: new Date().toISOString() }
    users[email] = { password, user }
    mockSaveUsers(users)
    return { user, token: `mock-token-${user.id}` }
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const users = mockGetUsers()
    const record = users[email]
    if (!record) throw new Error('존재하지 않는 이메일입니다.')
    if (record.password !== password) throw new Error('비밀번호가 올바르지 않습니다.')
    return { user: record.user, token: `mock-token-${record.user.id}` }
  },

  async logout(_token: string): Promise<void> {
    // Mock: 아무것도 하지 않음 (상태는 AuthContext에서 처리)
  },

  async me(_token: string): Promise<User> {
    throw new Error('Mock 모드에서는 미지원')
  },
}

const mockPosts = {
  async list(_token: string): Promise<Post[]> {
    const posts = mockGetPosts()
    return [...posts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  },

  async get(id: string, _token: string): Promise<Post> {
    const posts = mockGetPosts()
    const post = posts.find((p) => p.id === id)
    if (!post) throw new Error('글을 찾을 수 없습니다.')
    return post
  },

  async create(
    data: { title: string; content: string; authorId: string; authorEmail: string },
    _token: string
  ): Promise<Post> {
    const posts = mockGetPosts()
    const now = new Date().toISOString()
    const post: Post = { ...data, id: generateId(), createdAt: now, updatedAt: now }
    posts.push(post)
    mockSavePosts(posts)
    return post
  },
}

// ─── 실제 bkend.ai 구현 ──────────────────────────────────────────────────────

async function bkendFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${BKEND_API_URL}/v1/projects/${BKEND_PROJECT_ID}${path}`
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || '요청 처리 중 오류가 발생했습니다.')
  return data as T
}

const realAuth = {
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
      headers: { Authorization: `Bearer ${token}` },
    })
  },
  async me(token: string): Promise<User> {
    return bkendFetch<User>('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
  },
}

const realPosts = {
  async list(token: string): Promise<Post[]> {
    const res = await bkendFetch<{ rows: Post[] }>(
      '/tables/posts/rows?sort=createdAt:desc',
      { headers: { Authorization: `Bearer ${token}` } }
    )
    return res.rows
  },
  async get(id: string, token: string): Promise<Post> {
    return bkendFetch<Post>(`/tables/posts/rows/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  },
  async create(
    data: { title: string; content: string; authorId: string; authorEmail: string },
    token: string
  ): Promise<Post> {
    return bkendFetch<Post>('/tables/posts/rows', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    })
  },
}

// ─── 공개 API (Mock / Real 자동 전환) ────────────────────────────────────────

export const bkendAuth = IS_MOCK ? mockAuth : realAuth
export const bkendPosts = IS_MOCK ? mockPosts : realPosts
