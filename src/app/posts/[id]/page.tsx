'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { bkendPosts, Post } from '@/lib/bkend'

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user, token, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (!token || !id) return
    bkendPosts
      .get(id, token)
      .then(setPost)
      .catch((err) => setError(err.message || '글을 불러오지 못했습니다.'))
      .finally(() => setIsLoading(false))
  }, [id, token])

  if (authLoading || (isLoading && !error)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-gray-500">로딩 중...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-indigo-600">devlog</Link>
          <span className="text-sm text-gray-600">{user?.email}</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        {error ? (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-700">
            <p>{error}</p>
            <Link href="/" className="mt-4 inline-block text-sm text-indigo-600 hover:underline">
              목록으로 돌아가기
            </Link>
          </div>
        ) : post ? (
          <article className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="mb-3 text-3xl font-bold text-gray-900">{post.title}</h1>
            <div className="mb-6 flex items-center gap-3 text-sm text-gray-400">
              <span>{post.authorEmail}</span>
              <span>·</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
            <div className="prose prose-gray max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
              {post.content}
            </div>
            <div className="mt-8 border-t pt-6">
              <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                ← 목록으로
              </Link>
            </div>
          </article>
        ) : null}
      </main>
    </div>
  )
}
