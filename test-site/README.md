# 청담한빛안과 독립 테스트 홈페이지

기존 홈페이지 파일을 수정하지 않고 `test-site/`에 새로 만든 정적 HTML 테스트 버전입니다. 기존 CSS·JavaScript를 불러오지 않으며, 사진도 이 폴더 안에 복사해 사용합니다. 현재 사이트와 비교할 수 있고, 빌드나 패키지 설치가 필요하지 않습니다.

공개 테스트 주소: <https://cheongdamhanviteye.co.kr/test-site/>. 질환별 상세 시안은 <https://cheongdamhanviteye.co.kr/test-site/disease-preview/>에서 볼 수 있습니다. GitHub Pages 배포 후 실제 URL 응답을 확인하세요.

## 열기

`test-site/index.html`을 브라우저에서 직접 열어도 메인 화면·메뉴·갤러리·진료시간 안내가 동작합니다.

기존 상세 페이지까지 HTTP로 비교하려면 프로젝트 루트에서 실행합니다.

```powershell
node test-site/preview-server.cjs
```

주소: <http://127.0.0.1:8892/test-site/>. 종료: `Ctrl+C`.

Apache를 사용 중이고 DocumentRoot가 이 프로젝트 루트라면 `/test-site/`로 접근합니다. 이 버전은 예약을 접수하지 않습니다. 전화상담 링크는 기존 병원 전화번호로 연결됩니다.

## 참고 사이트 분석

참고: <https://tigereye.co.kr/>. 2026-12-01 브라우저의 실제 PC·모바일 화면과 메뉴를 확인했습니다.

| 참고 사이트에서 확인한 구성 | 테스트 버전에 적용한 구성 |
| --- | --- |
| 상단 전화번호·중앙 로고와 6개 메뉴의 2단 헤더 | 청담한빛안과 로고·전화번호와 기존 6개 메뉴 |
| 사진 위에 겹치는 반투명 헤더, 스크롤 후 짙은 메뉴 고정 | 짙은 갈색 헤더, PC 스크롤 시 상단 로고 줄을 줄이고 메뉴 유지 |
| 화면을 크게 채우는 수술 사진 슬라이드 | 실제 수술 사진·검사실·병원 입구 3장과 기존 소개 문구 |
| 사진과 갈색 소개 패널을 교차·중첩한 의료진 영역 | 박영숙·홍소진 의료진 소개 2개 |
| 망막·황반변성·백내장·드림렌즈의 2×2 진료 패널 | 망막·백내장·안구건조증/IPL·어린이근시억제치료 |
| 병원 내부 사진 캐러셀 | 기존 둘러보기 사진 4장과 썸네일 선택 |
| 공지사항 제목과 목록 | 원본에서 확인 가능한 진료시간·비급여·방문 안내 목록 |
| 전화·위치·진료시간·바로가기 푸터 | 청담한빛안과의 실제 연락처·위치·진료시간 |
| 모바일 로고·전화·햄버거 메뉴 | 모바일 대화상자 메뉴와 진료과목 펼침 |

참고 사이트의 소스·브랜드·사진·문구를 복제하지 않고 시각적 구조를 새 HTML/CSS로 구현했습니다. 참조 사이트의 팝업 공지와 날짜는 이식하지 않았습니다. 슬라이드는 수동 전환입니다.

## 내용 및 사진 출처

텍스트: 프로젝트의 `index.html`, `index.html@link=nwrtn6d4.html`, `index.html@link=retino.html`, `index.html@link=aah9jkzv.html`, `index.html@link=pt7raae2.html`, `footer.html`.

의료진 사진은 새 프로필 사진으로 가공하거나 인물 신원을 추가 추정하지 않고 기존 페이지에서 사용하는 진료·수술 장면으로 표시합니다. 경력 연수·수술 건수는 원본 페이지마다 표기가 달라 이 테스트에서는 새로 강조하지 않았습니다.

