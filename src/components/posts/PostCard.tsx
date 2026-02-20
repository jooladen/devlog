import Link from 'next/link'
import { Post } from '@/lib/bkend'

interface PostCardProps {
  post: Post
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function PostCard({ post }: PostCardProps) {
  const preview = post.content.length > 150
    ? post.content.slice(0, 150) + '...'
    : post.content

  return (
    <Link href={`/posts/${post.id}`}>
      <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
        <h2 className="mb-2 text-lg font-semibold text-gray-900 line-clamp-2">
          {post.title}
        </h2>
        <p className="mb-4 text-sm text-gray-600 line-clamp-3">{preview}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{post.authorEmail}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </article>
    </Link>
  )
}
