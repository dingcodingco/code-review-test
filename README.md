# 딩코딩코 팬 페이지 🎮

코딩 유튜버 딩코딩코의 공식 팬 페이지입니다.

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Features**: 반응형 디자인, 다크 테마

## 주요 기능

### 🏠 홈 섹션
- 히어로 배너와 채널 소개
- 애니메이션 효과
- CTA 버튼 (구독하기, 최신 영상 보기)

### 📊 통계 섹션
- 구독자 수
- 업로드 영상 수
- 총 조회수

### 🎬 인기 영상 섹션
- 인기 영상 6개 그리드 레이아웃
- 호버 효과
- 반응형 디자인 (모바일/태블릿/데스크톱)

### 👤 채널 소개 섹션
- 채널 설명
- 주요 기술 스택 태그
- 교육 콘텐츠 & 실전 프로젝트 하이라이트

### 📱 연락처 섹션
- YouTube, GitHub, Twitter 링크
- 소셜 미디어 버튼

### 🧭 네비게이션
- 고정 헤더
- 스무스 스크롤
- 반응형 메뉴

## 시작하기

### 의존성 설치

\`\`\`bash
npm install
\`\`\`

### 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

브라우저에서 [http://localhost:3000](http://localhost:3000)를 열어 확인하세요.

### 빌드

\`\`\`bash
npm run build
\`\`\`

### 프로덕션 서버 실행

\`\`\`bash
npm start
\`\`\`

## 프로젝트 구조

\`\`\`
temp-next/
├── app/
│   ├── globals.css          # 글로벌 스타일
│   ├── layout.tsx           # 루트 레이아웃
│   └── page.tsx             # 메인 페이지
├── public/                  # 정적 파일
├── package.json             # 프로젝트 설정
├── tsconfig.json            # TypeScript 설정
├── tailwind.config.ts       # Tailwind 설정
└── next.config.js           # Next.js 설정
\`\`\`

## 커스터마이징

### 색상 변경

\`tailwind.config.ts\` 파일에서 색상을 변경할 수 있습니다:

\`\`\`typescript
colors: {
  primary: "#FF6B6B",    // 메인 컬러
  secondary: "#4ECDC4",  // 보조 컬러
  dark: "#1A1A2E",       // 다크 배경
  light: "#F7F7F7",      // 라이트 배경
}
\`\`\`

### 콘텐츠 수정

\`app/page.tsx\` 파일에서 다음 내용을 수정할 수 있습니다:
- 채널 통계
- 인기 영상 목록
- 소개 문구
- 소셜 미디어 링크

## 배포

### Vercel (권장)

1. GitHub에 레포지토리 푸시
2. [Vercel](https://vercel.com)에 로그인
3. 프로젝트 import
4. 자동 배포 완료!

## 라이선스

© 2024 딩코딩코. All rights reserved.
