<p align="center">
  <img src="assets/repo-logo.svg" alt="voice-doctor logo" width="100%">
</p>

# voice-doctor

이명연구랩(Tinnitus Research Lab) — 이명·난청 연구 소개 정적 웹사이트

> 📊 **문서·시각화 대시보드:** [docs/README.md](docs/README.md) — 섹션 지도, 콘텐츠 대시보드, 단일 HTML vs ZIP 비교 SVG 4장과 문서 정리.

## 개요

이명연구랩(Tinnitus Research Lab)의 이명·난청 연구를 소개하는 정적 웹사이트입니다. `tinnitus-research-lab.html` 페이지와 자료 압축본(`tinnitus-research-lab.zip`)으로 구성되어 있습니다.

- **주요 언어**: HTML
- **주제**: `audiology`, `research`, `static-site`, `tinnitus`

## 실행 및 파일 구성

- [단일 HTML](tinnitus-research-lab.html): 웹 브라우저로 직접 열 수 있는 페이지입니다. 외부 폰트와 이미지 로딩에는 인터넷 연결이 필요합니다.
- [다중 페이지 ZIP](tinnitus-research-lab.zip): 압축을 풀고 내부 `tinnitus-research-lab/index.html`을 열면 됩니다. `pages/`, `css/`, `js/`, `images/`를 함께 제공합니다.

두 버전 모두 정적 사이트이므로 문의 전송 백엔드를 사용하지 않습니다. 개인정보·건강정보 입력 폼과 실제 전송 없이 성공을 표시하던 알림을 제거했습니다.

의학 정보와 외부 링크의 최신성은 별도 전문가 검토가 필요합니다. 이번 변경은 웹 기능에 한정되며 연구·의료 주장에 대한 검증을 수행하지 않았습니다.

## 오프라인 UI 검사

`node tests/test_reveal.js` (Node.js 및 `unzip` 필요)로 단일 HTML과 ZIP의 스크롤 표시 기능을 확인할 수 있습니다. IntersectionObserver를 지원하지 않는 환경에서는 애니메이션 없이 콘텐츠를 표시합니다.
