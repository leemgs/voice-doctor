# voice-doctor docs

> **이명연구랩(Tinnitus Research Lab)** — 이명·난청 연구 소개 정적 웹사이트의 문서·시각화 허브입니다. 실제 배포물은 저장소 루트의 단일 HTML [`../tinnitus-research-lab.html`](../tinnitus-research-lab.html)과 9페이지 멀티페이지 ZIP [`../tinnitus-research-lab.zip`](../tinnitus-research-lab.zip) 두 가지이며, 이 폴더에는 두 배포물의 내용을 실행 시점에 직접 세어 그린 SVG 대시보드 4장과 생성기가 있습니다. 정적 사이트이므로 문의 전송 백엔드·개인정보/건강정보 입력란은 없습니다.

![이명연구랩 콘텐츠 대시보드: 섹션 10개, 연구 논문 14편, 이명 원인 6개, 치료 사례 6개, 연구 방법 5단계, 치료 앱 6개, 유튜브 5채널, ZIP SVG 31개](figures/voicedoctor-content-dashboard.svg)

<sub>📊 콘텐츠 대시보드 ([`figures/make_figures.py`](figures/make_figures.py)): `tinnitus-research-lab.html`의 `<section>`·카드 클래스·논문 태그/연도를 실행 시점에 집계하고, ZIP namelist에서 HTML 9장·SVG 31개를 셉니다. 새 실험이나 추정치는 없습니다.</sub>

## 한눈에 보기

| 항목 | 값 | 근거 |
|---|---|---|
| 배포물 | 단일 HTML 1장(62,293 B · 1,509줄) + 멀티페이지 ZIP(43파일: HTML 9 · SVG 31 · CSS 1 · JS 1 · README 1) | `tinnitus-research-lab.html`, `tinnitus-research-lab.zip` |
| 단일 HTML 섹션 | **10개** — `#hero` → `#contact` | `<section id>` |
| 연구 논문 | **14편** — 국제(INTL) 6 · 국내 5 · 체계적 문헌고찰(SR/MA) 2 · 국내 SR 1 | `paper-card` 14개, `paper-tag`·`paper-year` |
| 이명 원인 / 치료 사례 | **6개** / **6개** | `cause-card` 6, `case-card` 6 |
| 연구 방법 / 치료 앱 / 유튜브 / 자료 | **5단계** / **6개** / **5채널**(자체 1 + 추천 4) / **8개** | `method-item`·`app-card`·`yt-*-card`·`resource-card` |
| 이미지 출처 | 단일 HTML `<img>` **31개 전부 외부 URL**(Unsplash, 인터넷 필요) ↔ ZIP은 **자체 포함 SVG 31개** | `tinnitus-research-lab.html` `<img src>`; ZIP `images/` |
| 입력 폼 | **0개** — 문의 전송 서버 없음 | `input`/`textarea` 태그 0 |
| 오프라인 검사 | `node tests/test_reveal.js` — 4 케이스 통과 | [`../tests/test_reveal.js`](../tests/test_reveal.js) |
| 시각화 | **SVG 4장** + 표준 라이브러리 생성기 | [`figures/make_figures.py`](figures/make_figures.py) |

## 섹션 지도 (단일 HTML, 문서 순서)

![이명연구랩 단일 페이지 섹션 지도: 히어로 → 소개 → 이명 원인 6 → 연구 논문 14 → 치료 사례 6 → 연구 방법 5 → 치료 앱 6 → 유튜브 5 → 자료실 8 → 문의](figures/voicedoctor-sitemap.svg)

<sub>근거: `tinnitus-research-lab.html`의 `<section id="…">` 10개와 각 섹션 카드 수(산출). 섹션 번호는 문서 순서이며 사이트 메뉴 순서와 같습니다.</sub>

| # | 섹션 | 내용 (렌더링된 페이지에서 확인) | 카드 수 |
|---:|---|---|---:|
| 1 | `#hero` | "이명과 난청의 비밀을 밝히는 연구" — 유병률 15 %, 환자 7.4억 명, 공식 완치법 없음 | 3 stat |
| 2 | `#about` | 비영리 1인 독립 연구소 소개, 미션 항목 6개 | — |
| 3 | `#causes` | 소음성 손상 · 중추 신경계 과활성 · 혈관성 · 이독성 약물 · TMJ · 스트레스 | 6 |
| 4 | `#papers` | 국제 6 · 국내 5 · SR/MA 2 · 국내 SR 1 (2020–2024), 탭 3개 | 14 |
| 5 | `#cases` | 음향치료 · CBT · TRT · rTMS · 생활습관 · 보청기+마스킹 | 6 |
| 6 | `#methods` | 체계적 문헌 고찰 → 심리음향 측정 → fMRI/EEG → THI/TFI/TQ → 종단 연구 | 5 |
| 7 | `#apps` | Oto, ReSound Relief, Tinnitus Balance, MyTinnitus, White Noise Lite, 이명케어 | 6 |
| 8 | `#youtube` | 자체 채널(준비 중) + ATA · Tinnitus Talk · Dr. Cliff · 서울대학교병원 | 5 |
| 9 | `#resources` | ATA · Tinnitus Talk · PubMed · Cochrane · RISS · 대한이비인후과학회 · Hear-it.org · Tinnitus Research Initiative | 8 |
| 10 | `#contact` | 이메일·위치·유튜브 안내, 전송 서버 없음(정적) | — |