| 테스트 파일 | 프로젝트의 원본 |
| --- | --- |
| `assets/logo.png` | `img/home-logo.png` |
| `assets/surgery.png` | `modo-phinf.pstatic.net/20240505_115/1714889884466kdPJT_PNG/mosal1qpq2.png` |
| `assets/examination.jpg` | `modo-phinf.pstatic.net/20211110_200/1636534798537lIbYm_JPEG/mosaDpJeL8.jpeg` |
| `assets/reception.jpg` | `modo-phinf.pstatic.net/20211110_161/1636534804024CeUTm_JPEG/mosakoB9KU.jpeg` |
| `assets/operating-center.jpg` | `modo-phinf.pstatic.net/20211110_295/1636534800633pOyaW_JPEG/mosaH5M1aa.jpeg` |
| `assets/microscope.jpg` | `modo-phinf.pstatic.net/20211110_144/1636534799283vuhX2_JPEG/mosaMFaHXO.jpeg` |
| `assets/entrance.jpg` | `img/title_bg.jpg` |
| `assets/ipl-treatment.png` | `img/Hongsojin.png` |

## 파일 구성

- `index.html`: 전체 섹션과 내용.
- `style.css`: 테스트 전용 스타일과 반응형 설정.
- `theme-bright.css`: 기존 메인의 밝은 아이보리·화이트·로즈 핑크 계열을 적용하는 색상 전용 스타일. 본문의 폭과 배치는 변경하지 않습니다.
- `app.js`: 메뉴, 사진 전환, 진료시간 안내.
- `motion.js`: 메인 문구의 순차 등장과 섹션별 1회 스크롤 등장 효과. 사진·패널은 좌우에서 16~28px 이동하며 약 0.85초에 걸쳐 나타납니다. 운영체제의 움직임 줄이기 설정에서는 효과를 적용하지 않습니다.
- `assets/`: 복사한 기존 사진.
- `preview-server.cjs`: 프로젝트를 로컬에서 열어보는 읽기 전용 서버.

진료과목과 비급여 등의 상세 링크는 `../index.html@link=*.html`로 기존 페이지에 연결합니다. 기존 상세 페이지 자체의 레이아웃이나 동작은 변경하지 않았습니다. 테스트 페이지에 `noindex, nofollow`를 지정했습니다. 공개 적용 전에는 최신 의료진 정보·진료시간·게시할 사진의 적합성을 확인하면 됩니다.

## 확인한 항목

- 기존 파일 169개를 작업 전후 SHA-256 해시로 비교하여 변경 없음 확인.
- HTML의 로컬 이미지·스크립트·상세 페이지 링크·내부 앵커 존재 확인.
- 미리보기 서버에서 HTML·CSS·JavaScript·대표 이미지 HTTP 200 확인.
- 320 / 390 / 768 / 1024 / 1440px에서 가로 넘침 없음 확인.
- PC 헤더 고정, 메인 사진 전환, 내부 갤러리 전환, 진료시간 대화상자 확인.
- 모바일 메뉴와 진료과목 하위 메뉴 확인.
- JavaScript 구문 검사 통과.

실제 전화 연결·예약 접수·외부 배포는 실행하지 않았습니다. 기존 상세 페이지를 새 디자인으로 바꾸는 작업도 이번 범위에 포함하지 않았습니다.

## 2026-12-02 첫 화면 변경

기존 index.html의 진료실 배경을 assets/hero-background.png로 복사하고, 같은 핵심 문구와 세 가지 강점을 라이브 텍스트·SVG로 재사용했습니다. intro.css는 테스트 첫 화면만 꾸미며, 아래 의료진·진료과목·공간 안내는 계속 스크롤로 이어집니다. 첫 화면의 사진 슬라이드와 전환 버튼은 제거했습니다.

## 질환별 상세 시안

disease-preview/에 황반변성(index.html), 당뇨망막병증(diabetic.html), 망막변성·열공·박리(retinal.html), 노안·백내장(cataract.html) 상세 시안을 분리했습니다. retina.html은 전체 안내이며 테스트 메뉴와 연결합니다. 직접 만든 SVG는 설명용 모식도입니다. 각 페이지에 근거 자료와 의료진 검토 전 상태를 표시했습니다. 기존 운영 페이지와 공통 리소스는 이번 상세 시안 작업에서 수정하지 않았습니다.
