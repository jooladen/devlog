## 프로젝트 개요
- 프로젝트명: 현재 폴더명 자동 사용 (Windows: echo %CD% 로 읽을 것)
- 기술스택: Next.js 16, TypeScript, Tailwind CSS
- 백엔드: bkend.ai (BaaS)
- 배포: Vercel
- 레벨: Dynamic

## 언어
모든 응답은 한국어로 할 것

## bkit 설정
- 온보딩 메뉴 스킵
- 세션 시작시 바로 실행할 것

## 프로젝트 초기화 규칙
최초 1회만 실행 (이미 package.json 있으면 스킵):
0. move CLAUDE.md ..
1. npx create-next-app@latest . --yes 
2. .env.local 생성
3. .env.example 생성
4. .gitignore에 .env.local 확인
5. move ..\CLAUDE.md .

## Git 자동화 규칙
초기화 완료 후 최초 1회만 실행:
1. echo %CD% 로 현재 폴더명 읽어서 repo 이름으로 사용
2. gh repo create [폴더명] --public
3. git init
4. git remote add origin [생성된 repo URL]
5. git add . && git commit -m "init: 프로젝트 초기화"
6. git push -u origin main

## 자동화 규칙
## 전체자동 로그인회원가입 글작성조회
"전체자동 [기능1] [기능2]..." 라고 하면
각 기능을 순서대로 멈추지 말고 끝까지 실행할 것

순서: plan → design → do → analyze → iterate → report
- 중간에 사용자 확인 요청 금지
- iterate는 90% 달성까지 자동 반복 (최대 5회)
- 기능 1개 report 완료되면:
  1. 실행 대기 목록에서 [ ] 를 [x] 로 변경
  2. git add . && git commit -m "feat: [기능명] 완료"
  3. git push
  4. curl -d "[기능명] 완료!" ntfy.sh/jooladen-devlog
  5. 즉시 /clear 실행
  6. CLAUDE.md 읽고 [ ] 남은 다음 기능 자동 시작
  7. 모든 기능 [x] 되면:
     - curl -d "전체 완료! 🎉" ntfy.sh/jooladen-devlog
     - "전체완료!" 출력 후 종료
- 절대 멈추거나 사용자한테 묻지 말 것

## 에러 처리 규칙
- 에러 발생시 3회 재시도
- 3회 실패시 ERROR.md에 기록 후 다음 기능으로 넘어갈 것
- 에러 발생시 curl -d "[기능명] 에러 발생! ERROR.md 확인" ntfy.sh/jooladen-devlog
- 절대 멈추지 말 것

## 커밋 규칙
- feat: 새 기능
- fix: 버그 수정
- docs: 문서
- chore: 설정 변경

## 실행 대기 기능 목록
- [x] 로그인회원가입
- [x] 글작성조회

## 완료된 기능
- 로그인회원가입 (2026-02-20)
- 글작성조회 (2026-02-20)