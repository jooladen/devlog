# Design: 글작성/조회 기능

## 파일 구조
```
src/
├── app/
│   ├── posts/
│   │   ├── new/
│   │   │   └── page.tsx          # 글 작성 페이지
│   │   └── [id]/
│   │       └── page.tsx          # 글 상세 페이지
│   └── page.tsx                  # 홈 (글 목록으로 교체)
├── components/
│   └── posts/
│       ├── PostForm.tsx          # 글 작성 폼
│       ├── PostList.tsx          # 글 목록 컴포넌트
│       └── PostCard.tsx          # 글 카드 컴포넌트
└── lib/
    └── bkend.ts                  # posts API 추가
```

## bkend.ai API 설계
### 글 목록 조회
- GET /tables/posts/rows?sort=createdAt:desc
- Header: Authorization: Bearer {token}
- Response: { rows: Post[] }

### 글 작성
- POST /tables/posts/rows
- Header: Authorization: Bearer {token}
- Body: { title, content, authorId, authorEmail }
- Response: Post

### 글 상세 조회
- GET /tables/posts/rows/{id}
- Header: Authorization: Bearer {token}
- Response: Post

## 데이터 모델
```typescript
interface Post {
  id: string
  title: string
  content: string
  authorId: string
  authorEmail: string
  createdAt: string
  updatedAt: string
}
```

## 컴포넌트 설계

### PostForm
- title input (텍스트)
- content textarea (멀티라인)
- 작성 버튼
- 취소 버튼 (홈으로 이동)
- 에러 메시지

### PostList
- PostCard 목록 렌더링
- 글 없을 때 빈 상태 UI

### PostCard
- 제목
- 작성자 이메일
- 작성일 (상대시간 또는 날짜)
- 내용 미리보기 (최대 150자)
- 클릭 시 상세 페이지 이동

## UI 디자인
- Tailwind CSS 사용
- 홈: 헤더 + 글 목록 그리드
- 글 작성: 중앙 카드 레이아웃
- 글 상세: 최대 너비 제한, 읽기 편한 레이아웃

## 날짜
- 설계일: 2026-02-20
- 상태: Design
