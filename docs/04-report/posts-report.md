# Report: 글작성/조회 기능 완료 보고서

## 요약
- **기능명**: 글작성/조회 (Posts)
- **완료일**: 2026-02-20
- **Match Rate**: 97%
- **상태**: 완료 ✅

## 구현된 기능
1. 글 작성 (`/posts/new`) - 제목 + 내용, 인증 필요
2. 글 목록 조회 (`/`) - 최신순, 그리드 레이아웃
3. 글 상세 조회 (`/posts/[id]`) - 전체 내용 표시
4. 글 카드 미리보기 (150자 제한)
5. 미로그인 시 로그인 페이지 리다이렉트
6. 빈 목록 안내 UI
7. 로딩/에러 상태 처리

## 파일 목록
- `src/lib/bkend.ts` - Post 타입 + bkendPosts API (list/get/create)
- `src/components/posts/PostCard.tsx` - 글 카드 컴포넌트
- `src/components/posts/PostList.tsx` - 글 목록 컴포넌트
- `src/components/posts/PostForm.tsx` - 글 작성 폼
- `src/app/posts/new/page.tsx` - 글 작성 페이지
- `src/app/posts/[id]/page.tsx` - 글 상세 페이지
- `src/app/page.tsx` - 홈 (글 목록으로 교체)

## 완료 기준 달성
- [x] 로그인한 사용자가 글 작성 가능
- [x] 홈에서 전체 글 목록 조회 가능 (최신순)
- [x] 글 클릭 시 상세 페이지에서 전체 내용 조회 가능
- [x] 글 작성 후 목록에 반영
- [x] 미로그인 상태에서 글 작성 불가 (리다이렉트)