### 연구 논문 14편 — 유형과 연도

| 연도 | 편수 | 유형별 | 대표 제목 (페이지 표기 그대로) |
|---|---:|---|---|
| 2020 | 1 | INTL 1 | Cognitive behavioural therapy (CBT) for tinnitus: systematic review and meta-analysis |
| 2021 | 2 | INTL 1 · 국내 1 | Tinnitus: a multifaceted puzzle – from the cochlea to the cortex · 소음성 난청 환자의 이명 특성 분석 및 보청기 적합의 효과 |
| 2022 | 3 | INTL 1 · 국내 1 · 국내 SR 1 | Vagus nerve stimulation paired with tones … · 이명 재훈련 치료(TRT)의 장기 추적 결과 · 이명 치료를 위한 음악 치료 효과: 체계적 문헌 고찰 |
| 2023 | 5 | INTL 2 · 국내 2 · SR/MA 1 | Bimodal auditory-somatosensory stimulation … · Gamma-frequency sensory stimulation … · 이명 환자에서 인지행동치료(CBT)의 효과 … · 경두개 직류 자극(tDCS) … · Mindfulness-based therapies for tinnitus … |
| 2024 | 3 | INTL 1 · 국내 1 · SR/MA 1 | Neuromodulation strategies for tinnitus … · 한국 성인의 이명 유병률과 관련 위험 요인 … · Comparative efficacy of pharmacological and non-pharmacological interventions … |

## 두 배포판 — 단일 HTML vs ZIP 멀티페이지

![단일 HTML vs ZIP 멀티페이지 콘텐츠 카드 수: 논문 14 vs 22, 자료 링크 8 vs 15, 원인·치료 사례·치료 앱은 각 6으로 동일](figures/voicedoctor-content-parity.svg)

<sub>단일 HTML 카드 수(14·8·6·6·6)와 ZIP `pages/*.html` 카드 수(22·15·6·6·6)를 각각 직접 집계. ZIP 쪽 논문·자료 목록이 더 많습니다.</sub>

![배포물 두 가지의 크기·줄 수·이미지 출처·오프라인 검사: 단일 HTML 61 KB, ZIP HTML 9페이지 1,902줄, 외부 이미지 31, ZIP SVG 31, reveal 요소 73, 오프라인 검사 4 케이스, main.js 58줄, style.css 175줄, 입력 폼 0개](figures/voicedoctor-deliverables.svg)

<sub>근거: `tinnitus-research-lab.html`(62,293 B · 1,509줄), `tinnitus-research-lab.zip`, `tests/test_reveal.js` — 단일 HTML의 인라인 스크립트 1개 + ZIP `js/main.js` × IntersectionObserver 지원/미지원 = 4 케이스.</sub>

| 구분 | 단일 HTML | ZIP 멀티페이지 |
|---|---|---|
| 여는 법 | 브라우저로 [`../tinnitus-research-lab.html`](../tinnitus-research-lab.html) 열기 | 압축을 풀고 `tinnitus-research-lab/index.html` 열기 |
| 페이지 | 1장 (10섹션) | 9장 (`index.html` + `pages/` 8장) |
| 이미지 | `<img>` 31개(모두 Unsplash 외부 URL → 인터넷 필요) | 자체 포함 SVG 31개 |
| 외부 의존 | Google Fonts CDN | Google Fonts CDN |

## 문서·검증

| 문서/파일 | 하는 일 |
|---|---|
| [`../README.md`](../README.md) | 저장소 대문 — 구성, 실행 방법, 오프라인 UI 검사 |
| [`../tests/test_reveal.js`](../tests/test_reveal.js) | Node.js + `unzip` 오프라인 검사. 단일 HTML 스크립트와 ZIP `js/main.js`가 IntersectionObserver 지원/미지원 환경에서 `.reveal` 요소를 올바르게 표시하는지 4 케이스로 확인 |
| [`figures/make_figures.py`](figures/make_figures.py) | 이 폴더 SVG 4장을 재생성 (`python3 docs/figures/make_figures.py`) |
| [`figures/svgchart.py`](figures/svgchart.py) | 표준 라이브러리만 쓰는 SVG 헬퍼 (다크/라이트 대응, 모바일 viewBox) |

```bash
# 오프라인 UI 검사 (Node.js, unzip 필요)
node tests/test_reveal.js

# SVG 대시보드 재생성
python3 docs/figures/make_figures.py
```

## 알아둘 점

- 이 사이트는 **비영리 독립 연구 목적의 정적 사이트**이며 의료 행위를 제공하지 않습니다. 페이지 하단에도 이비인후과 전문의 상담 안내가 들어 있습니다.
- 루트 README가 밝히듯, **의학 정보와 외부 링크의 최신성은 별도 전문가 검토가 필요**합니다. 이 문서와 차트는 사이트의 구성·분량을 정리한 것이지 연구·의료 주장을 검증한 것이 아닙니다.
- 일부 논문 항목(저자·저널·연도)과 외부 링크는 사이트가 소개하는 값이며, 원문 대조·서지 검증을 이 저장소 작업에서 수행하지 않았습니다.
- 문의 섹션은 전송 서버가 없는 안내 전용이며, 개인정보·건강정보 입력란은 제거되어 있습니다(`input`/`textarea` 0개).
