# 두울시스템 홈페이지

두울시스템 공공도서관 보관함 운영 홈페이지 소스입니다.

## 주요 파일

- `worker/index.js`: HTML, CSS, 페이지 라우팅
- `assets/hero-bg.webp`: 메인 배경 이미지
- `assets/hero.webp`: OUR STANDARD 이미지
- `assets/detail.webp`: 보관함 상세 이미지
- `scripts/build.mjs`: 이미지를 Worker 코드에 포함하는 빌드 스크립트

## 로컬 빌드

Node.js 20 이상이 필요합니다.

```bash
npm run build
```

빌드 결과는 `dist/server/index.js`에 생성됩니다.

## Cloudflare Workers 배포

1. GitHub에 이 폴더를 저장소로 업로드합니다.
2. Cloudflare 계정을 만들고 Workers & Pages에서 새 Worker를 생성합니다.
3. 저장소를 연결하거나 아래 명령으로 배포합니다.

```bash
npm run build
npx wrangler deploy
```

4. Cloudflare 대시보드에서 Custom Domains를 열어 구매한 도메인을 연결합니다.

## 수정 전 확인

- 문의 폼은 현재 화면만 구현되어 있으며 실제 전송 백엔드는 연결되지 않았습니다.
- 메인 페이지: `/`
- 회사소개: `/about`
- 문의하기: `/contact`
