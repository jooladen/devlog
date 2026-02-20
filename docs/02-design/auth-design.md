# Design: 로그인/회원가입 기능

## 파일 구조
```
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx          # 로그인 페이지
│   │   └── signup/
│   │       └── page.tsx          # 회원가입 페이지
│   ├── layout.tsx                # Root layout (AuthProvider 포함)
│   └── page.tsx                  # 홈 (인증 필요)
├── components/
│   └── auth/
│       ├── LoginForm.tsx         # 로그인 폼 컴포넌트
│       └── SignupForm.tsx        # 회원가입 폼 컴포넌트
├── contexts/
│   └── AuthContext.tsx           # 인증 상태 전역 관리
└── lib/
    └── bkend.ts                  # bkend.ai API 클라이언트
```

## bkend.ai API 설계
### 회원가입
- POST /auth/signup
- Body: { email, password }
- Response: { user, token }

### 로그인
- POST /auth/login
- Body: { email, password }
- Response: { user, token, refreshToken }

### 로그아웃
- POST /auth/logout
- Header: Authorization: Bearer {token}

## 컴포넌트 설계

### AuthContext
```typescript
interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}
```

### LoginForm
- email input
- password input
- 로그인 버튼
- 회원가입 링크
- 에러 메시지 표시

### SignupForm
- email input
- password input
- 비밀번호 확인 input
- 회원가입 버튼
- 로그인 링크
- 에러 메시지 표시

## UI 디자인
- Tailwind CSS 사용
- 중앙 정렬 카드 레이아웃
- 반응형 (모바일 우선)
- 배경: 연한 그레이 (#f9fafb)
- 카드: 흰색 그림자
- 버튼: 인디고 (#4f46e5)

## 날짜
- 설계일: 2026-02-20
- 상태: Design
