# 사주 챗봇 프론트엔드

한국 전통 사주명리학 기반의 AI 챗봇 웹 애플리케이션입니다.

## 기술 스택

- **React 18** - 사용자 인터페이스 구축
- **TypeScript** - 타입 안전성과 개발 경험 향상
- **Vite** - 빠른 개발 서버와 번들링
- **Styled Components** - CSS-in-JS 스타일링
- **ESLint** - 코드 품질 관리

## 주요 기능

- 🔮 **사주 상담**: AI 기반 사주명리학 상담 서비스
- 💬 **실시간 채팅**: 부드러운 대화형 인터페이스
- 🌐 **한국어 지원**: 완전한 한국어 사용자 경험
- 📱 **반응형 디자인**: 모바일과 데스크톱 지원
- ⚡ **실시간 피드백**: 로딩 상태와 에러 처리

## 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── SajuChat.tsx    # 메인 채팅 인터페이스
│   ├── ChatMessage.tsx # 개별 메시지 표시
│   └── ChatInput.tsx   # 메시지 입력 컴포넌트
├── services/           # API 서비스 레이어
│   └── api.ts         # 백엔드 통신 로직
├── types/             # TypeScript 타입 정의
│   └── api.ts         # API 관련 타입
└── App.tsx            # 메인 애플리케이션
```

## 시작하기

### 사전 요구사항

- Node.js 18+
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 http://localhost:5173 접속
```

### 백엔드 연결

이 프론트엔드는 `localhost:8000`에서 실행되는 백엔드 서버와 통신합니다.

백엔드 서버가 실행 중인지 확인하세요:
- 사주 분석 API: `POST /chat/`
- 헬스체크: `GET /health`

## 개발 명령어

```bash
# 개발 서버 실행 (핫 리로드)
npm run dev

# 프로덕션 빌드
npm run build

# 코드 린팅
npm run lint

# 빌드 미리보기
npm run preview
```

## 배포

```bash
# 프로덕션 빌드 생성
npm run build

# dist/ 폴더의 내용을 웹서버에 배포
```

## 브라우저 지원

- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

## 라이선스

이 프로젝트는 개인 사용을 위한 것입니다.
