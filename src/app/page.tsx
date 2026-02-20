'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { bkendPosts, Post } from '@/lib/bkend'
import PostList from '@/components/posts/PostList'

export default function HomePage() {
  const { user, token, isLoading: authLoading, logout } = useAuth()
  const router = useRouter()
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (!token) return
    bkendPosts
      .list(token)
      .then(setPosts)
      .catch(console.error)
      .finally(() => setIsLoading(false))
  }, [token])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-gray-500">로딩 중...</div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-indigo-600">devlog</h1>
          <div className="flex items-center gap-4">
            <Link
              href="/posts/new"
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
            >
              글 작성
            </Link>
            <span className="text-sm text-gray-600">{user.email}</span>
            <button
              onClick={logout}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            전체 글 <span className="text-indigo-600">{posts.length}</span>
          </h2>
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-gray-500">글 목록 로딩 중...</div>
        ) : (
          <PostList posts={posts} />
        )}
      </main>
    </div>
  )
}
