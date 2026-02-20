# Plan: 로그인/회원가입 기능

## 목표
bkend.ai BaaS를 활용한 이메일 기반 회원가입 및 로그인 기능 구현

## 범위 (Scope)
- 이메일/비밀번호 회원가입
- 이메일/비밀번호 로그인
- 로그아웃
- 인증 상태 관리 (세션 유지)
- 보호된 라우트 (미인증 시 리다이렉트)

## 기술 스택
- Frontend: Next.js 16 App Router, TypeScript, Tailwind CSS
- Backend: bkend.ai (BaaS) - 이메일 인증
- 상태관리: React Context + localStorage

## 주요 화면
1. `/auth/signup` - 회원가입 페이지
2. `/auth/login` - 로그인 페이지
3. `/` (홈) - 인증 후 리다이렉트 대상

## 완료 기준 (Definition of Done)
- [ ] 이메일/비밀번호로 회원가입 성공
- [ ] 이메일/비밀번호로 로그인 성공
- [ ] 로그아웃 후 세션 제거
- [ ] 로그인 상태에서 홈 접근 가능
- [ ] 미로그인 상태에서 /auth/login 리다이렉트
- [ ] 에러 메시지 표시 (잘못된 자격증명 등)

## 우선순위
P0 (필수): 회원가입, 로그인, 로그아웃
P1 (선택): 소셜 로그인 (범위 외)

## 날짜
- 계획일: 2026-02-20
- 상태: Plan
