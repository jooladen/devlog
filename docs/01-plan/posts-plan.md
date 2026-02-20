# Plan: 글작성/조회 기능

## 목표
bkend.ai BaaS를 활용한 블로그 글 작성 및 조회 기능 구현

## 범위 (Scope)
- 글 작성 (제목 + 내용)
- 글 목록 조회 (최신순)
- 글 상세 조회
- 내가 쓴 글만 수정/삭제 (선택)
- 인증된 사용자만 글 작성 가능

## 기술 스택
- Frontend: Next.js 16 App Router, TypeScript, Tailwind CSS
- Backend: bkend.ai (BaaS) - posts 테이블
- 인증: AuthContext (기존 구현)

## 주요 화면
1. `/` (홈) - 글 목록 조회 (기존 홈 페이지 확장)
2. `/posts/new` - 글 작성 페이지
3. `/posts/[id]` - 글 상세 조회 페이지

## 데이터 모델
```
Post {
  id: string
  title: string
  content: string
  authorId: string
  authorEmail: string
  createdAt: string
  updatedAt: string
}
```

## 완료 기준 (Definition of Done)
- [ ] 로그인한 사용자가 글 작성 가능
- [ ] 홈에서 전체 글 목록 조회 가능 (최신순)
- [ ] 글 클릭 시 상세 페이지에서 전체 내용 조회 가능
- [ ] 글 작성 후 목록에 반영
- [ ] 미로그인 상태에서 글 작성 불가 (리다이렉트)

## 우선순위
P0 (필수): 글 작성, 글 목록, 글 상세
P1 (선택): 수정/삭제 (범위 외)

## 날짜
- 계획일: 2026-02-20
- 상태: Plan
