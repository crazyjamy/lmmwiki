---
분류: 운영과 기록
순서: 1
메뉴: 저장과 배포
---

# 저장과 배포

## 2026-12-11 · 선물 50종 및 공유 재료 경제 집중 QA (테스트판)

[테스트 커밋 8982563](https://github.com/crazyjamy/dustgame/commit/8982563dfab9ae4ed2f8c76601655213fac872e1) · Vercel success. 공개판 779a61b 및 테스트 접근 정책 유지.

- 50종 × 재료 3종 × XP 0/2/4/8/10 × 재고 0/1/3/4 = 3,000 독립 조건. 실제 선물 엔진으로 해금/재고/선호/대사 연결/재료 1 차감/골드·반짝이·성장·조합 재료 불변, 같은 한국 날짜 중복 방지 및 자정 이후 가능, 저장 복원 검사.
- 3종 재료별 실제 구매 6개 + 지정 탐험 귀환 1개 − 선물 1개 − 신규 장식 3개 − 도안 가구 제작 3개 = 잔량 0. 탐험 중 선물 불가, 재제작·중복 차감 방지, 장식 기본 복귀/무료 재장착 및 재접속 소유권 정상.
- 빈 재고 안내 추가(탐험·작은 상점), 소비 전 필요한 설치물명과 남은 수량을 한영 표시. 재료 부족으로 제작 불가한 경우 추가 경고 중복 제거. 제작·구매·배치·강화 workshop 저장 실패 시 상태 복원 및 실패 알림; 실제 UI 핸들러 VM 모의 실패 검사에서 제작/성공 렌더 미발생. 비용·해금·재료 수급·일일 제한 변화 없음.
- 추가 테스트 3개, 전체 152/152 통과. 실제 모바일 클릭/저장 실패 재현/감정 모션 프레임은 미검증. 기존 7일 시뮬레이션은 가정 기반이며 실사용 데이터 아님.

## 2026-12-11 · 가구 꾸미기 23종 전수 QA (테스트판)

[테스트 커밋 c6c53ee](https://github.com/crazyjamy/dustgame/commit/c6c53ee541f4d903e248c0c3727acb7486fd3ca8) · Vercel success. 공개 779a61b 유지, 접근 보호 변경 없음.

- 23종의 기본/기존/신규 69외형을 실제 게임 SVG 원화 함수와 장식 레이어 함수로 Lv.2 80px, Lv.10 36px 각각 정적 렌더링(총 138개). 카드 배경 #1f242a, 원화 opacity .65 적용. 실제 브라우저의 non-scaling-stroke/배치/조명 및 터치 실화면과는 구분한다.
- 별빛 분광기(prism): 기존 장식과 신형의 유사한 사선 프레임 → 세 꼭짓점의 결정으로 차별화, 중앙 분광선 유지. 궤도 실험실(workbench): 신규 트레이가 기존 계기판을 가림 → 하단 트레이로 이동하여 화면 노출. 나머지 21종 보존. 신규 장식의 이름·재료·비용·효과·좌표계 52×52 유지.
- 23종 × Lv.1/2/10 × 재료 0/1/2/3/6 × 기존/신규 2종 = 690개 독립 상태 조합. 조건부 제작·재료 차감·실패 무변경 및 성공 시 재접속, 기본 복귀, 무료 재장착, 강화/배치/골드/반짝이 보존 검사. 추가 자동 테스트 2개, 전체 149/149 통과. 별모빌 제외.
- 실제 모바일 장식 선택/제작/재접속 클릭 플레이 및 홈 배치·별과의 조화/실기기 스트로크 검증은 미완료. 본 작업은 정적 원화 렌더 및 엔진 테스트이며 실제 모바일 화면이라고 표기하지 않는다.

## 2026-12-11 공개판 공통 스타일 2차 회귀 QA

- 공개판 779a61b, 실제 공개 URL의 1363×936 브라우저에서 모은 별 → 솔라 Lv.2 → 좋아하는 설치물 → 설치물 보기 → 보유 설치물 → 가구 상세 및 복귀 정상. 별 상세 아이콘 16~20px, 가구 목록 10개 아이콘 모두 16px 및 grid 정상. Lv.2 선물 버튼 미노출, Lv.1 장식 해금 안내 유지.
- 루미 → 기록: 보상/미열람 이야기 둘 다 없는 공개 저장에서 탐험 일지만 노출, 이전 탐험 1회 및 최근 30개 안내 유지. 직접 탐사 전용 기록 미노출. 탭 3열 grid, 공통 CSSOM 1,576개 정상.
- 루미 → 별자리: 12/11 마차부자리, 12/10 카시오페이아자리 전환, 오늘 버튼 활성/비활성 및 복귀 정상. 관측/이야기 진행도와 비교 하늘 카드 정상 표시.
- 공개 릴리스 코드로 관련 자동 회귀 19/19 통과(기록 4상태, 읽음 제거, 직접 탐사 비노출, 30개/5개 페이지, 스크롤, 모바일 팝업 CSS, 스타일 분할 등).
- 공개 실제 화면의 나머지 3가지 보상/미열람 조합 및 모바일 실기기 렌더링은 미검증. 로컬 Chromium 실행 파일 부재 및 클라우드 브라우저 모바일 크기 조절 미지원. 플레이 보상 소비, 성장, 설정 및 배포 변경 없음.

## 2026-12-11 공개판 공통 스타일 복구 완료

- 테스트 수정 커밋 `9d672b2`의 스타일 전달 변경만 공개판 `779a61b`에 반영. GitHub Pages workflow #107 성공.
- 원본 공통 CSS의 규칙 및 순서를 유지한 4개 파일로 분할. 회귀 테스트 147/147 통과.
- 공개 URL 실제 브라우저 1363×936에서 은하계 → 행성 고리 → 이야기 읽기 확인. CSSOM 규칙 467+530+450+129=1,576개 정상 로드. 이전 0개.
- 가구 이야기 목록: block/decimal 및 5,244px 높이 → grid/none 및 811.75px. 행 flex, 높이 70.375px. 잠금/책 아이콘 16×16px. 실제 캡처에서 모달 및 타임라인 정상.
- 기존 보상·성장·재료·저장 로직은 수정하지 않았으며 QA 중 보상 수령/업그레이드를 하지 않음. 비공개 테스트 설정도 변경하지 않음.
- CSS 전달 실패의 근본 원인은 확정하지 않음. 실기기 모바일 및 전체 화면 전수 QA는 별도 검증 대상.

## 2026-12-11 공개 안정화 후속 (테스트)
- 공통 스타일 전달 문제를 실제 공개 데스크톱 브라우저에서 관측. 테스트 9d672b21d5d7ee09e033dbde1575b84b9d8d3b5c, 147/147. 원본 galaxy-theme.css 변경 시 node scripts/split-galaxy-theme.mjs 실행, 분할 파일이 원본과 동일한지 테스트. 공개판 변경 전 별도 승인 및 브라우저 확인 필요.

## 2026-12-11 공개 반영 (사용자 승인)
- 혜린님 공개 배포 승인(2026-12-11). 공개 main `611d00745be6b88cc4a7722b7f5bea74cdfcd1ae`, 테스트 d5cca0b. 신규 선물(50종), 장식 23종, 32종 감정 라이브 정책 및 이야기 연계, 직접 탐사 비노출/기존 재개 보존, 일반 탐험 상세 최근 30개/5개씩 더 보기. 기존 보상·저장 호환 자동 검증 146/146, 실패·건너뜀 0. 실제 모바일 시각·프레임 QA 미완료 상태에서 사용자 명시 승인으로 공개 전환. 테스트 사이트 인증 보호 변경 없음.
- 공개 주소: https://crazyjamy.github.io/dustgame/ ; 테스트 브랜치와 접근 정책 유지. 배포 워크플로 106.
- GitHub Actions Pages 106 성공 확인(커밋 611d007). 공개 주소 실제 브라우저 접속 성공: 이전 저장의 솔라 Lv.2·골드 275·반짝이 24 확인, 루미 → 탐험/별자리/기록 중 기록 이동 성공, 기존 누적 1회 및 최근 30개 문구 확인, 직접 탐사 미노출, 보상·새 이야기 없는 상태에서 빈 섹션 미노출. 재화 수령/소비는 실행하지 않음. 실제 모바일 실기기·선물/장식 UI·FPS 미검증.


## 2026-12-11 모바일 최종 QA 진행 상태
- 테스트 `d5cca0b1332344d16614eba4b59f1340f27adecf`, npm test 146/146, 실패·건너뜀 0. 입력 충돌 보완. 저장 형식, 보상, 공개판 변경 없음.
- 로컬 Chromium 본체 누락 및 Vercel 인증 origin 권한 제한으로 실제 브라우저/실기기 QA 미완료. 일반 사용자 접근 제한 유지. 공개 배포 승인 전 실제 시각 검증 대기.

## 2026-12-11 종합 회귀 검증
- 테스트판 커밋 `1d82e8c461ec6679a02d9dbb2acd3baa54e72112`, 자동 테스트 144/144. 신규 성장/탐험/선물 저장 재접속, 기존 장식 소유와 무료 재장착 확인. 기존 저장 형식 변경 없음.
- 비공개 Vercel 접근 제한 유지; 실제 모바일 화면/프레임 및 사람이 직접 플레이하는 UX 검증은 인증 접근 환경에서 별도 확인. 공개 게임 미배포.

## 2026-12-11 · 테스트판 접근 정책 확정

혜린님 요청에 따라 Vercel 테스트 사이트는 일반 사용자 접근 금지, Vercel Authentication 등 배포 보호 유지. 공개 게임은 기존 공개 주소 유지. QA는 로컬 코드 및 승인된 세션을 이용하며 인증 보호를 우회하지 않는다. 실제 화면 미검증은 자동 검사 결과와 분리. [P1 QA](log.md#dec11-p1-qa).

## 2026-12-11 · P0 저장/모션 QA 후속

테스트 [48abda9](https://github.com/crazyjamy/dustgame/commit/48abda99b47f9045a0da1643049c21b8b0de40db). 134개 자동 테스트 통과. 이전 필드 없는 저장 복원 및 재료 부족 실패 시 보유량/소유권 불변 확인. 기존 장식 경로 저장 실패 롤백 추가. Vercel 로그인 제한으로 실제 브라우저 재접속 및 모바일 시각 검증 미완료. 공개 main 유지.

## 2026-12-11 · 생활 감정/선물/장식 테스트 릴리스

승인 범위는 테스트만. [테스트 커밋 c181f61](https://github.com/crazyjamy/dustgame/commit/c181f617e00f34a5210691ddf296bb0d620a4c94). 공개 main 유지. 신규 선택 저장 필드 starGifts 및 starTrips.newOrnaments는 기존 필드를 덮어쓰지 않는다. 133개 자동 테스트 통과. 실제 모바일, 저장 재접속 플레이 및 Vercel 접근 검증과 감정 매끄러움 확인 후 별도 공개 승인.

<a id="dec10-release-matrix"></a>

## 2026-12-10 · 공개/테스트 분리 기준

| 채널 | 확인한 저장소 HEAD | 현재 범위 |
|---|---|---|
| 공개 main / GitHub Pages | [9748788](https://github.com/crazyjamy/dustgame/commit/9748788857ed7e77157c295fe7303f3d289278a7) | 직접 탐사 신규 진입 없음, 기존 재개·귀환 보존; 통합 일지 전체 보관 및 5개씩 더 보기 |
| Vercel 테스트 codex/vercel-preview | [91d600a](https://github.com/crazyjamy/dustgame/commit/91d600a0a229c909700c2c4698b6035d225056ec) | 직접 탐사 기록 숨김, 30개 일반 귀환 상세, 32종 감정 독립 검증; Vercel success |
| 기획 | 위키 상세안 | 선물 소비·선호 기록·신규 장식·실제 일상 감정·걸음 센서 미구현 |

2026-12-10 브랜치 HEAD 확인. 이 문서 통합 작업에서 게임 코드/공개 배포/저장 변경 없음. 공개판 반영 범위는 [변경 기록](log.md#dec10-thread-policy) 기준이며 이전 날짜의 버전 표는 역사 기록으로 유지.

<a id="itch-launch"></a>

## itch.io의 첫 실행 언어와 게임 실행 집계

2026-12-04 · 테스트판 379와 itch.io 업로드용 `where-stars-stay-itch.zip`은 저장된 언어가 없을 때 첫 안내부터 영어로 연다. 언어를 이미 선택한 플레이어는 저장된 한국어 또는 영어로 시작한다. 언어 항목이 없는 예전 설정은 나머지 값을 유지하며 영어를 기본으로 사용한다. GitHub Pages 공개 빌드 1.13.81-4c38fe76의 기본 언어는 한국어다.

itch.io 배포 파일은 기존 Google 태그와 GA4 측정 ID를 사용한다. itch.io의 게임 프레임이 시작될 때 `itch_game_open`을 한 번 보낸다. 한 사람이 새로고침하면 실행 횟수가 한 번 늘어난다. 게임 소개 페이지만 본 방문은 이 이벤트에 포함되지 않는다. 운영자는 업로드 후 게임을 실행하고 GA4 **보고서 → 실시간 → 이벤트 이름별 이벤트 수**에서 확인한다. [Google 실시간 보고서](https://support.google.com/analytics/answer/9271392?hl=ko)

첫 배포 ZIP은 공개 빌드 1.13.81-4c38fe76에서 만들었고, itch.io 빌드 표기는 1.13.81-4c38fe76-itch.1이다. 브라우저에서 ZIP의 파일을 서로 다른 도메인의 페이지와 게임 프레임으로 열어 영어 첫 실행, 한국어 선택 후 재접속, 영어로 재전환, 분석 태그가 차단된 경우의 플레이를 확인했다. 실제 Google 태그가 만든 요청을 전송 직전에 검사해 게임을 열 때마다 `itch_game_open`이 한 번 기록되는 것을 확인했다. 전달한 ZIP의 파일 97개는 [게임 저장소의 itch.io 빌드 소스](https://github.com/crazyjamy/dustgame/tree/4f92501fe96e79894b1656096a24d949d8c46b19/web)와 일치한다. [게임 배포 문서](https://github.com/crazyjamy/dustgame/blob/main/DEPLOY.md#itch-html5)에 같은 파일명으로 ZIP을 다시 만드는 명령과 업데이트 절차를 기록했다. itch.io 실서비스 업로드와 GA4 운영 보고서 수신은 미확인이다.

### 2026-12-04 공개판과 itch.3

공개 게임 빌드는 `1.13.81-7856ff17`, itch.io 업로드 파일은 `where-stars-stay-itch.zip`이며 빌드 표기는 `1.13.81-7856ff17-itch.3`이다. 두 배포본에서 영어 문구와 하단 은하계 탭 아이콘을 확인했다. GitHub Pages의 첫 실행 언어는 한국어, itch.io용 ZIP의 첫 실행 언어는 영어다. ZIP을 영어로 실행하고 한국어로 바꾼 뒤 재접속해 선택이 유지되는지 확인했다. 게임 프레임을 열 때 발생하는 실행 이벤트도 검증했다. itch.io 운영 페이지 파일 교체는 별도 단계다. [itch.3 소스](https://github.com/crazyjamy/dustgame/tree/9fb0ed7fb5a2956977213a98c50720d3a8686b0e/web)

### 영어 문구와 기존 저장 기록

2026-12-04 · 프로젝트 담당자의 영어판 점검 요청에 따라 테스트판 380과 itch.io 빌드 `1.13.81-4c38fe76-itch.2`의 문구를 수정했다. 업로드 파일명은 `where-stars-stay-itch.zip`이다. [itch.io 빌드 소스](https://github.com/crazyjamy/dustgame/tree/c9adbff26b5e9f9337d31b8bfa09883875720570/web)

- 설치물은 설정·나리의 임무·보관함·별 상세에서 *Furniture*로 부른다. 설치물에 붙이는 장식은 *ornament*로 구분한다.
- 버튼에는 행동을 쓴다. 보상과 효과는 수량과 발생 조건을 함께 표시한다. 예를 들어 *Collect sparkles*는 받기 버튼이고, *+1 sparkle for a new postcard*는 새 엽서 한 장을 받았을 때의 추가 효과다.
- 탐험 메모는 별이 보고 들은 일을 자기 목소리로 들려준다. 생활 수첩은 이미 저장된 한국어 원문도 선택 언어로 표시한다. 플레이어가 붙인 별명은 엽서 안에서도 그대로 쓴다.
- 영어 점검에는 처음 안내, 성장·골드 예시, 성장 지도 보상, 설치물 효과표, 장식 제작, 탐험 발견과 과거 수첩을 포함한다. 언어 선택지의 ‘한국어’는 한국어 사용자가 알아볼 수 있게 원어로 표시한다.

<a id="reading-dialog-width-public"></a>

## 2026-12-04 · 설치물 효과표와 PC 팝업 너비

공개 빌드 **1.13.81-4c38fe76**. 공개판 코드로 360·390·700·701·1280px 화면에서 설치물 효과표와 소리 설정의 크기를 비교했다. 한국어·영어에서 설치물 20종의 Lv.1·Lv.10 효과가 이전과 같고, 표의 마지막 행에서 뒤로가면 설정 목록의 원래 위치와 선택 항목이 복원됐다. 공개판 자동 테스트 38개 통과. [게임 소스](https://github.com/crazyjamy/dustgame/commit/4c38fe76e7572409787314cc9175cd175817b8ae) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47315619478) · [디자인 기준](design/components.md#reading-dialog-size)

## 2026-12-04 · 소리·설치물 효과 팝업과 설정 복귀

공개 빌드 **1.13.81-fa0d4e34**에 테스트판 376·377의 설정 팝업을 적용했다. 설정에서 연 하위 화면은 왼쪽 화살표로 직전 화면의 위치를 복원하고, 오른쪽 ×로 게임에 돌아간다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [검증 경로](sources.md#settings-navigation-public) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47312775517)

## 2026-12-04 · 처음 안내 다시 보기와 설정 화면

공개 빌드 **1.13.81-24410ed1**. 테스트판 374·375의 UI를 공개 게임에 반영했다. 첫 방문 안내와 설정에서 여는 다시 보기의 진입 경로를 각각 확인했다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [공개판 확인 기록](sources.md#settings-ui-public) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47308506927)

## 2026-12-04 · 별·가구 팝업의 은청색 쉬머

테스트판 373에서 승인한 단서와 장식 재료의 순서·밝기·속도를 공개 빌드 **1.13.81-e2b9e94e**에 반영했다. [모션 가이드](design/motion.md#popup-cue-shimmer) · [공개 게임](https://crazyjamy.github.io/dustgame/) · [배포 결과](https://github.com/crazyjamy/dustgame/actions/runs/47302733341)

## 2026-12-04 · 공개판 탐험 재료와 이야기

공개 빌드 **1.13.81-0cd592f8**. 테스트판 369~370의 우주 재료·원화·원고와 수첩 열람 기능을 공개 게임에 연결했다. 6개 임무에서 이전 공개 저장의 보상 1회 지급·재료 3개 제작을 대조했고, 390px 브라우저에서 한영 21편 열람 및 읽음 저장 복원을 확인했다. 공개판 자동 테스트 38개 통과. [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/47296687080) · [한국어·영어 원고](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/travel-chapters.mjs) · [탐험 조건과 보상](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/star-trips.mjs)

<a id="public-section-motion"></a>

## 2026-12-03 · 화면과 팝업의 순차 등장 공개

프로젝트 담당자의 최종 업로드 요청으로 게임 빌드 **1.13.81-a71c6bdf**를 공개했다. 게임 자동 검사 38개와 모바일 웹 빌드가 통과했다. Pages 배포 성공 후 공개 버전 파일이 저장소와 바이트 단위로 일치함을 확인했다. [공개 게임 소스](https://github.com/crazyjamy/dustgame/commit/a71c6bdfcbfafec38dd44cd993c0c8fb67d2f8b9) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47053829701) · [모션 가이드](design/motion.md#popup-section-motion)

<a id="tonight-widget-release"></a>

## 2026-12-02 · iOS ‘오늘 밤 별자리’ 위젯 공개 (게임 저장소)

프로젝트 담당자의 최종 승인에 따라 게임 저장소 `main`에 [`d7db51e`](https://github.com/crazyjamy/dustgame/commit/d7db51e)를 올렸다. 같은 날 공개된 가구 꾸미기 커밋(`46f6eee`) 위에 다시 얹고 자동 테스트 38개 통과와 iPhone 18 Pro 시뮬레이터 빌드를 확인했다. 변경은 `ios/`·`mobile/`·`tests/`에만 있어 웹 게임 파일과 GitHub Pages 배포는 바뀌지 않았다(Pages 워크플로 미실행). App Store·TestFlight·실기기 배포는 하지 않았다. 실기기에서 쓰려면 Apple 개발자 계정에 앱 그룹 `group.io.github.crazyjamy.dustgame`을 등록해야 한다. [앱 위젯](widget-ideas.md#tonight-widget-build) · [위젯 디자인](design/screens.md#tonight-widget)

## 2026-12-01 · 엽서 개편 공개 배포

공개 웹 빌드 **1.13.81-5e9dced4**. 프로젝트 담당자의 최종 승인 범위인 엽서 개편을 GitHub Pages에 반영했다. 모바일 검증은 브라우저 에뮬레이션에서 수행했다. [배포 실행](https://github.com/crazyjamy/dustgame/actions/runs/46602236101) · [공개판 근거](sources.md#public-postcards)

<a id="ios-5bcf25d8"></a>

## 2026-12-01 · iOS 앱에 1.13.81-5bcf25d8 반영 (시뮬레이터)

프로젝트 담당자의 요청으로 [공개 웹 빌드](#share-preview) **1.13.81-5bcf25d8**을 iOS 앱에 넣었다. `npm run ios:sync`로 `web/`을 `ios/App/App/public/`에 복사했고, 복사된 `VERSION.json`의 빌드가 같은 것을 확인했다. 복사본과 빌드 결과는 Git에서 제외되는 폴더라 게임 저장소 커밋은 없다. 이전 iOS 반영(1.13.81-40e8e832) 이후의 공개 변경이 함께 들어갔다. [복사 방지](design/principles.md#copy-guard)도 이번에 처음 iOS 앱에 들어갔다.

| 확인 | 결과 |
| --- | --- |
| Xcode 27.2 · iPhone 18 Pro 시뮬레이터 Debug 빌드 | 성공 |
| 시뮬레이터 설치·실행 | 첫 화면(은하계, 재화, 루미·나리, 은하계 생활 수첩 팝업) 표시. 기존 기록 없는 새 게임 상태 |
| 시뮬레이터 화면 | Xcode 27의 Device Hub로 열어 프로젝트 담당자가 직접 테스트하도록 준비 |
| 복사 방지·별명 입력칸·홈 설치물 길게 누르기 | 미확인 |
| 실기기·TestFlight·App Store | 하지 않음 |
| Android 반영 | 하지 않음 |

<a id="share-preview"></a>

## 2026-12-01 · 링크 공유 미리보기 공개

프로젝트 담당자의 공개 요청으로 웹 빌드 **1.13.81-5bcf25d8**을 공개했다. 게임 주소를 메신저나 SNS에 붙여 넣으면 제목 ‘별이 머무는 곳’, 소개 문장, 별 친구들이 있는 엽서 이미지가 미리보기로 나오도록 `web/index.html`에 Open Graph·Twitter 카드 태그를 넣었다. 공유 이미지는 `web/assets/share-cover.png`(1408×1117, 약 2.9MB)다. 게임 화면과 저장 방식은 바뀌지 않았다.

| 확인 | 결과 |
| --- | --- |
| 자동 테스트 | 26개 통과 |
| Pages 배포 | [GitHub Actions 성공](https://github.com/crazyjamy/dustgame/actions/runs/46557807018) |
| 공개 주소 | 버전 파일이 저장소와 바이트 단위로 일치. 페이지에 `og:image` 태그가 있고, 공유 이미지가 200 응답으로 저장소 파일과 바이트 단위로 일치 |
| 비공개 테스트 사이트 | 거치지 않음. 공개 주소를 가리키는 공유 태그만 바뀌어 프로젝트 담당자의 요청으로 바로 공개했다. |
| 실제 공유 미리보기 | 카카오톡·SNS 등에서 미리보기가 어떻게 보이는지는 **미확인** |

[게임 변경](https://github.com/crazyjamy/dustgame/commit/5bcf25d887df1f32a28cc8a1f75033f91db7a12f) · [빌드 식별자 갱신](https://github.com/crazyjamy/dustgame/commit/1891b30) · [공개 버전 파일 사본](../raw/2026-12-01-share-preview/live-VERSION.json)

<a id="public-549dfa07"></a>

## 2026-12-01 · 공개 웹 빌드 1.13.81-549dfa07 확인

2026-12-01 공개 주소의 [버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json)을 확인했다. 빌드는 **1.13.81-549dfa07**이었다. 게임 저장소 `main`의 `web/VERSION.json`(커밋 `9678085`)과 바이트 단위로 일치한다. [공개 버전 파일 사본](../raw/2026-12-01-public-549dfa07/live-VERSION.json)

[모험 엽서 공개](#postcard-release)의 1.13.81-434e6564 이후 게임 저장소 `main`의 빌드 식별자는 아래 순서로 바뀌었다. 공개 주소에서 직접 확인한 빌드는 마지막 549dfa07뿐이다. 중간 빌드가 공개 주소에 올라갔는지는 따로 확인하지 않았다.

| 빌드 | 소스 커밋 | 변경 | 위키 기록 |
| --- | --- | --- | --- |
| 1.13.81-f72b4696 | `f72b469` | 게임 안 글자·이미지 복사 방지 | [디자인 가이드](design/principles.md#copy-guard) |
| 1.13.81-dc7cafe3 | `dc7cafe` | 별자리 달력 날짜 조작과 미발견 별 단서 간격 | [디자인 가이드](design/changelog.md#mobile-popup-spacing) |
| 1.13.81-1b9647fa | `1b9647f` | 전체 기록 Menu V4와 별 생성 Infinity | [디자인 가이드](design/changelog.md#reader-birth-icons) |
| 1.13.81-549dfa07 | `549dfa0` | 루미의 탐험 수첩과 나리의 임무·보상 화면 | [탐험 정책](currency-adventure.md#lumi-notebook) · [탭 기준](design/screens.md#nari-lumi-tabs) |

<a id="postcard-release"></a>

## 2026-11-30 · 모험 엽서와 공통 컴포넌트 공개

프로젝트 담당자의 요청으로 웹 빌드 **1.13.81-434e6564**를 공개했다. 공개 주소의 버전 파일과 한·영 엽서 제목 파일은 저장소의 배포본과 바이트 단위로 일치했다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [배포 커밋](https://github.com/crazyjamy/dustgame/commit/9ee5015446ccfe1374f47c2719cd2e14631d6b64) · [Pages 실행](https://github.com/crazyjamy/dustgame/actions/runs/46371937747)

| 확인 환경 | 결과 |
| --- | --- |
| 자동 테스트 | 26개 통과. 모험 엽서 150장의 한국어·영어 제목이 각 언어에서 고유하고 수신 기록과 일치했다. 이전 저장 파일을 다시 읽거나 가져오는 경우도 확인했다. |
| 공개 웹 · Chrome 320px | 이전 제목이 같던 솔라와 시리온 엽서를 임시 저장 기록으로 열었다. 모은 별 목록, 엽서 상세, 별의 기록, 생활 수첩에서 새 제목을 한국어·영어로 확인했다. |
| 로컬 웹 · Chrome 320·390·1080px | 필터와 포커스 복귀, 소개 펼치기, 새 엽서에서 귀환 결과로 이동하기, 수첩에서 제작한 가구의 보관함 반영을 확인했다. |

[모험 엽서 제목 150장](currency-adventure.md#postcard-titles) · [공통 컴포넌트](design/components.md#journal-components) · [공개 파일 사본](sources.md#postcard-titles)

<a id="public-game-design"></a>

## 2026-11-30 · 별 성장 디자인과 라이선스 메뉴 공개

[공개 웹 게임](https://crazyjamy.github.io/dustgame/)에 **1.13.81-db864d7d**를 배포했다. 도감에서 별 하나의 다섯 성장 윤곽을 구별할 수 있고, 설정의 **라이선스와 출처**에서 아이콘·글꼴·모바일 구성요소의 원문을 펼쳐 읽을 수 있다. [디자인 가이드](design/art-icons.md#game-licenses)

- 공개 주소의 Chrome에서 색상·여백 토큰 적용, 도감 아이콘 반응과 성장 윤곽을 확인했다. 320px와 1080px에서 한국어·영어로 라이선스 파일 9개를 모두 열었고, 설정으로 돌아오면 같은 버튼에 포커스가 돌아왔다.
- 자동 테스트 19개가 통과했다. 처음 두 배포에서는 업로드 직후 Pages가 파일을 찾지 못했다. 업로드가 끝나야 배포 작업이 시작되도록 바꾼 뒤 성공했다. [GitHub Actions 실행 결과](https://github.com/crazyjamy/dustgame/actions/runs/46360603478) · [공개 버전 파일 사본](../raw/2026-11-30-public-game-design/live-VERSION.json)

<a id="ios-40e8e832"></a>

## 2026-11-30 · iOS 앱에 1.13.81-40e8e832 반영 (시뮬레이터)

프로젝트 담당자의 요청으로 [공개 웹 빌드](#public-comment-release) **1.13.81-40e8e832**를 iOS 앱에 넣었다. `npm run ios:sync`로 `web/`을 `ios/App/App/public/`에 복사했고, 복사된 `VERSION.json`의 빌드가 같은 것을 확인했다. 복사본과 빌드 결과는 Git에서 제외되는 폴더라 게임 저장소 커밋은 없다.

| 확인 | 결과 |
| --- | --- |
| Xcode 27.2 · iPhone 18 Pro 시뮬레이터(iOS 27.2) Debug 빌드 | 성공 |
| 시뮬레이터 설치·실행 | 첫 화면(은하계, 루미·나리, 탭 바, 재화) 표시 |
| 앱 안의 상점 카드·나리 부탁 카드·지정 탐험 화면 | 미확인 |
| 실기기·TestFlight·App Store | 하지 않음 |
| Android 반영 | 하지 않음 |

<a id="public-comment-release"></a>

## 2026-11-30 · 화면 코멘트 반영과 지정 탐험 공개

프로젝트 담당자의 배포 요청으로 **1.13.81-40e8e832**를 공개 웹 게임에 반영했다. 요청에 따라 바로 앞의 [별자리 달력 공개분](#public-sky-calendar)(`048cca4`)을 덮지 않도록 최신 `main` 위에 합쳤다. 소스 커밋 `40e8e83`, 빌드 표기 커밋 `f31c42a`. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/f31c42a) · [GitHub Actions](https://github.com/crazyjamy/dustgame/actions/runs/46337794851) · [버전 파일](../raw/2026-11-30-comment-release/live-VERSION.json)

- **포함한 변경:** 설치물 카드 정렬·간격, 나리의 부탁·설치물 상태별 카드, 생활 수첩 본문 정렬, 지정 탐험. [변경 내용](log.md) · [상태별 목록 카드](design/color.md#status-cards) · [지정 탐험 규칙](currency-adventure.md#chosen-trip)
- **합치기:** 로컬 작업은 `117de80` 기준이었다. 원격의 `a2af2a3`·`048cca4`를 먼저 받고, `dust.mjs`에서 겹친 세 곳(import 줄, 달력 상태 변수, 탐험 수첩 함수 머리)은 양쪽을 모두 살렸다.
- **캐시 표기:** 바뀐 `dust.mjs`·`galaxy-theme.css`·`star-trips.mjs`·`en-interface.mjs`·`en-ui-patterns-c.mjs`와 이를 가져오는 `english.mjs`·`language.mjs`의 `?v=`를 `40e8e832`로 바꿨다. 주소를 바꾸지 않는 정적 서버에서 일곱 파일이 새 표기로 오류 없이 불러와지는 것을 확인했다.
- **공개 웹:** Actions **Deploy web to Pages** 성공. 공개 버전 파일은 저장소 파일과 바이트 단위로 같다. 새 브라우저로 공개 주소를 열어 상점 카드(이야기 버튼이 효과 아래, 카드 높이 274px)와 별자리 달력 첫 화면(오늘 밤 별빛, 월간 이야기, 다음 행동)을 확인했고 스크립트 오류는 없었다.
- **자동 검사:** `npm test` 17개 통과.
- **미확인:** 공개 웹에서 지정 탐험 출발·귀환(로컬에서만 확인), 영어 화면, iOS·Android 앱 반영.

<a id="public-sky-calendar"></a>

## 2026-11-30 · 별자리 달력 개선 공개

프로젝트 담당자의 배포 요청으로 **1.13.81-a2af2a36**을 공개 웹 게임에 반영했다. 게임 배포 커밋은 `048cca4`, 달력 소스 커밋은 `a2af2a36`이다. [달력 사용법](monthly-constellations.md#sky-calendar-ui) · [게임 커밋](https://github.com/crazyjamy/dustgame/commit/048cca41bae3a05b69bb12f029effacb570ea262) · [GitHub Actions](https://github.com/crazyjamy/dustgame/actions/runs/46335050737) · [1.13.81-a2af2a36 버전 파일](../raw/2026-11-30-sky-calendar/live-VERSION.json)

- **로컬 320px:** 달 이동과 윤년 날짜 선택, 랜덤 탐험 시작, 귀환 보상 수령, 새 이야기 열림, 이야기에서 돌아올 때 선택 날짜와 포커스 복귀를 확인했다.
- **공개 웹:** 오늘 밤 별빛과 월간 이야기 진행률, 다음 행동 버튼, 날짜별 기록 펼치기, 이전 달 이동과 ‘오늘’ 복귀를 확인했다. 공개 버전 파일은 저장소 버전 파일과 바이트 단위로 일치했다.
- **자동 검사:** `npm test` 14개 통과. 이번 검증 범위는 브라우저용 웹 게임이다.

<a id="platform-structure"></a>

## 2026-11-29 · 게임 저장소의 웹·iOS·Android 구조 공개

프로젝트 담당자의 요청으로 게임 저장소 `main`을 웹·iOS·Android 세 갈래 구조로 정리했다. 처음에는 로컬에만 커밋했다. 이후 프로젝트 담당자가 이날 반영한 변경을 모두 GitHub에 올리도록 요청해 공개했다. 비공개 테스트 사이트는 거치지 않았다.

- **공개 결과:** `main` `5cb46a4..88f9a59`를 올렸다. Pages Source를 GitHub Actions로 바꾼 뒤 **Deploy web to Pages**가 성공했고, 공개 주소는 HTTP 200으로 열린다. [배포 기록 전사](../raw/2026-11-29-public-release/deploy-record.json) · [라이브 버전 파일](../raw/2026-11-29-public-release/live-VERSION.json)
- **함께 공개한 화면 변경:** 설치물 카드 이름을 카드 맨 위에 둔다. 상점 모아의 효과 문구는 [혜택 문구 기준](design/index.md)에 맞춰 `골드 한 번에 수령`으로 줄였다(영어 `Collect all gold at once`).
- **빌드 표기:** 공개 직후 라이브 `VERSION.json`은 `1.13.81-notes-dec01`(sourceCommit `52265e5a`)로 남아 있었다. 같은 날 커밋 `117de80`에서 빌드를 **`1.13.81-88f9a59f`**(sourceCommit `88f9a59`)로 바꾸고, 바뀐 파일의 `?v=` 캐시 표기도 갱신했다. Actions 배포가 성공했고 라이브 버전 파일에서 새 표기를 확인했다. [라이브 버전 파일](../raw/2026-11-29-build-88f9a59f/live-VERSION.json)
- **미확인:** 공개 페이지에서 브라우저로 직접 플레이하는 확인은 하지 않았다. 앱 스토어나 TestFlight 배포도 하지 않았다.

| 폴더 | 내용 |
| --- | --- |
| `web/` | 웹 게임 원본. 파일 내용은 그대로 두고 위치만 옮겼다. |
| `ios/` | Capacitor iOS 앱(Xcode). 이전에는 `codex/ios-capacitor` 브랜치에만 있었다. |
| `android/` | Capacitor 8.6.3 Android 앱(Android Studio). 이번에 새로 만들었다. iOS 전용 탭 바 대신 웹의 하단 메뉴를 쓴다. |
| `mobile/` | `web/`을 앱용 `www/`로 복사하는 빌드 스크립트와 앱 전용 기능 |

- **공개 배포 방식:** Pages는 `.github/workflows/pages.yml`이 `web/` 폴더를 배포한다. 게임 파일을 저장소 루트에 올리면 배포되지 않는다. 워크플로 파일을 올리려면 GitHub 토큰에 `workflow` 권한이 필요하다.
- **앱 반영:** 게임 수정은 `web/`에서 하고 `npm run ios:sync`, `npm run android:sync`로 앱에 복사한다.
- **Android 빌드 환경:** Gradle 8.14.3은 JDK 21에서 실행된다. Android Studio 2026.2 내장 JDK 25로는 실패한다(`Unsupported class file major version 69`).
- **함께 커밋한 작업분:** 커밋되지 않은 채 남아 있던 두 작업을 별도 커밋 `96081e7`으로 넣었다. 하나는 설치물 카드 이름을 맨 위에 두는 변경으로, [테스트판 변경](log.md)과 같은 취지다. 다른 하나는 iOS 모달 포커스와 탭 바 수정이다. 둘 다 위 요청에 따라 공개했다.

| 확인 | 결과 |
| --- | --- |
| 자동 테스트 `npm test` | 14개 통과 |
| iOS 시뮬레이터용 빌드 | 성공 |
| Android 디버그 APK | 성공 (JDK 21) |
| 앱에 들어간 게임 빌드 | 1.13.81-notes-dec01 |
| Actions Pages 배포 | 성공 (`88f9a59`) |
| 시뮬레이터·에뮬레이터·실기기 실행 | 미확인 |

커밋 `d23c376`(iOS 브랜치 병합) · `baa9c7c`(구조 정리) · `96081e7`(남아 있던 작업분) · `88f9a59`(모아 문구). 근거 · [검증 기록 전사](../raw/2026-11-29-platform-structure/verification.json) · [Pages 워크플로](../raw/2026-11-29-platform-structure/pages.yml) · [모바일 개발 안내](../raw/2026-11-29-platform-structure/mobile-README.md) · [배포 안내](../raw/2026-11-29-platform-structure/DEPLOY.md)

## 2026-11-29 · 생활 수첩과 은하계 성장 지도 공개

생활 수첩의 최근·과거 제목과 반짝이 안내를 정리하고, 성장 지도의 레벨 비교표와 상세 화면 이동 버튼을 공개 게임에 반영했다. 빌드 1.13.81-49b24e6e · 공개용 기능 테스트 180개 통과. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/5e2a58f208b6eae88809a49a0b114ed0a8ed1895) · [디자인 기준](design/components.md#secondary-navigation)

## 2026-11-29 · 시각 위계·명도·간격과 게임 안내 공개

테스트판 v256–258의 디자인과 문구 점검 결과를 공개 게임에 반영했다. 재료 구매, 설치물 획득·강화, 탐험 귀환 및 월간 이야기 안내를 포함한다. 공개 빌드는 1.13.81-cf4d2669다. [점검 결과](design/principles.md#review) · [공개 커밋](https://github.com/crazyjamy/dustgame/commit/5526c5b969825471baa64bd18a984eee51ae47f5)

## 2026-11-27 · 탐험 수첩·별 도감 공개 게임 반영

테스트에서 확인한 루미의 탐험 카드와 탭 사이 여백, 나리의 임무 탭, 별 상세의 설치물 단서·보조 버튼, 도감 요약 정리를 공개 게임 main에 반영했다. 빌드 1.13.81-720e20cb. 공개용 모듈 63개 연결 및 테스트 178개 통과. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/cc2404e24575bbaba03be381c7e9f1a8fb1f842e)

<a id="public-background-lines"></a>

## 2026-11-27 · 공개 은하계 배경의 장식 연결선 제거

프로젝트 담당자의 최종 승인으로 공개 GitHub Pages에 빌드 **1.13.81-bd316faf**를 반영했다. 반복 배경의 장식 연결선 4개를 제거했다. 별빛 점과 광원은 유지하며, 오늘의 별자리는 연결선을 표시하고 누르면 루미의 별자리 달력이 열린다.

공개 전후 Chrome의 모바일 너비 390px와 데스크톱 너비 1280px에서 첫 안내를 지나 은하계로 들어갔다. 반복 배경의 장식 연결선이 없고 별빛 점 183개가 유지되는지 확인했다. 오늘의 별자리를 눌러 달력을 연 뒤 닫고 새로고침해 별과 재화가 유지되는 것도 확인했다.

[디자인 기준](design/changelog.md#2026-11-26--은하계-배경의-별자리) · [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/e98b003bfe7d2e5c58d6b3719433bca01d5dfd19) · [라이브 버전](https://crazyjamy.github.io/dustgame/VERSION.json)

## 2026-11-27 · 가구 이야기와 영어 설정 공개 배포

프로젝트 담당자의 공개 반영 요청에 따라 테스트판 230의 변경을 공개 게임에 배포했다. 가구 이야기 목록과 본문을 분리하고, 설정의 한국어·영어 선택, 나리의 오늘의 부탁 탭, 가구·재료의 얇은 선화를 적용했다. 공개 주소에서 빌드 1.13.81-64ae6460, 기존 은하계와 생활 수첩, 설정의 두 언어 선택지를 확인했다. 배포본 자동 검사 178개 통과. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/b1e6e445a61e2f8f83d7a78467b4c97ca0a48d2b)

## 테스트와 공개 반영 기준 · 확정

2026-11-26 프로젝트 담당자 결정. 새 기능과 수정은 테스트 사이트에서 먼저 확인한다. 프로젝트 담당자가 해당 변경을 명시적으로 **최종**이라고 확정한 뒤에만 게임 저장소 `crazyjamy/dustgame`과 공개 GitHub Pages에 반영한다. 테스트 요청이나 위키 기록 요청은 공개 승인으로 취급하지 않는다. 위키에는 테스트 적용과 공개 적용을 구분해 기록한다.

- 기준 날짜: 2026-11-25 · v1.13.81
- 최종 수정일: 2026-12-06
- 출처: [버전 파일](../raw/v1.4.1/source/VERSION.json), [배포 안내](../raw/v1.4.1/source/DEPLOY.md), [화면·저장 처리](../raw/v1.4.1/source/dust.mjs), [기록 내보내기·불러오기](../raw/v1.4.1/source/save-files.mjs), [플레이어 설정](../raw/v1.4.1/source/player-settings.mjs)
- 상태: 2026-11-24 테스트 배포와 공개 버전 확인. 저장 키와 내보내기 스키마는 v1.13.12 코드에서도 확인했습니다.

<a id="development-workflow"></a>

## 개발 변경의 테스트·공개 절차

2026-11-26 최초 확정, 2026-12-08 프로젝트 담당자의 요청으로 Vercel 기반 검증을 정식 개발 절차로 확정했다. 기존 ChatGPT 테스트 주소는 과거 기록으로 보존하고 신규 웹 변경의 기본 검증 환경은 Vercel Preview로 한다. 비공개 테스트 사이트의 Vercel 로그인 보호는 유지하며 검증 편의를 위해 임의 해제하지 않는다.

1. 작업 전 위키 목차·변경 기록과 최신 확정 정책, 게임 저장소의 공개판 및 `codex/vercel-preview` 최신 커밋을 확인한다. 기존 미리보기 변경과 저장 데이터는 보존하고 정책 변경의 영향 화면·문구·보상을 함께 점검한다.
2. 기능 수정은 공개판과 분리된 `codex/vercel-preview`에서 진행한다. 변경 정책에 대응하는 회귀 테스트를 추가하거나 갱신하고, 배포할 정확한 변경분에서 `npm test` 전체를 실행한다. 실행 명령, 통과/실패/건너뜀 수와 실패 원인을 기록한다. 실패 시 수정 후 재실행하고 통과 전에는 배포하지 않는다.
3. 통과한 변경을 커밋·푸시하고 해당 커밋 SHA와 Vercel 상태(Ready 또는 GitHub의 Vercel success), 테스트 URL을 대조한다. 배포 실패 시 원인을 확인하고 재검증한다. 빌드 성공만으로 실제 UI나 기능 검증 완료를 선언하지 않는다.
4. [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 실제 진입 버튼부터 플레이한다. 모바일 우선으로 확인하고 변경에 따라 PC·한영·공통 디자인 가이드도 검증한다. 재현이 어려우면 DEV 장면을 사용하며 필요한 장면은 추가한다. 원고 미리보기와 실제 해금·보상 수령은 구분한다.
5. 저장·해금·보상 변경 시 기존 저장의 데이터 유지, 새로고침 후 진행도·재화·수령 여부, 중복 수령 방지, DEV 종료 후 일반 기록 유지까지 관련 범위에서 확인한다. 테스트와 공개판은 주소별 저장이 분리되므로 실제 사용자 기록을 초기화하지 않는다.
6. 작업 결과는 위키와 사용자에게 변경 범위, 테스트 명령 및 수치, 커밋 SHA, 배포 상태와 링크, 실제 플레이 경로·기대/관측 결과, 미확인·실패 항목으로 나누어 보고한다. 인증 보호나 환경 제한으로 접속할 수 없으면 브라우저 검증을 미완료로 기록하고 성공으로 간주하지 않는다.
7. 공개 게임은 프로젝트 담당자의 별도 명시적 승인과 관련 검증 완료 후 승인 범위만 반영한다. 공개 배포 후 해당 커밋과 배포 상태, 변경 경로를 다시 확인하고 테스트판과 공개판 이력을 각각 기록한다. 문서만 수정하는 작업은 게임 플레이 변경·배포로 보고하지 않는다.

[게임 개발 지침](https://github.com/crazyjamy/dustgame/blob/main/AGENTS.md) · [Vercel 검증 전환 기록](log.md#vercel-test-workflow)

<a id="dev-scenes"></a>

## 일반 플레이와 DEV 장면 선택

**2026-12-08 변경 확정:** DEV 모드·장면 선택·원고 미리보기는 Vercel 테스트 환경에만 제공한다. 공개 게임에서는 설정의 DEV 진입 버튼을 숨기고 `?dev=1`, `#dev-mode`, 이전 탭의 DEV 저장 플래그로도 연습 모드에 진입하지 않도록 한다. 일반 저장 기록을 유지한다. 아래 2026-12-06의 공개 DEV 경로는 이전 정책 기록이며, 2026-12-08 공개 소스에 반영했다. [공개 커밋 84c57e46](https://github.com/crazyjamy/dustgame/commit/84c57e468af0029d626c5564c0351f4deba7413a) · [Pages 배포 실행](https://github.com/crazyjamy/dustgame/actions/runs/48041748993).

설정에서 DEV 모드를 켠 뒤 ‘첫 두 번의 은하계 확장’, ‘첫 배웅 뒤에 남은 별’, ‘개별 배웅 직전’을 선택할 수 있다. 개별 배웅 직전 장면은 Lv.6과 성장 이야기 다섯 편 읽기를 충족한 일반 별의 상세에서 시작한다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/10d7c32d2dda987e4edfd02bdabef898c29309e1)

2026-12-06 · 고양이 개발자 제니. 공개 게임에서 별이나 이야기를 아직 얻지 않은 사람도 원하는 장면을 연습할 수 있다. 일반 플레이에서는 장면 선택 도구를 숨긴다.

| 공개 게임에서 하는 일 | 화면과 저장 결과 |
| --- | --- |
| 팝업 열기 | 설정에서 ‘새로운 은하계에서 시작’ 바로 아래의 ‘DEV 모드’ 버튼을 누른다. 버튼을 누르면 별도 팝업이 열리고 현재 모드를 유지한다. |
| DEV 켜기 | 팝업 상단 스위치를 켜면 같은 팝업 안에 장면 선택과 엽서 미리보기가 나타난다. 끈 상태에서는 장면 선택 도구를 숨긴다. |
| 장면 골라보기 | 별 상세와 성장 단계, 첫인사·성장 이야기·후일담, 합치기 직전, 배웅 직전, 엽서 귀환, 장식 제작, 보유 별이 없는 상태나 모두 보관 중인 상태를 고를 수 있다. |
| 엽서와 원고 읽기 | DEV 모드에서만 표시되는 ‘마지막 관측 엽서 미리보기’에서 50종의 한국어·영어 양면 원고를 읽는다. ‘월간 원고와 엽서 미리보기’에서 별자리 원고·완성 엽서·모험 엽서를 열 수 있다. |
| 다시 열기 | 연습 중에는 홈과 장면 화면의 ‘장면 선택’으로 같은 팝업을 열고, ‘다시 시작’으로 선택한 장면을 준비할 수 있다. 같은 탭에서 새로고침하면 진행 중인 장면과 연습 기록을 이어 간다. |
| 원래 은하계로 돌아가기 | ‘DEV 모드’ 팝업에서 스위치를 끄면 일반 기록으로 돌아가고 장면 선택 도구가 사라진다. 팝업을 닫으면 일반 은하계가 보인다. 일반 기록은 브라우저에, 연습 기록과 설정은 해당 탭에 저장한다. 연습에서 받은 별·엽서·재화는 일반 기록에 합산하지 않는다. |

**결정 근거.** 2026-12-06 프로젝트 담당자가 모드 전환과 원하는 장면 선택을 별도 팝업에 모으도록 확정했다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/949f9b02d0b565507783924ef19b8313be38c14d)

**검증 경로.** 일반 기록에서 DEV를 켜 유로파 배웅을 확정하고 새로고침한 뒤 엽서를 다시 열었다. 영어 원고 뒷면과 월간 완성 엽서를 확인하고 DEV를 껐다. 일반 은하계의 별명 ‘우유별’, 골드 123개, 반짝이 17개를 다시 확인했다.

[공개 변경 1.13.81-48f91ccf](https://github.com/crazyjamy/dustgame/commit/48e282ecc7e8c67274ea4b584cf71e2148acf099) · [장면 준비 코드](https://github.com/crazyjamy/dustgame/blob/48f91ccfff475e482ce435d755c6fc229890116e/web/dev-scenes.mjs) · [장면 검증](https://github.com/crazyjamy/dustgame/blob/48f91ccfff475e482ce435d755c6fc229890116e/tests/dev-scenes.test.mjs)

### 테스트 사이트 진입과 장면별 확인 방법

일반 테스트는 기존 은하계를 불러오고, DEV 주소는 장면 선택을 먼저 연다. 일반 기록은 브라우저에, DEV 연습 기록은 해당 탭에 별도로 저장한다. 같은 DEV 탭에서 새로고침하면 진행한 장면이 이어진다.

[DEV 장면 선택](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/?dev=1) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) (2026-12-08부터 기본 경로; 과거 ChatGPT 테스트 링크는 변경 이력에 보존)

| 장면 | 확인 방법 |
| --- | --- |
| 빈 은하계 | 보유 별 0마리와 모든 별을 보관한 상태를 각각 확인한다. |
| 별 상세 | 50종에서 별과 Lv.1~6을 고른다. 헬리아와 유로파의 두 번째 손길은 바로 열 수 있다. |
| 이야기 미리보기 | 첫인사, 성장 이야기 5편, 후일담 4편을 바로 읽는다. 미리보기는 읽음이나 보상을 기록하지 않는다. |
| 합치기 직전 | 같은 종류 두 별을 준비한다. Lv.1~5 중 고른 별과 Lv.1 별을 직접 합쳐 다음 이야기의 해금과 읽음을 확인한다. |
| 엽서 귀환 | 첫 엽서와 이미 받은 엽서를 각각 준비한다. 귀환 보상 버튼으로 최초 자동 표시와 중복 수령을 확인한다. |

기존 설정의 개발 모드를 별도 주소의 DEV 장면 선택으로 옮겼다. 월간 원고와 엽서 미리보기는 DEV 장면 선택에서 이어서 열 수 있다. 근거는 2026-11-26 프로젝트 담당자의 테스트 사이트 반영 요청과 테스트 소스 `339ab8fc`이다.

## 2026-11-25 · 랜덤 탐험 엽서와 가구 도안

GitHub Pages용 빌드 식별자는 **1.13.81-d7b619b5**입니다. 기존 엽서를 유지하고, 과거 랜덤 탐험 횟수를 임무 진행에 한 번 합산합니다.

근거 · [빌드 기록](../raw/build-d7b619b5/VERSION.json) · [탐험 구현](../raw/build-d7b619b5/star-trips.mjs)

## 2026-11-25 · 나리의 수집 단서

나리의 ‘다음 수집 단서’에서 위성 온실 바로가기를 제거했습니다. 정수의 필요 수량과 보유 수량은 이 카드에서 확인하고, ‘단서 살펴보기’로 별의 단서를 읽을 수 있습니다.

근거 · [빌드 1.13.81-3dfe0d36](../raw/build-3dfe0d36/VERSION.json)

## 2026-11-25 · 랜덤 탐험과 제작 가구

테스트 사이트에서 준비한 GitHub용 빌드 식별자는 **1.13.81-1974fe9c**입니다. 기존 테스트 사이트와 같은 소스를 GitHub Pages 경로에 맞춰 패키징했습니다. 저장 파일을 변경하는 별도 이관 절차는 없습니다.

근거 · [빌드 기록](../raw/build-1974fe9c/VERSION.json) · [아이콘 가이드](../raw/build-1974fe9c/ICON-GUIDE.md)

## 한눈에 보기

- 비공개 테스트 사이트와 공개 GitHub Pages는 **v1.13.81**입니다.
- 게임 기록은 **브라우저에 저장**됩니다. 다른 기기로 옮기려면 JSON 내보내기·불러오기를 씁니다.
- 테스트 사이트와 GitHub Pages는 서로 다른 주소이므로 기록이 자동으로 이어지지 않습니다.
- 서버 계정 동기화는 확인되지 않았습니다.

## 최신 배포 상태

| 채널 | 확인 결과 | 근거 |
| --- | --- | --- |
| 비공개 테스트 사이트 | **v1.13.81** · 2026-11-24 배포 성공 | [S26 버전 파일](../raw/v1.13.81/VERSION.json) |
| 공개 게임 저장소 `main` | **1.13.81-a2af2a36** · 2026-11-30 · 커밋 `048cca4` | [저장소 버전 파일](https://github.com/crazyjamy/dustgame/blob/048cca41bae3a05b69bb12f029effacb570ea262/web/VERSION.json) |
| 공개 GitHub Pages | **1.13.81-a2af2a36** · 2026-11-30 · Actions 배포 | [라이브 버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json) · [1.13.81-a2af2a36 버전 파일](../raw/2026-11-30-sky-calendar/live-VERSION.json) · [배포 기록](https://github.com/crazyjamy/dustgame/actions/runs/46335050737) |
| GitHub 업로드용 패키지 | **v1.13.81** · 압축과 참조 경로 검사 통과 | [S26 버전 파일](../raw/v1.13.81/VERSION.json) |

[전체 배포 이력](release-history.md)에서 배포 시각과 변경 사항을 볼 수 있습니다.

## 이전에 확보한 v1.4.1 파일

| 항목 | 제공 파일에 적힌 값 |
| --- | --- |
| version | 1.4.1 |
| build | 1.4.1-1d15f0c9 |
| sourceCommit | 1d15f0c9da5057dbb3087e81420521fdcfca33c8 |
| basePath | /dustgame/ |
| 게임 저장소 | https://github.com/crazyjamy/dustgame |
| 안내에 적힌 게임 주소 | https://crazyjamy.github.io/dustgame/ |
| 위키 저장소 | https://github.com/crazyjamy/lmmwiki |

sourceCommit은 ZIP의 버전 파일에 적힌 값이며 원격 게임 저장소와 대조하지 않았습니다. 공개 GitHub Pages의 확인 결과는 위의 최신 배포 상태를 참고하세요.

## 기록 저장

### 저장 방식

| 항목 | 확인한 내용 |
| --- | --- |
| 저장 위치 | 브라우저 localStorage의 `tiny-dust-club-v1` 키 |
| 기기·브라우저 이동 | JSON 내보내기·불러오기 기능으로 안내 |
| 내보내기 형식 | `tiny-dust-save`, schemaVersion 3 |
| 불러오기 지원 | 해당 형식의 스키마 2·3과 기존 상태 JSON |
| 파일 크기 제한 | UTF-8 기준 5MB 이하 |
| 안전장치 | 불러오기 전 요약 확인, 불러오기·초기화 전 최근 기록 한 개를 복구용으로 보관 |
| 서버 계정 동기화 | 이번 확인 범위에서 구현을 발견하지 못함. 도입 계획은 미확인 |

### v1.13.35의 저장 관련 변경

- 저장 키와 스키마는 유지합니다.
- 새 후일담과 개체별 기록 필드를 기존 데이터에 추가하며, 같은 주소의 자동 저장은 이어갑니다.
- 테스트 사이트와 GitHub Pages는 서로 다른 출처이므로, 옮기려면 JSON 내보내기·불러오기를 써야 합니다.
- v1.13.35 ZIP 생성은 GitHub 게임 저장소 업로드나 Pages 배포를 뜻하지 않습니다.

### 검증 범위

| 버전 | 확인한 내용 | 확인하지 않은 내용 |
| --- | --- | --- |
| v1.13.35 | 자동 테스트 155개 통과. 이전 저장 유지, 후일담·개체별 기록, 합치기와 읽음 상태 보존 검증. Chrome PC·390px 미리보기에서 기록 넘기기, 개인 기록 분리, 팝업과 단서 카드, 새 이름 확인 | iPhone Safari 실기기, 실제 저장 용량 초과 화면 등 전체 환경 |
| v1.13.63 | 소스 자동 테스트 156개 통과, ZIP 압축 검사 통과 ([S23](../raw/v1.13.63/verification.json)) | 플레이어 테스트는 미실시 |

## 배포 안내의 범위

- 제공된 DEPLOY.md는 정적 파일을 게임 저장소에 업로드하여 GitHub Pages로 배포하는 방법을 설명합니다.
- 이 문서는 배포 이력을 기록합니다.
- 이 위키의 GitHub 업로드 상태는 실행 결과 보고와 실제 원격 커밋으로 확인합니다.

관련 문서: [목차](index.md), [자료 목록](sources.md), [확인이 필요한 사항](open-questions.md), [변경 기록](log.md)

## 2026-11-27 · 게임 전체 영어 지원과 언어 설정 위치

프로젝트 담당자의 요청으로 설정의 ‘소리와 화면 효과’ 아래에서 한국어와 English를 선택한다. 당시 기본값은 한국어였고 선택은 브라우저와 내보낸 기록에 보관된다. [현재 배포처별 첫 실행 언어](#itch-launch)를 참고한다. 언어 변경은 표시 문구에만 적용한다. 플레이어가 지은 별명과 플레이 기록은 보존한다.

테스트판 224(`a4b6fe6e`)에서 화면·안내·보상·저장 메시지, 별 50종의 성장 이야기와 후일담, 가구 이야기, 모험 엽서, 별자리 88개의 월간 이야기·관측 노트·완성 엽서에 영어를 적용했다. 동일 빌드의 브라우저에서 한국어 → 영어, 새로고침 후 영어 유지, 별 도감·보관함·상점·유로파 상세·별자리 달력, 한국어 복귀를 확인했다. 자동 검사 177개 통과. 모바일 실기기 검수와 공개 배포는 남아 있다.
