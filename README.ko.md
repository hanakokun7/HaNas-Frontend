# HaNas

React와 Vite로 만든 다국어 브라우저 파일 관리 애플리케이션입니다.

**Language:** [English](README.md) | [日本語](README.ja.md)

## 주요 기능

- 로그인 및 계정 생성
- 폴더 탐색 및 현재 위치 표시
- 파일 업로드와 드래그 앤 드롭 폴더 업로드
- 복사, 잘라내기, 붙여넣기, 이름 변경, 삭제 및 다중 선택
- 휴지통 항목 복원 및 영구 삭제
- 공유 링크 생성 및 삭제
- 이미지, PDF, 동영상, 오디오 브라우저 미리보기
- 파일 다운로드 및 항목 정보 확인
- 영어, 한국어, 일본어 인터페이스
- 브라우저 언어 자동 감지 및 선택 언어 저장
- 데스크톱 및 모바일 반응형 화면

## 요구 사항

- Node.js 18 이상
- npm
- 호환 가능한 HaNas 백엔드 API

## 시작하기

의존성을 설치합니다.

```bash
npm install
```

개발 서버를 실행합니다.

```bash
npm run dev
```

애플리케이션 주소는 `http://localhost:3000`입니다.

개발 모드에서는 `/api` 요청을 Vite 프록시를 통해 `http://localhost:8080`으로 전달합니다. 다른 백엔드를 사용할 경우 `vite.config.js`의 `BACKEND_URL`을 변경하세요.

## 프로덕션 설정

`public/config.js`에서 백엔드 주소를 설정합니다.

```js
window.APP_CONFIG = {
  BACKEND_URL: 'http://127.0.0.1:80'
}
```

프로덕션 번들을 빌드합니다.

```bash
npm run build
```

빌드 결과를 미리 확인합니다.

```bash
npm run preview
```

## 프로젝트 구조

```text
public/
  config.js              프로덕션 백엔드 설정
  icon.ico
  apple-touch-icon.png
src/
  App.jsx                라우팅과 애플리케이션 프로바이더
  components/            로그인, 파일 관리, 미리보기, 계정 UI
  context/               인증 및 다국어 상태
  locales/               영어, 한국어, 일본어 번역
  utils/api.js           백엔드 API 클라이언트
vite.config.js           개발 서버 및 API 프록시
```

## 백엔드 API

프런트엔드는 세션 쿠키 인증과 아래 API를 사용합니다.

- 인증: `/login`, `/register`, `/logout`, `/me`, `/delete-account`
- 파일 및 폴더: `/node/:id`, `/upload`, `/rename`, `/move`, `/copy`
- 미리보기 및 다운로드: `/file/:id`, `/thumbnail/:id`
- 휴지통: `/trash`, `/trash/in`, `/trash/restore/:id`, `/trash/info/:id`, `/delete`
- 공유: `/share/create`, `/share/delete`

API와 프런트엔드는 호환되는 오리진을 사용하거나 CORS 및 쿠키 설정을 올바르게 구성해야 합니다.
