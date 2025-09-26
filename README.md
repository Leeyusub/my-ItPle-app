# ItPle App

안드로이드 우선의 React Native(Expo, TypeScript) 앱입니다.

## 🚀 시작하기

### 필수 요구사항

- Node.js 18+
- Expo CLI
- Android Studio (안드로이드 개발용)
- Xcode (iOS 개발용, macOS에서만)

### 설치 및 실행

1. 의존성 설치
```bash
npm install
```

2. 개발 서버 시작
```bash
npm start
```

3. 안드로이드에서 실행
```bash
npm run android
```

4. iOS에서 실행
```bash
npm run ios
```

## 📱 주요 기능

- **하단 탭 네비게이션**: 홈, 지도, 새글, 채팅, MY
- **브랜드 컬러**: #E762A9를 전역 테마로 적용
- **상태관리**: Redux Toolkit 사용
- **API 통신**: Axios 기반 API 클라이언트
- **실시간 통신**: Socket.io 클라이언트
- **푸시 알림**: Expo Notifications
- **TypeScript**: 완전한 타입 안정성

## 🏗️ 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
├── screens/            # 화면 컴포넌트
├── navigation/         # 네비게이션 설정
├── services/           # API, 소켓, 알림 서비스
├── store/              # Redux 상태관리
├── hooks/              # 커스텀 훅
├── types/              # TypeScript 타입 정의
├── constants/          # 상수 및 테마
├── utils/              # 유틸리티 함수
└── config/             # 환경 설정
```

## 🎨 디자인 시스템

- **Primary Color**: #E762A9
- **Typography**: 시스템 폰트 사용
- **Spacing**: 4px 기준 그리드 시스템
- **Border Radius**: 4px, 8px, 12px, 16px

## 🔧 개발 도구

- **Linting**: ESLint
- **Formatting**: Prettier
- **Type Checking**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation 6

## 📦 빌드 및 배포

### 안드로이드 빌드
```bash
npm run build:android
```

### iOS 빌드
```bash
npm run build:ios
```

## 🐛 문제 해결

### 일반적인 문제

1. **Metro bundler 캐시 문제**
```bash
npx expo start --clear
```

2. **Node modules 문제**
```bash
rm -rf node_modules
npm install
```

3. **Android 빌드 문제**
```bash
cd android
./gradlew clean
cd ..
```

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.