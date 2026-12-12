---
분류: 운영과 기록
순서: 4
메뉴: 변경 기록
---

# 변경 기록

<a id="perf510"></a>

## 2026-12-12 · 5-10 도감·나리 렌더링 확인

프로젝트 담당자의 다음 단계 요청으로 [등장 효과와 팝업 처리](design/motion.md#perf510)를 조정했다. [비교 자료](sources.md#perf510). codex/vercel-preview 1e23873 Vercel success, npm test 744건 통과, 실패·건너뜀 0건. 공개판 유지.

[일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) Chrome 390×844 한국어에서 생활 수첩 닫기 → 나리 오늘·별 단서·은하계 성장·오늘 → 닫기 → 모은 별 → 발견 1/50 → 미발견 49 → 50번 별 단서 팝업 → 전체 50 복귀를 확인했다. 로컬 360·1280px 영어와 390px 한국어 동작 줄이기에서 나리 상단 복귀·탭 선택, 도감 필터 5종 및 마지막 카드 열기 통과. 첫 360px 검사는 스크롤로 접힌 탭을 눌러 실패해 상단 복귀 후 확인했다.

로컬 Chromium 390px 한국어 Lv.30 모의 저장으로 기존→수정→수정→기존 순서로 재측정했다. 단위는 ms이며 클릭에서 두 번째 프레임까지는 애니메이션 종료를 의미하지 않는다.

| 동작 | 버전별 횟수 | 동기 처리 중앙값 | 두 번째 프레임 중앙값 | 두 번째 프레임 최댓값 |
|---|---:|---:|---:|---:|
| 나리 열기 |8|16.5→13|33→33|47→49|
| 도감 진입 |10|21→15.5|33→33|55→37|
| 발견 → 미발견 |10|26→12|50→33|66→36|

미발견 카드 49개 중 등장 효과 대상은 49→4개였다. 앞선 별도 측정에서는 수정판 도감 진입이 최대 139ms까지 지연됐다. 재측정에서 재현되지 않았고 원인은 확정하지 못했다. 모바일 실기기와 장시간 플레이는 미검증이다.

<a id="perf59"></a>

## 2026-12-12 · 5-9 모바일 스크롤과 도감 전환

프로젝트 담당자의 다음 단계 요청에 따라 [동작을 정리](design/motion.md#perf59)했다. [비교 커밋과 배포](sources.md#perf59). codex/vercel-preview 0b90855의 Vercel 상태는 success. [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 로그인 화면까지 확인했다. 배포 환경 플레이와 모바일 실기기 성능은 미확인이다. 공개판은 유지했다.

- npm test 743건 통과, 실패 0건, 건너뜀 0건. 모듈 버전 perf59.
- 로컬 Chromium 390px 한국어, Lv.30 모의 저장. 도감 50종을 끝까지 내리고 상단으로 복귀하는 테스트를 버전별 4회 실시했다. 매회 스크롤 이벤트 146건에 대한 이야기 강조 프레임 예약이 146→0회로 줄었다. 프레임 간격 95백분위는 양쪽 모두 16.7~16.8ms였다.
- 보관함에서 도감으로 재진입한 각 40회 중앙값은 동기 처리 23→21ms, 클릭부터 두 번째 프레임까지 33→34ms다. 후자 최댓값은 51→99ms로 늘었다. 체감 속도 개선은 확정하지 않는다. 간헐적 지연과 첫 진입 원인은 추가 점검 대상이다.
- 390px 한국어와 360·1280px 영어에서 나리 본문 스크롤 시 강조 시작, 루미 진입, 설정 → 성장 지도, 도감 필터 5개와 마지막 카드 열기, 보관함 이동 시 상단 복귀, 상점 모아 80개 표시를 확인했다. 최초 자동 점검은 설정을 건너뛰어 지도 버튼 탐색에 실패했고 경로를 수정해 재검증했다.
- 공개판 모의 저장에서 업데이트 후 모아 영입과 새로고침을 거쳤다. 반짝이 80→0, 모아 보유, 골드 3,210, Lv.30, 보상 10·20·30 수령 기록과 별 이름을 확인했다.

<a id="perf58"></a>

## 2026-12-12 · 5-8 테스트판 첫 로딩 및 저장 확인

프로젝트 담당자의 다음 단계 요청에 따라 [모듈 주소를 통일](save-release.md#perf58)했다. [비교 커밋과 배포](sources.md#perf58). codex/vercel-preview 5231597 Vercel success. [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 로그인 화면까지 확인했다. 배포 환경 플레이와 실기기 성능은 미확인이다. 공개판은 유지했다.

로컬 Chromium에서 Lv.30 모의 저장으로 두 버전을 교대로 실행했다. 매번 새 컨텍스트에서 첫 표본 제외 각 5회 중앙값을 구했다. 첫 로딩은 loadEventEnd, 메뉴는 클릭부터 두 번째 애니메이션 프레임까지의 ms다.

| 화면 | 요청 수 | 첫 로딩 | 나리 | 루미 | 설정 | 성장 지도 | 도감 | 보관함 | 상점 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 390 한국어 이전 |139|1104|43|32|35|47|33|27|36|
| 390 한국어 변경 |123|987|52|43|29|46|40|26|40|
| 1280 영어 이전 |140|1137|41|28|32|41|41|26|40|
| 1280 영어 변경 |124|1024|43|32|37|43|39|27|39|

중복 요청 16→0건, 디코딩 후 용량 215,106바이트 감소. 모바일 도감 첫 진입이 7ms 늘어 보관함과 도감을 번갈아 열었다. 프레임 시작에 맞춰 각 버전 22회 재진입한 결과 카드 50개, 동기 처리 중앙값은 양쪽 23ms, 두 프레임까지 35→34ms, 최댓값 79→91ms였다. 지속적인 지연은 재현되지 않았다. 첫 진입 차이의 원인은 미확정이다.

npm test 740건 통과, 실패·건너뜀 0건. 공개판 Lv.1~100과 모아 보유 여부 조합 200건을 두 번 복원해 진행도와 재화, 보상 중복 수령 차단을 확인했다. 같은 로컬 주소에 공개판 캐시를 남기고 업데이트해 상점에서 모아 영입 비용 120→80 표시를 확인했다. 영입 후 새로고침해 반짝이 80→0, 모아 보유, 골드 3,210, Lv.30, 10·20·30 보상 수령과 별 이름 유지를 확인했다.

<a id="perf57"></a>

## 2026-12-12 · 5-7 성능·저장 호환성 및 공개 준비

프로젝트 담당자의 다음 단계 요청으로 [공개 준비 항목](save-release.md#perf57)을 점검했다. [비교 소스](sources.md#perf57). 게임 코드·정책·배포 상태는 변경하지 않았다.

로컬 Chromium, /dustgame/ 경로, Lv.30 모의 저장, 모션 켜짐. 매회 새 브라우저 컨텍스트로 실행하고 첫 회 제외 5회 중앙값을 사용했다. 공개판과 테스트판은 교대로, 실험본은 따로 측정했다. 첫 로딩은 loadEventEnd, 나머지는 클릭부터 두 번째 애니메이션 프레임까지의 ms다. 연출 종료나 실제 인터넷 속도를 뜻하지 않는다.

| 환경 | 첫 로딩 | 나리 | 루미 | 설정 | 성장 지도 | 도감 | 보관함 | 상점 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 한국어 390px 공개 | 1045 | 43 | 30 | 30 | 33 | 35 | 27 | 39 |
| 한국어 390px 테스트 | 1106 | 42 | 29 | 37 | 44 | 31 | 27 | 41 |
| 한국어 390px 실험 | 1009 | 44 | 34 | 31 | 38 | 42 | 27 | 33 |
| 영어 1280px 공개 | 1051 | 44 | 28 | 29 | 43 | 40 | 25 | 40 |
| 영어 1280px 테스트 | 1115 | 52 | 34 | 36 | 56 | 48 | 27 | 53 |

- 첫 로딩 후 120ms 시점의 같은 출처 요청과 압축 해제 본문 크기(문서 포함). 한국어 390px 공개 132건 2,426,616B, 테스트 139건 2,507,429B, 실험 123건 2,291,757B. 중복 요청은 테스트 16건에서 실험 0건으로 줄었다. 실험본의 도감은 31→42ms로 느려져 전체 전환 개선으로 판단하지 않는다.
- npm test 공개 676개, 테스트 739개, 실험 739개 통과. 각각 실패·건너뜀 0. 실험 첫 실행에서는 dev-scenes의 이전 참조가 캐시 검사에 걸려 함께 갱신 후 재실행했다.
- 공개판에서 Lv.1~100 × 모아 보유·미보유로 생성한 200개 기록을 테스트와 실험 양쪽에서 각각 두 번 복원했다. 레벨, 재화, 재료, 가구, 이름과 읽은 이야기, 보상 기록 유지 및 이미 받은 레벨 보상 재수령 차단을 확인했다.
- 같은 출처에 기존 공개판 캐시를 유지한 채 테스트 또는 실험본으로 교체했다. 작은 상점 영입 비용 120→80개, 영입 후 80→0개, 새로고침 후 모아 보유 및 재영입 버튼 미노출, 3,210골드와 Lv.10·20·30 수령 기록 유지. 사용자 기록은 사용하지 않았다.
- Vercel은 기존 테스트 커밋의 성공 상태만 재확인했다. 배포본은 이전 로그인 제한 이후 플레이 미확인이다.

<a id="shared56"></a>

## 2026-12-12 · 5-6 지도 외 공통 컴포넌트 및 토큰 점검

프로젝트 담당자의 후속 요청으로 [공통 기준](design/components.md#shared56)과 [화면별 적용](design/screens.md#shared56)을 갱신했다. [화면 수정](https://github.com/crazyjamy/dustgame/commit/5f853e793b2c5394cd20472018e2e7dbcbba0a5d) · [설치물 조건 보완](https://github.com/crazyjamy/dustgame/commit/36f6b421a90adc82c25f53fbce385d1aa692c8d0) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/AjWZ84dp73XoBkHDiibjkKLXxV7J) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 공개 main b74f0dc, 저장·보상·경제 정책은 유지했다.

- 로컬 Chromium의 한국어 360px Lv.2, 영어 390px·1280px Lv.30 모의 저장에서 주요 경로를 점검했다. 나리 오늘·단서·성장·설치물 조건, 루미 탐험·별자리·기록, 작은 기록과 설정, 별빛 창가, 생활 수첩, 조합·재료 가방, 도감·엽서·수집, 보관함 → 보유 설치물 → 강화 관리, 상점 → 조합·탐험 재료, 별빛 공방 등을 포함했다. Lv.2에서는 공방 대신 성장 지도로 이동했다.
- 390px에서 재료 구매 버튼을 아래로 내려 Shimmering이 단어 중간에서 나뉘는 문제를 바로잡았다. 설치물 조건 설명을 13px로 덮는 규칙을 제거하고 세 너비에서 14px 적용을 재확인했다. 최종 변경 후 설치물 조건·루미·상점·공방 진입·재료를 다시 확인했다.
- 기존 마크업에 고정된 검사와 공방 표지의 직접 지정 높이에서 실패해 역할 검사와 토큰을 보완했다. 최종 npm test 739개 통과, 실패 0, 건너뜀 0. 배포본은 로그인 화면으로 이동했다. 배포본 플레이, 모바일 실기기 및 모든 저장·해금 상태는 미확인이다.

<a id="map56"></a>

## 2026-12-12 · 5-6 성장 지도 디자인 연결 수정

프로젝트 담당자가 지적한 [지도 컴포넌트·토큰 누락](design/screens.md#map56)을 [f789659a](https://github.com/crazyjamy/dustgame/commit/f789659a95e81d105cd2596c317a389f1848bb0f)에서 수정하고 [6b75c0da](https://github.com/crazyjamy/dustgame/commit/6b75c0dacd47bf7a8ff3deab33762cccb98faf88)에서 모바일 비용 표의 단어 줄바꿈을 보완했다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/6G4TgLvW6bTeDeCo6WJaQakLSCRu) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 공개판과 게임 정책은 유지했다.

- 초기 테스트에서 기존 목표 행 검사가 새 description 속성을 허용하지 않아 검사를 갱신했다. 최종 npm test 733개 통과, 실패 0, 건너뜀 0.
- 로컬 Chromium 모의 저장으로 설정 → 성장 지도 → 구간 접기·펼치기와 나리 → 은하계 성장을 확인했다. 한국어 360px Lv.2, 390px Lv.10, 영어 375px Lv.9, 1280px Lv.100에서 가로 넘침과 나리 안쪽 그룹 중첩이 없었다. 360px에서 펼침 화살표와 단어 줄바꿈을 시각 확인했다.
- 배포본은 Vercel 로그인 화면으로 이동해 실제 플레이 미확인. 모바일 실기기 미확인.

<a id="audit55"></a>

## 2026-12-12 · 5-5 한영 화면·문구 검증

프로젝트 담당자의 후속 수정 요청으로 [3건을 테스트판에 적용](open-questions.md#audit55)했다. [게임 defed1c3](https://github.com/crazyjamy/dustgame/commit/defed1c36bc51b01adb51283dc2bec18a019e044) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/7E58hYy2J28qLLUsg24cqEGF3Go2) · [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 공개판 b74f0dc와 재화·저장·보상 정책은 유지했다.

- npm test 732개 통과, 실패 0, 건너뜀 0. 한영 안내와 수량 0·1·2·10 회귀 테스트를 추가했다.
- 로컬 Chromium 375px 한영 모의 저장에서 나리 79/80, 설치물 효과·상점, 성장과 골드 안내, 게임 설명과 탐험 수첩 확인. 한국어 랜덤 선택 → 솔라 보내기 → 귀환 보상 보기 → 수령 후 탐험 2회, 새로고침 후 수첩에서 수령 버튼 사라짐 확인.
- 배포본 일반 모드 한국어에서 루미 → 출발 직전 골드 안내, 작은 기록 → 자세한 게임 설명 → 두 출발 버튼 안내, 성장과 골드 안내 → 궤도 실험실 할인 대상 확인. 배포본 영어·모바일 실기기·지정 탐험 출발은 미확인.

### 수정 전 진단

[최초 발견 3건](open-questions.md#audit55) · [근거](sources.md#audit55)

- 테스트 브랜치 f5e8463e를 로컬 Chromium 375px에서 모의 저장으로 실행했다. 한국어·영어로 나리 오늘, 목표 이동, 은하계 성장, 별 단서, 루미 탐험, 성장과 골드 안내, 자세한 게임 설명, 설치물 효과, 작은 상점을 확인했다.
- 반짝이 79개에서 모아 영입 목표 80개와 부족분 1개가 일치했다. 별 쓰다듬기를 누르면 솔라 상세로 이동했다.
- 한국어에서 루미 → 목적지 변경 → 랜덤 탐험 선택 직후 진행 중인 탐험이 없었다. 솔라 탐험 보내기 → 20초 경과 → 귀환 보상 보기 → 5골드와 소행성 암석 조각 1개 받기 → 엽서 도착을 확인했다. 탐험 횟수가 1회에서 2회로 늘었고 새로고침 후 수첩에 수령 버튼이 남지 않았다.
- 자동 테스트 730개 통과. 배포본·실기기와 실제 이용자 저장은 이번 점검 범위에서 제외했다. 게임 코드와 배포, 기존 정책은 유지했다.

<a id="growth54"></a>

## 2026-12-12 · 모아 영입 80개 적용과 5-4 점검

[결정과 효과](currency-adventure.md#growth54) · [성장과 이야기 분석](dust-growth.md#growth54) · [근거](sources.md#growth54) · [게임 f5e8463e](https://github.com/crazyjamy/dustgame/commit/f5e8463ecdbb101f88c75a780fa534af9bba6dcb) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/84jPfDE2ohqPUeBem2qWwNSCuysM) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 공개 main b74f0dc 유지.

- npm test 730개 통과, 실패 0, 건너뜀 0. 신규 3개에서 79·80·120개 경계, 재영입 차단, 저장 복원과 일괄 수령, 기존 보유자, 나리 부족분·행동 및 영어 문구 확인.
- 로컬 Chromium 한국어 375px 작은 상점에서 79개 비활성, 80→0개, 120→40개 및 재접속 후 모아 유지. 영어 1280px에서 Invite Moa for 80 sparkles와 80→0개 확인.
- 배포본 일반 모드에서 6개 보유 시 80개 영입 버튼 비활성 확인. 별도 DEV 탭 → 은하계 확장 결제 → 작은 상점 → 요정 데려오기 → 220→140개, 900골드 유지. 새로고침 후 140개와 모아 확인. DEV 탭 종료 후 일반 탭 재접속 시 60골드와 6개 유지. 모바일 실기기는 미확인.
- 5-4에서 변경 전후 90쌍, 총 180개 모형을 비교했다. 90쌍 모두 30일 은하계 레벨이 같았다. 기존 5-3 모형도 당시 코드로 재실행해 출력 일치를 확인했다. 추가 관측과 나리 안내, 이야기 추가 및 해금 제안은 미적용.


<a id="audit53"></a>

## 2026-12-12 · 5-3 경제 시뮬레이션 완료

[기준 코드·시드별 결과](sources.md#audit53) · [분석](currency-adventure.md#audit53) · [검토 사항](open-questions.md#audit53). 테스트판 d5269b4d와 공개판 b74f0dc 확인. 게임 코드와 정책 변경 및 배포 없음.

- 테스트판 npm test 727개 통과, 실패 0, 건너뜀 0. 기존 node scripts/simulate-economy.mjs 15건의 Lv.10·25·50·100 중앙값이 [기존 기록](#balance35)과 일치했다.
- 별도 22가지 조건에 같은 난수 시드 1~5를 적용했다. 110개 신규 기록, 총 44,120회 정산. 두 번 실행한 전체 JSON 출력이 일치했다. 매 회차 두 재화의 잔액과 누적 입출금을 대조하고 음수 여부를 검사했다. 확장할 때마다 저장을 직렬화하고 복원했다.
- 한국 시간 2026-12-12 오전 9시 시작, 최초 자리 채우기는 0회차. 이후 365일 또는 Lv.100까지 진행했다. 기본은 8시간 간격, 밀집 조건은 5분·5분·23시간 50분을 반복한다. 별 등급은 실제 무작위 조합 결과를 쓰며, 탐험 난수는 분리했다. 선택한 행동 외에 임무·스토리·튜토리얼 보상, 자연 이탈과 미수령은 포함하지 않았다. 개인별 달성 예측과 실화면 소요 시간 측정은 하지 않았다.


<a id="lock52"></a>

## 2026-12-12 · 5-2 동시 저장과 보상 오류 수정 검증

[저장 보호](save-release.md#lock52) · [근거](sources.md#lock52) · [테스트 d5269b4d](https://github.com/crazyjamy/dustgame/commit/d5269b4dbb977e5240d25a03c9e4901404b7a433) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/GaDJRz2ovB5SrYRApq3x8UbKWvXG) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 공개 main b74f0dc 유지.

- npm test 최종 727개 통과, 실패 0, 건너뜀 0. 초기 4건은 비동기 전환에 맞춰 실행 대기를 추가한 3개 검사와 모듈 버전 키 수정으로 해결했다. 신규 검사 중 불러오기 모의 환경의 누락 변수도 보완했다. 신규 5건은 동시 수령, 자동 저장·불러오기 충돌, 골드·바닥 반짝이·생활 수첩의 실패 후 재시도다.
- 로컬 Chromium 375px 일반 모드. 구형 테스트 저장으로 두 탭에서 손님과 바닥 반짝이 버튼을 같은 시각에 실행했다. 10회 모두 한쪽만 확정되고 다른 탭에는 충돌 안내가 표시됐다. 최신 기록 불러오기 → 남은 보상 수령 → 다시 열기 후 정수 27→28, 방문 기록 1건, 반짝이 6→7 유지. 같은 손님 동시 수령은 1회만 지급했다. Web Locks를 끈 뒤 서로 다른 보상과 같은 보상을 각 1회씩 재검증했다.
- 저장 용량 오류 모의. 골드 60, 반짝이 6, 바닥 버튼 1개 유지. 실패 해제 뒤 손님·반짝이 수령 및 재접속 확인. 루미의 탐험 수첩 → 귀환 실패 후 재시도 → 재접속 시 65골드, 암석 조각 1개, 엽서 1장 유지. 손상 파일 거부, 기존 기록 불러오기와 이전 기록 복구, 구형 백업 실패 후 원본 보존과 v2 전환 확인.
- 배포본 Chrome. 일반 화면의 저장 완료 확인 → 별도 DEV 탭에서 오늘의 손님 Lv.30 → 안부 선물 → 새로고침 → 수령 버튼 사라짐 확인. DEV 탭을 닫고 일반 화면을 새로고침해 13골드와 반짝이 13개 유지 확인. 실제 기록에는 동시 충돌이나 용량 오류를 유발하지 않았다. 모바일 실기기·강제 종료·구버전 탭과의 동시 쓰기는 미검증.


<a id="audit52"></a>

## 2026-12-12 · 5-2 저장과 보상 검증

프로젝트 담당자의 다음 단계 요청에 따라 [테스트판 코드](sources.md#audit52)를 점검했다. [동시 저장과 저장 실패 오류 2건](open-questions.md#audit52)을 기록했다. 게임 코드·정책·배포 변경 없음.

- npm test 722개 통과, 실패 0, 건너뜀 0. 아래 별도 검사는 722개에 포함되지 않는다. 로컬 Chromium 375px 한국어, 이전 08960612에서 만든 테스트 저장 복사본을 일반 모드에 사용했다.
- 순차 수령. A 손님 인사 → B 동일 손님 클릭 시 충돌 안내 → 최신 기록 불러오기 → 정수 27개에서 28개, 손님 버튼 사라짐 → 반짝이 6개에서 7개 → DEV 진입·종료·재접속 후 두 보상 유지, 두 버튼 모두 없음.
- 용량 초과를 모의했을 때 손님은 미수령 유지. 루미의 탐험 수첩 → 솔라 귀환 보상은 실패 후 재시도 가능했다. 다시 저장한 뒤 새로고침해도 60골드에서 65골드, 소행성 암석 조각 1개와 첫 엽서 1장 유지. 귀환 수령 버튼 없음.
- 설정 → 기록 내보내기 → 잘못된 JSON 거부 → 다른 Lv.20 기록 불러오기 → 이전 기록 복구 → 새로고침. Lv.30의 손님·반짝이 수령 상태 유지. 별도 Node 검사로 복구용 백업·게임·설정 쓰기를 각각 실패시켰고 기존 값 유무를 나눈 6가지 모두 세 키가 원래 상태로 돌아왔다.
- 구형 저장의 업데이트 전 백업을 실패시키자 원본이 보존되고 저장이 중지됐다. 장애 해제 후 새로고침하자 원본과 동일한 별도 백업과 v2 전환을 확인했다. 손상된 저장도 자동으로 덮어쓰지 않았다.
- 실제 이용자 피해 여부, 원격 Vercel·공개판 플레이, 모바일 실기기, 실제 디스크 고갈과 강제 종료는 미확인.


<a id="sync52"></a>

## 2026-12-12 · 5-1 오류 3건 수정 및 검토 4건 확정 (테스트판)

[근거](sources.md#sync52) · [코드 2df306bb](https://github.com/crazyjamy/dustgame/commit/2df306bb46552d8b0d48a6998ad2dd26a3e7096f) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · 공개 main b74f0dc 유지.

- [저장 충돌](save-release.md#sync52), [친구 배치와 합치기](dust-growth.md#sync52), [미수령 반짝이](currency-adventure.md#sync52), [방문 공간과 시료 안내](room-furniture.md#sync52)를 반영했다.
- npm test 722개 통과, 실패 0, 건너뜀 0. 신규 7개에 저장 비교, 친구 이동 순서, 합치기·배웅 후 반짝이 복원과 재수령 방지, 손님 기록·횟수와 유효성, 한영 시료 조건 포함.
- 로컬 Chromium 375px 한국어, 이전 08960612의 Lv.20 장면으로 만든 저장 복사본. 일반 탭 A 솔라 골드 수령 → B 설정 누르면 충돌 안내 → 최신 기록 불러오기 → DEV 진입 및 종료 → 재접속. 200,000에서 200,010골드로 증가 후 유지, 반짝이 6개, 별 6마리와 재료 유지.
- 앞선 로컬 확인에서 확장·재료 구매·개인 별자리 보존, 친구 부탁 첫 이동, 합치기 뒤 반짝이 1회 수령 확인. 실제 동시 쓰기의 원자성, 모바일 실기기와 영문 전체 화면은 미검증. Vercel 상태 success. 일반 URL은 SSO 인증으로 연결되어 원격 플레이 미확인.


<a id="audit51"></a>

## 2026-12-12 · 5-1 정책 정합성 진단

프로젝트 담당자 요청으로 [공개판과 테스트판 소스](sources.md#audit51)를 대조했다. [오류 3건과 검토 항목](open-questions.md#audit51)을 기록했다. 정책 확정·게임 수정·배포 없음.

- 테스트판 npm test 715개 통과, 실패 0, 건너뜀 0. 별도 Node 검사로 공간·생산·친구·탐험·손님·반짝이·합치기·보관·관측·저장 충돌을 대조했다. 추가 진단은 기존 715건에 포함되지 않는다.
- 로컬 Chromium 375px 한국어에서 테스트용 저장 복사본을 일반 모드로 열어 두 탭의 저장 충돌, 나리의 친구 배치, 혜성 얼음 시료 임무를 재현했다. 공개판 코드는 두 탭 재현에 사용했다. 실제 서비스 이용자의 저장 피해 여부, 배포본 플레이, 모바일 실기기, 영어 화면, 모든 별·가구 조합은 미확인이다.

<a id="sky48"></a>

## 2026-12-12 · 나만의 별자리 (4-8 테스트판)

4-7 이후 이어서 진행해 달라는 요청과 이전 Lv.90 제안을 근거로 [개인 별자리](room-furniture.md#sky48)를 테스트판에 추가했다. [테스트 08960612](https://github.com/crazyjamy/dustgame/commit/0896061273b16f7d0932e0e740e7e4565054dd7f) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/D6CBhhRq2nuNYxZd7eFv3i9vDh4V) · 공개판 b74f0dc 유지.

- npm test 첫 실행 714건 통과, 모듈 캐시 버전 혼용 1건 실패. sky48로 통일 후 715건 통과, 실패 0, 건너뜀 0. 신규 3건은 Lv.89/90 경계와 기존 기록, 재화·수령 상태 유지, 잘못된 저장 검증이다.
- 로컬 Chromium 한국어 375px와 영어 1280px에서 DEV 마지막 성장 지도 Lv.100 → 나만의 별자리 → 솔라·로제타·리라·네뷸라·움브라 선택 → 모양과 이름 저장 → 다시 수정 → 뒤로가기 → 새로고침 → 공간 메뉴에서 재열람했다. 수정한 모양과 이름, 200,000골드와 성장 보상 미수령 상태가 유지됐다. 한국어에서 DEV 종료 후 일반 Lv.1·60골드, 개인 별자리 없음 확인.
- [배포 주소](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)는 Vercel 로그인으로 연결돼 실제 배포본 플레이 미확인. 실기기와 실사용자 저장은 미검증.

<a id="style47"></a>

## 2026-12-12 · 공간별 꾸미기 (4-7 테스트판)

프로젝트 담당자의 4-7 진행 요청에 따라 [공간별 꾸미기](room-furniture.md#style47)를 테스트판에 적용했다. [테스트 b867cace](https://github.com/crazyjamy/dustgame/commit/b867cace8d705052483c609896dbd62e77f1bf52) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/HwENTEqviLAYWAqnHyHdEPMgN1W2) · 공개판 b74f0dc 유지.

- npm test 712개 통과, 실패 0, 건너뜀 0. 기존 공통 장식 복원, 네 분류 무료 재사용, 이름 저장과 충돌, 잘못된 저장 검증 4건 추가.
- 로컬 Chromium 한국어 375px·영어 1280px에서 DEV 은하계 공간 Lv.20 → 공간 1 이름 변경 → 라일락 성운 구매(200,000 → 185,000) → 공간 2에서 무료 적용 → 얼음 결정 구매(182,000) → 새로고침 후 공간 2에만 얼음 결정 유지. 공간 1 이름과 배경 유지, DEV 종료 후 일반 Lv.1·60골드 복귀 확인. 영어에서 사용자 이름이 번역되는 문제를 수정하고 재확인했다.
- [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 Vercel 로그인 보호로 배포본 플레이 미확인. 모바일 실기기와 실사용자 저장은 미검증.

<a id="zone46"></a>

## 2026-12-12 · 4-6 은하계 공간

혜린님의 다음 단계 요청과 고레벨 화면 밀집 문제에 따라 [공간 분리](room-furniture.md#zone46)와 [거리 조건](dust-growth.md#zone46)을 테스트판에 적용했다. [테스트 30ca9a0d8804dd1301c95b843117e4afcd8e790e](https://github.com/crazyjamy/dustgame/commit/30ca9a0d8804dd1301c95b843117e4afcd8e790e) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/CkWejr3bLYWu1uz1HDvMUQfiuWtT) · 38개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최초 659 통과, 44 실패, 건너뜀 0. 합치기 후 남은 별의 공간을 찾는 변수명 오류 수정 후 703 통과. 회귀 테스트 5건 추가 후 최종 708 통과, 실패 및 건너뜀 0. 이전 저장, 해금 경계, 좌표 복원, 별별 30분 생산량 및 자리 한도, 거리, 드롭, 보관·제작 가구 검증.
- 로컬 375px 한국어 DEV 은하계 공간 · Lv.20 → 홈 공간 1 → 솔라와 행성 고리 이동 → 공간 2에 별 1, 가구 1 확인 → 고르게 나누기 확인 → 새로고침 후 세 공간에 각각 별 2, 가구 1 유지.
- [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 Vercel 로그인 화면까지 확인했다. 배포본 플레이, PC·영어 화면, 실제 레벨업과 DEV 종료 후 일반 저장 전환은 미검증.

<a id="guest45"></a>

## 2026-12-12 · 4-5 은하계 방문객

혜린님의 다음 단계 반영 요청에 따라 [오늘의 손님](room-furniture.md#guest45)과 [앨범](dust-growth.md#guest45)을 연결했다. [테스트 471a5b24f8abd085f9a6b00552787b1cd042a374](https://github.com/crazyjamy/dustgame/commit/471a5b24f8abd085f9a6b00552787b1cd042a374) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/43Suf1Ysuoj6Cr75uEuNYfpitxjV) · 변경 38개 파일 일치. 공개판 b74f0dc 유지.

- npm test 첫 실행 697 통과, 1 실패, 0 건너뜀. 손님 보상에 기존 소형 팝업 옵션을 복원했다. 최종 703 통과, 실패 및 건너뜀 0. 자정 경계, 중복, 가구 23종, 가구 없는 장면, 한영 문구, 저장 실패 복구, 내보내기와 복원 검증.
- 로컬 게임 DEV 오늘의 손님 · Lv.30, 375px에서 홈 → 손님 → 태양풍 감지기와 교감 및 잔불 +1 → 앨범 → 같은 기록 재열람. 두 화면이 탭 저장을 공유해 재접속 검증은 단일 화면으로 재실행했다. 새로고침 뒤 선물 버튼이 사라지고 모은 별 → 추억 앨범 → 손님에 한 건 유지됨을 확인했다.
- [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 로그인 필요. 배포 주소의 실제 플레이, PC·영문 전체 화면, 실기기와 DEV 종료 후 일반 기록 복귀는 미검증.

<a id="album44"></a>

## 2026-12-12 · 4-4 별들의 추억 앨범

혜린님의 다음 단계 진행 요청에 따라 [앨범](dust-growth.md#album44) 및 [화면 기준](design/screens.md#album44) 적용. [테스트 4024ff9b6e2e173526e411d0011d1ce8ace93957](https://github.com/crazyjamy/dustgame/commit/4024ff9b6e2e173526e411d0011d1ce8ace93957) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/2UNRCxrDq6jRATVrZ5VLrBNcfZUr). 원격 37개 파일 일치. 공개판 b74f0dc 유지.

- npm test 698 통과, 실패 0, 건너뜀 0. 빈 기록, 안 읽은 편 제외, 보관·중복·저장 복원, 마지막 관측·배웅·재초대 후 수량과 조회 시 원본 보존 확인.
- 로컬 게임 DEV 추억 앨범 장면에서 375px 모은 별 → 별 도감 → 추억 앨범 → 첫 만남 → 본문 → 뒤로가기 복귀, 성장 이야기 1화 → 다음 기록 → 2화, 새로고침 후 모험 엽서 본문과 날짜 유지 확인. 920px PC 모험 엽서 본문 확인 후 중복 제목 수정, 모바일 재확인.
- [배포 주소](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)는 Vercel 로그인까지만 확인했다. 실기기, 영문 전체 화면, 10개 초과 목록 이동 및 DEV 종료 후 일반 기록 복귀는 미검증.

<a id="map43"></a>

## 2026-12-12 · 성장 지도 가이드 적용 및 4-3 친구 관계

혜린님의 토큰·컴포넌트 재사용과 다음 단계 요청. [화면 기준](design/screens.md#map43) · [친구 기록](dust-growth.md#map43) · [테스트 e8c42c161444ee800160eac166b04b4e30003bf8](https://github.com/crazyjamy/dustgame/commit/e8c42c161444ee800160eac166b04b4e30003bf8) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/BLGSqkZKKiapA4wuPWQdsenbkpKJ). 변경 35개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최종 695 통과, 실패 0, 건너뜀 0. 지도 공통 진행률·중첩 방지와 친구 UID·첫 만남 복원·중복 방지·부재 시 링크 숨김 포함.
- 로컬 게임 브라우저 DEV 375px 나리 → 은하계 성장, 설정 → 은하계 성장 지도에서 현재·목표, 자리, 결제 안내와 영문 전환 확인. 920px Lv.100 → 미수령 Lv.10 이야기 진입 확인. 두 별의 첫 만남 → 친구와의 기록 → 솔라와 함께한 첫 순간 → 솔라 상세 이동 확인. 보상 수령은 실행하지 않음.
- [Vercel](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 로그인 필요. 배포 주소에서 플레이, 실기기, DEV 종료 후 일반 저장 복귀는 미검증.

<a id="studio42ui"></a>

## 2026-12-12 · 공방과 성장 지도 디자인 점검

혜린님의 디자인 점검·업데이트 요청으로 [화면 기준](design/screens.md#studio42ui)을 수정했다. [테스트 5cc0e1deebe942de917e8f99c879a71ecdf521f2](https://github.com/crazyjamy/dustgame/commit/5cc0e1deebe942de917e8f99c879a71ecdf521f2) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/6fREFzdr7pjK21bknCLiDFa2JG5V) · 원격 36개 파일 일치. 공개판은 유지했다.

- npm test 693 통과, 실패 0, 건너뜀 0. 한영 선택·장착 상태 구분, 구매 확인 단계, 지도 항목 분리 검사. 별도 HTML에서 여명의 은하수 구매 후 20만 → 10만 골드, 영어 전환과 지도 소장 수 1 및 공방 복귀를 모의 실행으로 확인했다. 행성 SVG를 렌더링해 확인했다.
- [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 Vercel 로그인 화면까지 확인했다. 상점 → 공방 → 미리보기 → 구매 → 재접속, 성장 지도 진입 및 모바일·PC 한영 실화면은 미확인이다.

<a id="studio41"></a>

## 2026-12-12 · 4-1 성장 지도 및 4-2 별빛 공방 테스트

혜린님의 제안 순서 진행 요청에 따라 [성장 목표](room-furniture.md#studio41)와 [꾸미기 11종](currency-adventure.md#studio41)을 우선 구현했다. [테스트 d5676245d1e0903fb79f8b82a3b3c4997cbc65e7](https://github.com/crazyjamy/dustgame/commit/d5676245d1e0903fb79f8b82a3b3c4997cbc65e7) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/F8MuH4zZk5ocECLZoPu4eowDEZhx). 변경 35개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최초 674 통과·2 실패·0 건너뜀. 신규 스타일의 직접 지정한 시간과 모서리 값을 기존 토큰으로 교체했다. 최종 692 통과·실패 0·건너뜀 0.
- 자동 검사로 Lv.9 → 10과 Lv.100, 기존 챕터 보상 중복 방지, 한영 목표 안내, 미리보기·취소·잔액 부족·구매와 재적용, 저장 실패 복구, 내보내기와 재불러오기, 효과 조합과 생산량 유지를 확인했다.
- [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 Vercel 로그인 단계에서 중단됐다. 모바일·PC 실제 시각 표현과 클릭 경로, DEV 종료 후 일반 기록은 미검증. DEV 장면 ‘꾸미기 상점 · Lv.10’과 ‘마지막 성장 지도 · Lv.100’을 추가했다.

<a id="public35"></a>

## 2026-12-12 · 경제 1~3.5단계 공개 배포

혜린님의 경제 구조 공개 요청으로 테스트 3ddbaa1의 경제 변경 45개 파일과 공개 VERSION을 반영했다. [공개 b74f0dc](https://github.com/crazyjamy/dustgame/commit/b74f0dcd884de6f6ab00447781eb52596a9c15a0) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48906129448) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-3ddbaa1-public.1. 기존 공개 전용 파일, 분석 설정, 네이티브 앱과 itch.io는 유지했다. 4단계 콘텐츠는 제안 중이다.

- 공개 후보 npm test 첫 실행은 검증용 작업본에 모바일 위젯 모듈이 없어 실패했다. 해당 모듈을 포함해 재실행한 결과 676개 통과, 실패 0, 건너뜀 0. node scripts/simulate-economy.mjs에서 신규 게임 15회 결과가 [테스트 기록](log.md#balance35)과 일치했다.
- 공개판 한국어 화면에서 작은 상점 → 별 1/2, 가구 1/2, Lv.2 확장 시 240골드 차감 후 35골드 예상, 반짝이 56개 부족 및 버튼 비활성 확인. 설정 → 성장과 골드 안내에서 5분 단위 수신기와 일반 39,350골드·제작 900골드, Lv.6 확장 4,800골드를 확인했다. 보관함 → 보유 설치물 → 행성 고리 → 강화 관리에서 은하계 Lv.3 조건 확인. 새로고침 후 솔라 빛방울·행성 고리·275골드·반짝이 24개 유지.
- 실제 사용자 재화 차감·보상 수령은 실행하지 않았다. 해당 계산·저장 복원은 자동 테스트로 확인했다. 공개판 영문 화면·모바일 실기기·장기 플레이는 미확인.

<a id="balance35"></a>

## 2026-12-12 · 3.5-1~7 경제 재정비 (테스트판)

혜린님의 신규 플레이 기준 재점검 및 단계별 진행 요청에 따라 [정산과 교감](currency-adventure.md#balance35), [가구 효과·해금·강화](room-furniture.md#balance35)를 조정했다. [테스트 3ddbaa1bf98f86296983e2cf52dd5417e7f92193](https://github.com/crazyjamy/dustgame/commit/3ddbaa1bf98f86296983e2cf52dd5417e7f92193) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/GiX5BUzZ9uFi1yxKoX4HsqkZy19Z) · 공개판 미변경.

- npm test 최초 652 통과·13 실패·0 건너뜀. 기존 수신기·해금 조건의 테스트 설정과 UI 검사·모의 함수 의존성을 갱신하고 새 회귀 테스트를 추가했다. 최종 676 통과·0 실패·0 건너뜀. 변경 파일 40개 원격 일치.
- 가구 교체 직전 생산액 보전, 소수점 이월, 강화 잠금과 차감, 첫 교감 자정 초기화, 저장 복원, 한영 효과·퀘스트 등 자동 검증. 솔라 16마리, 수신기 Lv.3, 30분에 20초·5분·30분마다 모아로 수령하면 모두 반짝이 18개. Lv.25 솔라 Lv.1 50마리 30분은 가구 없음 9,000골드, 기존 Lv.10 생산 3종 89,950골드, 테스트판 상한 Lv.6 생산 3종 12,950골드.
- node scripts/simulate-economy.mjs 로 신규 게임 3유형 × 시드 5개를 비교했다. 무료 랜덤 탄생으로 자리를 채우고 30분마다 일괄로 계산한 개별 수령 후 골드만 지출한다. 방문마다 최대 한 번 확장하고 저장을 복원한다. 교감·합치기·탐험·스토리 및 기타 소비는 제외했다. 성장에 필요한 수령 회차 중앙값은 다음과 같다.

| 시나리오 | Lv.10 | Lv.25 | Lv.50 | Lv.100 |
| --- | ---: | ---: | ---: | ---: |
| 만석 · 가구 없음 | 25 | 77 | 168 | 321 |
| 만석 · 생산 가구 우선 강화 | 24 | 65 | 127 | 219 |
| 절반 배치 · 생산 가구 우선 강화 | 44 | 126 | 248 | 436 |

절반 배치 부담을 고려해 3단계 확장 가격 유지. 실제 접속 일수로 해석할 수 없다. [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)는 Vercel 로그인 단계에서 중단되어 모바일·PC 나리 수령 → 배치·강화 → 모아 수령 → 새로고침 및 DEV 종료 후 기록은 실화면 미검증.

## 2026-12-12 · 경제 개선 3단계 은하계 확장 테스트

3단계 진행 요청에 따라 [확장 가격과 별 자리](room-furniture.md#galaxy-prices) 및 [재화 결제](currency-adventure.md#galaxy-wallets)를 시험 적용했다. [테스트 dd960b731003181bf2db14023daf14c16a0ff876](https://github.com/crazyjamy/dustgame/commit/dd960b731003181bf2db14023daf14c16a0ff876) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/3Ct1G717T2hE8mLM2AZdBJumHJ65) · 공개판 미변경.

- npm test 665개 통과, 실패 0, 건너뜀 0. 레벨별 가격·자리, 선택한 재화만 차감, 잔액 부족 및 같은 단계 중복 결제 방지, 저장 복원, 귀환 자리와 한영 결제 안내 렌더링 검증. 배포 커밋 변경 파일 33개 일치.
- [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)은 Vercel 로그인에서 멈췄다. 모바일·PC 상점과 성장 지도 → 결제 → 새로고침, DEV 종료 후 저장 복귀 및 장기 경제 영향은 미검증.

## 2026-12-12 · 경제 개선 2단계 가구 자리 테스트

레벨에 비해 가구가 많다는 피드백과 다음 단계 진행 요청에 따라 [방과 가구](room-furniture.md#furniture-slots)에 시험 수치를 기록했다. [테스트 8d388931a1424880bd59c9844874e032f7b568bf](https://github.com/crazyjamy/dustgame/commit/8d388931a1424880bd59c9844874e032f7b568bf) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/BRbzYhUeLXJ5ZdoPNZtwe3wx12JF) · 공개판 미변경.

- npm test 663개 통과, 실패 0, 건너뜀 0. 한도 증가, 만석 수령 및 중복 방지, 제작·회수·재배치, 초과 저장 복원, 한영 버튼 렌더링을 자동 검증했다.
- [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 Vercel 로그인이 필요해 실제 나리 수령 → 보관함 → 회수 및 재배치 → 새로고침, 모바일·PC 화면, DEV 종료 후 일반 기록은 미검증.

## 2026-12-12 · 탐험 중 골드 생산 일시정지 복구 (테스트판)

기존 탐험 중 생산 정지 정책과 경제 점검 결과를 근거로 [테스트 cbc5a84](https://github.com/crazyjamy/dustgame/commit/cbc5a84c696633e58d6ac25e8f75fd85aaa34b40)에서 귀환 시 탐험 시간이 생산량에 합산되던 오류를 수정했다. 공개판은 유지했다. [재화와 모험](currency-adventure.md#trip-clock) 참고.

- 자동 테스트 658개 통과. 솔라 출발 30분 뒤 수령 시 60 → 65골드(탐험 보상만), 이후 20초 뒤 1골드 생산. 출발 전 누적분과 남은 시간, 이전 저장 형식도 검증했다. 먼 하늘은 탐험 상태를 모의해 검증했다.
- [Vercel 배포](https://vercel.com/star-1fcf/dustgame-web/Evn881Meu9NGaakJbT5TpuzmX9Lt) 성공. 로그인 필요로 배포 화면에서 직접 출발·재접속·수령은 미검증.

## 2026-12-11 · 두 재화의 사용 구분 명문화

혜린님의 확인 요청에 따라 기존 공개판의 [반짝이와 골드 사용 구분](currency-adventure.md#currency-roles)을 행동별로 정리했다. 설치물·조합 재료·모아·탐험 재료·은하계 확장의 결제 방식을 기록했다. 문서 정리이며 게임 가격과 저장 정책은 기존 공개 기준을 따른다.

## 2026-12-11 · 골드 소비처 개선 공개 반영

혜린님의 공개 반영 요청에 따라 테스트 683d24d의 변경 40개 파일과 공개 버전 정보를 main에 적용했다. [공개 커밋 a8b610b](https://github.com/crazyjamy/dustgame/commit/a8b610be0a54fa75a6c9fd3a1f929214129c6de6). [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/48801740768) 성공. npm test 653/653 통과. 공개 VERSION은 1.13.81-683d24d-public.1. 기존 브라우저 저장에서 골드 275·반짝이 24 및 솔라 빛방울 확인. 은하계 → 작은 상점에서 새 골드 사용처 안내와 240골드 확장 버튼을 확인했다. 실제 결제, 모바일 실기기와 장기 잔액 분포는 미검증.

## 2026-12-11 · 성장 단계별 골드 소비처 개선 (테스트판)

혜린님의 단계별 골드 소비처 개선 요청과 테스트 업로드 승인에 따라 [테스트 커밋 683d24d](https://github.com/crazyjamy/dustgame/commit/683d24d02f0829068bbb1c4b622bae5f99d94082)을 codex/vercel-preview에 반영. Vercel success. npm test 653/653 통과(실패·건너뜀 0). 확장 결제·부족 잔액·기존 장식 무료 재장착·저장 복원 검증. 테스트 URL은 Vercel 로그인 화면까지 확인. 실제 기기 결제와 장기 잔액 분포는 미검증. 공개판 적용 전.

## 2026-12-11 · 탐험 보상 칩 공개 반영

테스트 bc56c6a 승인 범위 6개 파일 및 공개 VERSION만 main c8d54e3에 반영. 기존 GA·공개 설정·네이티브·저장/해금/보상 유지. npm test 652/652(실패·건너뜀 0); 로컬/원격 tree 02b207c201217058f6aeaeffd0f2262d6a2bf199 일치. [1caf840](https://github.com/crazyjamy/dustgame/commit/1caf84076a1021a05b3b3072397c33ff8ecc1dc6), [Pages run 48796640349](https://github.com/crazyjamy/dustgame/actions/runs/48796640349) success. 공개 PC에서 새 캐시 키 reward-icons-1 및 루미 탐험·기록 탭 진입, 골드275·반짝이24·솔라 Lv.2·이전 탐험 1회 유지 확인. 기존 QA 기록에 상세 영수증과 설치물 보너스가 없어 실제 칩 출력 및 모바일 실기기는 미검증; 수량·조건·알 수 없는 재료 회귀 검사 통과. 테스트판 Vercel success 유지. [공통 보상 칩](design/components.md#expedition-reward-chips-20261211).

## 2026-12-11 · 탐험 기록·보상 안내 공통 보상 칩 (테스트판)

혜린님 모바일 이미지 1·2를 3번 귀환 팝업과 통일 요청. 기존 rewardAmount/아이콘/보상 색상/16px 및 notificationRow 재사용, rewardGroup 공통 래퍼로 탐험 준비·수령 전 안내·탐험 일지·귀환 결과 연결. 과거 기록의 실제 수량 유지, 랜덤 정수는 공용 recipe 아이콘, 알 수 없는 과거 재료는 bag 아이콘+원래 이름, 조건부 보상의 첫 귀환/새 엽서 문구 유지. 예상 보상과 실제 지급 구분. 저장·보상·해금 정책 변경 없음. npm test 초기 캐시 선택자 실패 649/650 → 독립 UI cache query 허용 후 652/652 (실패·건너뜀 0). 로컬/원격 tree a9d7ed40513c3b7b8d7d05144b6be58ed225ff35 일치. [bc56c6a](https://github.com/crazyjamy/dustgame/commit/bc56c6a760e430761a0eaafa512b349004bcc1f4), Vercel success. 테스트 일반 URL은 로그인 요구로 실제 화면/모바일 실기기 확인 못함; 공개판 c8d54e3 유지. [공통 보상 칩](design/components.md#expedition-reward-chips-20261211).

## 2026-12-11 · 하단 탭 2·3 정보 구조 공개 반영

혜린님 명시적 공개 승인으로 테스트 5b3eb7f의 변경 33개 파일 및 공개 VERSION만 기존 main edc8afb 위에 적용. 기존 GA·공개 설정·네이티브·저장/해금/보상 유지. 후보 tree a598a468741815c33f5307428e19e9e9c6616e82 로컬/원격 일치, npm test 650/650 (실패·건너뜀 0), [c8d54e3](https://github.com/crazyjamy/dustgame/commit/c8d54e35c94c351ddee2ce9f0baa53b72f5b0463), [Pages run 48794843204](https://github.com/crazyjamy/dustgame/actions/runs/48794843204) success. 공개 PC 브라우저에서 별 도감 4탭·배웅 필터 빈 상태·발견한 조합법 팝업 및 복귀, 별자리 수집 중→관측 기록→미수집, 테마 수집→도안과 설치물 순서 확인. 보관함 0/20·은하계 빈자리 1, 보유 설치물 1·설치 중 1·보관 중 0, 행성 고리 Lv.1 효과와 강화 관리 펼침 및 Lv.2 업그레이드 버튼 확인. 기존 골드 275·반짝이 24·솔라 1개체 유지. 보관 별 꺼내기·완성 테마 보상 수령·실제 모바일/iPhone은 대상 데이터/기기 부재로 미검증. [화면 기준](design/screens.md#bottom-tabs-ia-20261211).

## 2026-12-11 · 하단 탭 2·3 정보 구조 정리 (확정)

혜린님 승인에 따라 모은 별 5개 하위 탭을 4개로 정리하고 조합 기록을 별 도감의 팝업으로 옮김. 성장 필터를 마지막 관측 확정 기준의 성장 완료로 명확화하고 배웅 필터 분리. 별자리 및 테마 수집 섹션 우선순위 정리, 보관함의 보관 별·설치물 상태 및 직접 꺼내기 강화. 기존 강화 액션은 접이식 관리에 유지하고 상세의 장식·이야기 연결 유지. 기존 저장·해금·보상 정책 변경 없음. 로컬 npm test 650/650, 로컬/원격 tree 일치, 테스트 브랜치 [5b3eb7f](https://github.com/crazyjamy/dustgame/commit/5b3eb7f71dc8c5335722b00913247ef9d5d296aa) 반영 및 Vercel success. 실화면 검증 잔여, 공개판 유지. [화면 기준](design/screens.md#bottom-tabs-ia-20261211).

## 2026-12-11 · 모바일 이야기 카드 및 별빛 창가 공개 반영

혜린님 명시적 공개 승인에 따라 테스트 ef79973의 모바일 이야기 카드·별빛 창가 잠금 안내 수정만 main 08b6d55에 적용. CSS·회귀 검사·캐시 story-hover-3·공개 VERSION만 변경, 기존 GA·공개 설정·네이티브·저장/보상 유지. 공개 후보 tree 63234afe8a5d29e1df02cdd7f6266dcfd5131034 로컬/원격 일치. npm test 650/650(실패·건너뜀 0), [edc8afb](https://github.com/crazyjamy/dustgame/commit/edc8afbbe361da35f245485dd0309fd23a2ca080), [Pages run 48783380680](https://github.com/crazyjamy/dustgame/actions/runs/48783380680) success. 실제 공개 PC 브라우저 재접속 후 캐시 story-hover-3 확인. 은하계 → 별빛 창가 잠금 안내: border 0px, shadow none, 좌측 정렬, gap 8px, 버튼 44px 확인; 별자리 달력 보기 → 루미 탐험 수첩 별자리 탭 정상 이동. 솔라 → 별 상세보기 → 함께 쓴 이야기 → 좋아하는 자리의 추억: 그룹/행 너비 각각 580px, 그룹 padding 0, radius 16px, hover row #2b3138 / 그룹 #1f242a 확인. 골드275·반짝이24·Lv.2·성장1/5·자리1 기존 기록 유지. 실제 iPhone 터치 및 친구·엽서 보유 상태는 미검증(공통 CSS와 회귀 검사 통과). 테스트판 인증 보호 유지.

## 2026-12-11 · 모바일 이야기 행 및 별빛 창가 잠금 안내 보완 (테스트판)

혜린님 iPhone 공개판 캡처 2건 제보. (1) 함께 쓴 이야기 친구 기록 행의 배경이 사각형으로 잘리고 터치 후 남음. 기존 그룹 padding-inline과 무조건 :hover 규칙 원인. 그룹 여백을 행 내부로 이동, 행 전체 너비 및 첫/마지막 외측 카드 반경 유지, hover:none에서 비활성 hover 제거, 실제 누르는 동안만 공통 토큰 표시. 엽서·자리·친구의 공유 행 적용. [58b72fa](https://github.com/crazyjamy/dustgame/commit/58b72fa1fda2459f08f7bd450c4a014efd1ac8f6) Vercel success, npm test 649/649. (2) 별빛 창가 잠금 안내에 일반 surface inset 테두리 표시. 잠금 안내만 테두리/면 제거, 제목·본문 좌측 정렬, 공통 간격 및 44px 버튼 최소 크기 적용, 해금 Lv.10·달력 이동 유지. [ef79973](https://github.com/crazyjamy/dustgame/commit/ef79973c21bc0f63f2284474e9d94a479e4e112e) Vercel success, npm test 650/650(실패·건너뜀 0), 최종 로컬/원격 tree dccec6e493d68cb1a5b8931db576e393d1c7649e 일치. 모듈 캐시 키 일치 검사 및 역할 전용 선택자 검사 초기 실패 후 CSS 전용 수정으로 재검증 통과. 캐시 story-hover-3. 공개 main 08b6d55는 유지, 별도 승인 전 공개 변경 없음. Vercel 일반 테스트 URL은 로그인 요구로 실제 모바일/PC 수정 화면·동작 미검증. 저장/보상 정책 변경 없음.

## 2026-12-11 · 별 상세 이야기 공통 호버 공개 반영

혜린님 공개 승인에 따라 테스트 2c351f2의 Hover 수정만 main 22f2946에 적용. CSS·회귀 검사·CSS 캐시 키 story-hover-1·공개 VERSION만 변경하고 기존 GA·공개 설정·저장·보상·네이티브 유지. 공개 후보 tree cb3521decb80100c6d71402e1a62abe0722a7e8a 로컬/원격 일치. npm test 648/648(실패·건너뜀 0), [08b6d55](https://github.com/crazyjamy/dustgame/commit/08b6d55f216871104de49969db058c46f3e31395), [Pages run 48776295413](https://github.com/crazyjamy/dustgame/actions/runs/48776295413) success. 실제 공개 브라우저 재접속 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기: CSS 캐시 키 확인. 진입 카드·열린 성장 회차·자리의 추억(행성 고리 곁에서)에 실제 포인터를 올려 모두 rgb(43,49,56) / #2b3138 확인, 그룹 배경 rgb(31,36,42) 유지, 잠긴 회차 기본 rgb(22,26,31) 유지. 골드275·반짝이24·성장1/5·자리1 기존 기록 유지 확인. 엽서·친구 보유 분기와 모바일 실기기는 미검증; 테스트판 인증 보호 유지.

## 2026-12-11 · 별 상세 이야기 공통 호버 (테스트판)

혜린님 제보: 공통 카드 역할이지만 별 상세 이야기와 회차/그룹 행의 hover가 다름. 원인: 기존 chapter-list-row 카드만 hover 토큰에 연결되고 profile star-link 및 그룹 행은 별도/투명 스타일 우선순위를 사용함. 공통 card-surfaces.css에서 독립 진입/회차 및 활성 그룹 행에 동일 `--color-surface-hover` 연결, 그룹 외곽·잠김·읽음·포커스 및 터치/저장/보상 유지. 캐시 키 story-hover-1, 회귀 검사 추가. `npm test` 648/648(실패·건너뜀 0), 원격/로컬 tree 일치, [2c351f2](https://github.com/crazyjamy/dustgame/commit/2c351f22e8bac796c063dae86a28c5b5b65fa154) Vercel success. 실제 테스트 URL 접속 시 Vercel 로그인 화면으로 이동해 마우스 호버 실화면·실기기 미검증. 공개 main 22f2946 변경 없음.



## 2026-12-11 · 이야기 공통 디자인 및 마지막 관측 공개 반영

혜린님 공개 승인에 따라 테스트 bed1c34의 41개 변경 경로와 공개 VERSION 갱신을 main c2a6089에 적용. 기존 공개 전용 설정·GA·네이티브·fixture 유지. 공개 후보 로컬/원격 tree 382eac8894177b20b741f0409b009c991463d4fb 일치. `npm test` 647/647(실패·건너뜀 0), [공개 커밋 22f2946](https://github.com/crazyjamy/dustgame/commit/22f29467b6d1a19230977ec50d52f5c69340bb7b), Pages run 48771984162 success. 실제 공개 VERSION 1.13.81-bed1c34-public.1 및 새 캐시 키 final-observation-ui-1 확인. 브라우저 재접속 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기: 기존 골드275·반짝이24·솔라 빛방울·기존 후일담 1편 유지, 성장 카드 5개(열림1/잠김4), 자리 그룹 1개, radius16px/5% inset 확인, 빈 엽서·친구 안내만 표시. 실제 친구 보유 분기·전체 마지막 관측 실화면 및 모바일 실기기 미검증(자동 검사 통과). 테스트판 비공개 설정 유지; 기존 저장·보상 정책 변경 없음.

## 2026-12-11 · 함께 쓴 이야기 보유 기록 회귀 검증 (테스트판)

기존 ad24921의 디자인·정책 유지. 테스트 데이터에 친구 첫 만남과 미열람 후일담, 자리 추억/후일담 및 엽서를 구성하고 실제 저장 복원·sharedRecords·storyBookSection 렌더러를 실행했다. 성장 독립 카드 5개, 각 일반 기록 그룹당 외곽 역할 1개와 진입 키 보존, 친구 기록 2개, 빈 상태 그룹 생략, 후일담 읽음 처리 후 재복원과 보유 재화 불변을 확인. `npm test` 기존 646/646 및 추가 후 647/647(실패·건너뜀 0). 테스트 브랜치 [bed1c34](https://github.com/crazyjamy/dustgame/commit/bed1c3426e78e04cb54fd518310e4e186031356b)에 회귀 검사 파일만 반영; 게임 런타임 코드와 공개판 미변경. Vercel 인증 화면 및 로컬 Chromium 실행 파일 부재로 이번 실제 화면/실기기 검증 미완료. 기존 실화면 검증은 ad24921 기록 참조.

## 2026-12-11 · 함께 쓴 이야기 일반 기록 그룹 공통 카드 연결 (테스트판)

성장 타임라인은 독립 카드로 유지. 별의 함께 쓴 이야기 하단 도착한 엽서와 여행·좋아하는 자리의 추억·친구와의 기록 및 성장 외 추가 기록을 `recordGroup(rows, '', 'divided', 'group')`에 연결. 기록 그룹 바깥 1px inset 5%, raised #1F242A, radius 16px, 내부 행 투명·무테두리 및 공통 구분선, 읽음/미열람 및 진입 동작 보존. 기록이 없으면 안내 문구만 유지. 해금·저장·보상 정책 변경 없음.

테스트판 [ad24921](https://github.com/crazyjamy/dustgame/commit/ad2492181e70ab51ac623d0353669c107f2bd0ac) Vercel success. 동시 변경 c6d3911(마지막 관측 읽기 버튼 개선)을 보존하고 dust.mjs 및 회귀 테스트 2개 파일만 반영. `npm test` 646/646, 실패·건너뜀 0(신규 그룹 검사 1). 실제 연결 Chrome 새로고침 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기. 성장 카드 5개 유지, 엽서 및 자리 추억 그룹 각각 computed style 16px/inset rgba(163,175,188,.05)/raised rgb(31,36,42), 내부 행 투명·radius 0·shadow none; 친구 0편 안내만 표시. 390×844 CSS viewport에서 그룹 폭 348px, scrollWidth=clientWidth=348, 가로 넘침 없음; viewport 복원. 골드 13·반짝이 8 및 별 기록 유지. 실제 iOS/Android 기기 및 복수 기록·친구 기록 보유 상태는 미검증(정적 회귀 검사 포함). 공개판 미반영.


## 2026-12-11 · 마지막 관측 공통 디자인 가이드 적용 (테스트판)

혜린님 요청. 기존 전용 details/summary 대신 과거 엽서 마지막 이야기의 정적 읽기 본문과 공통 루미 노트 적용, 출처 여러 개 지원, 읽기 타이포·정렬·간격·구역 제목 토큰 적용. 신규 관측에서 동일 노트 중복 제거. 엽서 원화·반사·뒤집기, 공통 함께한 기록/버튼, 성장·배웅·재초대·보상·기존 저장 정책 유지. 캐시 키 일관화 및 CSS 전달 청크 재생성. 테스트 `npm test` 645/645 통과(실패·건너뜀 0), 50종×한영×과거/신규 200개 조합의 원고·공통 노트·출처와 앞뒤 전환 검사 포함. 최초 cache-key 검사 실패 후 전체 의존 그래프 키 통일 및 재실행 통과. 로컬과 원격 Git 트리 해시 일치. [3eb9b03](https://github.com/crazyjamy/dustgame/commit/3eb9b03a7f0df0c4e63163cf88ec39ddfb978a7c), Vercel success. [테스트 사이트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 로컬 Chromium 실행 바이너리 누락을 연결 Chrome으로 대체. 실제 테스트 URL DEV → 마지막 관측 엽서 미리보기 → 솔라 앞뒤 전환 및 한영 전환 확인. PC 640×700, 390×844 모바일 전체 화면·가로 넘침 없음, 본문16px/구역18px/노트 패딩·radius16px/출처44px 확인. 최초 뒤집기 버튼 43px로 측정되어 최소 44px 읽기 타깃 적용 및 별의 기록 버튼도 동일 토큰 연결, [c6d3911](https://github.com/crazyjamy/dustgame/commit/c6d3911f2dfbfe1efb99e348932e2ae4272916b9) Vercel success, npm test 645/645 재통과. 최신 CSS 키와 PC·390px 뒤집기 버튼 44px 확인. DEV 마지막 관측 직전 → 완료 → 엽서 진입에서 새 정책 감사 원고·노트 1개·함께한 기록·별의 기록 확인; 새로고침 후 DEV 완료 상태 유지. 일반 저장 변경 없음. 모바일 실기기 및 전체 50종 실화면, 배웅·재초대 재실행은 미검증. 공개 main 변경 없음.

## 2026-12-11 · 이야기 타임라인 공통 카드 연결 (테스트판)

독립 성장 이야기 타임라인은 `storyStep(available, options, extra)`를 통해 행 자체에 열린 편 `data-card-surface="card"`, 잠긴 편 `data-card-surface="muted"`를 자동 연결한다. 공통 1px inset 5% 외곽선 및 radius 16px, 잠긴 편 panel 면, 열린 편 raised 면, 미열람 보상 면과 기존 hover 상태를 유지한다. 진행점·연결선은 바깥 li에 남겨 카드 테두리와 겹치지 않는다. 별 성장/함께 쓴 이야기·후일담·가구·은하계 기억·별자리·탐험의 독립 이야기 단계에 동일 적용. 일반 `recordGroup` 내부 행 및 은하계 성장 지도 복합 아코디언은 기존 그룹 구조 유지(겹테두리 금지). 해금·읽음·저장·보상 변경 없음.

테스트판 [4b5b2d4](https://github.com/crazyjamy/dustgame/commit/4b5b2d4c5fc3ba4bd1301a914eab1b45382666b2), Vercel success. `npm test` 643/643 통과(신규 2개, 실패/건너뜀 0). 열린/잠긴/미열람 역할 및 행동·그룹/복합 아코디언 예외 자동 검사. 32개 변경 파일(캐시 키 동기화 포함) 원격 후보 비교 일치. 로컬 Chromium 실행 파일 부재 및 Vercel 로그인 보호로 실제 모바일/PC 플레이 경로·시각 검증 미완료. 공개 main c2a6089 유지.

## 2026-12-11 · 가구 보상 개선 공개판 반영

사용자 공개 승인에 따라 52b7622 변경 31개+공개 VERSION 1개를 기존 main 6925dee에 적용. 변경 전 31경로 main/preview 부모 blob 동일, 후보 [c2a6089](https://github.com/crazyjamy/dustgame/commit/c2a60899d8141b077b32fa1262c18d899346e8a9) 32개 blob 전부 원격 일치, main 바로 다음 1커밋. npm test 641/641(468 신규, 기존 173; 실패/스킵 0), Pages run 48741769215 success. 공개 브라우저 새로고침 후 furniture-rewards-1 로딩, 기존 골드275/반짝이24·솔라 빛방울·행성 고리·미수령 보상 유지. 설정→설치물 효과와 중첩 규칙 23표 행+별모빌 설명, 첫 수령·환산·중첩, 성장과 골드 안내 3,700/1,800·별모빌 강화 제외 확인. 실제 지급/합치기/강화/탐험 클릭 및 실기기 검증 잔여; 기존 저장 소비 없음. [가구 정책](room-furniture.md) · [재화 정책](currency-adventure.md).

## 2026-12-11 · 가구 보상 및 중첩 안내 개선 (테스트판)

사용자 승인에 따라 태양 관측기 실제 첫 수령 기록, 합치기 정산 반짝이 합계, 달 착륙 포드 환산 전/강화 비교, 루미 조건부 예상 보상, 설정 24종 및 강화 비용 예외를 보완. 신규 정책 외 수치·비용·저장 유지. [52b7622](https://github.com/crazyjamy/dustgame/commit/52b762255c77eaf55575ccc521b109eb6fb8c1b4) Vercel success, npm test 641/641 (신규 468, 기존 173; 실패·스킵 0), 변경 31경로 캐시 키 furniture-rewards-1. Vercel 테스트 URL 브라우저 진입 시 인증 보호 로그인 표시, 실제 플레이/실기기 검증 미완료. 공개 main 6925dee 유지. [방과 가구](room-furniture.md) · [재화와 모험](currency-adventure.md).

## 2026-12-11 · 공개판 가구 보상 지급 감사

[공개 6925dee](https://github.com/crazyjamy/dustgame/commit/6925dee0161f27ed8a5127daa937c76b1ac3073c) 기준 일반 가구 20종·제작 3종의 1~10레벨 배치/회수 460건, 귀가 별모빌 2건, 경계 재현 2건, 요정 일괄 수령·저장 복원 중첩 1건 총 465/465 및 기존 173/173 통과. 태양 관측기 첫 수령 날짜 조건 불일치 및 합치기 보상 표현, 환산 전 골드, 조건부 귀환 보너스 및 설정 안내 누락을 검토 항목으로 기록. [방과 가구 감사](room-furniture.md) · [기록 커밋](https://github.com/crazyjamy/lmmwiki/commit/6e47ad078c1762aa4a24f88df511caa74e6b6cf7). 게임 코드·공개판·실제 사용자 저장 변경 없음. 실기기 클릭 검증은 미실시.

## 2026-12-11 · 가구 함께 쓴 이야기 스크롤 공개 반영

사용자 공개 승인에 따라 테스트 88ce24a의 CSS/캐시 키/회귀 검사 4개 경로 및 공개 VERSION 갱신만 main에 적용. [6925dee](https://github.com/crazyjamy/dustgame/commit/6925dee0161f27ed8a5127daa937c76b1ac3073c), GitHub Pages run 48725612603 success, npm test 173/173. 공개 실제 브라우저 새로고침 후 notebook-layout.css?v=shared-story-scroll-1 CSSOM 55규칙/contain paint 확인. 도감→솔라→함께 쓴 이야기(같은 공통 컴포넌트) 본문 630px/스크롤 1135px, 헤더 68px 고정, 프로필 64px·그룹 헤더 static, 실제 스크롤 505/505 도달 및 마지막 버튼 본문 내 확인. 골드275/반짝이24/기존 솔라·저장 정상, 보상 소비 없음. 탐험 제작 가구 미보유로 가구 전용 진입 및 모바일 실기기 가림 재현 검증은 잔여.

## 2026-12-11 · 가구 함께 쓴 이야기 스크롤 보완 (테스트판)

가구 ‘함께 쓴 이야기’ 스크롤 시 화면 가림 제보. 공통 기록 팝업의 본문을 독립 페인트·스크롤 영역으로 제한하고 가구 및 별 프로필 원화는 PC 64px/600px 이하 52px, 목록 제목은 일반 흐름에 유지하며 긴 목록의 단일 레이어 등장 애니메이션 제외. 공통 제목 및 닫기/뒤로가기, 기존 카드·읽음·해금·저장 유지. CSS 및 정적 회귀 검사만 변경. [88ce24a](https://github.com/crazyjamy/dustgame/commit/88ce24a4af00d2a34ad88b960e1ad39743888c61) Vercel success, npm test 173/173. 공개판 행성 고리의 작은 이야기 목록은 헤더 68px/본문 630px 별도 스크롤 확인, 다만 해당 기록에서 탐험 제작 가구 미보유로 함께 쓴 이야기 현상 미재현; 로컬 Chromium 실행 파일 부재, Vercel 로그인 보호로 실제 수정 화면/실기기 미검증. 공개 main b9d655c 유지.

## 2026-12-11 · 언어 혼용 개선 및 다중 탭 회귀 공개 완료

사용자 공개 승인에 따라 테스트 ec15819의 변경 경로 28개와 공개 VERSION 갱신을 기존 공개 main 6a4a242에 적용. 공개 전용 파일·GA·네이티브 유지. [b9d655c](https://github.com/crazyjamy/dustgame/commit/b9d655cdf581f77c1ebbcbeed35b97defae3a070), Pages run 48723487594 success, npm test 171/171, 캐시 키 `copy-polish-1`. 실제 공개 브라우저 새로고침 후 새 캐시 키 로딩 및 기존 골드 275·반짝이 24·솔라 빛방울·미수령 임무 보상·저장 완료 상태 유지. 설정을 닫지 않고 KO→EN→KO 전환, 원본 백업 안내/버튼과 성장 안내 완전 영문 확인(성장 안내 화면 한글 없음). 원래 한국어로 복원; 재화·보상 수령/소비·배웅·초대·초기화 미실행. 실제 충돌 유발·실기기·복구 실행은 미검증. 게임 정책·경제·보상 변경 없음.

## 2026-12-11 · 공개 후 언어 혼용 개선 및 다중 탭 회귀 (테스트판)

설정 백업 안내·원본 내보내기 라벨·실패/복구 안내·처음 안내 및 성장과 골드 전체 문장을 중앙 번역 사전으로 처리. 즉시 KO→EN→KO 및 영어 상태에서 새로 생성한 노드 전환 모의 DOM 검사, 기존 다중 탭 충돌 판단 함수 추출 후 실제 상태 기반 배웅/초대 및 4개 보호 기록 충돌 검사. 첫 실행 170/171(기존 welcome 라벨 구현 방식에 묶인 정적 검사 실패), 검사 기준을 안정 원문/완전 번역으로 갱신 후 최종 npm test 171/171(실패·건너뜀 0). 캐시 관련 모듈 참조 일관 갱신 `copy-polish-1`. 테스트 [ec15819](https://github.com/crazyjamy/dustgame/commit/ec158197f65cd6a24f8819e050030fcd99df830e) Vercel success, 공개 main 6a4a242 미변경. 인증 보호로 실제 화면/실기기·다중 탭 미확인. 정책·재화·보상 및 디자인 변경 없음.

## 2026-12-11 · 배웅 선택·재초대/공통 카드/저장 보호 공개 반영

사용자 공개 승인. 공개/테스트 공통 104개 경로 SHA 대조(82 일치/22 차이), public 전용 DEPLOY·desktop-layout·fixture·GA 유지, 테스트 모션 데모/네이티브 변경 제외. 첫 main 3df7ab939030679934cfbab0a46216d4a3da766c Pages success, 166/166. 실공개 새로고침에서 캐시 모듈 export 오류 발생 → 관련 모듈 29개 동일 캐시 버전, 캐시 검사 추가, 최종 main [6a4a242](https://github.com/crazyjamy/dustgame/commit/6a4a2425d6dea82514e47303abd2ca61df9f99f6) Pages run 48711976474 success · npm test 167/167. 실제 공개 주소 재접속 정상, 기존 골드275/반짝이24/솔라 빛방울/설치물·미수령 보상 보존, 설정의 업데이트 전 원본 내보내기 노출, 도감50 카드 및 솔라 상세 그룹, 한영 성장 완료 안내 확인. 영어 즉시 전환 시 일부 한영 혼용 잔여. 한국어 및 은하계 복귀. 실제 저장 변경 없음. 테스트 [9e0c5c1](https://github.com/crazyjamy/dustgame/commit/9e0c5c14f19c5eccb382f89f57623052a606989d) Vercel success/167통과. [상세](save-release.md#farewell-public-release). 실제 공개 성숙 개체 배웅/재초대·실기기·다중 탭 미검증.

## 2026-12-11 · 공개 전 저장 보호 및 안내 문구 보완

사용자 최종 의견 진행. 테스트 [277ccf6](https://github.com/crazyjamy/dustgame/commit/277ccf6611300d9e8890abc3d7c50eee46c20f08) · Vercel success · npm test 166/166(실패/건너뜀 0). 구형 정상 기록 최초 이행 시 원본 별도 보관, quota 실패 시 자동 저장 중단 및 한영 안내/원본 다운로드, 기존 import 백업 보존. 신규 기록 v2 생성. 성장/골드 안내 및 DEV companions 장면명 한영 수정. [복구 브랜치 recovery/farewell-v2](https://github.com/crazyjamy/dustgame/tree/recovery/farewell-v2) 직전 안정 테스트 52700ec550cb450400ada3dbb6067eb26b1db8d0; 해당 엔진·save-files 비교 실행에서 신형 관측·0마리 내보내기·재초대·재저장 정상. 실제 테스트 사이트는 클라우드에서 Vercel 로그인 보호로 진입 못함; 브라우저/실기기·실제 다중 탭/동일 공개 주소 복구 리허설 및 공개 전용 변경 대조 잔여. [상세 정책](save-release.md#farewell-v2-recovery). 공개 main 1b7edad 미변경.

## 2026-12-11 · 공개 전 최종 점검 (공개 보류 권고)

테스트 52700ec, 공개 1b7edad 기준. npm test 163/163(실패·건너뜀 0). 실제 공개 커밋의 엔진/생명주기/저장 모듈과 의존 파일을 SHA 검증 후 비교 실행하여 구형 일반·후계 데이터의 신형 이행, 신형 마지막 배웅→빈 저장→내보내기/가져오기→동일 UID 재초대→재저장을 확인. 기존 공개 엔진은 신형 관측 완료 및 재초대 기록을 invalid final observation record, 0마리 기록을 invalid dusts로 거부. P0 롤백 호환 복구 빌드 및 백업/장애 안내 준비 필요. P1 안내 문구 및 콘텐츠 검토 잔여. 공개/테스트 코드와 배포 미변경. 이전 동일 테스트 커밋의 실제 브라우저 QA는 기존 결과 참조(이번에 재실행하지 않음). [저장 검증](save-release.md#final-release-gate-20261211) · [잔여 사항](open-questions.md).

## 2026-12-11 · 공통 컴포넌트 QA 4단계 (테스트판)

4단계 공통 컴포넌트 QA: 카드·행동 버튼·탭·팝업·구분선·공용 SVG·간격 기준을 소스 및 실제 대표 화면에서 비교. 역할 누락된 확장/강화/장식/테마 보상/도안 제작·탐험 준비/설치물 획득 조건 및 기억/탐험 귀환 카드·동적 하단 액션에 기존 콘텐츠 역할 연결; 영문 설정 DEV 메뉴 한글 잔여 수정. 상태 색·조건·이동 훅·보상·저장 정책 유지. 신규 자동 QA는 공용 UI 아이콘의 정적 참조 31종(24단위/1.6/aria-hidden), 153개 정적 카드 역할 참조, 도안 3종×잠김/발견×재료4조건 24개 검사. 구분선은 기존 공통 하단 액션과 행 구분 구현 재사용; 화면별 의도된 원화/특수 상태/행 레이아웃 유지.

[테스트 커밋 52700ec](https://github.com/crazyjamy/dustgame/commit/52700ec550cb450400ada3dbb6067eb26b1db8d0) · Vercel success · npm test 163/163(실패·건너뜀 0). 공개 main 1b7edad 미변경.

실제 [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 배포 전 80bd5e4: 360×800 한국어 은하계·도감 5개 주 탭·보관함 2개·상점 3개·나리 3개·루미 3개·설정, 430×932 영어 설정/안내/도감·솔라 상세/이야기·상점 도안/설치물 검증. 확인된 문서 가로폭=viewport, tablist 선택 1·tabstop 1·선택 패널 존재, 표본 버튼 44px 목표(일반 면 버튼), 아이콘 접근 이름 누락 없음, 도감/별 상세/상점 중립 카드 edge 5%/16px 일치, 페이지 팝업 viewport 일치. 430px 상단 조작 48px, 모달 뒤로/닫기 44px, 하단 메뉴46px. PC 페이지 팝업 640×700. 기존 루미 nav의 aria-pressed 방식과 원고/소형 확인 예외 유지.

수정 배포 후 390×844 실제 상점: 확장 버튼 활성/비활성 각각 64px, 보관함 강화 3개 44px, 설치물 획득 퀘스트 제목16px, 한영 전환 DEV mode 확인. DEV 탭 전용 솔라 개별 배웅 직전→별의 기록→이 별 배웅하기→추억 간직→다시 은하계로 초대하기→성장 완료 솔라 2마리/기존 편지 유지, 확인/추억 카드 16px·5% edge·8px gap·title16px·초대 버튼44px, 문서 가로폭390. DEV 종료 일반 기록 골드273/반짝이8/솔라 빛방울 복원. 일반 초기화 확인 팝업은 컴팩트 366×407, 취소만 실행, 기록 변화 없음. 원래 viewport·한국어 복원. DEV 초기 진입에서 골드60→62(기존 게임 동작, 일반 저장과 분리); 경제 변경은 없음. 일반 기록에 소비/수령/초기화 없음. 모든 기기·모든 잠금/상태/언어 조합, 실제 네이티브 기기, 귀환 카드 최신 실화면 및 스크롤 FPS는 미검증. 공개 전에는 별도 승인 및 저장/롤백 호환 등 기존 P0 정책 후속 검토 필요.

## 2026-12-11 · 카드 내부 콘텐츠 구조 3단계 (테스트판)

3단계: 공통 카드 외곽 역할과 독립적인 콘텐츠 역할 `data-card-part` 7개를 적용한다. title 16px/650/1.45, description 14px/1.6, meta 12px/1.5, media는 원화 비율 유지, actions 8px 간격 및 줄바꿈, action/footer 최소 44px. `data-card-layout="related"` 8px / `"action"` 12px은 기존 grid/flex 방향을 유지한다. 기존 색상과 상태, 패딩 16px 기준, 카드 하단 공통 행동 및 data 행동 훅 유지. 도감·조합 기록·보관함 별과 설치물·상점 설치물/은하 확장/모아·도안·테마·엽서 목록·배웅 기억 카드에 역할 연결. 긴 이야기 원고와 compact 별 상세 행, 특수 상태 및 엽서 원화는 강제 변경하지 않는다. 빈 슬롯을 만들지 않으며 게임 정책·저장 로직 변경 없음.

[테스트 커밋 80bd5e4](https://github.com/crazyjamy/dustgame/commit/80bd5e44228548bc76715dcd55ef0f40dd355b7d) · Vercel success · npm test 160/160(실패·건너뜀 0). 공개 main 미변경.

실제 [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 390×844: 도감 50종 제목 16px/650·설명14px/메타12px(100개), 조합 기록 2개 행동 44px, 상점 설치물 17개 및 확장/모아 제목 16px·행동 44~46px·하단 44px, 탐험 재료 도안 3개 간격 12px/패딩16px, 보관함 별 1마리·보유 설치물 3개 제목/상태/설명 및 행동 44px 확인. 모두 문서 가로폭 390px로 넘침 없음. 보유 설치물 실제 화면 캡처 확인. PC 2560px 보유 설치물 및 탐험 재료 계산 스타일 확인 후 은하계 복귀. 일반 기록 골드273/반짝이8·보관함 1 유지, 소비/수령 없음. 영문·360/430px 등 다른 폭·실기기, 실제 배웅/재초대 카드 및 모든 콘텐츠 분기는 이번 실화면 미검증. 다음 단계: 전수 컴포넌트 QA 및 미분류 콘텐츠/상태 검토.

## 2026-12-11 · 공통 카드 역할 전환 2단계 (테스트판)

2단계: 기존 공통 카드의 화면별 호환 선택자 목록을 제거하고 역할만으로 공통 외곽을 적용한다. 조합 재료 상점·탐험 재료·재료 가방·조합 기록·은하계 성장·탐사 주머니·이전 모험 진행/기록·DEV 옵션·라이선스에 명시적 역할을 연결했다. 기존 5개 역할, 16px/5% 경계, 선택·보상·완료·원화 예외는 유지한다. 탐험 귀환 외곽은 레이아웃으로 유지하고 내부 카드만 경계를 갖는다. 배웅 기억 카드의 레이아웃은 star-detail.css로 분리했다. 두 ID의 기존 화면 스타일 우선순위를 충족하도록 공통 루트 선택자 구체성을 유지한다. 기존 플레이 정책·저장 로직 변경 없음.

[테스트 커밋 117c9e8](https://github.com/crazyjamy/dustgame/commit/117c9e8fa1d3873a90464a58742fdd7404e923ba) · Vercel success · npm test 159/159(실패·건너뜀 0). 공개 main 미변경.

실제 [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) PC 조합 재료 3그룹·탐험 재료 1그룹/도안 3개·라이선스 13그룹·은하 성장 지도 그룹의 16px 및 5% inset 확인. 390×844에서 탐험 상점 카드 폭 358px, 문서 가로 스크롤 폭 390px, 도감 50개(2 발견/48 미발견) 공통 경계, 조합 기록 2개, 보관함 공유 카드와 투명 행(경계 없음) 확인. viewport 복원, 기존 골드155/반짝이8·보유 2 유지, 수령/소비 없음. 재료 가방·탐사 주머니·모험 진행/귀환의 모든 분기, 영문 최신판과 실기기 전수는 미검증. 이전 ChatGPT Site 주소는 별도 오래된 빌드임을 확인(이번 배포 대상 아님).

## 2026-12-11 · 공통 카드 역할 구조 정리 (테스트판)

혜린님 승인으로 공통 카드 구조 정리 1단계 적용. 새 카드 소유 요소에는 `data-card-surface` 역할을 명시한다. `card` 독립 raised, `group` 그룹 바깥 한 장, `muted` panel 미발견, `surface` 맥락 배경 유지(작성자 관측 노트), `row` 그룹 내부 무테두리. 공통 외곽 5% 1px inset 색상 토큰은 color-tokens.css `--color-card-edge`, 역할 스타일은 card-surfaces.css. 라운드 16px, 기존 패딩/레이아웃/행동 훅 유지. 기존 .needs-review/.progress-complete/.is-new/aria 선택 상태와 원화·엽서 아트는 예외 보존. recordGroup 네 번째 인자 group은 카드 소유 그룹에만 사용. 신규 화면에 화면별 선택자를 추가하지 않고 역할을 지정. 이전 선택자는 안전한 점진 이행을 위한 호환 어댑터로 남겨 두며, 전수 매핑/레거시 제거는 별도 후속 단계. 별 상세 star-link/favorite/news 및 나리 별 단서/은하계 진행도 누락 해결, 기존 역할·레이아웃 상태 유지.

[테스트 커밋 c6b7e03](https://github.com/crazyjamy/dustgame/commit/c6b7e03a658f932995b1ff46454d496d1b111291) · Vercel success · npm test 158/158(실패·건너뜀 0). 공개 main 미변경.

테스트 웹 실제 PC에서 도감 50종(2종 발견/48종 미발견), 별 상세의 이야기·성장 독립 카드, 좋아하는 설치물 그룹과 내부 행, 보관함 그룹/행·보유 설치물 3개, 상점 설치물 17개 및 재화·확장·모아, 생활 수첩, 나리 오늘/별 단서/은하계 성장, 루미 탐험/별자리 및 노트의 계산 스타일 확인. 외곽 1px inset rgba(163,175,188,.05), 독립/그룹 radius 16px, 내부 row edge none·투명. 390×844 CSS viewport에서 별 상세/나리 진행도 및 별 단서 확인(대표 카드 폭 358px, 확인한 별 상세·진행도 가로 넘침 없음), 원래 viewport 복원. 실제 iOS/Android 실기기, 영문/360·430px, 모든 하위 상태 및 나머지 레거시 화면은 미검증. 일반 저장 골드155·반짝이8 유지; 게임 규칙/저장 파일 변경 없음.

[공통 컴포넌트 가이드](design/components.md#card-surface-roles). 배웅 콘텐츠/정책 잔여는 이번 범위 아님.

## 2026-12-11 · 배웅/재초대 후속 QA (검토)

실제 Vercel 테스트판의 탭 전용 DEV 솔라 마지막 관측 장면에서 관측 완료→선택→별 배웅→빈 은하계→새로고침→도감 바로가기→성장 완료 1/50·보유 0→솔라 상세→다시 은하계로 초대→Lv.6·성장 5/5→새로고침 후 복귀 유지 확인. 골드 60·반짝이 6 불변, DEV 종료 후 일반 기록 골드 155, 반짝이 8, 솔라 Lv.2 확인. npm test 158/158, 실패/건너뜀 0. 자동 테스트와 실제 PC DEV 경로를 구별; 일반 0마리·50종 전수·구버전 이행은 자동 회귀, 실제 iOS/Android 및 구버전 실저장 미검증.
- P0 공개 이전: 구버전 restore가 동일 old/new UID와 일반 0마리를 허용하지 않아 다운그레이드 복원 실패 위험. 배포 및 롤백용 저장 호환/백업 안내 설계·검증 필요.
- P1 성장과 골드 안내의 ‘첫 배웅 후 남은 일반 별’(한영) 및 DEV 장면명은 관측 완료 후로 갱신 필요. 50종 신규 개별 한영 엽서 제목/앞·뒤/마지막 이야기를 감수, 기존 획득 원고 그대로 보존. 현재 choice 엽서 .details 마지막 이야기와 루미 관측 노트가 같은 letter.note를 반복 렌더하는 코드 확인. 만석은 안내와 비활성 제공 중이며 보관/확장으로 이동 개선 권장. 재초대 대상 도감 필터는 P2 제안, 미확정. UID 단위 일일 보상/생산 재시작/중복 방지 자동 확인.
- 코드 변경/배포 없음; 디자인 및 정책 검토만. [디자인 상세 검토](design/components.md) · [핵심 정책](dust-growth.md#player-choice-farewell).

## 2026-12-11 · 카드 경계·공통 컴포넌트 QA (검토, 미수정)

기준: 테스트 커밋 8b43458. 실제 연결된 PC 브라우저에서 도감 50종(발견 2/미발견 48), 상점 설치물 17개, 보관함 그룹/설치물 3개, 생활 수첩/루미 탐험·별자리·기록/설정 대표 카드의 CSS 계산값 확인. 공통 16px 반경 및 1px inset rgba(163,175,188,.05) 정상. 보관함 개별 행의 무테두리는 의도된 규칙.
- 실제 누락: 별 상세 좋아하는 설치물 그룹 .star-favorite-group(raised, 16px, border 0, shadow none). 코드상 독립 .star-link/.star-news-group도 공통 경계에 미등록. 그룹 내부 행에는 별도 외곽 금지. 나리 별 단서 #missionCollection 및 은하계 진행도 .mission-progress도 raised/16px, border 0, shadow none. 인접 related-themes/shelter-memory-card 정상. 루미 비교 카드 내부 observation-note는 별도 면+외곽이 있어 의도적인 작성자 노트 예외인지 검토.
- 공통 CSS/JS 재사용 있음: .button, .card-footer-action, .modal-card, uiIcon, storyRow, recordGroup, notificationRow, postcardCard, clueNote, blueprintCard, choiceFilters. 하지만 card-surfaces.css의 화면별 선택자 열거 및 star-detail.css 등 개별 스타일이 누락을 만들 수 있음. 권장: 독립 card/group/flat row 및 state/art 예외를 명시하는 공통 역할 클래스, 토큰 단일 소스, 기존 화면 점진 전환; 모든 테두리 강제 적용 금지. 기존 선택/완료/보상/미수집/엽서 원화 예외 유지. 계산 스타일 회귀와 360/390/430px·PC 한영 체크 추가 권장. 실제 모바일 실기기 및 모든 하위 상태는 미검증.

## 2026-12-11 · 배웅한 별 다시 초대 (확정 · 테스트 적용)

혜린님 2026-12-11 확정: 도감에서 배웅한 별의 상세 또는 추억의 다시 초대 행동을 선택하면 은하계 빈자리 조건에서 동일 UID·별명·성장 완료·기억으로 복귀한다. 비용·새 탄생·추가 엽서/보상 없음. 반복 배웅/초대는 동일 개체로 처리. 배웅 시점 이후 수입은 없으며 초대 시 생산 시계 재시작, 선물/부탁/반짝이 일일 제한 유지. 예전 기록에 남지 않은 과거 시계·세부 데이터는 복원할 수 없으며 보존된 이름/이야기와 UID 기반으로 이행한다. 빈 은하계도 저장 가능.

[테스트 커밋 8b43458](https://github.com/crazyjamy/dustgame/commit/8b43458c015cef9768f03a2b3845b60e415a4349) · Vercel success · 자동 158/158 통과(실패·건너뜀 0). 실제 테스트 URL 기존 저장에서 홈→모은 별(도감), 성장 완료 0/50·보유 2 표시 확인. 배웅된 개체가 없는 저장이라 실제 배웅/재초대 클릭 및 모바일 실기기·구버전 실제 저장 이행은 미검증(자동 시나리오 확인). 공개판 미변경. 신규 관측 엽서는 공통 한영 감사 문구 및 종별 루미 관측 문장으로 적용, 50종 개별 원고 감수 잔여. [성장](dust-growth.md#player-choice-farewell) · [화면](design/screens.md#player-choice-farewell-ui) · [QA](save-release.md#farewell-migration-qa).

## 2026-12-11 · 성장 완료와 배웅 선택 분리 (최종 기획 확정)

혜린님이 개선 정책의 최종 점검 및 위키 반영을 요청. 첫 배웅과 후계 별 자동 생성 → Lv.6/성장 5편/마지막 관측 확정으로 종류 완료, 기존 개체 유지, 이후 함께/보관/배웅 선택. 기존 최종 별도 배웅 선택 가능, 같은 종 추가 탄생 제한 유지, 도감/기록/엽서 종류당 한 번, 50종 완료와 동시 보유 분리. 공개/테스트 게임 미변경. 실제 기존 코드의 newUid 필수, 일반 0마리 restore 거부와 50종 완료 후 탄생 차단, 현재 보유 기반 초기 미션 조건 확인. 전 종 완료 후 빈 은하계 재활동 경로는 P0 미확정(명시적인 동일 개체 재초대 추천; 영구 배웅 대안 별도 검토)으로 기록. 기존 문서의 과거 배포 정책은 역사 기록으로 보존·새 기준 연결. [핵심](dust-growth.md#player-choice-farewell) · [자리](room-furniture.md#galaxy-capacity) · [화면](design/screens.md#player-choice-farewell-ui) · [경제](currency-adventure.md#farewell-economy) · [나리](nari-missions.md#farewell-missions) · [저장 QA](save-release.md#farewell-migration-qa) · [잔여](open-questions.md#farewell-open-review). 문서만 변경, 게임 테스트 미실행.

## 2026-12-11 · 배웅 뒤 이어받은 별의 구분 (테스트판)

- 첫 배웅 전 최종 별은 재배웅 불가·보관 가능, 이미 함께 지내던 일반 별은 계속 성장·개별 배웅 가능함을 한영 안내한다. 배웅 결과 제목은 ‘별빛이 이어졌어요’, 최종 별은 ‘빛을 이어받은 별’로 표기하고 정적인 점선 후광으로 구분한다. 별 상세·개체 선택·보관함·조합 기록의 안내를 일치시킨다. 기존 생성·배웅·저장·재화 규칙은 변경하지 않는다.
- 검토 중: 최종 별도 영구 배웅하도록 허용하는 방향은 별 50종 완성·자리·저장 검증에 영향을 주므로 별도 정책 승인 필요. 현재 보관함에서 쉬게 할 수 있다.
- 테스트 커밋 [54d44eb](https://github.com/crazyjamy/dustgame/commit/54d44eb3ba7c860e81c8e9bf97dda31262a1f31c), `npm test` 155/155 통과·실패/건너뜀 0. 로컬 Chromium 실행 파일 부재로 실화면 및 실제 재접속 검증 미완료. 공개판 미변경.

## 2026-12-11 · 최종 QA 수정분 공개 배포

- 혜린님 명시 승인으로 [공개 커밋 1b7edad](https://github.com/crazyjamy/dustgame/commit/1b7edad182f7f91baade5034fcd9c17fc31683c3) 적용. 이전 공개 779a61b 및 테스트 27633f0 비교, 스타일 보완 이후 변경 6개 파일만 반영(게임 3개, 테스트 3개). 공개 기존 파일·배포 설정·테스트 접근 보호 유지. Pages [workflow](https://github.com/crazyjamy/dustgame/actions/runs/48702860415) success.
- 가구 신규 디자인 구분 및 제작/구매 저장 실패 복구, 선물 재고/필요 재료 안내, 표정 투명도 복원. 비용·보상·해금·저장 형식 변경 없음. 테스트 자동 154/154, 390×844 실제 브라우저 기록 4상태·선물·장식·재접속 검증 통과 후 공개.
- 실제 공개 브라우저 2560×1215 확인: 기존 저장 골드 10780·반짝이 317·솔라 성장 완료·별 6마리 및 설치물 유지, 선물 재고 암석 4개/나머지 0개, 선물 미선택 버튼 비활성. 루미 기록 탐험 6회·이전 5회·최근 30개 안내 유지, 직접 탐사 미노출. 공통 CSS 1,576 규칙 정상, 확인한 콘솔 오류 0. 보상·재료 소비 없음.
- 공개 실기기 FPS, 전체 32종 감정 시각 검증 및 공개 4상태 전수 실화면은 미검증(테스트 브라우저 4상태 성공). 공개 후 모니터링 대상.

## 2026-12-11 · 최종 통합 QA (테스트판)

- 테스트 27633f060eab6dbbe8385960646180bf516dc9ac, Vercel Ready 확인. f0d9705 기준 변경 17개 파일을 복원하고 모두 Git blob 해시 일치 확인. npm test 154/154, 실패·건너뜀 0.
- 승인된 Vercel 브라우저에서 비공개 배포 및 브랜치 연습 모드 실제 실행. 390×844 CSS viewport, 일반 저장과 분리된 DEV 탭 저장. 공통 CSS 467+530+450+129=1,576 규칙 로드 확인. 실제 iOS Safari/Android 실기기와는 구분.
- 루미 기록의 4상태 실제 화면 확인: 둘 다 없음(탐험 일지만), 귀환 보상만, 첫 보상 수령 후 새 이야기만, 새 이야기를 읽기 전 두 번째 랜덤 탐험 귀환으로 둘 다 표시. 보상→이야기→탐험 일지 순. 1화 열람 후 새 이야기 제거, 남은 보상 유지. 직접 탐사 미노출, 마차부자리 달력·관측 비교 카드 정상. 첫 귀환 60→65골드와 암석 1개, 별빛 0→1, 탐험 일지 1회.
- 가구: 보관함→보유 설치물→별빛 분광기 신규 결정 분광 프레임 제작. 감람석 9→6, 기본 복귀/신규 무료 재장착 후 재접속에도 6개 및 장착 상태 유지. Lv.2·골드 60·반짝이 6 유지. 기본/기존/신규 원화 차이 및 장식 Lv.1 잠금 확인.
- 선물: 헬리아 Lv.5, 빈 재고 버튼 비활성 및 획득 안내; 상점에서 암석 1개를 6골드 구매(60→54), 선택 시 남은 수량 0 및 작은 돌의자 필요 3개 안내. 선물 반응 대사·선호 발견·오늘 선물 완료, 모션 중 쓰다듬기 잠금 후 활성 복귀 및 표정 레이어 0개 확인. 재접속 이후 Lv.5·골드54·반짝이6·일일 제한·선호 발견 유지. 확인한 콘솔 오류 0건.
- 실제 화면 검증은 대표 개체/가구와 4상태이며 전체 별 및 가구는 기존 전수 엔진/정적 검사로 분리. 실기기 FPS/프레임 끊김, 32종 감정의 모든 시각 표현, OS 동작 감소 전환, 실제 구버전 보유 세이브 마이그레이션은 미검증(구버전 호환 시뮬레이션 및 자동 회귀 통과). 일반 저장·공개판·접근 설정 변경 없음. 이번 작업 게임 코드 수정 없음.

## 2026-12-11 · 32종 감정 모션 수명주기 QA (테스트판)

- [테스트 커밋 27633f0](https://github.com/crazyjamy/dustgame/commit/27633f060eab6dbbe8385960646180bf516dc9ac). 50종 × 감정 32종 × 성장 rank 3–6 = 6,400 조합의 보간 연속성·유한 좌표·끝 표정 복귀 검증. 25개 우선순위 조합의 중첩 거부/선점 및 이전 종료 콜백 무효 확인.
- 실제 렌더러 함수의 모의 DOM·WAAPI 테스트: 완료/선점/외부 거부/DOM 분리/감소 모션 중단 시 얼굴 레이어 제거, 원래 투명도·버튼 상태 복원. 기존 인라인 투명도가 초기화되던 문제 수정.
- 전체 자동화 154/154 통과. 발생 조건·시간·보상·저장 정책 변경 없음. 공개판 및 테스트 접근 설정 변경 없음.
- 실제 모바일 화면의 반달 눈·입 표현 가독성, FPS·프레임 드롭·장시간 성능, 실제 기기 입력 및 감소 모션 설정 전환은 미검증(브라우저 접근/실행 환경 제한). 자동화 결과를 실제 시각 QA로 간주하지 않는다.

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

## 2026-12-11 공개 안정화 QA · 스타일 누락
- 실제 공개 브라우저 1363×936에서 모은 별 → 솔라 Lv.2 → 좋아하는 설치물 → 설치물 보기 → 가구 상세 확인. 선물 미해금·Lv.2 장식 안내 정상. 가구 이야기 목록이 5,244px 높이, 첫 아이콘 약 90px로 표시되고 공통 galaxy-theme.css CSSOM 규칙 0개 관측. 직접 CSS 파일 열기는 브라우저 차단, 원인 확정 못함.
- 테스트 9d672b21d5d7ee09e033dbde1575b84b9d8d3b5c: 기존 227,212바이트 스타일을 4개(~70KB, 마지막 17KB)로 규칙 경계에서 분할해 같은 순서로 로드, 원본과 바이트 동일·색상/레이아웃 정책 불변. 생성 스크립트와 회귀 검사 추가. npm test 147/147, 실패/건너뜀 0. 공개 main 변경 없음, 실제 재렌더링 검증 대기.

## 2026-12-11 공개 게임 출시
- 혜린님 공개 배포 승인(2026-12-11). 공개 main `611d00745be6b88cc4a7722b7f5bea74cdfcd1ae`, 테스트 d5cca0b. 신규 선물(50종), 장식 23종, 32종 감정 라이브 정책 및 이야기 연계, 직접 탐사 비노출/기존 재개 보존, 일반 탐험 상세 최근 30개/5개씩 더 보기. 기존 보상·저장 호환 자동 검증 146/146, 실패·건너뜀 0. 실제 모바일 시각·프레임 QA 미완료 상태에서 사용자 명시 승인으로 공개 전환. 테스트 사이트 인증 보호 변경 없음.
- 공개 main 기존 파일과 배포 설정을 보존하고 테스트와 다른 게임/테스트 파일 39개만 반영. 독립 모션 검증 HTML은 테스트 fixture로만 보존하여 Pages 미노출. 기존 직접 탐사 내부 이력/누적 퀘스트 보존.
- GitHub Actions Pages 106 성공 확인(커밋 611d007). 공개 주소 실제 브라우저 접속 성공: 이전 저장의 솔라 Lv.2·골드 275·반짝이 24 확인, 루미 → 탐험/별자리/기록 중 기록 이동 성공, 기존 누적 1회 및 최근 30개 문구 확인, 직접 탐사 미노출, 보상·새 이야기 없는 상태에서 빈 섹션 미노출. 재화 수령/소비는 실행하지 않음. 실제 모바일 실기기·선물/장식 UI·FPS 미검증.


## 2026-12-11 모바일 입력 충돌 보완
- 테스트 `d5cca0b1332344d16614eba4b59f1340f27adecf`: 스크롤 및 키보드 입력 시 자율 표정 중단, 최종 입력 이후 최소 12초 유예. 스크롤은 이야기/선물 모션을 끊지 않음. 기존 16초 전역 간격 유지. npm test 146/146, 실패/건너뜀 0.
- 로컬 Chromium 실행 파일 누락, 원격 브라우저는 Vercel 인증 origin 접근 권한 거절. 실제 모바일 화면/프레임 미검증; 접근 보호 및 공개 main 변경 없음. 저장/보상 정책 변경 없음.

## 2026-12-11 종합 플레이 회귀 QA (테스트판)
- 게임 `1d82e8c461ec6679a02d9dbb2acd3baa54e72112`: 신규 조합·성장·이야기·탐험 귀환·선물·재접속, 기존 장식 소유/재장착, 1·2·4·5·6·10개체 각 120회 감정 순환 테스트 추가. 전체 144개 통과.
- 공통 순번 → UID별 일상/교감 순번, 연속 동일 표정 방지, 성공한 모션만 순번 변경. 기존 12초 보호/16초 간격, 충돌 우선순위 유지.
- 전체 50종의 250개 성장 이야기 본문과 감정 매핑 재점검, 부정확한 감정 조정. 신규 저장 필드 없음.
- 공개 main과 비공개 접근 정책 변경 없음. 로그인 보호된 실제 모바일 장치의 시각적 모션/프레임 QA는 미확인.

<a id="dec11-story-emotions"></a>

## 2026-12-11 · 성장 이야기와 감정 연결 (테스트)

고양이 개발자 제니. [테스트 f0d9705](https://github.com/crazyjamy/dustgame/commit/f0d9705c37b606c2b623382c7e7e343719136cc5), 공개 main 변경 없음, 테스트 비공개 유지. 50종×5 성장편의 기존 제목 및 대표 본문을 참고해 장면별 감정 메타데이터 250개 연결; 50종×4 후일담 공통 상황 매핑 200개. 최초 읽기와 Lv.3 이상에서만 이야기 모션, 재열람/낮은 성장 단계는 정적. 배웅 선택 화면은 그대로, 성공 저장 후 고마움 표현. 홈의 친구 낮잠/놀이 및 선호 설치물 상황을 기존 자율 감정에 교대로 연결. 기존 성장, 저장, 보상 변경 없음. 141개 자동 테스트 통과(450개 매핑, 재열람 제외 및 진입 경로 소스 검사). 실제 브라우저/모바일 시각 검증, 전체 250편 본문별 감정의 서사 적합성 최종 감수는 남음.

<a id="dec11-p1-qa"></a>

## 2026-12-11 · P1 선물 경제·캐릭터·모바일 코드 QA

고양이 개발자 제니. 테스트 [8627aef](https://github.com/crazyjamy/dustgame/commit/8627aef4b74dc93971d0ca789977bfc7cd5ed6cd), 공개 main 유지. 테스트는 일반 사용자에게 비공개로 유지(혜린님 확정). 실제 탐험/귀환/선물/설치물 제작/저장 복원 함수로 7일 시뮬레이션. 기존 경제 수치 변경 없음. 50종 한영 고유 대사 쌍과 일반/선호 반응 차이 검증(5종 고유 및 공통 성격 모션, 50종 모두 개별 모션은 아님). 선물 기억 5개 문구 영문화, 좁은 화면의 재료명/장식명 줄바꿈, 44px 터치 목표, 비활성 표시 보완. 전체 자동 검사 138개 통과. 실제 모바일 렌더링/시각적 개성 및 실기기 FPS 검증은 별도 승인 세션 필요.

<a id="dec11-p0-qa"></a>

## 2026-12-11 · P0 생활 감정 및 저장 QA

고양이 개발자 제니. 테스트 [48abda9](https://github.com/crazyjamy/dustgame/commit/48abda99b47f9045a0da1643049c21b8b0de40db), 공개 main 유지. 화면 밖 별 제외, 기존 쓰다듬기 모션 우선, 귀환 표현은 실제 재생 시작 뒤에만 대기 제거, 기존 눈 깜빡임/캐릭터 표정과 보간 겹침 보완, 애니메이션 오류 시 상태 복원, 기존 장식 경로 저장 실패 롤백. 134개 테스트 통과; 50종×Lv.3~6×32 감정 6,400조합 수치 보간, 기존 저장/재료 부족 검증. Vercel Preview 주소는 보호 설정 변경 후에도 로그인으로 리디렉션되어 브라우저 재접속·실제 모바일 FPS 및 시각 QA 미완료. 공개 승인과 별개.

<a id="dec11-life-test"></a>

## 2026-12-11 · 생활 감정 → 선물 → 장식 테스트 적용

작성: 고양이 개발자 제니. 근거: 혜린님의 스레드 테스트 승인. 공개 main 변경 없음. 테스트 브랜치 [c181f61](https://github.com/crazyjamy/dustgame/commit/c181f617e00f34a5210691ddf296bb0d620a4c94), [테스트 사이트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/).

- [감정 조건](dust-growth.md#live-emotion-policy)과 [모션 충돌](design/motion.md#live-motion-policy) 확정(테스트 범위), 이어서 [선물](currency-adventure.md#gift-live-test), [장식](room-furniture.md#variant-live-test) 구현. 통합 번들 배포이며 개별 순차 공개는 아님.
- 자동 회귀 검사 133개 통과: 50종 선호/대사, 23종 장식 소유 및 무료 교체, 저장 검증 포함. 기본 영문 대사 100개 연결. 실기기 표정/스크롤/FPS 및 실제 브라우저 플레이 검증은 미완료. 배포 결과는 커밋 상태에서 확인.
- 기존 저장과 재화/성장 유지, 새로운 생활 감정 자체는 저장하지 않음. 이야기 전용 강한 감정의 세부 트리거는 후속 기획.

<a id="dec10-thread-policy"></a>

## 2026-12-10 · 오늘 스레드 정책 통합 정리

현재 확인한 브랜치: [공개 main 9748788](https://github.com/crazyjamy/dustgame/commit/9748788857ed7e77157c295fe7303f3d289278a7), [테스트 91d600a](https://github.com/crazyjamy/dustgame/commit/91d600a0a229c909700c2c4698b6035d225056ec), Vercel success. 이번 작업은 문서 정합성·설계 가이드 보완이며 게임 코드와 배포를 변경하지 않는다.

| 주제 | 상태 | 최신 기준 |
|---|---|---|
| 루미 기록·별자리 | 공개 | [받을 보상/새 이야기 4상태, 읽음 즉시 갱신 및 별자리 화면](design/screens.md#record-tab-states) |
| 직접 탐사 신규 시작 | 공개 | [신규 진입 중지, 기존 재개/귀환 및 혜성 얼음 시료 대체](currency-adventure.md#survey-backlog) |
| 직접 탐사 기록 비노출 | 테스트 승인 | [기록·별 상세에서 숨김, 원본 보존](currency-adventure.md#hide-survey-records). 공개는 아직 통합 일지 |
| 탐험 일지 | 테스트 승인/일부 공개 | [테스트 최신 30개 보관](currency-adventure.md#expedition-journal-limit), [공개는 상한 없이 5개 단위 더 보기 및 스크롤 안정화](design/screens.md#public-expedition-scroll) |
| 잉여 재료 선물/꾸미기 | 기획 검토 | [50종 선호·100개 대사·23종 장식·경제 시뮬레이션](currency-adventure.md#gift-economy-simulation), [화면](design/screens.md#gift-ornament-ui-review), [외형](design/art-icons.md#ornament-design-sheet) |
| 선물 및 32종 감정 | 독립 테스트판 적용 | [감정 원화](design/art-icons.md#emotion-library-32), [모션 및 접근성](design/motion.md#star-emotion-motion), [게임 적용 범위](dust-growth.md#star-emotion-policy) |
| 실제 게임의 모든 일상 감정 | 후속 검토 | 상황별 트리거·Lv.6·저장·언어·접근성·실기기 검증 후 승인 |

기존 원본 및 날짜별 기록 보존. 최신 명세를 관련 주제 문서에 연결했으며 기존 확정 게임 정책을 새 제안으로 덮어쓰지 않았다. 공개/테스트 동기화 차이는 [저장과 배포](save-release.md#dec10-release-matrix), 남은 검증은 [확인이 필요한 사항](open-questions.md#dec10-next-checks).

## 2026-12-10 · 32종 감정·컨디션 표정 확대 (테스트판)

별 50종·Lv.3~5에 공통 32종 감정/컨디션 확장. 긍정·애착 8(기쁨, 환희, 웃김, 애정, 뿌듯함, 고마움, 안도, 편안함), 호기심·사고 7(놀람, 호기심, 경이로움, 혼란, 집중, 의심, 기대), 컨디션 6(졸림, 피곤함, 늘어짐, 지루함, 하품, 잠듦), 불편·슬픔 11(슬픔, 실망, 외로움, 걱정, 두려움, 민망함, 수줍음, 화남, 짜증, 싫음, 울먹임). [기본 감정 및 FACS 참고 연구](https://link.springer.com/article/10.3758/s13428-013-0421-3), [Cowen & Keltner 27개 경험 범주 연구](https://pubmed.ncbi.nlm.nih.gov/28874542/) 참고; 별 표정은 독자 디자인, 신체 컨디션 별도 분류. 눈과 입 연속 보간 유지, 눈썹 기울기·눈물·볼·광택도 연속 보간. 감정별 몸 동작 및 성격별 진폭, 1450ms/감소 0ms. 50×3×32=4800 조합 연속성·복귀 검사, 대표 별 32종 정적 렌더 비교, npm test 129/129. 실제 모바일 재생은 미검증. 감정은 독립 검증 전용으로 기존 선물 결과·저장·경제·공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/91d600a0a229c909700c2c4698b6035d225056ec).

## 2026-12-10 · 반달 눈 라운딩과 성격별 5감정 (테스트판)

반달 눈의 폭·높이·곡률 및 끝 라운딩을 조정하고, 기쁨·놀람·슬픔·수줍음·편안함 5종을 실제 별 50종의 성격에 연결. 눈·입·시선·볼·광택·몸 반응을 조합하며 중립에서 목표 표정으로 연속 보간하고 복귀. 감정 검증 1450ms/감소 0ms, 기존 일반/선호 선물 시간과 보상 정책 유지. 슬픔은 독립 감정 검증이며 선물 실패·패널티 없음. 대표 5종×5감정 실제 원화 정적 렌더, 전체 128개 자동 테스트 통과. 실제 모바일 재생 및 FPS 미검증; 기존 쓰다듬기·경제·저장·공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/702c54eeb0e4df69205e757808ca4632094ae01e). [원화 기준](design/art-icons.md#eye-expression-benchmark).

## 2026-12-10 · 선물 표정 연속 모션 개선 (테스트판)

단계별 SVG 재생성 대신 동일 눈/입 폐곡선 제어점 연속 보간, 볼/눈 광택 투명도 보간 및 구간별 몸 easing 적용. 기존 1.10/1.45초와 감소 설정 유지. 전체 50종×3레벨×2종 매 1ms 숫자 검사, 대표 5종 7시점 정적 렌더 검토. npm test 127/127(실패/건너뜀 0). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/8eef330f685bc9e4fc1a2225c92b1d9116dd1a73), Vercel success. 실제 모바일 재생 미검증, 기존 쓰다듬기 및 공개판 미변경. [원화 기준](design/art-icons.md#eye-expression-benchmark).

## 2026-12-10 · 성격별 선물 표정 개선 (테스트판)

사용자 승인에 따라 다섯 성격별 일반/선호 표정 10조합 및 움브라 윙크 예외를 독립 선물 검증 화면에 구현. 실제 게임 원화, 기존 몸 동작, 1.10/1.45초 유지, 4단계 얼굴 변화와 평소 얼굴 복귀, 감소 설정 0초. 50종 일반/선호 차이 및 단계 경계 자동 검사, npm test 126/126 통과(실패/건너뜀 0). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/fb683020151b29d1099b427007a6ffc7e274a427), Vercel success 확인. 실제 모바일 모션 미검증(기존 인증 제한), 공개판·기존 쓰다듬기·재료/저장 변동 없음. [원화 기준](design/art-icons.md#eye-expression-benchmark).

## 2026-12-10 · 눈 표정 벤치마킹 및 감정별 시안 (검토 중)

50종 선물 face 지정 전수 검사에서 일반/선호 동일 face 및 CSS 4가지 실질 눈 상태로 수렴 확인. 다마고치, Slime Rancher, Kirby 및 인터랙티브 마스코트 사례의 표현 원리를 참고하여 5개 성격의 실제 별 원화에 일반/선호 표정 10개와 기존 표정 5개를 비교하는 정적 시안 작성. [디자인 가이드](design/art-icons.md#eye-expression-benchmark). 신규 표정 모션 및 실제 모바일 미검증, 게임 변경 없음.

## 2026-12-10 · 별 눈 표정 곡선 개선 (테스트판)

사용자 피드백에 따라 기존 세로 압축 방식 제거, 공통 눈 SVG에서 타원/감은 눈/눈웃음·윙크를 독립 곡선으로 표시. 선물 검증 및 기존 쓰다듬기·행복·휴식·깜빡임 개선, 기쁜 동안만 미소 표시. 50종×5레벨 원화 마크업 검사 및 실제 3종 정적 SVG 시각 검토. npm test 125개 통과(실패/건너뜀 0), 변경분 일치 및 Vercel success 확인. 이전 Vercel 인증 및 로컬 브라우저 제약으로 실제 모바일 모션 미검증. 공개 및 게임 경제·저장 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/22f9b31edb6c6165c9c3ecb66d0485d9a72b9905) · [원화 기준](design/art-icons.md#star-eye-curves).

## 2026-12-10 · 선물 반응 모션 프로토타입 (테스트판 검토 중)

50종 실제 원화 기반 독립 모션 검증 화면, 일반 1,100ms/선호 1,450ms/감소 0ms, 실제 측정 표시 구현. npm test 123개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/04b0ea1fd77211aca5a5087562d2147ddb21c0a4) Vercel success. 실제 재생 관측은 인증 보호 및 로컬 브라우저 부재로 미완료. 모션 검증 외 기존 게임/저장/재화/공개판 미변경. [검증 가이드](design/screens.md#gift-motion-preview).

## 2026-12-10 · 탐험 기록 스크롤 공개 배포

사용자 공개 승인에 따라 기록 탭 상단 고정·초상 반복 모션 제거·5개씩 더 보기·본문 스크롤 위치 보존만 공개 반영. 공개판의 통합 직접 탐사 기록, 기존 상세 전체 보관, 보상·해금·저장을 유지하며 테스트판의 30개 저장 상한 및 직접 탐사 비노출은 제외. 35개 탐험 상세 및 기존 직접 탐사 기록을 포함한 표시·복원 테스트와 정확한 공개 커밋에서 npm test 120/120 통과(실패·건너뜀 0). [공개 커밋](https://github.com/crazyjamy/dustgame/commit/9748788857ed7e77157c295fe7303f3d289278a7) · [Pages #105 성공](https://github.com/crazyjamy/dustgame/actions/runs/48530405478). 공개 PC 브라우저에서 생활 수첩 닫기 → 루미 → 기록 진입, 이전 탐험 1회·기존 직접 탐사 완주 0회, 실제 배포 스크립트 record-scroll-1, 본문 overflow auto·touch-action pan-y 및 상단 탭 노출 확인. 기존 저장을 변경하지 않아 기록 5개 초과 실화면 및 iPhone 실기기 스크롤은 미검증. [화면 기준](design/screens.md#public-expedition-scroll).

## 2026-12-10 · 탐험 기록 스크롤 안정화 (테스트판)

기록 탭의 상단 탭 고정으로 스크롤 높이 변화 제거, 더 보기 시 실제 본문 스크롤 위치 보존 및 신규 첫 기록으로 스크롤 없는 포커스 이동, 초상 반복 모션 제거. 기존 30개 보관·5개씩 표시·저장·보상 유지. npm test 121개 통과, 실패·건너뜀 0. 로컬 Chromium 실행 파일 부재로 실제 모바일 스크롤 미검증. 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/957047611b036c308f907cf536b68c71c18a8f8e) · [화면 기준](design/screens.md#expedition-journal-limit).

## 2026-12-10 · 선물·장식 모바일 UI 검토 (검토 중)

실제 테스트판의 별 상세, 설치물 상세, 기존 장식 제어 및 공통 디자인 가이드를 대조. 실제 별/재료/설치물 SVG를 활용한 360px 정적 시안 2장(각 3상태), 진입/선택/제작/완료/재접속 QA 기준 및 영문 상태 문구를 [화면 기준](design/screens.md#gift-ornament-ui-review)에 기록. SVG XML 및 렌더링 확인. 실제 모바일 플레이 미검증, 게임 코드·공개판 미변경.

## 2026-12-10 · 재료 경제 및 별 선물 콘텐츠 전수 검토 (검토 중)

실제 탐험 엔진 3개 목적지 각 5회 수령을 확인, 기존·신규 제작 합계 109개 및 7일 재료 수급/소비 시나리오 계산. 별 50종 ID, 실제 성격·대표 대사·전용 모션을 대조해 일반/선호 대사 총 100개와 반응을 작성. [경제 시뮬레이션](currency-adventure.md#gift-economy-simulation) · [대사/반응](currency-adventure.md#gift-voices-50). 신규 기능 미구현, 기존 게임 및 공개판 미변경.

## 2026-12-10 · 설치물 장식 디자인 시트 및 가이드 (검토용)

실제 게임 SVG 기본 원화 23종과 기존 장식 23종에 신규 장식 레이어 23종을 설계하여 확대/36px 축소 비교 시트 3장 및 신규 SVG path 데이터를 위키에 저장했다. 기존 디자인 토큰, 실루엣, 기능 유지와 모바일 검증 기준을 [원화 가이드](design/art-icons.md#ornament-design-sheet)에 정립했다. 시트 렌더링 및 시각 검토 완료, 게임 코드·보상 정책·공개판 미변경.

## 2026-12-10 · 잉여 탐험 재료 활용 데이터 전수 점검 (검토 중)

50종 캐릭터, 5종 성격, 20+3종 설치물·23종 장식, 3종 재료 수급·장식 비용 및 성장·합치기·관측 완료 상태를 실제 소스와 대조했다. [전체 대상 매핑 및 상세 정책안](currency-adventure.md#surplus-material-audit). 게임 코드 및 확정 정책 변경 없음.

<a id="expedition-journal-limit"></a>

## 2026-12-10 · 탐험 일지 보관 및 더 보기 (테스트판)

일반 탐험 귀환 수령 상세는 수령 시각 최신순 30개만 보존한다. 30개 초과 시 가장 오래된 상세만 정리하며 저장 복원 시에도 상한을 적용한다. 최초 5개, 더 보기 5개씩, 30개까지. 누적 탐험 횟수(표시 시 기존 직접 탐사 완주 제외), 기존 보상·설치물 해금·엽서·별자리 이야기와 직접 탐사 원본은 그대로 보존. 과거 상세 부재 및 보관 범위 밖의 횟수는 이전 탐험으로 안내한다. 공개판 별도 승인 전 미변경. npm test 120개 통과, 실패·건너뜀 0. 35회 수령 후 최근 30개와 복원, 5→30개 렌더링 및 버튼 숨김 검사 포함. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/49c14fa1c3d0b0c4b5c1e903fe079a6ecaea6f70). 별 선물/설치물 외형 확장은 [검토 중](currency-adventure.md#surplus-material-draft), 미구현.

<a id="hide-survey-records"></a>

## 2026-12-10 · 직접 탐사 기록 비노출 (테스트판)

직접 탐사 신규 진입 보류에 이어 루미 기록 탭과 별의 함께 쓴 이야기에서 직접 탐사 기록·완주 횟수·전용 귀환 기록 링크를 숨긴다. 진행 중인 기존 탐사만 재개 또는 즉시 귀환할 수 있으며 귀환 결과와 실제 보상은 유지한다. 저장된 deskArchive와 adventureCount, 기존 완주에 의한 혜성 얼음 시료 해금 및 기존 누적 임무 조건은 유지한다. 탐험 일지의 표시 횟수는 직접 탐사 완주를 제외한 일반 탐험 횟수이며 기존 상세 없는 탐험 수와 신규 귀환 수령 기록만 표시한다. 공개판 별도 승인 전 미변경. npm test 119개 통과, 실패·건너뜀 0. 저장 복원, 기존 완주 해금, 기록 비노출과 4가지 보상·이야기 표시 상태 회귀 테스트 포함. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/654293176974375648296df0aac6e05840c786a8). 실제 모바일 미검증.


<a id="public-lumi-survey-sync"></a>

## 2026-12-10 · 직접 탐사 정책 및 루미 기록 공개 동기화

고양이 개발자 제니 · 프로젝트 담당자의 공개 승인에 따라 Vercel 테스트판의 관련 웹 및 테스트 29개 파일만 main에 반영했다. 공개판의 기존 직접 탐사 신규 시작 → 신규 진입 없음, 진행 중인 탐사는 재개 또는 수집 재료와 즉시 귀환 가능. 혜성 얼음 시료는 기존 완주 또는 모험 귀환 10회, 설치 시 하루 최초 시간제 귀환에 강화 레벨만큼 반짝이 지급. 기록 탭은 읽음 즉시 갱신, 다음 미열람 표시, 탐험·탐사 수령 기록 통합. 기존 과거 상세가 없는 기록은 횟수만 표시. 기존 보상과 저장 유지. iOS 및 공개판 전용 데스크톱 스타일 보존. npm test 118/118, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/e3538109e9e9a85c7966bfefdab344ffa75a551c) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48519336134). 실제 공개 데스크톱 브라우저에서 루미 탐험 탭의 직접 탐사 신규 버튼 비노출, 기록 탭의 이전 탐험 1회 보존 및 통합 일지 표시, 나리 설치물 획득 조건의 혜성 얼음 시료 모험 귀환 10회 문구 확인. 실제 모바일, 진행 중 직접 탐사 및 수령·읽음 전환 실플레이는 미검증이며 자동 검사로만 확인했다. [정책](currency-adventure.md#survey-backlog) · [화면](design/screens.md#lumi-records-refresh).

<a id="lumi-records-refresh-test"></a>

## 2026-12-10 · 루미의 읽음 갱신과 통합 탐험 일지 (테스트판)

고양이 개발자 제니 · 프로젝트 담당자의 개선 승인. 기존 보상 → 새 이야기 → 일지 순서와 조건을 유지하고, 읽고 뒤로 갔을 때 다음 미열람 회차 또는 영역 제거를 즉시 반영한다. 기록 탭의 일지를 일반 탐험·지정 탐험·먼 하늘 원정·이전 모험·직접 탐사의 날짜별 기록으로 통합했다. 신규 귀환 수령부터 실제 지급 수량과 시각을 저장하며 과거 상세는 생성하지 않고 기존 횟수만 표시한다. 보상 지급·해금 규칙, 직접 탐사 백로그, 기존 저장 유지. npm test 118개 통과, 실패·건너뜀 0. 네 상태, 다음 회차, 마지막 읽음, 저장 복원과 중복 수령 방지 테스트 포함. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/b71f8031fc753f3e0678b57aa82b16840515d427) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/uvqGh2mR7aaNuSSezvyYpkStyq92) · [화면](design/screens.md#lumi-records-refresh) · [정책](currency-adventure.md#expedition-return-history). 실제 모바일 플레이는 Vercel 로그인 보호 및 로컬 브라우저 실행 파일 부재로 미검증. 공개판 미변경.

## 2026-12-10 · 수집과 탐험 기록 공개

[기록 탭 공개 기준](design/screens.md#lumi-records-order)에 표시 순서와 각 항목의 노출 조건을 명시하고, 이전 테스트판 정책에서 연결했다.

공개판 변경분으로 자동 테스트 110개를 통과했다. 공개 게임에서 도안 세 장의 재료 스탬프, 작은 소행성 탐험 준비 버튼(높이 46px), 책 버튼에서 ‘함께 쓴 이야기’ 목록으로 이동하는 흐름과 루미의 기록 탭을 확인했다. 기존 직접 탐사 시작과 보상 규칙은 공개판 기준을 유지했다. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/cf3dff3a64d7cef1e2cbb952e37237a2d89f8743) · [배포 결과](https://github.com/crazyjamy/dustgame/actions/runs/48514753374)

도안 목록과 탐험 상세의 역할, 기록 탭의 귀환 일지, 별자리 목록의 조작 방식을 정리했다. 재료 스탬프와 책 버튼, 탐험 준비·제작 버튼의 크기와 색상 기준을 기록했다. [화면별 기준](design/screens.md#collection-expedition) · [컴포넌트 규격](design/components.md#blueprint-materials)

## 2026-12-10 · 루미 관측 날짜 및 발견 기록 버튼

- 오늘 버튼을 날짜 옆에 상시 배치, 별자리 하단 중복 기록 링크 제거, 발견 기록 1열 면 버튼 정렬. 데이터 및 보상 유지. npm test 115개 통과/실패 0/건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/0623b22e3a1e9fed763a4ff874d4410442b43b89) · [가이드](design/screens.md#lumi-calendar-controls). 공개판 미반영, 실화면 별도 검증.

## 2026-12-10 · 루미 3탭 UX 재정비

- 사용자 승인에 따라 탐험 · 별자리 · 발견과 보상으로 변경. 달력 바로 접근, 날짜 유지, 원정 선택은 탐험에서, 귀환 배지 유지. 보상·저장 정책 변경 없음. npm test 114개 통과/실패 0/건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/a0acc8d42e9a4f3bf1b2e8169502c8c9aed069c6) · [정책](currency-adventure.md#lumi-three-tabs). 공개판 미반영, 실화면 검증 별도.

## 2026-12-10 · 루미 2탭과 별빛 산책 기획 초안

- 사용자 승인에 따라 탐험 / 발견과 보상 통합, 달력 상세 유지, 귀환 우선 및 건수 배지, 새 이야기·기록·도안 연결. 저장·보상 수치 유지. npm test 114개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/2eae27ae3e144a90f6116f8b9d720c12ae36022b) · [정책](currency-adventure.md#lumi-two-tabs) · [산책·센서·위젯 기획 초안](currency-adventure.md#walk-draft). 공개판 미반영, 실화면 검증 별도.

## 2026-12-10 · 직접 탐사 신규 진입 보류 (테스트판)

- 사용자 승인에 따라 신규 진입 중단, 기존 진행·즉시 귀환·기록 보존. 혜성 얼음 시료는 기존 완주 또는 모험 10회, 하루 첫 시간제 귀환 보너스. 산책은 백로그. 자동 테스트 112개 통과(저장 복원·중복·자정·기존 완주 포함). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/f65bcf104dc7c4ac8e7660ddcbc88529d7aade0f) · [정책](currency-adventure.md#survey-backlog). 공개판 미반영. 실화면 검증 별도.

## 2026-12-10 · 비활성 버튼 및 상점 원화 공개 반영

- 사용자 승인에 따라 두 디자인 변경만 공개판에 반영. 클릭 제한·저장·재화 정책 유지. npm test 107개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/d74ba1cd2628e8e129313c5cdd6b32f4367912cf).

## 2026-12-10 · 비활성 버튼 가독성 및 상점 설치물 원화 (테스트판)

- 비활성 실행 버튼은 #2B3138 면, #A0AAB5 본문, #929CA8 보조 설명, opacity 1. 상점 원화 뒤 타원형 조명 제거. 클릭 제한·재화·저장 정책 유지. npm test 107개 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/5eed795649b8bf75a9f73fab869ff2ab18177031). 공개판 미반영. 실제 화면 검증 별도.

## 2026-12-10 · 별 위 수령용 골드 24px 공개 반영

- 승인된 크기만 공개판에 반영. 터치 영역 44px, 회전·위치·수령 정책 유지. npm test 105개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/536be314ba820d8cd050892a818991e602b2d1a0). Vercel 인증 제한으로 테스트판 실화면 검증 미완료; 사용자 공개 승인 후 반영.

## 2026-12-10 · 별 위 수령용 골드 크기 조정 (테스트판)

- 시각 원화 28px → 24px (약 14% 축소), 44px 터치 영역과 위치·회전·수령 정책 유지. 지갑·상점 아이콘 변경 없음.
- npm test 105개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/928c73bace322b661f306411f9b820803ddd8748). 공개판 미반영. 실제 화면 검증 별도.

## 2026-12-10 · 면 버튼·상점 이야기 하단·획득 퀘스트 공개 반영

- 승인된 세 가지 웹 UI를 공개 브랜치에 반영. iOS·기타 테스트 전용 변경 제외. 기존 획득 조건·저장·보상 정책 유지.
- 공개용 npm test 105개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/2fc60c48e9ae94270d79c8814a1df4cf125ce3b9) · [Pages 배포 #100](https://github.com/crazyjamy/dustgame/actions/runs/48450715785). Vercel 인증 제한으로 테스트판 실플레이 미완료였으며 사용자 공개 승인 후 반영.
- Pages #100 성공 확인. 공개 PC Chrome에서 생활 수첩 닫기 → 작은 상점 → 미세중력 온실 ‘획득 퀘스트 보기’ → 개별 팝업(0/1, 별 2종 발견하기 미완료, 다음 할 일 별 도감 보기) 및 상점 이야기 하단 확인. 재화·보상 수령 없이 검증. 모바일 실기기와 보상 수령 경로는 미검증.

## 2026-12-10 · 설치물 획득 퀘스트 개별 팝업 (테스트판)

- 상점·별 상세·나리의 부탁에서 선택한 설치물의 조건을 직접 열고, 자동 스크롤 제거. 작은 쉼터의 기억 카드와 동일한 조건·다음 행동·진행 상태 표시. 기존 획득 조건, 보상, 저장 유지. 나리의 전체 목록 유지.
- npm test 105개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/3354a30ef9939600f34e17d091df841b69c7dade). 공개판 미반영. 실제 화면 검증 별도.

## 2026-12-10 · 상점 이야기 카드 하단 A안 (테스트판)

- 기존 중앙 ‘이야기 0 / 10 ›’를 카드 하단으로 이동하고 책 아이콘·이야기 보기·진행도를 분리. 획득 퀘스트 보기에는 강조 보조 면 색상을 적용. 기존 가구 상세와 모든 테마 보기의 하단 컴포넌트 재사용. 해금·저장 정책 유지.
- npm test 105개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4aeb7277b34e3a697077a3d6a6867002e0d77f74). 공개판 미반영. 실화면 검증 별도.

## 2026-12-10 · 중요도별 면 버튼 (테스트판)

- 레퍼런스의 일반/강조 면 처리 원칙을 게임 기존 색상에 적용. 회수·강화·장식·설치 및 공통 주요/보조/보상 버튼의 색상 토큰 정리. 카드·텍스트 링크·저장 정책 유지.
- npm test 104개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4fae24959d2aa997d2912ec6270883813eced923). 공개판 미반영. 실제 UI 및 Vercel 배포 상태는 별도로 확인.

## 2026-12-09 · 모아 태양 불꽃과 게임 사용법 공개 배포

- 승인된 모아 태양 불꽃 원화 및 기원 이야기, FAQ형 목차를 제거한 공통 5장 사용법을 공개 게임에 적용. 다른 요정과 수령용 골드, 해금·보상·저장 정책 유지.
- 게임 내 COMPONENT-GUIDE.md 및 ICON-GUIDE.md와 위키 디자인 가이드 동기화. npm test 100개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f66e47a72a35745f4491c4a3f71b3e86ff421ca3). GitHub Pages 배포 #97 성공.
- 공개 PC 브라우저에서 기존 생활 수첩 닫기 → 설정 → 게임 사용법 · 처음 안내 → 1/5~5/5 순차 이동, 4장 모아의 태양 불꽃 설명과 마지막 장 확인. 기존 보상은 수령하지 않음. 모바일 실기기와 신규 저장에서의 첫 방문은 직접 검증하지 않음.

## 2026-12-09 · 게임 사용법 디자인 가이드 정렬 (Vercel 테스트판)

- FAQ형 목차와 카드형 목록을 제거하고 처음 방문과 설정 다시 보기를 동일한 5장 안내로 구성. 솔라 인사, 별 돌봄, 재화, 세 요정, 탐험·수집·꾸미기. 첫 방문은 시작·중간 건너뛰기 유지.
- 공통 팝업 너비·높이, 구역 제목 18px, 항목명 16px, 본문 14px, 간격 토큰, 실제 아이콘, 44px 이전/다음 버튼과 8px 점 5개 및 페이지 번호를 적용. 별도 카드 배경·테두리·목차 제거. 기존 게임 정책·모아 세계관 유지.
- npm test 101개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/44fab5e4d345f62088399859c53b53520f48ce5f). 실제 모바일/PC 화면은 Vercel 인증 제한으로 미검증. 공개판 미반영.

## 2026-12-09 · 게임 사용법 UX 전반 개선 (Vercel 테스트판)

- 설정의 게임 사용법·처음 안내는 네 가지 주제 목차로 진입하고 각 장에서 목차로 돌아갈 수 있다. 첫 방문은 솔라로 시작, 총 다섯 장, 즉시 시작·중간 건너뛰기 유지. 탐험·수집·꾸미기 장 신설, 재화 설명을 실제 사용처 중심으로 정리. 자세한 설명 중복 제거 및 공통 팝업 크기 적용.
- 한영 안내, 현재 장 번호, 8px 진행 점 다섯 개, 44px 목차/이동 터치 영역, 기존 스와이프 및 설정 복귀 유지. 해금·보상·저장 정책 변경 없음.
- npm test 101개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/a5baa91857eece9b205916445e77c1420fcf98cb). 실제 Vercel 화면은 로그인 제한으로 미검증, 공개판 미반영.

## 2026-12-09 · 모아 태양 불꽃형 및 처음 안내 UX (테스트판)

- 모아의 둥근 별형을 비대칭 태양 불꽃으로 바꾸고 다른 요정 및 솔라 원화는 유지. 상점·관측 이야기 ‘늦게 도착한 인사’·처음 안내의 한영 문구에 태양 불꽃 기원을 반영. 해금·보상·저장 정책 동일.
- 첫 장에 솔라 돌봄 행동을 명시하고 중간 장에서 시작할 수 있도록 건너뛰기 제공. 재화 안내 간결화 및 실제 골드 원화 사용. 다시 보기의 공통 크기와 네 개 점·이전/다음 아이콘 유지.
- npm test 101개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/7e0ed6204c7c2720c163abce250c64856afb53e5). 테스트 실제 모바일/PC 플레이는 Vercel 인증 제한으로 미검증, 공개판 미반영.

## 2026-12-09 · 별 위 수령용 골드 공개 배포

- 승인된 새 골드 원화와 세로축 360° 회전만 공개 브랜치에 적용. 3초 주기(1.2초 회전, 1.8초 정지), 44px 터치 영역, 기존 재화·저장 정책 유지.
- npm test 98개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/4802c25fb065fc30e7df826adbe6c8d1e7723ef2). GitHub Pages 배포 #96 성공.
- 공개 게임 PC 브라우저에서 생활 수첩 닫기 → 은하계 → 솔라 골드 180 수령 버튼 노출과 새 SVG, CSS 회전 이름 및 3초 주기 확인. 실제 수령은 기존 기록 보호를 위해 누르지 않았으며 모바일 실기기 검증 미완료.

## 2026-12-09 · 수령용 골드 회전 복원 (테스트판)

- 사용자 피드백으로 부유 대신 세로축 360° 회전 복원. 3초 주기(1.2초 회전, 1.8초 정지), 새 원화·터치 영역·수령 정책 유지.
- npm test 99개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/367e97d5ba0df5e041ffb1e52a29bab063c67c56). 실제 플레이는 Vercel 로그인 보호로 미검증, 공개판 미반영.

## 2026-12-09 · 별 위 수령용 골드 디자인 (테스트판)

- 둥근 버터 옐로 입체 동전, 네 꼭짓점 별 문양, 28px 원화와 44px 터치 영역. 기존 회전 대신 3초의 2px 부유 모션. 재화 정책 및 월렛·상점 아이콘 유지.
- `npm test` 99개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/c11deb784e26549cd07d3cd180903844d8b1e4e3), Vercel success 확인. 테스트 주소가 Vercel 로그인으로 이동하여 실제 플레이 및 모바일/PC 화면 검증 미완료. 공개판 미반영.

## 2026-12-09 · 요정 공통 원화 공개 브랜치 반영

- 최종 소품 없는 SVG를 선별 적용. 공개 브랜치 자동 테스트 97개 통과, 실패·건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f5e3d47e3b517dc151447d41accdfdb2372d0fa0).
- 최초 컨셉 일러스트, 기존 원화와 최종 원화 비교 이미지를 [디자인 가이드](design/art-icons.md#fairy-portraits)에 등록. 실제 플레이 검증은 미완료.


## 2026-12-09 · 요정 소품 제거 (테스트판)

- 나침반·골드·수첩·별 장식과 수첩 페이지 모션 제거. 몸체, 대표색, 표정, 날개 및 모든 역할·보상 정책 유지. 자동 테스트 98개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4a7f877830a6f3a1fbba48714d57af68541bf1a3). 실제 플레이 화면 미검증, 공개판 미반영.


## 2026-12-09 · 루미·모아·나리 원화 통일 (테스트판)

- 기존 개별 선화에서 별과 같은 부드러운 입체 SVG로 변경. 역할·보상·저장 정책 유지.
- `npm test` 98개 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/dd038d7981dc92e81ff443792e75b5164772464a) Vercel success 확인.
- 테스트 URL 접속 시 Vercel 로그인 화면으로 이동하여 실제 플레이 검증 미완료. 로컬 Chromium 실행 파일 부재로 모바일 화면 검증도 미완료. 공개판 미반영.
- [원화 가이드](design/art-icons.md#fairy-portraits).


<a id="public-dec09-notebook-sync"></a>

## 2026-12-09 · 누락 UI 공개 동기화

- 생활 수첩 부재 중 기록의 기본 아이콘을 책에서 zZ로 변경(아이콘 내부 55% 크기).
- 모바일 나리/루미 탭은 아래 스크롤에 숨고 위 스크롤에 복귀, 상단 및 키보드 포커스에서 표시. 축소 모션 환경은 전환 제거.
- 설치물 이야기와 루미 발견 카드 간격, 재료 아이콘 배치, 엽서 버튼 여백을 기존 간격 토큰과 연결. PC 성장 지도 규칙 유지.
- 탭 숨김/표시 공통 모션 토큰 적용. 게임 정책·저장 데이터·공개 DEV 제한 변경 없음.
- 테스트판 자동 테스트 97/97 통과. 공개 브랜치에 선별 반영, 실제 모바일 재검증은 미실시. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/b2d77a43b2f0cec8bec789dad677ec6a2985c391).

<a id="public-dec09-farewell"></a>

## 2026-12-09 · 마지막 관측 및 카드 테두리 공개 반영

테스트판에서 검토한 배웅 전후 원고, 보류 상세 복귀, 실제 성장 완료 후계 별 표시와 독립 기억/비교 카드 및 보관함 그룹 5% 외곽선을 공개 main에 선별 적용. 기존 성장, 저장, 공개 DEV 제한 유지. 공개 병합 파일 대상 자동 테스트 10/10 통과. 배포 후 실제 플레이 재검증은 미완료. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/bf3cc10930ae8f0dfa22c0883074344babbfdce4).


## 2026-12-09 · PC 반응형 레이아웃과 성장 지도

- 테스트 커밋 8aaf0e4be9382b96e6b0003a61752b6953b743ab의 Vercel 배포 성공, 자동 테스트 95개 통과.
- 실제 Chrome 2560×1271에서 성장 지도 접기/펼치기(진행점 32px 유지), 비용 표(28:18:54), 루미 탐험·별자리 달력 및 이야기, 나리 탭, 생활 수첩, 모은 별, 보관함 빈 상태, 상점 및 설치물 이야기, 별빛 창가 잠김 안내 확인. 확인한 본문 가로 넘침과 콘솔 오류 없음. 귀환 보상 수령 후 골드 60→65, 관측 별빛 0→1 및 엽서·새로고침 후 저장 유지 확인.
- 미검증: 다른 PC 폭, 모든 해금 상태, 보유 설치물/별 보관 행, 모바일 실기기. 공개 브랜치 이력 차이 때문에 검증된 PC CSS 및 회귀 테스트만 선별 반영. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/0017797c223c2668c262b48fbcee0c4941aceec0). [디자인 가이드](design/components.md), [화면 기준](design/screens.md).


## 2026-12-09 · 보관함 중복 카드 외곽선 수정 (테스트판)

보유 별 그룹의 바깥에 공통 5% 외곽선을 적용하고 개별 행의 중복 윤곽과 배경을 제거했다. 기존 배치·행동·저장 유지. npm test 93/93 통과. 실제 iPhone 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/9a2dbbb172e958d3987abd131de2944352e7da50).


## 2026-12-09 · 모바일 수첩 탭 및 여백 (테스트판)

나리·루미 탭의 스크롤 방향별 접기/표시 공통 동작, 설치물 이야기/발견 카드/나리 오늘 여백 조정. CSS 모션 참조 158종 모두 정의됨, 기존 CSS/JS 모션 검증 포함 npm test 92/92 통과. 실제 iPhone 플레이 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/3182156c07c0e82677a4a4f099b1e4fe8811f498).


## 2026-12-09 · 부재중 알림 zZ 크기 조정 (테스트판)

담당자 요청으로 zZ 도형만 기존 55%로 축소하고 중앙 정렬. 기존 그림 슬롯·별 초상·색상·행 간격 유지. npm test 91/91 통과. 실제 iPhone 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/e9bb756699345d45885ee12dfa3511e070684c18).

## 2026-12-09 · 부재중 알림 zZ (테스트판)

담당자 요청으로 생활 수첩 내 부재중 기록의 책 대체 아이콘만 연보라 zZ로 변경. 등장 별 초상 및 다른 알림, 상단 수첩 책 아이콘 유지. 저장·보상·읽음 및 간격 변경 없음. npm test 91/91 통과. 실제 iPhone 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/6f2853fe449023438d6b7f0d6395816a417944dd).


<a id="public-dec09-ui"></a>

## 2026-12-09 · UI 통합 공개 배포

담당자 공개 승인에 따라 오늘 누적 테스트판의 공통 아코디언, 나리 다음 행동 및 3탭과 설치물 조건, 생활 수첩 공통 알림 행, 전체 폭 옅은 디바이더, 미발견 별 단색 SVG 및 일반 카드 5%·1px 외곽선을 공개 브랜치에 반영했다. 앞서 공개한 달력·별자리 상세·버튼·카드 간격 기준을 유지한다. 공개판과 테스트판의 변경 9개 파일 SHA 일치 확인. npm test 90/90 통과, 실패·건너뜀 없음. 기존 저장, 보상, 공개 DEV 제한, iOS 네이티브 및 배포 설정 유지. Notification V4는 후보로 미적용. 로컬 Chromium 실행 파일 부재로 실제 플레이 및 iPhone 스크롤 검증 미완료. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/c507389cee0781363ed76f42b370593b4656e7de) · [Pages 실행](https://github.com/crazyjamy/dustgame/actions/runs/48260656131) (배포 성공) · [색상](design/color.md#card-brightness) · [공통 컴포넌트](design/components.md) · [화면](design/screens.md) · [나리 정책](nari-missions.md).

## 2026-12-09 · 공통 카드 외곽선 5% (테스트판)

담당자 확정에 따라 `--color-card-edge` 알파 12% → 5% 조정. 1px 두께, 배경, 선택·보상·완료 상태 및 내부 디바이더 유지. npm test 90/90 통과. 실제 iOS 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4c0d23dc9b22b9694d165c6ea5bb75d4592b489a) · [색상 가이드](design/color.md#card-brightness).

## 2026-12-09 · 공통 카드 외곽선 명도 조정 (테스트판)

담당자 요청으로 `--color-card-edge` 알파 18% → 12% 조정. 기존 1px 두께, 배경, 보상 및 선택 상태, 내부 디바이더 유지. npm test 90/90 통과. 실제 iOS 미검증, 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/a45f9d9ebbb3bd6ace72455f1c8e7679251b8ad2) · [색상 가이드](design/color.md#card-brightness).

## 2026-12-09 · 공통 카드 경계 안정화 (테스트판)

일반 독립 카드/목록 그룹에 18% 중립색 1px 내부 선을 공통 적용한다. 기본 면은 불투명한 raised, 미발견/미수집은 panel로 구분하며 전체 opacity는 유지한다. 보상·선택·완료 상태 및 내부 디바이더는 기존 정책 유지. npm test 90/90 통과. 실제 iOS 스크롤/명도 미검증. 공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/127e5a5a3c3cd9b84cb029d4478bcca806a479c6) · [색상 가이드](design/color.md#card-brightness).

## 2026-12-09 · 미발견 별 스크롤 명도 안정화 (테스트판)

공통 별 초상에서 미발견 상태의 필터 변환 및 발광을 제거하고 단색 SVG 윤곽으로 표시한다. 수집·단서·상세는 동일 색상 토큰을 사용하고 발견 별 및 저장 데이터는 변경하지 않는다. npm test 89/89 통과. 실제 iOS 스크롤은 미검증. Notification V4는 검토 후보(미적용). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/177b3b4aeeddc4505cfe8181ff1faa633b51630d)

## 2026-12-09 · 나리 3탭과 생활 수첩 알림 행 (테스트판)

설치물 상시 탭을 별도 획득 조건 화면으로 분리하고 오늘의 목록 링크 및 기존 특정 퀘스트 이동/수령을 유지했다. 생활 수첩 날짜별 그룹, 공통 notificationRow/recordGroup, 36px 캐릭터, 12px 행 여백, 4px 정보 간격, 150% 본문 행간, 옅은 전체 폭 디바이더(설치물 목록 포함)를 적용했다. 기존 보상·저장·읽음 조건 유지. npm test 88/88 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/f3037a2f85388cdef4a3b8485e36b39ca72c2d28) · [정책](nari-missions.md) · [컴포넌트](design/components.md) · [화면](design/screens.md). 실제 모바일 플레이 미검증, 공개판 미변경.

## 2026-12-09 · 나리 작은 쉼터 기억·설치물 목록 UI (테스트판)

다음 할 일을 미션 체크리스트 위로 이동하고 제목·진행도·행동·상태 위계를 정리했다. 설치물 공유 카드의 원화 36px, 행 12px, 제목/설명 4px, 직선 구분선을 적용. 기존 해금·보상·저장 및 이동 경로, 수령 강조 유지. npm test 86/86 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/917eb1e7a956334e99716d796fdf77b924df92c3) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/2Sp32Tiq8iZFTwHRLENPEZo2QLqa) · [화면 기준](design/screens.md). 로그인 보호 유지, 실제 모바일 화면 미검증, 공개판 미변경.

## 2026-12-09 · 공개판 QA 후 아코디언과 필수 행동 개선 (테스트판)

담당자 승인으로 Vercel 테스트판에만 관측 기록→이야기→미수집 목록, 지역별 첫 5개/나머지 및 한 지역 펼침, 현재 탐험 목적지/변경→출발, 설치물 강화·장식 해금 안내/행동 기본 표시, 새 후일담 기본 펼침, 공통 disclosureSummary 및 44px/단일 화살표, 데스크톱 일반 콘텐츠 700px 팝업 높이를 적용했다. 저장·보상·해금 규칙, 모바일 전체 화면 및 확인/보상 예외는 유지한다. 변경 6개 파일. npm test 85/85 통과, 실패·건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/6f55516fba95c2d9e486eea35268fa41b8fb141d) · [Vercel 배포 성공](https://vercel.com/star-1fcf/dustgame-web/14WVqfgzXYLahruiuQs5XrPHjuWW) · [컴포넌트](design/components.md) · [화면별 기준](design/screens.md). 보호 사이트 직접 접속 시 로그인 화면으로 이동하며 보호 유지. 로컬 Chromium 실행 파일 부재로 실제 모바일/PC 플레이 회귀검증 미완료. 공개 main 미변경.

## 2026-12-09 · 공개판 v1.13.81 UI/UX 실사용 점검 (검토 중)

공개 Pages에서 기존 저장 상태로 데스크톱 브라우저 실제 조작: 생활 수첩, 모은 별/별자리 수집 및 이야기 목록·회차 상세·뒤로가기, 12/9·12/8 달력 전환 및 오늘 복귀, 탐험 탭·목적지 선택·직접 탐사 준비, 보관함/설치물 강화 효과·장식 재료 펼침, 상점/조합 재료, 설정. 공개 DEV 메뉴 비노출 확인. 관측 노트 항상 표시, 별자리 그림, 단일 화살표, 과거 날짜 보상 제한 확인. 수집 미완성 그룹 50개 펼침으로 읽을 이야기 밀림, 탐험 목적지 선택이 주요 CTA 아래 숨음, 설치물 강화 CTA가 펼침 안에 숨음, 일부 네이티브 삼각형과 공통 화살표 불일치, 이야기 목록/회차 간 모달 높이 변화 관찰. 개선 제안: 읽을 이야기 우선, 미완성 목록 분리/요약, 선택과 핵심 행동 항상 표시, 선택적 보조 정보만 접기, 공통 아코디언 재사용. 0/88 관측 완료와 회차 진행의 의미 구분. 실제 모바일·보상 수령·탐험 출발 및 귀환·구매/강화·전 화면/상태는 미검증. 기존 저장을 보존하기 위해 재화 소비/보상 수령하지 않음. 게임 코드 및 확정 정책 변경 없음. [대상 공개 커밋](https://github.com/crazyjamy/dustgame/commit/07a04c728f839f4109df22fbee193b07806a188e).

## 2026-12-09 · 오늘 논의한 달력 UX 및 전역 공통 UI 공개 배포

담당자의 명시적 공개 승인으로 Vercel 테스트판의 웹·관련 테스트 차이 10개 파일만 main에 반영했다. 달력 사용자 흐름과 누적 수집 기록 분리, 별자리 실제 그림/5편 상세, 모바일 링크 깨짐 수정, 공통 루미 관측 노트, 버튼 크기와 카드 간격, 공통 기록 목록 그룹 및 직선 구분선을 포함한다. 기존 저장·보상·이야기 해금 정책과 공개 DEV 차단, iOS 네이티브 및 배포 설정은 유지했다. 자동 테스트 84/84 통과, 실패·건너뜀 없음. Vercel 로그인 보호 유지, 실제 모바일 플레이 및 화면 검증 미완료. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/07a04c728f839f4109df22fbee193b07806a188e) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48197480971) · [컴포넌트 가이드](design/components.md) · [화면별 기준](design/screens.md).

## 2026-12-09 · 전체 UI 공통 기록 컴포넌트 검수 (테스트판)

- 사용자 캡처의 둥근 내부 구분선과 개별 노트 카드 중복 해결. 공통 `recordGroup`/ `storyRow`를 별자리 기록·이야기·함께 쓴 이야기에서 재사용. 보관함/임무는 spaced 그룹 사용. 기존 해금·저장·보상 정책 변경 없음.
- 디자인 가이드 components/screens 업데이트. 로컬 자동 테스트 84개 통과. Vercel 실제 모바일 화면/플레이 확인은 별도 필요. 공개판 미배포.

## 2026-12-09 · 달력 카드 간격 추가 보완 (테스트판)

사용자 모바일 캡처의 보상 버튼과 함께한 별 간격을 보완. 기록을 행동 앞에 배치하고 지역 요약 간격 12px, 버튼 중복 margin 및 발광 제거. 자동 테스트 82/82 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/497c99c1a2d30be37aa70afa7cc8e0dc871e765c). 실제 모바일 미검증, 공개판 미변경.

## 2026-12-09 · 2–3단계 카드 구조와 간격 개선 (테스트판)

나리 부탁/보상, 설치물 퀘스트, 보관함 반복 행 공유 배경 적용. 상점 관련 카드 및 재료 행, 별자리 달력 그림/날짜 간격에 기존 4·8·12·16·24px 토큰 사용. 기존 버튼 색상/크기, 보상 상태, 저장 정책, 이야기 본문과 독립 카드 유지. 자동 테스트 81/81 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/b0ed87c91dabe6a3b46f3011655d41c7ddc59f54) · [카드](design/components.md) · [간격](design/type-spacing.md). 보호 사이트 실제 모바일 플레이 미검증, 공개판 미변경.

## 2026-12-09 · 1단계 버튼 시스템 개선 (테스트판)

담당자 승인에 따라 주요 행동 48px, 항목별 개별 행동 44px 이상 및 콘텐츠 너비로 분류했다. 나리 보상/부탁, 루미 탐험·귀환, 조합, 상점 재료, 설치물 강화/설치, 보관함에 명시적 크기 변형을 적용. 기존 색상·동작·보상·저장과 카드 배치 유지. 자동 테스트 80/80 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/cea73805c52ec57a75b19725a592941e6bf4336d) · [가이드](design/components.md) · [토큰](design/tokens.md). 보호된 사이트 실제 화면 미검증, 공개판 미변경.

## 2026-12-09 · 별자리 달력 공통 루미 관측 노트 적용 (테스트판)

두 하늘의 접기·펼치기를 제거하고 공통 관측 노트 컴포넌트로 항상 표시, 비교 카드 내부의 다음 표면 토큰 적용. 자동 테스트 79/79 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/c6d7a9b5fd1484cab5f8d78cc9b785484667df73) · [가이드](design/components.md). 공개판 미변경, 실제 모바일 재검증 미완료.

## 2026-12-09 · 달력 상세 링크 모바일 깨짐 수정 (테스트판)

사용자 캡처에서 이야기 보기 세로 줄바꿈 및 중복 화살표 확인. 그림 SVG 선택자를 직계 자식으로 제한하고 공통 링크의 중복 SVG를 제거했다. 단어 단위 줄바꿈 유지, 하단 수집 링크 동일 적용. 자동 테스트 78/78 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/e858976ed0d17d158fcecefbb3420100a2a2a8e9) · [가이드](design/components.md). 공개판 미변경, 보호 사이트 실제 모바일 재검증 미완료.

## 2026-12-09 · 달력과 수집 기록 분리 및 별자리 상세 테스트판

중복 날짜 입력을 단일 필드로 통합하고 달력 누적 목록을 모은 별 영역으로 이동, 링크 제공. 실제 별자리 그림과 캐릭터 이야기식 5편 진행선, 잠금 제목 보호 및 필요한 별빛 조건을 적용했다. 자동 테스트 77/77 통과, 테스트 브랜치 [51c0cec](https://github.com/crazyjamy/dustgame/commit/51c0cec29fa53be72d3233245f14bd1555e3bbe4), 공개판 변경 없음. 보호된 테스트판 실제 플레이·실기기 UI는 미검증. [정책](monthly-constellations.md#calendar-collection-separation) · [가이드](design/components.md).

## 2026-12-09 · 별자리 달력 UX 테스트판

날짜 선택 → 하늘 비교 → 대상 행동 → 미열람 추천 → 수집 기록/상세 순으로 개선. 관측 정보 접기, 오늘 복귀, 상태별 서울 탐험 버튼과 특정 먼 하늘 파견, 상세/읽음 갱신을 추가했다. 기존 저장과 보상 규칙 유지. 자동 테스트 75/75 통과. 테스트 브랜치 커밋 [eb0a51c](https://github.com/crazyjamy/dustgame/commit/eb0a51cc50f679433ecf084ed161241b051d3216), 공개 브랜치 미변경. 로그인 보호 유지, 실제 보호된 사이트 플레이 및 실기기 UI 확인 미완료. [정책](monthly-constellations.md#calendar-user-flow) · [디자인](design/components.md#날짜-기반-수집-화면-2026-12-09-테스트판).

## 2026-12-08 · 관측 기반 별자리 이야기 공개 배포

담당자가 실제 검증의 로그인 차단 안내 후 공개 배포를 명시적으로 요청하여 테스트판과 동일한 웹·관련 테스트 및 위젯 JS 변경 10개 파일을 공개 브랜치에 반영했다. 기존 iOS 네이티브 소스와 배포 문서는 보존했다. 자동 테스트 73/73 통과, 실패·건너뜀 없음. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/7b2251c14577f2769971dc68e92a76a5a57c617e) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48068020638) · [정책](monthly-constellations.md#observation-based-stories). Vercel 로그인 보호 유지, 실제 플레이 및 모바일 실기기 검증 미완료.

## 2026-12-08 · 관측 기반 별자리 이야기 통합 테스트

담당자 승인에 따라 월간 고정 편성과 날짜 제한을 폐지하고 당일 서울 별자리/먼 하늘 탐험 대상별 귀환 1회당 1편(최대 5회)을 즉시 해금한다. 기존 기록 및 엽서는 유지한다. 읽을 달과 최신 미리보기 중복을 없애고 관측별 진행을 표시한다. [정책](monthly-constellations.md#observation-based-stories) · [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/f829a2bc8f1c5c70dd4709a79ce6ddb223fc230b) · 자동 테스트 73/73. 공개판 미반영, 실제 Vercel 로그인 보호 환경 플레이 미검증.

## 2026-12-08 · 날짜별 하늘 비교 카드 통합 및 이야기 정책 점검

서울 밤 9시와 같은 시각의 다른 하늘을 한 카드의 두 영역으로 묶고 공통 전체 폭 구분선을 적용했다. 관측 및 저장 조건은 유지한다. 미열람 추천과 월간 최근 해금 회차가 중복되는 조건을 확인했으며 중복 제거는 검토 중으로 기록했다. 자동 테스트 75/75. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/9345f49cce779aef7bbe09e462577d983f338b5f) · [가이드](design/components.md#daily-sky-comparison) · [별자리 정책](monthly-constellations.md#sky-calendar-ui). 공개판 미반영, 보호된 테스트 환경 실제 UI 미검증.

## 2026-12-08 · 모바일 전체 화면 모달 공개 배포

담당자의 테스트판 확인과 공개 승인에 따라 모달 관련 4개 파일만 공개판에 반영했다. 767px 이하 일반 콘텐츠 전체 화면, 확인·보상·짧은 입력 및 768px 이상 기존 중앙 모달을 유지한다. 공개 후보 자동 테스트 74/74 통과, 실패·건너뜀 없음. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/cb2157f45b302cadbc10885a11d772d76d793161) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48044499253) · [디자인 가이드](design/components.md#mobile-fullscreen-dialog). 테스트판 로그인 보호 유지. 자체 실기기 및 공개 브라우저 화면 검증은 미실시.

## 2026-12-08 · 모바일 전체 화면 모달 테스트 적용

담당자의 승인에 따라 767px 이하 일반 콘텐츠 모달을 전체 화면으로 전환하고 확인·보상·짧은 입력 및 768px 이상에서는 기존 중앙 팝업 규칙을 유지한다. 안전 영역, 고정 헤더, 본문 스크롤, 이야기 하단 탐색, 기존 뒤로가기·저장 및 모션 정책을 유지했다. [디자인 가이드](design/components.md#mobile-fullscreen-dialog) · [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/751222188b06bdf821bb392228f72aa369896f95) · [Vercel 배포 성공](https://vercel.com/star-1fcf/dustgame-web/CEzn9Gtz5bdry7ksQRzvQefuPMb7). npm test 74/74, 실제 모바일 화면 검증은 로그인 보호로 미완료. 공개판 미반영.

## 2026-12-08 · 별빛 창가·먼 하늘 탐험·DEV 제한 공개 반영

담당자의 명시적 공개 승인에 따라 테스트판의 웹 변경만 `main`에 반영했다. 기존 공개 문서와 iOS 위젯 변경은 유지했다. `npm test` 72개 통과, 실패·건너뜀 0개. Vercel 로그인 보호는 유지한다. 인증 보호 및 로컬 브라우저 부재로 실제 테스트판 플레이는 미완료이며, 이번 공개 승인은 해당 제한을 고지한 뒤 받았다. [공개 커밋 84c57e46](https://github.com/crazyjamy/dustgame/commit/84c57e468af0029d626c5564c0351f4deba7413a) · [Pages 배포 실행](https://github.com/crazyjamy/dustgame/actions/runs/48041748993) (Pages 배포 성공 확인). [별빛 창가 정책](monthly-constellations.md#starlight-window-expedition) · [DEV 및 배포 정책](save-release.md#dev-scenes)

<a id="dev-test-only"></a>

## 2026-12-08 · DEV 테스트 전용 정책과 Vercel 배포

프로젝트 담당자가 공개 게임에서 DEV 모드를 숨기고 테스트 사이트에만 남기도록 확정했다. 테스트 브랜치에 호스트 제한, 설정 버튼 및 직접 진입·기존 탭 플래그 차단을 구현했다. 일반 저장 기록은 변경하지 않는다. 별빛 창가와 먼 하늘 탐험을 포함한 `npm test` 72개 통과, [테스트 커밋 6f7d20ba](https://github.com/crazyjamy/dustgame/commit/6f7d20ba104482a92647c92a4103bcfa00856804), [Vercel 배포 success](https://vercel.com/star-1fcf/dustgame-web/CGD8c1jNhXKB1r9nBmLhSZyhsH6h) 확인. 실제 Vercel 접속은 로그인 보호로 차단되었고 로컬 브라우저 실행 파일도 없어 플레이 검증 미완료. 별빛 창가와 DEV 제한 모두 공개 반영은 검증 후 진행한다. [정책](save-release.md#dev-scenes)

<a id="vercel-test-workflow"></a>

## 2026-12-08 · Vercel 기반 테스트 절차 확정

프로젝트 담당자가 신규 웹 변경의 기본 테스트 환경을 Vercel Preview로 정하고 자동 테스트·커밋·배포·실제 플레이·저장 검증을 단계별로 기록하도록 요청했다. 공개 배포는 별도 승인 및 관련 검증 완료 후 진행한다. 별빛 창가 변경 커밋 `ac26483c`은 자동 테스트 71개 통과와 [Vercel 성공 상태](https://vercel.com/star-1fcf/dustgame-web/EkCiQa4mGtXvpLwCcto8vpGw8Y5E)를 확인했으나 로그인 보호로 실제 UI 검증은 미완료였다. 이번 작업은 개발 문서 갱신이며 게임 기능의 공개 반영은 아니다. [확정 절차](save-release.md#development-workflow) · [게임 개발 지침](https://github.com/crazyjamy/dustgame/blob/main/AGENTS.md)

## 2026-12-08 · 별빛 창가와 먼 하늘 관측 탐험 테스트 적용

담당자 승인에 따라 Lv.10 해금 조건을 유지하고 창가의 별자리 확대 관측, 기존 이야기·엽서 읽기와 장거리 파견을 추가했다. 기존 원고 88종과 수집 기록을 공유하며 미래 월간편의 탐험 해금은 보존한다. 자동 검사 71개 통과(기존 68개 + 신규 3개). 공개판은 변경하지 않았다. [확정 정책](monthly-constellations.md#starlight-window-expedition) · [테스트 브랜치 커밋](https://github.com/crazyjamy/dustgame/commit/ac26483cdd611e3365f6ff8c5196cd4a51eae4f6)

<a id="public-growth-afterword-fourth-return"></a>

## 2026-12-08 · 네 편이 모두 열린 후일담에서 네 번째 편으로 복귀

공개 게임의 431 × 690px 모바일 브라우저 화면에서 탭 전용 DEV 연습 기록을 사용했다. 솔라의 다섯째 성장 이야기 ‘네 자리도 있어’에서 ‘함께 남긴 후일담’을 펼쳐 **4/4**를 확인했다. 네 번째 행에는 제목 ‘솔라의 다음 날’과 설명 ‘다시 읽기 · 다섯 편 다음의 하루’가 표시됐다.

네 번째 행을 먼저 열고 ‘이전 기록’을 세 번 눌렀다. 본문 제목은 ‘솔라의 다음 날’ → ‘솔라와 솔라’ → ‘태양풍 항로에 다녀왔어요’ → ‘행성 고리 곁에서’ 순서였다. 첫 편에서 게임 안의 ‘뒤로가기’를 한 번 눌렀다.

| 확인 항목 | 네 번째 편을 열기 직전 | 첫 편에서 돌아온 뒤 |
| --- | --- | --- |
| 포커스 | 네 번째 행 ‘솔라의 다음 날’ | 같은 네 번째 행 ‘솔라의 다음 날’ |
| 함께 남긴 후일담 | 펼침 | 펼침 |
| 목록 상단에서의 스크롤 거리 | 625px | 625px |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [세 편만 열린 경우의 역순 읽기 검증](#public-growth-afterword-reverse-return)

<a id="public-growth-afterword-reverse-return"></a>

## 2026-12-08 · 마지막 열린 후일담에서 첫 편까지 역순으로 읽고 복귀

공개 게임의 431 × 690px 모바일 브라우저 화면에서 탭 전용 DEV 연습 기록으로 확인했다. 솔라의 성장 이야기 ‘검은 점은 그냥 두기로 했어요’에서 ‘함께 남긴 후일담’을 펼쳤다. 네 편 중 세 편이 열린 상태에서 마지막으로 열린 ‘솔라와 솔라’를 먼저 눌렀다.

‘이전 기록’을 두 번 눌러 ‘솔라와 솔라’ → ‘태양풍 항로에 다녀왔어요’ → ‘행성 고리 곁에서’ 순서로 본문 제목을 확인했다. 첫 편에서 게임 안의 ‘뒤로가기’를 한 번 누른 결과는 다음과 같다.

| 확인 항목 | 마지막 열린 편을 누르기 직전 | 첫 편에서 목록으로 돌아온 뒤 |
| --- | --- | --- |
| 포커스 | 솔라와 솔라 · 새 장면 | 솔라와 솔라 · 다시 읽기 |
| 함께 남긴 후일담 | 펼침 | 펼침 |
| 목록 상단에서의 스크롤 거리 | 465px | 465px |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [둘째 편에서 시작한 검증](#public-growth-afterword-middle-return) · [첫 편에서 시작한 검증](#public-growth-afterword-sequence)

<a id="public-growth-afterword-middle-return"></a>

## 2026-12-08 · 두 번째 후일담에서 이전·다음 기록을 오간 뒤 복귀

공개 게임을 431 × 690px 모바일 브라우저 화면으로 열고 탭 전용 DEV 연습 기록을 사용했다. 솔라의 성장 이야기 ‘검은 점은 그냥 두기로 했어요’에서 ‘함께 남긴 후일담’을 펼쳤다. 열린 세 편 중 두 번째 ‘태양풍 항로에 다녀왔어요’를 먼저 눌렀다.

‘이전 기록’으로 첫째 편 ‘행성 고리 곁에서’, ‘다음 기록’으로 둘째 편 ‘태양풍 항로에 다녀왔어요’, 다시 ‘다음 기록’으로 셋째 편 ‘솔라와 솔라’가 열리는 것을 본문 제목으로 확인했다. 셋째 편에서 게임 안의 ‘뒤로가기’를 한 번 눌렀다.

| 확인 항목 | 둘째 편을 열기 직전 | 셋째 편에서 뒤로간 뒤 |
| --- | --- | --- |
| 포커스 | 태양풍 항로에 다녀왔어요 · 새 장면 | 태양풍 항로에 다녀왔어요 · 다시 읽기 |
| 함께 남긴 후일담 | 펼침 | 펼침 |
| 목록 상단에서의 스크롤 거리 | 465px | 465px |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [첫째 편에서 시작한 검증](#public-growth-afterword-sequence)

<a id="public-growth-afterword-sequence"></a>

## 2026-12-08 · 성장 이야기의 ‘함께 남긴 후일담’ 연속 읽기

공개 빌드 **1.13.81-24499e50**의 431 × 690px 모바일 브라우저 화면에서 탭 전용 DEV 연습 기록으로 확인했다. 솔라의 성장 이야기 ‘검은 점은 그냥 두기로 했어요’에서 ‘함께 남긴 후일담’을 펼쳤다. 전체 네 편 중 세 편이 열려 있었다.

| 읽은 순서 | 후일담 본문 | 본문에 표시된 기록 이동 버튼 |
| --- | --- | --- |
| 1 | 행성 고리 곁에서 | 다음 기록 |
| 2 | 태양풍 항로에 다녀왔어요 | 이전 기록, 다음 기록 |
| 3 | 솔라와 솔라 | 이전 기록 |

‘다음 기록’을 두 번 누른 뒤 마지막 본문에서 게임 안의 ‘뒤로가기’를 한 번 눌렀다. 성장 이야기로 돌아왔을 때 ‘함께 남긴 후일담’은 펼쳐져 있었고, 목록 스크롤은 읽기 직전과 복귀 후 모두 **429px**였다. 포커스는 처음 누른 ‘행성 고리 곁에서’ 행으로 돌아왔고 행의 상태는 ‘새 장면’에서 ‘다시 읽기’로 바뀌었다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [배포 소스](https://github.com/crazyjamy/dustgame/commit/24499e5032576bef796b8878764b2b8967d0ca8c)

<a id="public-afterword-scroll-return"></a>

## 2026-12-08 · ‘함께 쓴 이야기’ 후일담 세 편 연속 읽기 복귀 재검증

공개 빌드 **1.13.81-fee506df**를 431 × 690px 모바일 브라우저 화면에서 확인했다. 탭 전용 DEV 연습 기록으로 ‘함께 쓴 이야기’에서 ‘태양풍 항로에 다녀왔어요’를 열고 ‘다음 기록’을 두 번 눌러 ‘행성 고리 곁에서’와 ‘솔라와 솔라’를 읽었다. 마지막 본문에서 게임 안의 ‘뒤로가기’를 한 번 눌렀다.

| 확인한 경로 | 읽기 직전 | 목록 복귀 후 | 돌아온 포커스 |
| --- | ---: | ---: | --- |
| 이전 빌드에서 5px 위로 이동했던 위치 | 562px | 562px | ‘태양풍 항로에 다녀왔어요’ |
| 같은 연습 기록을 다시 불러와 40px 더 내린 위치 | 602px | 602px | ‘태양풍 항로에 다녀왔어요’ |

두 번 모두 처음 누른 행의 표시가 ‘새 후일담’에서 ‘읽은 후일담’으로 바뀌었고, 해당 행이 포커스를 받았다. 스크롤은 목록 맨 위에서부터 CSS 픽셀로 측정했다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [수정 전 측정값](#public-story-sequence-return) · [배포 소스](https://github.com/crazyjamy/dustgame/commit/fee506df7bfc29f3fbc1309fdd9e2c5d96ab1597)

<a id="public-story-sequence-return"></a>

## 2026-12-08 · 공개판에서 세 편을 이어 읽은 뒤 복귀

후일담의 5px 차이를 수정한 결과는 [공개판 재검증](#public-afterword-scroll-return)에 기록했다.

공개 빌드 **1.13.81-9b4d652f**, 431 × 690px 브라우저 화면에서 여러 편이 열린 탭 전용 DEV 연습 기록을 사용했다. 각 행의 첫 제목을 목록에서 누르고, 본문의 ‘다음 기록’을 두 번 누른 뒤 게임 안의 ‘뒤로가기’를 한 번 눌렀다. 다섯 경로 모두 처음 눌렀던 항목에 포커스가 돌아왔다. 스크롤은 목록 맨 위에서부터의 거리(CSS px)다.

| 목록 | 실제로 읽은 세 편 (순서대로) | 스크롤 전 → 후 | 복귀한 항목과 펼침 |
| --- | --- | --- | --- |
| 탐험·제작 가구 | 세 조각의 자리 → 돌에 그린 지도 → 발끝이 닿는 높이 | 138 → 138 | 작은 돌의자의 ‘세 조각의 자리’ 행 |
| 작은 쉼터의 기억 | 아무도 읽지 못한 별무늬 → 같은 구름에서 태어난 별 → 고리의 작은 조각들 | 80 → 80 | 읽음 표시로 바뀐 프롤로그 행 |
| 은하계 성장 | 태양 둘레의 왕관 → 태양풍이 가리킨 길 → 고리 곁의 방문자 | 451 → 451 | Lv.10–19 안의 ‘이야기와 보상 보기’ 버튼. Lv.10–19, 20–29, 30–39 세 구간 모두 펼침 유지 |
| 월간 별자리 | 거꾸로 앉은 왕비 → 왕비 곁에 있던 사람들 → 낮에도 보인 별 | 847 → 847 | 11월 카시오페이아자리 둘째 편 ‘거꾸로 앉은 왕비’ 행. 월간 별자리 이야기 펼침 유지 |
| 함께 쓴 이야기의 후일담 | 태양풍 항로에 다녀왔어요 → 행성 고리 곁에서 → 솔라와 솔라 | 562 → 557 | 처음 누른 항로 후일담으로 복귀했고 ‘읽은 후일담’으로 바뀌었다. 스크롤은 5px 위로 이동했다. |

성장 본문의 ‘함께 남긴 후일담’을 펼쳐 들어가는 전용 본문도 별도로 확인했다. 네 편 중 세 편이 열려 있었지만 ‘다음 기록’ 버튼은 없었다. ‘행성 고리 곁에서’ 한 편을 읽고 돌아갔을 때는 펼침과 같은 행의 포커스가 유지됐고, 스크롤은 429 → 429px였다. 이후 [성장 후일담 연속 읽기 배포 및 검증](#public-growth-afterword-sequence)에서 세 편을 이어 읽는 경로를 확인했다.

[공개 게임](https://crazyjamy.github.io/dustgame/) · [한 편을 읽고 돌아온 검증](#public-story-return-fixed)

<a id="public-story-return-fixed"></a>

## 2026-12-08 · 공개판 이야기 뒤로가기 수정 후 재검증

공개 빌드 **1.13.81-9b4d652f**를 431 × 690px 모바일 브라우저 화면에서 열었다. 탭 전용 DEV 연습 기록으로 목록을 스크롤한 뒤 화면에 보이는 항목과 게임 안의 ‘뒤로가기’를 직접 눌렀다. 아래 수치는 목록 맨 위에서부터의 거리(CSS px)다.

| 목록과 읽은 이야기 | 읽기 전 → 복귀 후 | 돌아온 포커스와 펼침 상태 |
| --- | --- | --- |
| 후일담 · ‘행성 고리 곁에서’ | 429 → 429 | ‘함께 남긴 후일담’이 펼쳐진 채로 ‘다시 읽기’로 바뀐 같은 행에 포커스가 돌아왔다. |
| 작은 쉼터의 기억 · ‘아무도 읽지 못한 별무늬’ | 80 → 80 | ‘읽음 · 다시 읽기’로 바뀐 프롤로그 행으로 돌아왔다. |
| 작은 쉼터의 기억 · ‘같은 구름에서 태어난 별’ | 87 → 87 | ‘읽음 · 다시 읽기’로 바뀐 둘째 편 행으로 돌아왔다. 쉼터 목록은 항상 펼쳐져 있다. |
| 은하계 성장 · ‘태양 둘레의 왕관’ | 348 → 348 | Lv.10–19 안에서 눌렀던 ‘이야기와 보상 보기’ 버튼으로 돌아왔다. 함께 펼쳐 둔 Lv.10–19와 Lv.20–29가 모두 열린 채였다. |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [배포 소스](https://github.com/crazyjamy/dustgame/commit/9b4d652f5789617c074d18884b261e6fe5ad71d0) · [수정 전 측정값](#public-story-list-mobile-return)

<a id="public-story-list-mobile-return"></a>

## 2026-12-08 · 공개 게임 모바일 이야기 읽기 후 복귀

수정 전 빌드 **1.13.81-b0f40229**의 기록이다. [수정 후 재검증](#public-story-return-fixed)

공개 게임의 431 × 690px 브라우저 화면에서 탭 전용 DEV 연습 기록으로 검증했다. 열린 항목을 눌러 본문을 읽고 게임 안의 ‘뒤로가기’를 눌렀다. 표의 스크롤은 목록 안에서 위쪽으로부터의 거리이며, 읽기 직전과 복귀 후의 값을 CSS 픽셀로 측정했다.

| 목록과 읽은 편 | 스크롤 전 → 후 | 복귀 후 포커스 | 복귀 후 펼침 |
| --- | --- | --- | --- |
| 탐험·제작 가구 · ‘세 조각의 자리’ | 138 → 138 | 같은 행. ‘새 이야기’가 ‘읽은 이야기’로 바뀌었다. | 항상 표시되는 목록 |
| 후일담 · ‘행성 고리 곁에서’ | 429 → 108 | 이야기 대화상자 자체로 이동했다. | ‘함께 남긴 후일담’이 접혔다. |
| 작은 쉼터의 기억 · ‘아무도 읽지 못한 별무늬’, ‘같은 구름에서 태어난 별’ | 첫 편 80 → 0, 둘째 편 87 → 7 | 두 번 모두 읽은 편의 행으로 돌아왔다. | 항상 표시되는 목록 |
| 월간 별자리 · ‘나란한 단추’ | 809 → 809 | 같은 1화 행으로 돌아왔다. | ‘월간 별자리 이야기’가 열린 채로 유지됐다. |
| 은하계 성장 · ‘태양 둘레의 왕관’ | 348 → 348 | Lv.10–19 안에서 누른 ‘이야기와 보상 보기’ 대신 상단의 ‘Lv.10 · 태양 둘레의 왕관’ 바로가기에 포커스가 갔다. | Lv.10–19는 열린 채였고, 함께 펼쳐 둔 Lv.20–29는 접혔다. |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [열린 편·잠긴 편과 행동 버튼 검증](#public-story-list-mobile-check)

<a id="public-story-list-mobile-check"></a>

## 2026-12-08 · 공개 게임 모바일 이야기 목록 검증

공개 게임을 477 × 790px 브라우저 화면으로 열고 DEV 모드의 탭 전용 연습 기록으로 확인했다. 다섯 목록 모두 열린 편에는 파란색 채운 점, 잠긴 편에는 회색 테두리의 빈 점이 표시됐다. 두 상태 모두 행의 안쪽 여백은 상하 12px, 좌우 16px였다.

| 목록 | 직접 조작한 결과 |
| --- | --- |
| 탐험·제작 가구 이야기 | 탐험 기록 1/2편, 작은 돌의자 기록 1/5편이 열려 있었다. ‘분화구의 암석 조각 모으기’를 누른 뒤 ‘다음 기록’으로 ‘세 조각의 자리’를 읽었다. 잠긴 행에는 필요한 탐험이나 가구 레벨이 표시됐다. |
| 후일담 | ‘함께 남긴 후일담’을 펼쳐 열린 장면 1편과 잠긴 조건 3개를 확인했다. ‘행성 고리 곁에서’를 읽고 ‘은하계에서 만나기’를 누르자 솔라가 선택됐다. 잠긴 항로의 ‘은하계 Lv.20’ 버튼은 해금 레벨을, ‘곁에 놓기’는 다른 종류의 친구가 필요하다는 안내를 표시했다. |
| 작은 쉼터의 기억 | 프롤로그 한 편이 열려 있었고, 잠긴 네 편에는 선행 이야기 또는 행동 조건이 표시됐다. ‘아무도 읽지 못한 별무늬’를 읽은 뒤 ‘다음 기록’으로 ‘같은 구름에서 태어난 별’ 본문이 열렸다. |
| 월간 별자리 | 달력에서 목록을 펼치자 오리온자리 1화는 ‘읽기’, 2화는 ‘별빛 대기’, 3~5화는 ‘공개 예정’으로 표시됐다. ‘나란한 단추’를 열어 본문을 읽었다. 11월의 ‘카시오페이아자리 별빛을 모으러 탐험하기’를 누르자 루미의 탐험 수첩에서 ‘탐험’ 탭이 선택됐다. |
| 은하계 성장 | Lv.10–19 구간을 접었다가 다시 펼쳐 ‘태양 둘레의 왕관’을 읽었다. 보상을 받자 ‘✓ 보상 받음’ 버튼이 비활성화됐다. 잠긴 Lv.20–29 구간도 펼쳐 조건을 볼 수 있었고, 이야기·보상 버튼은 비활성 상태였다. |

[공개 게임](https://crazyjamy.github.io/dustgame/) · [화면별 기준](design/screens.md#story-chapter-list) · [테스트판 검증](#story-list-mobile-check)

<a id="story-list-mobile-check"></a>

## 2026-12-08 · 이야기 목록 모바일 검증

테스트 게임의 477 × 790px 브라우저 화면에서 연습 기록으로 확인했다.

- 탐험의 ‘분화구의 암석 조각 모으기’를 열고 다음 기록에서 제작 가구 이야기 ‘세 조각의 자리’를 확인했다.
- ‘함께 남긴 후일담’을 펼쳐 네 잠긴 조건을 확인하고, ‘설치물 찾기’로 나리의 설치물 퀘스트 목록을 열었다. 열린 후일담이 있는 기록에서는 ‘함께 쓴 이야기 → 좋아하는 자리의 추억’의 ‘행성 고리 곁에서’를 눌러 해당 본문과 ‘읽은 후일담’ 표시를 확인했다.
- 작은 쉼터의 기억에서 프롤로그를 열고 다음 기록으로 ‘같은 구름에서 태어난 별’을 읽었다.
- 월간 별자리에서 ‘나란한 단추’를 열었다. 달을 바꾼 뒤 ‘탐험 갔다오기’를 누르면 루미의 탐험 수첩이 열렸다.
- 은하계 성장 Lv.10 구간을 접었다가 펼친 뒤 ‘이야기와 보상 보기’로 ‘태양 둘레의 왕관’을 열고 보상 수령을 확인했다.
- 여백 수정 배포 후 별의 성장 이야기에서 열린 편과 잠긴 편 모두 상하 12px, 좌우 16px, 모서리 10px로 측정했다. 진행점은 채움과 빈 원으로 구분됐다.

[화면별 기준](design/screens.md#story-chapter-list) · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/b0f402294ab2da0f2c5c530a77293bb34c371881)

<a id="owned-furniture-mobile-check"></a>

## 2026-12-08 · 공개 게임 모바일 보유 설치물 23종 검증

공개 게임을 브라우저의 431 × 790px 모바일 화면으로 열고 DEV 모드의 ‘가구 장식 제작’ 연습 데이터를 사용했다. ‘보관함 → 보유 설치물’에서 카드마다 ‘가구 상세’ 버튼의 위치와 크기를 측정한 뒤 직접 눌러 카드 이름과 열린 화면의 제목을 대조했다. [공개 게임](https://crazyjamy.github.io/dustgame/) · [하단 버튼 너비 수정](https://github.com/crazyjamy/dustgame/commit/de769ba)

| 확인한 카드 | 하단 전체 폭 | 버튼을 눌러 확인한 화면 |
| --- | --- | --- |
| 일반 설치물 20종 | 20/20 | 모두 ‘설치물 이름의 작은 이야기’가 열렸다. 예를 들어 ‘행성 고리’에서는 ‘행성 고리의 작은 이야기’가 열렸다. |
| 탐험 제작 가구 3종 | 3/3 | ‘작은 돌의자’, ‘감람석 등불’, ‘달빛 선반’에서 각각 같은 이름의 상세가 열렸다. |

23종 모두 버튼 너비가 카드와 같은 399px, 높이가 44px였다. 버튼의 왼쪽·오른쪽·아래쪽 끝이 카드와 일치해 ‘모든 테마 보기’와 같은 하단 전체 폭 기준을 충족했다. [카드 하단 보조 버튼 기준](design/components.md#card-footer-action)

<a id="furniture-detail-return"></a>

### ‘가구 상세’ 닫기 후 스크롤과 포커스

공개 게임의 431 × 790px 브라우저 화면에서 DEV 모드의 ‘가구 장식 제작’ 연습 데이터를 사용했다. 먼저 확인한 우주 먼지 포집기와 감람석 등불을 포함해 일반 설치물 20종과 탐험 제작 가구 3종을 모두 검증했다.

‘보관함 → 보유 설치물’에서 각 카드의 ‘가구 상세’를 눌러 열린 화면의 제목을 확인하고 ‘닫기’를 눌렀다. **23종 모두** 열기 직전과 닫은 직후의 목록 스크롤 차이가 0px였고, 포커스는 해당 카드에서 눌렀던 ‘가구 상세’ 버튼으로 돌아왔다.

| 종류 | 카드 | 열기 직전 스크롤 | 닫은 직후 스크롤 | 눌렀던 버튼으로 포커스 복귀 |
| --- | --- | ---: | ---: | --- |
| 일반 설치물 | 행성 고리 | 33px | 33px | 확인 |
| 일반 설치물 | 미세중력 온실 | 304px | 304px | 확인 |
| 일반 설치물 | 항법 비콘 | 895px | 895px | 확인 |
| 일반 설치물 | 달 착륙 포드 | 1,189px | 1,189px | 확인 |
| 일반 설치물 | 궤도 기록 장치 | 1,483px | 1,483px | 확인 |
| 일반 설치물 | 열 제어 모듈 | 1,777px | 1,777px | 확인 |
| 일반 설치물 | 운석 표본 캡슐 | 2,071px | 2,071px | 확인 |
| 일반 설치물 | 태양풍 감지기 | 2,365px | 2,365px | 확인 |
| 일반 설치물 | 펄서 시계 | 2,659px | 2,659px | 확인 |
| 일반 설치물 | 우주 전파 수신기 | 2,953px | 2,953px | 확인 |
| 일반 설치물 | 태양광 집광기 | 3,247px | 3,247px | 확인 |
| 일반 설치물 | 우주 먼지 포집기 | 3,541px | 3,541px | 확인 |
| 일반 설치물 | 심우주 송신기 | 3,835px | 3,835px | 확인 |
| 일반 설치물 | 데이터 회수 캡슐 | 4,129px | 4,129px | 확인 |
| 일반 설치물 | 별빛 분광기 | 4,422px | 4,422px | 확인 |
| 일반 설치물 | 쌍성 관측기 | 4,716px | 4,716px | 확인 |
| 일반 설치물 | 궤도 실험실 | 5,010px | 5,010px | 확인 |
| 일반 설치물 | 태양 관측기 | 5,304px | 5,304px | 확인 |
| 일반 설치물 | 재진입 열 차폐판 | 5,598px | 5,598px | 확인 |
| 일반 설치물 | 혜성 얼음 시료 | 5,892px | 5,892px | 확인 |
| 탐험 제작 가구 | 작은 돌의자 | 548px | 548px | 확인 |
| 탐험 제작 가구 | 감람석 등불 | 6,160px | 6,160px | 확인 |
| 탐험 제작 가구 | 달빛 선반 | 6,161px | 6,161px | 확인 |

## 2026-12-08 · 보유 설치물 카드 개편

일반 설치물과 탐험 제작 가구에 별모빌의 머리글과 배치 버튼을 적용했다. 강화 효과와 장식 재료를 각각 접어 두고 ‘가구 상세’를 공통 하단 보조 행으로 정리했다. 테스트 게임의 행성 고리에서 두 안내의 독립 동작과 회수·재설치를 확인했다. [화면 기준](design/screens.md#owned-furniture-cards) · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/cfe851f)

## 2026-12-08 · 별모빌 보유 카드의 글자와 조작 기준

테스트 게임에서 ‘귀환 엽서 힌트’를 펼쳤다 접고, 별모빌을 회수한 뒤 다시 설치해 같은 위치로 돌아오는 것을 확인했다. 이 카드의 상태 라벨, 제목, 글자 버튼과 접힌 힌트를 공개 빌드 **1.13.81-1ace3839**에 적용했다. [화면 기준](design/screens.md#homecoming-shelf-card)

## 2026-12-07 · 최고 성장 안내와 세 별의 관측 한 줄

담당자의 공개 반영 요청으로 은하계 홈에 확인형 공통 안내를 추가하고 솔라·유로파·리라의 5화에 루미의 관측을 담았다. 50종 × 5회 × 2개 언어에서 문장 적용 범위를 검사했다. [정책](dust-growth.md#mature-home-notes) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/6159ea235fb4fdfe89f14172f7be1a381ca9ca5a)

## 2026-12-07 · 최고 성장 별의 홈 크기 공개 반영

담당자의 공개 배포 요청에 따라 Lv.6 별의 홈 그림에 75%를 적용했다. 기존 저장의 별도 같은 레벨 판정으로 표시한다. [홈 크기 정책](room-furniture.md#home-star-size) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/b6791eafe71382dc9c52803b76558c32ec4ba9f4)

## 2026-12-07 · 최고 성장 별의 홈 표시

담당자의 최고 성장 시 적용 요청으로 테스트판 446에 Lv.6 홈 그림 75% 자동 표시를 반영했다. DEV 비교 장면의 시작값도 75%로 조정했다. [홈 별 크기 정책](room-furniture.md#home-star-size)

## 2026-12-07 · 홈 별 크기 75% 추가

프로젝트 담당자의 75% 선택 정책 추가 요청으로 테스트판 445에 반영했다. 기존 100%·80%·65%에 75%를 추가했다. 자동 테스트 212개 통과. [홈 별 크기 정책](room-furniture.md#home-star-size)

<a id="homecoming-inventory-check"></a>

## 2026-12-07 · 귀가의 별모빌 공개판 검증

공개 게임의 독립 DEV 기록에서 헬리아로 두 차례 탐험했다. 위치와 귀환은 빌드 1.13.81-24e19493에서, 보유 설치물 카드는 빌드 1.13.81-55eeb99f에서 확인했다.

| 확인 항목 | 공개 화면에서 관찰한 결과 |
| --- | --- |
| 위치 유지 | 431×790 브라우저 화면의 배치 모드에서 모빌 중심을 (215.50, 182.19)에서 (125.41, 275.33)으로 옮겼다. 새로고침 후 화면이 안정되자 중심이 다시 (125.41, 275.33)이었다. 단위는 CSS 픽셀이다. |
| 첫 귀환 | 보상 수령 시 〈불을 켜 둔 자리〉 지급 안내가 한 번 떴다. 보상 창을 닫자 별 세 개가 각각 회전한 뒤 멈췄다. ‘첫 귀환 기념 엽서’에 한 장이 생겼고 모험 엽서 수는 0/150이었다. |
| 두 번째 귀환과 재열람 | 일반 엽서 〈잎 위에 귀를 기울이면〉을 받아 모험 엽서만 1/150으로 늘었다. 기념 엽서는 한 장이었고, 다시 열었을 때 첫 귀환 때와 같은 본문, ‘헬리아 보냄’ 서명, 수령 시각이 표시됐다. |
| 카드에서 회수·재설치 | 보유 설치물에서 ‘회수하기’를 누르자 카드 상태가 ‘보관 중’으로 바뀌었다. ‘은하계에 설치’를 누르자 ‘우리 은하계에 있어요’로 돌아왔고 두 상태 모두 같은 설명을 표시했다. |

<a id="homecoming-storage-check"></a>

### 회수 중 귀환과 재설치 후 엽서 보존

2026-12-07 공개 게임의 독립 DEV 기록에서 헬리아로 확인했다. 2026-12-08에 결과를 추가했다.

| 확인 항목 | 공개 화면에서 관찰한 결과 |
| --- | --- |
| 회수 중 귀환 | 기념 엽서가 없는 상태에서 별모빌을 회수하고 귀환 보상을 받았다. 골드 6개와 소행성 암석 조각 1개를 받았고, 〈불을 켜 둔 자리〉는 0장이었다. 다시 설치하고 다음 귀환 보상을 받자 기념 엽서가 처음으로 1장 생겼다. |
| 재설치 위치 | 431×790 화면에서 모빌을 옮긴 직후와 보유 설치물에서 회수했다가 다시 설치한 뒤의 중심 좌표가 모두 (131.45, 269.08) CSS 픽셀이었다. |
| 기존 엽서 유지 | 회수 전, 보관 중, 재설치 후에 〈불을 켜 둔 자리〉를 각각 열었다. 세 번 모두 1장이었고 본문, ‘헬리아 보냄’ 서명, 최초 수령 시각(12월 7일 오후 5시 57분)이 같았다. |

<a id="homecoming-storage-reload"></a>

### 2026-12-08 · 회수한 채 새로고침한 뒤 재설치

공개 게임의 독립 DEV 탭에서 〈불을 켜 둔 자리〉 한 장을 보유한 기록으로 확인했다.

| 확인 항목 | 공개 화면에서 관찰한 결과 |
| --- | --- |
| 새로고침 후 보관 상태 | 별모빌을 회수한 채 새로고침했다. 은하계에는 모빌이 보이지 않았고, ‘보관함 → 보유 설치물’의 귀가의 별모빌 카드에는 ‘보관 중’과 ‘은하계에 설치’ 버튼이 표시됐다. |
| 재설치 위치 | ‘은하계에 설치’를 누르자 모빌이 마지막으로 옮겨둔 자리에 돌아왔다. 431×790 화면에서 드래그 직후와 재설치 후의 중심 좌표는 모두 (145.67, 251.28) CSS 픽셀이었다. |
| 기존 기념 엽서 | 회수 전과 재설치 후 모두 〈불을 켜 둔 자리〉는 한 장이었다. 다시 연 엽서의 본문, ‘솔라 보냄’ 서명, 수령 시각(12월 8일 오전 9시 44분)이 회수 전과 같았다. |

[카드 설명과 조작 기준](design/screens.md#homecoming-mobile) · [공개 구현과 버전 근거](sources.md#homecoming-inventory-source)

2026-12-07 · 귀가의 별모빌을 누르면 복원 보상 안내가 뜨도록 하고 다른 설치물의 명도를 적용했다. [화면 기준](design/screens.md#homecoming-mobile) · [작은 쉼터의 기억](nari-missions.md)

2026-12-07 · 공개 게임의 모험·나리·별자리·마지막 관측에 같은 빈 상태 문단을 적용했다. 공개판의 모험 행동 버튼은 유지했다. [엽서 화면 기준](design/screens.md#collection-postcard-tabs) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/684f1263)

2026-12-07 · 테스트 사이트 일반 모드에서 마지막 관측 0장일 때 미리보기 버튼이 없고 DEV 모드에서는 원고가 열리는 것을 확인했다. [엽서 표시 기준](design/screens.md#collection-postcard-tabs) · [DEV 미리보기](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/?dev=1&postcards=final)

2026-12-07 · 모은 별의 엽서를 모험과 이야기 두 탭으로 정리했다. 나리의 두 편에 공통 엽서 카드를 적용했다. [화면과 집계](design/screens.md#collection-postcard-tabs) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/b2a4a356)

<a id="shelter-final-return"></a>

## 2026-12-07 · 공개 게임에서 마지막 기억을 읽고 돌아오기

공개 웹판 빌드 `1.13.81-cb523dae`의 별도 탭에서 DEV 연습 기록으로 확인했다. 두 경로 모두 마지막 편을 읽기 직전의 기록으로 시작했다. 은하계 성장 탭을 맨 아래로 내린 뒤 ‘다음 할 일’에서 〈다시 돌아오는 길〉을 열었다. [공개 게임](https://crazyjamy.github.io/dustgame/)

| 복귀 경로 | 읽기 전 위치 / 최댓값 | 복귀 후 위치 / 최댓값 | 복귀 후 포커스 |
| --- | --- | --- | --- |
| 게임 안의 뒤로가기 | 75 / 75px | 23 / 23px | ‘작은 쉼터의 기억’ 카드 본문 |
| 브라우저 뒤로가기 | 75 / 75px | 23 / 23px | ‘작은 쉼터의 기억’ 카드 본문 |

두 경우 모두 카드에 ‘복원 완료’가 표시되고 ‘다음 할 일’ 버튼이 사라졌다. 그만큼 카드가 짧아져 스크롤 최댓값이 줄었고, 탭은 새 맨 아래 위치에 머물렀다.

2026-12-07 · 나리의 관측 엽서, 설치물 획득 안내, 기억 카드의 다음 행동과 복귀 규칙을 공개 게임에 반영했다. [미션 정책](nari-missions.md) · [디자인 가이드](design/screens.md) · [공개 코드](https://github.com/crazyjamy/dustgame/commit/cb523dae)

## 2026-12-07 · 나리 미션 정책 정리

공개 웹판의 추천 순서, 일일 부탁, 설치물 20종, 은하계 이야기의 수령 조건을 한 문서에 모았다. [나리의 미션 정책](nari-missions.md) · [확인한 빌드와 출처](sources.md#nari-mission-source)

2026-12-07 · 테스트판 414~417의 초반 은하계 확장과 상점 카드, 첫 배웅 후 남은 별의 성장·개별 배웅을 공개 게임에 적용했다. 승인 근거는 프로젝트 담당자의 이 스레드 공개 배포 요청이다. 공개용 코드로 골드 240과 660을 결제해 Lv.3에 도달한 뒤 다음 비용 480반짝이를 확인했다. DEV에서 헬리아의 배웅을 보류한 뒤 확정하고 새로고침해 도감에 마지막 관측 엽서 한 장과 개별 추억이 남은 것을 확인했다. 자동 테스트 55개 통과. [공개 변경](https://github.com/crazyjamy/dustgame/commit/10d7c32d2dda987e4edfd02bdabef898c29309e1)

<a id="galaxy-companion-test"></a>

## 2026-12-07 · 은하계 자리 기준과 남은 별의 테스트판 적용

고양이 개발자 제니. 테스트판 **416**(소스 `86411854`)에 첫 배웅 뒤 남은 일반 별의 단독 성장과 선택 배웅을 적용했다. [별 성장과 개별 배웅](dust-growth.md#individual-farewell) · [은하계 자리와 확장 재화](room-furniture.md#galaxy-capacity) · [테스트 장면](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/?dev=1&scene=companions&star=crumb)

브라우저에서 기존 일반 기록의 유로파를 확인하고, 별도 DEV 기록에서 Lv.5 솔라를 쓰다듬어 Lv.6으로 키웠다. 마지막 성장 이야기를 읽고 배웅을 한 번 보류한 뒤 확정했다. 새로고침 후 은하계에 솔라 한 마리가 남았고, 도감에서 종류별 마지막 관측 한 장과 별도의 개별 추억을 다시 열었다. 자동 테스트 210개 통과. 기존 저장 불러오기, 탐험 귀환의 성장 중복 방지, 보관 중인 별 배웅, 저장 내보내기·불러오기를 포함한다.

## 2026-12-07 · 첫 배웅 뒤에 남은 일반 별의 개별 성장과 배웅

고양이 개발자 제니. 프로젝트 담당자가 첫 배웅 후 플레이어마다 남는 일반 별의 수가 다르고, 마지막 한 마리는 합칠 상대가 없어 성장이 막힌다는 점을 짚었다. 기존에는 해당 종류의 마지막 관측이 첫 배웅에서 끝났다. 담당자가 승인한 새 정책에서는 이미 함께한 일반 별도 혼자 끝까지 자라고, 원할 때 각자의 이름과 추억을 남기고 떠날 수 있다. 최종 별 탄생과 종류별 보상은 첫 배웅 한 번에만 적용한다. 이번 변경은 개발 위키에 기록한 기획 결정이며 게임 적용은 별도다. [확정 정책과 솔라 예시](dust-growth.md#individual-farewell) · [결정 근거](sources.md#individual-farewell-source)

<a id="shop-galaxy-ui-test"></a>

## 2026-12-06 · 작은 상점 은하계 확장 카드

프로젝트 담당자가 Lv.3 상점 캡처를 보내 기존 가이드 적용을 요청했다. 테스트판 415에서 현재 은하계와 다음 레벨의 자리 변화를 묶고 진행 막대와 하단 이동 버튼에 공통 컴포넌트 기준을 적용했다. 소스 `190d7d40`. [카드 표시 기준](design/components.md#shop-galaxy-card) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

브라우저에서 320px와 402px 너비의 상점, 넓은 화면의 두 열 배치를 확인했다. 연습 기록에서 240골드·660골드로 차례로 확장해 Lv.3의 부족 상태를 확인했다. 402px에서 막대와 버튼은 모두 334px 너비, 사이 간격은 12px였다. 한국어와 영어로 표시를 확인하고 하단 행으로 나리의 은하계 성장 탭을 열었다. 자동 테스트 208개 통과.

<a id="early-expansion-test"></a>

## 2026-12-06 · 테스트판 414에서 첫 두 번의 은하계 확장에 골드 사용

고양이 개발자 제니. 프로젝트 담당자가 반짝이가 늦게 모여 은하계를 넓히기 어렵다는 플레이 경험을 공유하고 첫 두 번의 확장에 골드 선택지를 여는 검토안을 승인했다. 작은 상점, 나리의 추천과 성장 탭, 설정의 성장 지도·재화 안내에 적용했다. 테스트 소스 `86b79049`. [단계별 정책](room-furniture.md#early-expansions) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

배포할 소스를 브라우저에서 검증했다. 기존 유로파 저장으로 작은 상점에서 147골드·반짝이 12개 보유 시 부족액 93골드·반짝이 68개를 확인했다. DEV 장면에서 나리 → 은하계 성장 → 240골드로 4자리 → 반짝이 220개로 6자리를 열었다. 새로고침 후 6자리, 660골드, 반짝이 0개, 다음 확장 가격 480반짝이를 확인했다. 자동 테스트 208개 통과. 신규 플레이어가 세 번째 별을 만나기까지의 소요 시간과 실제 가격 체감은 추가 검토 대상이다.

## 2026-12-06 · DEV 모드 전용 팝업

설정에 있던 스위치와 장면 선택을 별도 팝업으로 옮겼다. ‘새로운 은하계에서 시작’ 아래의 ‘DEV 모드’를 누르면 팝업이 열리고, 스위치를 켜면 장면을 고를 수 있다. 연습 진행과 보상은 해당 탭에 따로 저장한다. [확정 정책](save-release.md#dev-scenes) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/949f9b02d0b565507783924ef19b8313be38c14d)

## 2026-12-06 · 공개 게임 설정의 DEV 모드

고양이 개발자 제니. 프로젝트 담당자가 테스트 사이트에서만 열 수 있던 장면 선택을 공개 게임에서도 요청했다. 공개판은 기본 꺼짐으로 시작하며, ‘새로운 은하계에서 시작’ 아래의 스위치를 켰을 때만 연습 메뉴를 표시한다. 장면마다 별과 진행 조건을 선택하고, 배웅 직전부터 직접 조작하거나 50종의 마지막 관측 엽서를 미리 읽을 수 있다. 일반 기록과 탭 안의 연습 기록을 분리했다.

브라우저에서 유로파 배웅, 연습 기록 새로고침, 영어 엽서 뒷면, 월간 완성 엽서, DEV 종료 후 기존 별과 재화 복귀를 확인했다. 공개 코드 자동 테스트 51개가 통과했다. [현행 정책](save-release.md#dev-scenes) · [공개 빌드 1.13.81-48f91ccf](https://github.com/crazyjamy/dustgame/commit/48e282ecc7e8c67274ea4b584cf71e2148acf099)

## 2026-12-06 · 별 50종의 마지막 관측과 최종 별 공개

고양이 개발자 제니. 프로젝트 담당자의 요청으로 오늘 확정한 배웅·탄생·완성 후 돌봄과 양면 엽서를 함께 공개했다. 이전에는 만렙 별과 같은 종류를 계속 조합할 수 있었다. 이제 배웅을 선택한 종류는 같은 종류의 최종 별 한 마리가 태어나고, 그 종류의 추가 탄생을 마친다. 기존 세이브는 배웅을 직접 확정한 경우에만 바뀐다.

50종의 한국어·영어 원고를 수록했다. 나리의 공통 이야기 두 편, 이전 별의 실제 기록, 새 별의 첫인사와 재열람 경로를 연결했다. 양면의 위치 반응은 5%로 정했으며 본문과 우표를 고정했다. 공개 코드의 자동 테스트 46개가 통과했다. 별명 ‘밤콩’인 검증용 솔라로 보류, 확정, 새 별 탄생, 재접속 후 보관된 엽서 한 장과 지난 기록을 확인했다.

[공개 빌드 1.13.81-ef386478](https://github.com/crazyjamy/dustgame/commit/1baeeed3da8a8ac2c169c3ccacc1c22e02fbd087) · [성장 정책](dust-growth.md#final-observation) · [엽서 모션 기준](design/motion.md#final-letter-motion) · [원고와 검증 자료](sources.md#final-postcard-sources)

## 2026-12-06 · 마지막 관측 정책과 테스트판 400의 양면 엽서

고양이 개발자 제니. 수집 별 50종의 배웅 조건, 같은 종류의 마지막 탄생, 성장 완료 후의 돌봄과 기존 개체 처리 기준을 기록했다. 테스트판 400(소스 `afe3871d`)에 양면 엽서 50장과 한국어·영어 마지막 이야기, 출처가 있는 루미의 노트를 배포했다. 미리보기에서 엽서를 넘겨도 배웅이나 획득 처리는 일어나지 않는다. [성장 정책](dust-growth.md#final-observation) · [원고와 검증 기록](sources.md#final-postcard-sources) · [테스트판 엽서](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/?dev=1&postcards=final&lang=ko)

## 2026-12-05 · 테스트판 399까지의 나리·루미 카드 디자인 공개

담당자의 공개 배포 요청에 따라 테스트판 396~399의 화면 변경을 공개 게임에 반영했다. 나리의 별 단서는 제목부터 추천 변경까지 한 카드로 묶고, 관련 테마는 별도 카드와 ‘모든 테마 보기’를 유지한다. 은하계 성장은 확장 전후 자리 수와 반짝이 필요량·보유량을 표시하고 첫 이야기를 카드 하단에서 연다. 루미의 날짜별 관측 기록은 선택한 날의 별자리와 그날 모은 이야기를 나누어 보여 준다. 앞서 공개한 별 상세의 설치물 버튼과 같은 구분선·터치 영역을 쓴다. [화면별 기준](design/screens.md#nari-lumi-cards) · [공통 버튼](design/components.md#card-footer-action) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/f28ee077ab022fb79543509e7aba991227d99043)

## 2026-12-05 · 설치물 카드 하단 보조 버튼 공개

테스트판 395에서 확정한 배치를 별 상세에 배포했다. 상태별 하단 행동, 전체 폭 구분선과 터치 영역을 [컴포넌트 가이드](design/components.md#card-footer-action)에 기록했다. 다른 화면은 검토 대상으로만 살폈다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/01efead6a05f6d1293763db9e6694c7b0cd6abe1)

## 2026-12-05 · 별 상세 카드 배경 수정

공개판 트리톤 화면에서 팝업과 세 항목이 같은 배경 토큰을 쓰던 문제를 수정했다. 팝업 바탕을 한 단계 낮춰 이야기·설치물·성장 카드가 구분된다. [화면 기준](design/screens.md#star-profile-priority) · [공개 게임 수정](https://github.com/crazyjamy/dustgame/commit/196484778377eb12dbf1a5a178f2fdf3d5119965)

## 2026-12-05 · 별 상세 공개 반영

담당자의 공개 승인에 따라 테스트판에서 확정한 별 상세 배치를 공개 게임에 통합했다. 대사와 손길 안내를 먼저 표시하고 첫 만남 소개는 이야기 안으로, 계열·희귀도는 도감으로 옮겼다. 획득 퀘스트와 설치물 이름은 한 면에 두 줄로 구성했다. 성장·조합과 설치물 상세는 별도 팝업으로 열리며 손길 반응 때 아래 목록 위치를 유지한다. 테스트판 자동 검사 202개 통과. [화면 기준](design/screens.md#star-profile-priority) · [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/5943333206fe5b64e9f6d6e9a7a1c8ebdf50a1af)

## 2026-12-05 · 테스트판 별 소개 위치 조정

담당자가 승인한 배치에 따라 보유 별의 소개를 함께 쓴 이야기의 ‘첫 만남’으로 옮겼다. 솔라 Lv.3 상세에서 이야기로 진입해 확인했다. [화면 기준](design/screens.md#star-profile-priority)

## 2026-12-05 · 테스트판 별 상세 가독성 재점검

첨부 화면과 비교해 별과 대사를 먼저 배치하고 이야기·설치물·성장 행에 배경을 복원했다. 360px·390px에서 왜행성의 표시 순서를 확인했다. [화면 기준](design/screens.md#star-profile-priority)

## 2026-12-05 · 테스트판 별 상세 읽기 순서

담당자의 읽기 우선순위 개선 요청에 따라 소개와 손길 안내를 모으고, 새 이야기와 성장 행동 뒤에 설치물·기록을 배치했다. 360px·390px에서 왜행성 상세와 성장·설치물 진입을 확인했다. [화면 기준](design/screens.md#star-profile-priority)

## 2026-12-05 · 테스트판 388 별 상세 간격 검증

담당자의 가이드·토큰 대조 요청으로 별 상세, 성장·조합, 설치물 상세의 간격을 조정했다. 왜행성의 우주 전파 수신기에서 조건과 버튼 사이에 겹쳤던 여백을 정리했다. 360px·390px 브라우저에서 조건 라벨 간격 4px, 버튼 앞 12px, 버튼 높이 44px, 본문 좌우 16px와 가로 넘침 없음을 확인했다. 자동 테스트 202개 통과. [화면 기준](design/screens.md)

## 2026-12-05 · 테스트판 384 별 상세와 성장·조합

담당자가 탭 없는 솔라 상세 시안의 테스트 적용을 요청했다. 한 화면에 있던 성장 단계와 조합 재료를 하위 팝업으로 옮기고, 기본 화면에서 손길 반응과 새 이야기 제목을 먼저 보여준다. 솔라 Lv.2에서 성장 화면과 뒤로가기, 새 이야기 열람 후 읽음 반영, 반짝이 지급, 도감 미발견 별의 단서 화면을 브라우저로 확인했다. 자동 테스트 202개 통과. 테스트 사이트 소스 `2c3910e8`. [화면 기준](design/screens.md) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-12-04 · 은하계 탭과 영어 문구 공개 배포

프로젝트 담당자의 공개 승인으로 테스트판에서 확인한 변경을 공개 빌드 `1.13.81-7856ff17`과 itch.io 업로드용 `itch.3`에 반영했다.

- **별 상세와 설치물** — 단서와 장식 재료의 은청색 쉬머는 한 줄씩 순서대로 밝아진다. 중심부 밝기와 속도를 조정해 다음 행동을 부드럽게 안내한다.
- **설정과 안내** — 상단과 하단의 설정 행은 공통 글자 크기와 정렬을 사용한다. 처음 안내 다시 보기는 원형 진행 표시와 이전·다음 아이콘을 쓴다. 소리 설정과 설치물 효과·중첩 규칙은 독립 팝업으로 열리고, 설정에서 진입하면 뒤로가기로 설정에 돌아간다. PC 효과표에도 공통 팝업 너비를 적용했다.
- **은하계 탭** — 하단 첫 탭과 설정의 ‘은하계 성장 지도’에 동일한 고리 행성 아이콘을 사용한다. [아이콘 가이드](design/art-icons.md)
- **영어와 배포** — 기존 수첩, 성장 보상, 제작 상태를 번역하고 설치물 용어와 보상 단위를 통일했다. itch.io 신규 이용자는 영어로 시작하고 직접 선택한 언어는 재접속 후에도 유지된다. ZIP 교체 절차와 `itch_game_open` 확인 방법은 [배포 기록](save-release.md#itch-launch)에 정리했다.

## 2026-12-04 · 영어판 수첩과 게임 안내 문구

프로젝트 담당자가 영어 설정에 남은 한글과 문체 점검을 요청했다. 테스트판 380과 itch.io 업로드용 빌드 `itch.2`에서 과거 수첩의 온실 기록, 성장 지도의 장식 보상, 골드 계산 예시, 탐험 제작 상태를 영어로 표시했다. 설치물 용어와 반짝이 단·복수를 맞추고 루미의 탐험 메모는 대화체로 다듬었다. 기존 저장으로 유로파의 수첩을 다시 열어 문장을 확인했으며, ZIP에서는 영어 첫 실행과 한국어 선택 후 재접속을 확인했다. [영어 표시 기준과 빌드 소스](save-release.md#itch-launch)

## 2026-12-04 · itch.io 영어 첫 실행과 실행 횟수

미국 이용자를 위한 영어 기본 설정과 itch.io 접속 확인 요청을 반영했다. 테스트판 379와 itch.io용 ZIP에서 처음 안내를 영어로 표시하고, 기존 언어 선택을 복원한다. itch.io용 ZIP은 `itch_game_open`으로 게임 실행을 집계한다. 프로젝트 담당자의 요청으로 전달한 파일 97개와 일치하는 소스를 게임 저장소에 보관하고, 배포 문서에 ZIP 재생성 방법을 추가했다. [게임 배포 문서](https://github.com/crazyjamy/dustgame/blob/main/DEPLOY.md#itch-html5) · [배포 범위와 검증](save-release.md#itch-launch)

## 2026-12-04 · PC 공통 팝업 너비 공개

담당자의 공개 요청으로 테스트판 378의 크기 기준을 공개 빌드 **1.13.81-4c38fe76**에 적용했다. 701px 이상에서는 설치물 효과표·소리·처음 안내 다시 보기·나리 임무·탐험 수첩·별 조합이 설정 목록과 같은 기본 640px 너비를 쓴다. 700px 이하에서는 가용 너비 안에서 최대 500px를 사용한다. [디자인 기준](design/components.md#reading-dialog-size) · [공개판 확인 기록](save-release.md#reading-dialog-width-public)

## 2026-12-04 · 테스트판 378 PC 팝업 너비

설치물 효과표가 PC에서 작게 보인다는 담당자 피드백을 반영했다. 701px 이상에서 소리·설치물 효과·처음 안내 다시 보기·나리 임무·탐험 수첩·별 조합이 설정 목록과 같은 기본 640px 너비를 쓴다. 1363px 화면에서 설치물 효과 팝업은 500→640px, 안쪽 표는 406→546px로 넓어졌다. 360px·390px에서는 각각 336px·366px로 표시되며 한국어·영어로 20종의 효과와 설정 복귀를 확인했다. [크기 기준](design/components.md#reading-dialog-size) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-12-04 · 설정 하위 팝업과 뒤로가기 공개

담당자의 공개 요청으로 테스트판 376·377을 공개 빌드 **1.13.81-fa0d4e34**에 반영했다. ‘소리와 화면 효과’와 ‘설치물 효과와 중첩 규칙 보기’를 각각 공통 크기의 팝업에서 열고, 헤더 왼쪽 화살표로 설정의 원래 항목에 돌아갈 수 있다. [디자인 기준](design/components.md#settings-popup-back) · [공개판 확인 기록](sources.md#settings-navigation-public)

## 2026-12-04 · 테스트판 377 설치물 효과표 팝업

프로젝트 담당자의 요청으로 ‘설치물 효과와 중첩 규칙 보기’를 소리 설정과 같은 별도 팝업으로 옮겼다. 표를 끝까지 읽고 뒤로가면 설정 목록의 원래 항목으로 돌아간다. [컴포넌트 기준](design/components.md#settings-popup-back) · [검증](sources.md#furniture-effects-popup-test)

## 2026-12-04 · 테스트판 376 설정 하위 팝업과 뒤로가기

프로젝트 담당자의 요청으로 ‘소리와 화면 효과’를 별도 팝업으로 옮기고, 설정에서 들어간 안내·도움말·기록 확인 팝업에 공통 헤더 뒤로가기를 적용했다. 돌아온 설정에서 원래 항목과 스크롤 위치를 복원한다. [컴포넌트 기준](design/components.md#settings-popup-back) · [검증](sources.md#settings-popup-back-test)

## 2026-12-04 · 처음 안내와 설정 공통 행 공개

프로젝트 담당자의 공개 반영 승인에 따라 테스트판 374·375의 안내 다시 보기, 설정 행, 글자 크기를 공개 빌드 **1.13.81-24410ed1**에 반영했다. [설정 공통 행](design/components.md#settings-action-rows) · [처음 안내 다시 보기](design/components.md#welcome-replay) · [화면별 글자 크기](design/type-spacing.md#settings-guide-type) · [배포 확인](sources.md#settings-ui-public)

## 2026-12-04 · 처음 안내의 원형 점과 설정 목록 행

프로젝트 담당자가 페이지 표시 모양, 글자 크기, 설정 상하단 디자인의 통일을 요청했다. 테스트판 375에서 현재 장을 원의 채움으로 표시하고 설정 바로가기·도움말·기록 관리에 같은 행을 적용했다. 도감의 단서, 보관함 안내, 상점 버튼의 글자 크기도 조정했다. [컴포넌트](design/components.md#settings-action-rows) · [글자 크기](design/type-spacing.md#settings-guide-type) · [검증](sources.md#settings-ui-test)

## 2026-12-04 · 처음 안내 다시 보기 팝업 정리

프로젝트 담당자의 요청으로 설정의 ‘처음 안내 다시 보기’에 공통 팝업 크기를 적용했다. 테스트판 374에서 네 장을 이전·다음 아이콘으로 넘길 수 있다. [디자인 기준](design/components.md#welcome-replay) · [화면 크기별 확인 기록](sources.md#welcome-replay-test)

## 2026-12-04 · 별·가구 팝업의 은청색 쉬머 공개

프로젝트 담당자의 승인에 따라 테스트판 373의 밝기와 한 문장씩 재생하는 방식을 공개 빌드 **1.13.81-e2b9e94e**에 반영했다. [모션 기준](design/motion.md#popup-cue-shimmer) · [공개판 검증](sources.md#popup-cue-shimmer-test) · [배포 결과](https://github.com/crazyjamy/dustgame/actions/runs/47302733341)

## 2026-12-04 · 테스트판 373 단서와 장식 재료의 쉬머 밝기

프로젝트 담당자의 요청으로 쉬머 중심과 양옆을 한 톤 밝게 조정했다. 헬리아의 다음 단서와 미세중력 온실의 다음 레벨·장식 재료에서 새 색상과 한 줄당 3.2초의 순차 재생을 확인했다. [모션 기준](design/motion.md#popup-cue-shimmer)

## 2026-12-04 · 테스트판 372 별·가구 쉬머 가시성

프로젝트 담당자가 빛이 사라진 것처럼 보인다고 알려 본문과 강조색의 명도 차이를 키웠다. 플레이 내내 같은 문구를 한 번만 강조하던 방식을 팝업을 열 때마다 한 차례 재생하는 방식으로 바꿨다. 한 줄당 3.2초, 문장 사이 0.3초 간격을 유지한다. [모션 기준](design/motion.md#popup-cue-shimmer) · [확인한 장면](sources.md#popup-cue-shimmer-test)

## 2026-12-04 · 테스트판 371 별·가구 안내 강조

프로젝트 담당자의 요청으로 함께 움직이던 안내를 위에서 아래로 한 문장씩 강조한다. 표시 한 줄의 재생 시간을 2초에서 3.2초로 늘리고 흰색 반사광을 옅은 회청색으로 바꿨다. 브라우저에서 솔라의 다음 단서와 미세중력 온실의 다음 레벨 → 장식 재료 → 정지 순서, 같은 가구를 다시 열었을 때 정적 표시를 확인했다. 기존 자동 테스트 198개 통과. [모션 기준](design/motion.md#popup-cue-shimmer) · [검증 근거](sources.md#popup-cue-shimmer-test)

## 2026-12-04 · 공개판 탐험 재료와 이야기

공개 빌드 **1.13.81-0cd592f8**. 테스트판 369~370의 우주 재료·원화·원고와 수첩 열람 기능을 공개 게임에 연결했다. 6개 임무에서 이전 공개 저장의 보상 1회 지급·재료 3개 제작을 대조했고, 390px 브라우저에서 한영 21편 열람 및 읽음 저장 복원을 확인했다. 공개판 자동 테스트 38개 통과. [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/47296687080) · [한국어·영어 원고](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/travel-chapters.mjs) · [탐험 조건과 보상](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/star-trips.mjs)

## 2026-12-04 · 테스트판 우주 재료

프로젝트 담당자의 우주 재료·아이콘 테스트 적용 요청을 반영했다. 작은 상점의 조합 재료와 탐험 재료 탭에서 새 이름과 돌의자 도안을 확인했다. 저장 복원·보상 수령·제작을 포함한 자동 테스트 198개 통과. [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

프로젝트 담당자의 이야기 검토 요청에 따라 세 탐험지의 발견 6편과 가구 15편을 한영으로 점검했다. 빛조개와 조개 조명은 감람석 결정과 감람석 등불로, 달빛석은 달 현무암으로 바꾸고 단서·귀환·장식도 함께 수정했다. 브라우저에서 루미의 발견 탭 세 곳을 확인했다. 기존 자동 테스트 198개 통과. 직전 빌드 저장으로 6개 임무의 재개·보상 1회 지급·가구 제작과 읽음 기록 복원을 별도 확인했다. 테스트 소스 86267c1.


## 2026-12-04 · 별 조합과 가구 장식 공개

담당자의 공개 요청으로 테스트판 356~368의 UI를 공개 빌드 **1.13.81-17bf3a55**에 적용했다. 미발견 별의 이름과 외형을 탄생 전까지 숨기고 발견된 조합법만 제공한다. 별 조합 팝업의 크기·버튼 행·미선택 재료 원화와 가구 장식의 최초 제작·상세 변경 경로를 정리했다. 은하계 성장·별자리 달력과 팝업 등장 모션은 앞선 공개 빌드에 반영했다. 공개판 자동 테스트 38개 통과. [공개 소스](https://github.com/crazyjamy/dustgame/commit/17bf3a556f7484d6bc71c8ca313ff0c49cb0291a)

## 2026-12-04 · 테스트판 361 별 조합 팝업

담당자의 미발견 별 노출 수정 요청을 반영했다. 재료를 모두 고르거나 조합을 시작해도 미발견 별의 이름과 외형은 공개하지 않는다. 탄생이 완료되어 도감에 기록된 별만 ‘별 조합법 보기’의 목록과 개수에 포함한다. 선택 상태와 부족 사유는 한 곳에 표시한다.

## 2026-12-04 · 테스트판 360 장식 재료 안내

담당자가 공유한 은하계 가구 팝업 화면에 맞춰 장식 재료 안내를 버튼 위로 이동하고 ‘다음 레벨’과 같은 안내 행을 적용했다.

## 2026-12-04 · 테스트판 358 장식 버튼 문구

가구 상세에서 미리보기를 여는 버튼은 ‘장식 변경’, 적용 버튼은 상태에 따라 ‘장식 해제’ 또는 ‘다시 장착’으로 표시한다.

## 2026-12-04 · 테스트판 357 가구 장식 제작·관리 경로

테스트판 357에서는 미제작 장식만 업그레이드 옆에 표시한다. Lv.2부터 재료가 부족하면 미리보기, 충분하면 제작을 제공한다. 제작이 끝나면 카드에서 장식 버튼을 숨기고 일반·탐험 가구 상세에서 장식 빼기 또는 무료 재장착을 제공한다. Lv.10에서 아직 제작하지 않았다면 장식 버튼만 남긴다. 담당자 요청으로 변경했다. 미세중력 온실에서 최초 제작과 카드 버튼 숨김, 상세에서 빼기와 다시 장착을 확인했다. 자동 테스트 198개 통과.

## 2026-12-04 · 가구 장식 버튼 배치 (테스트판 356)

보유 가구 카드의 장식 단서와 버튼을 하단 설치·회수 도구 바로 위에 모았다. 장식 버튼은 한 줄 너비를 사용한다. 최대 강화 시 업그레이드 버튼은 숨기고, 마지막 강화 직후 장식 버튼으로 포커스를 이동한다. 기존 제작·강화 조건을 유지한다. 보관함의 미세중력 온실 Lv.1 → Lv.2와 장식 제작 버튼 출현을 확인했으며 자동 테스트 198개를 통과했다. [기존 배치 기준](design/components.md#ornament-controls)

## 2026-12-04 · 팝업 등장 모션 공개판 반영

담당자의 공개 요청에 따라 테스트판 355의 공통 팝업 모션을 공개 버전 `1.13.81-6281d083`에 반영했다. 팝업 확대와 본문 순차 표시, 탭 전환, 동작 줄이기 기준을 [모션 가이드](design/motion.md#popup-section-motion)에 정리했다. 공개판 자동 테스트 38개를 통과했고 배포된 버전 파일과 관련 HTML·CSS·JS가 릴리스 파일과 일치함을 확인했다.

## 2026-12-04 · 테스트판 355 팝업 확대 조정

테스트판 354의 확대가 눈에 잘 띄지 않는다는 피드백으로, 355에서 팝업 시작 크기를 97%에서 88%로, 확대 시간을 200ms에서 350ms로 조정했다. 본문은 150ms 뒤에 시작하며 섹션 간격은 65ms, 추가 지연 상한은 200ms다. 자동 테스트 198개 통과.

## 2026-12-04 · 팝업 등장 모션 테스트판 354

담당자의 테스트 요청으로 팝업 확대와 본문 순차 표시를 적용했다. 동일 빌드에서 나리 팝업과 은하계 성장 탭 전환을 확인했다. 자동 테스트 198개 통과. [모션 가이드](design/motion.md)

## 2026-12-04 · 은하계 성장·루미 달력 카드 공개

담당자의 실게임 반영 요청으로 테스트판 352·353의 변경을 공개 빌드 **1.13.81-6393e348**에 적용했다. 공개판 자동 테스트 38개 통과. GitHub Pages의 버전 파일과 기존 솔라 기록에서 설정 → 전체 성장 지도 → 설정 복귀, 나리 → 은하계 성장 → 첫 이야기 → 같은 탭 복귀를 확인했다. Lv.1에서 Lv.2 목표 4자리, 반짝이 24/80개로 표시됐다. 루미 달력에서는 오늘 밤 현황과 월간 이야기 0/5를 확인했다. 읽을 회차 카드의 본문 진입은 테스트판 390px에서 검증했다. [공개 소스](https://github.com/crazyjamy/dustgame/commit/6393e3487543ce9a4fa03c656a66e3fea3bdeaa8) · [디자인 가이드](design/components.md#galaxy-growth-preview)

## 2026-12-04 · 나리 성장 카드와 별자리 달력 회차 카드

담당자의 카드 실측 검토 결과 및 캡처 수정 요청을 테스트판 353(`8123a39b`)에 반영했다. 360px에서 Lv.2 목표·4자리·반짝이 12/80·부족 68개 표시와 카드 여백을 확인했다. 390px에서 카시오페이아자리 1화의 왼쪽 선 제거, 44px 읽기 버튼과 본문 진입을 확인했다. 자동 테스트 198개 통과. [디자인 가이드](design/components.md#galaxy-growth-preview)

## 2026-12-04 · 은하계 성장과 이야기 탐색 테스트판 점검

담당자의 나리 해금 목록·설정 레벨 안내·이야기 복귀 중복 점검 요청을 테스트판 352(`818149b4`)에 반영했다. 기존 Lv.1 기록에서 나리의 현재 단계·Lv.2 비용과 자리 수, 첫 은하계 이야기에서 뒤로가기로 성장 탭 복귀, 설정에서 전체 레벨표 열기를 확인했다. 자동 테스트 198개 통과. [테스트판 표시 기준](design/components.md#galaxy-growth-preview)

## 2026-12-03 · 이야기 탐색과 보관함 탐험 가구 버튼

담당자가 점검 항목 1·2번을 확정했다. 이야기 뒤로가기·닫기·회차 이동과 일반·탐험 가구 조작을 [컴포넌트 가이드](design/components.md)에 기록했다. 공개판 자동 테스트 38개 통과. DOM 탐색 검사에서 회차 이동 후 목록 복귀와 원래 화면의 스크롤 위치 복원을 확인했다. [공개 소스](https://github.com/crazyjamy/dustgame/commit/7432e1799db89776dd5f751aa18faad8a342da30)

## 2026-12-03 · 나리의 오늘 탭 스크롤 개선 공개

담당자의 공개 요청에 따라 ‘별의 부탁’ 목록을 300ms마다 다시 계산하던 동작을 수정했다. 공개판 테스트 38개 통과. 상태 변화 없는 100회 타이머 호출과 탐험 종료 갱신을 검사했다. [공개 소스 변경](https://github.com/crazyjamy/dustgame/commit/bb96588aeabf0b4124f954e032daa0096427edc5)

## 2026-12-03 · 생활 수첩·가구 강화·별의 부탁 공개 배포

담당자의 공개 반영 요청으로 반짝이 일괄 수령, 가구 강화 화면 유지, 별의 부탁 전체 표시를 공개했다. 공개판 테스트 38개 통과. GitHub Pages에서 페이지와 게임 모듈 두 개가 배포 소스와 일치하고 빌드가 `1.13.81-b5ce5132`인 것을 확인했다. [배포 결과](https://github.com/crazyjamy/dustgame/actions/runs/47093331150)

## 2026-12-03 · 가구 강화 화면 유지와 별의 부탁 전체 표시

담당자의 강화 끊김·부탁 모두 보기 동작 제보로 테스트판을 수정했다. 미세중력 온실을 40골드로 Lv.2까지 강화한 뒤 열린 패널에서 다음 비용 80골드를 확인했다. 나리의 오늘 탭에서 유로파를 창가에 놓고 고마움 3개를 받아 완료 표시를 확인했다. 테스트 소스 `b1ae0397`, 자동 테스트 198개 통과. [컴포넌트 가이드](design/components.md)

## 2026-12-03 · 생활 수첩 부재 중 반짝이 일괄 수령

프로젝트 담당자의 요청으로 부재 중 이야기를 한 카드에 모으고 반짝이를 한 번에 받도록 테스트판에 적용했다. 테스트 소스 `33430b17`. 반짝이 2개와 3개의 합산 및 재수령 방지를 검사하고, 기존 저장의 유로파 수첩에서 수령 후 새로고침해 잔액이 11개에서 12개로 유지되는 것을 확인했다. [생활 수첩 기준](design/color.md#away-sparkles)

## 2026-12-03 · 두 버전의 장식 해금 기준 통일

프로젝트 담당자의 통일 요청에 따라 테스트판의 제작 레벨을 Lv.10에서 공개판과 같은 Lv.2로 낮췄다. 재료가 부족해도 장식을 미리볼 수 있고, 이미 만든 장식은 장식 관리에서 다시 장착할 수 있다. [상태별 표시 기준](room-furniture.md#furniture-customization)

## 2026-12-03 · 장식 미리보기와 제작 조건 대조

프로젝트 담당자의 요청으로 공개판과 테스트판 347의 버튼 표시를 레벨·재료 상태별로 정리했다. [가구 장식 비교표](room-furniture.md#furniture-customization) · [검증 근거](sources.md#ornament-layout-source)

## 2026-12-03 · 가구 장식 단서와 버튼 배치 공개

프로젝트 담당자가 테스트판 347에서 검토한 장식 배치를 공개판에 적용하도록 요청했다. 강화 버튼 옆 연필을 장식 조건 아래의 이름 있는 보조 버튼으로 옮겼다. 공개판은 Lv.2부터 미리보기와 제작을 제공하며 테스트판 347은 Lv.10에서 제작한다. [디자인 가이드](design/components.md#ornament-controls) · [검증 근거](sources.md#ornament-layout-source)

## 2026-12-03 · 섹션 모션 공개

게임 빌드 **1.13.81-a71c6bdf**를 공개하고 모션 가이드에 최종 적용 범위를 반영했다. [공개 배포와 검증](save-release.md#public-section-motion)

## 2026-12-03 · 화면과 필터에 순차 등장 확대

비공개 테스트판의 메인 메뉴, 탭, 필터 결과에 팝업과 같은 시간표를 적용했다. 같은 화면의 데이터 갱신에서는 재생을 생략한다. [디자인 가이드](design/motion.md#popup-section-motion) · [검증 범위](sources.md#main-section-motion-source)

## 2026-12-03 · 팝업 섹션의 순차 등장 기준 정리

프로젝트 담당자의 요청으로 등장 시간·곡선, 시작 간격, 최대 지연, 불투명도와 이동 거리를 역할 토큰으로 정리했다. 테스트판의 기본 시간표와 동작 줄이기 기준을 디자인 가이드에 기록했다. [팝업 섹션 모션](design/motion.md#popup-section-motion) · [원본과 검증 범위](sources.md#popup-section-motion-source)

## 2026-12-03 · 공개 게임의 코드·에셋 재사용 조건 반영

공개 게임의 라이선스에 맞춰 자체 제작물의 사전 허락 조건과 Material Shapes를 참고한 범위를 정리했다. [게임 라이선스 안내](design/art-icons.md#game-licenses) · [게임 배포 기록](https://github.com/crazyjamy/dustgame/actions/runs/47009100691)

## 2026-12-03 · 가구 장식 도안 그림 보관

게임 저장소에 커밋되지 않고 남아 있던 가구 장식 전후 비교 그림 2개를 위키 원본 폴더로 옮기고 출처에 연결했다. [자료 목록](sources.md) · [방과 가구](room-furniture.md#furniture-customization)

## 2026-12-03 · 솔라·유로파 이야기 공개판 반영

담당자의 공개 요청으로 테스트판의 두 첫 성장 이야기와 관측 노트를 반영하고 편지·엽서가 다음 장으로 이어지도록 수정했다. 공개판 자동 테스트 38개, 두 캐릭터의 합치기·Lv.2~3 열람·저장 복원 후 재열람을 검증했다. 공개 주소의 원고 모듈 네 개가 배포 원본과 일치했다. [성장 이야기](dust-growth.md) · [공개 게임](https://crazyjamy.github.io/dustgame/)

## 2026-12-03 · 유로파 첫 성장 이야기 (테스트판)

담당자의 요청으로 유로파 Lv.2의 본문·관측 노트를 두 언어로 수정하고 테스트판에 배포했다. [성장 이야기](dust-growth.md) · [테스트판](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-12-03 · 솔라 Lv.2 편지와 분자운 (테스트판)

담당자의 시범 적용 요청으로 솔라의 첫 편지와 루미 노트를 한국어·영어로 수정했다. 첫 합치기와 재열람을 검증했다. [성장 이야기 적용 기준](dust-growth.md) · [테스트판](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-12-02 · 탭 아래 스크롤 여백 공개 반영

프로젝트 담당자의 요청으로 탭과 콘텐츠 사이의 기본 여백을 16px로 통일했다. 나리·루미 수첩에서는 시작 여백도 본문과 함께 스크롤한다. [탭 콘텐츠 여백](design/tokens.md#tab-content-spacing) · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/14fd799e58721e375fa6a146d126d72ef30b9b1c)

## 2026-12-02 · 별자리 이야기와 나리 화면의 공통 노트 스타일

오리온자리 1일편 〈나란한 단추〉를 테스트판에서 확인한 뒤 담당자의 공개 승인에 따라 [게임 소스](https://github.com/crazyjamy/dustgame/commit/4f3eebca2a8a7e391f5d0048c7f6fd02aac5210f)에 반영했다. 노트가 들어간 팝업의 바탕과 카드 명도를 [디자인 가이드의 공통 노트 카드 스타일](design/tokens.md#lumi-note-spacing)에 기록했다.

## 2026-12-02 · 조작별 호버 공개 반영 점검

오늘 변경 기록을 공개 소스와 대조해 상단 재화 버튼, 하단 메뉴, 엽서 종류 선택기와 탐험 수첩 탭의 호버 보정을 [공개 게임](https://github.com/crazyjamy/dustgame/commit/3227be57f86dc6e131d9a4849ecf7b6fc5391bf1)에 반영했다. 달력 선택일과 비활성 항목도 구분한다. 공개판 테스트 38개 통과. [호버 가이드](design/tokens.md#hover-radius) · [엽서 예시](../docs/design-examples/index.html#postcards)

## 2026-12-02 · 나리와 루미의 노트 카드 공개

공개 배포 요청에 따라 노트 카드와 목록 호버 여백을 [게임에 반영했다](https://github.com/crazyjamy/dustgame/commit/6845f9a04a72729db8883ee0463c3ee9c264f85e). 공개판 테스트 38개 통과. [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/46856553455) 후 공개 URL의 변경 파일 10개가 배포 소스와 일치하는지 확인했다. [노트 카드 기준](design/tokens.md#lumi-note-spacing)

## 2026-12-02 · 디자인 가이드에 엽서 두 종류 예시 추가

프로젝트 담당자의 요청에 따라 솔라의 위성 온실 편지와 카시오페이아자리 완성 편지를 게임 원고로 구성한 [시각 예시](../docs/design-examples/index.html#postcards)를 추가했다. 모험 엽서의 도착 시각, 별자리 표지, 공통 발신자 표시와 하단 색상 줄을 비교할 수 있다.

## 2026-12-02 · 나리와 루미의 독립 노트 카드 (테스트판)

작성자별로 노트를 별도 카드로 묶어 달라는 요청을 반영했다. 나리 → 오늘에서 두 노트의 단색 배경, 16px 여백과 모서리, 카드 사이 8px를 확인했다. 자동 테스트 198개 통과. 테스트판 소스 `0e27896c`. [노트 카드 기준](design/tokens.md#lumi-note-spacing)

## 2026-12-02 · 루미와 나리 노트를 정적인 읽기 면으로 변경 (테스트판)

두 노트에서 카드 반사광, 터치 광택과 첫 열람 시 문장을 지나가는 그라데이션을 제거했다. 나리 → 오늘에서 두 노트의 본문과 루미의 출처 링크에 포인터를 올려 장식 레이어와 글자 그라데이션이 생기지 않는 것을 확인했다. 월간 별자리 첫 열람·재열람을 포함해 게임 테스트 198개 통과. 테스트판 소스 `f73bfa04`. [노트 표시 기준](design/tokens.md#lumi-note-spacing)

## 2026-12-02 · 루미 관측 노트의 마우스 호버 반짝임 제거 (테스트판)

관측 노트의 마우스 진입과 이동에 반응하던 반사광을 제거했다. 나리 → 오늘 → 루미의 관측 노트에서 포인터를 본문 두 곳에 올려 반사광이 켜지지 않는 것을 확인했다. 터치 후 손을 떼면 효과가 종료되는 동작을 포함해 게임 테스트 199개를 통과했다. 테스트판 소스 `132fbc3b`. [관측 노트 디자인 가이드](design/tokens.md#lumi-note-spacing)

## 2026-12-02 · 오늘 밤 별자리 위젯 공개와 위젯 디자인·정책 정리

프로젝트 담당자의 최종 승인에 따라 iOS ‘오늘 밤 별자리’ 위젯을 게임 저장소 `main`(`d7db51e`)에 공개했다. 위젯 정책(역할, 표시 범위, 넘기는 데이터, 갱신, 누르면 이동, 지원 범위, 바꿀 때)을 [앱 위젯](widget-ideas.md#widget-policy)에, 크기별 구성과 글자·색·그림·문구 기준을 [화면별 기준](design/screens.md#tonight-widget)에 정리했다. 문서 이름을 ‘앱 위젯 아이디어’에서 ‘앱 위젯’으로 바꾸고 처음 제안은 검토 기록으로 남겼다. [공개 기록](save-release.md#tonight-widget-release) · [승인 원문](../raw/2026-12-02-widget-ideas/approval.md)

## 2026-12-02 · 가구 장식 23종 공개 배포

공개 빌드 `1.13.81-ccea4f28`에 Lv.2 꾸미기, 연필 버튼, 낮춘 장식 명도를 반영했다. [방과 가구](room-furniture.md#furniture-customization) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/46841118121)

## 2026-12-02 · 오늘 밤 별자리 iOS 위젯 로컬 구현

프로젝트 담당자의 요청으로 위젯 후보 중 ‘오늘 밤 별자리’를 게임 저장소 로컬 브랜치 `feature/ios-tonight-widget`에 만들었다. 게임의 오늘 밤 카드와 같은 별자리·별빛·월간 이야기 회차를 보여 준다. 자동 테스트 37개 통과, 시뮬레이터 빌드와 앱 그룹 저장을 확인했다. 홈 화면 추가와 눌러서 이동은 미확인이다. 커밋·공개하지 않았다. [위젯 구현 기록](widget-ideas.md#tonight-widget-build)

## 2026-12-02 · 앱 위젯 아이디어 문서

프로젝트 담당자의 요청에 따라 홈 화면·잠금 화면 위젯 후보 다섯 가지(오늘 밤 별자리, 루미의 귀환 소식, 나의 별, 골드 저금통, 생활 수첩 한 장)와 우선순위, 디자인 기준, 구현 흐름, 결정이 필요한 것을 정리했다. 모두 제안 · 검토 중이며 게임 저장소는 수정하지 않았다. [앱 위젯 아이디어](widget-ideas.md) · [요청 원문](../raw/2026-12-02-widget-ideas/request.md)

## 2026-12-02 · 가구 강화 후 꾸미기 기획

모든 가구에 꾸미기를 도입해 달라는 요청을 반영하고, 테스트판 312에 Lv.2 해금과 가구별 장식 23종을 적용했다. [가구 꾸미기](room-furniture.md#furniture-customization)

## 2026-12-02 · 루미의 관측 노트 카드 모서리 (테스트판)

나리의 ‘오늘’ 탭에서 평평한 행의 스타일이 루미 카드에도 적용되어 바깥 반경이 0px였다. 루미 카드에 공통 콘텐츠 카드 반경 16px이 적용되도록 수정했다. 게임에서 기본 상태, 포인터로 반사광을 켠 상태, 출처 링크에 키보드 포커스가 있는 상태를 확인했다. 세 상태 모두 카드 16px, 반사광과 링크 12px였다. 게임 테스트 198개 통과. 테스트판 소스 `d7b4a3b6`. [관측 노트 여백과 모서리](design/tokens.md#lumi-note-spacing)

## 2026-12-02 · 루미의 관측 노트 호버 여백 (테스트판)

프로젝트 담당자의 요청으로 루미의 관측 노트에도 [공통 목록 여백](design/tokens.md#lumi-note-spacing)을 적용했다. 본문과 출처 문구는 같은 정렬선을 사용하고, 반사광과 출처 링크의 좌우 여백은 8px, 모서리는 12px이다. 나리 → 오늘 → 루미의 관측 노트에서 360px·519px로 여백과 링크 높이 44px를 확인했다. 링크의 왼쪽 가장자리를 눌러 NASA 자료가 새 탭에서 열리는 것과 키보드 포커스를 확인했다. 최종 소스 `0eaf6b4d`에서 게임 테스트 198개 통과.

## 2026-12-02 · 목록 버튼의 호버·클릭 여백 (테스트판)

설정에서 호버 배경이 아이콘에 닿아 보인다는 요청에 따라 그룹 양옆의 빈 여백을 16px에서 8px로 줄였다. 아이콘과 텍스트는 기존 정렬선에 두고 버튼 면을 양옆으로 8px씩 넓혔다. 설정 바로가기 두 행과 나리의 별 단서 탭의 테마 행이 같은 토큰을 쓴다. 360px·519px에서 설정 행의 바깥 여백과 아이콘 안쪽 여백이 각각 8px, 높이 44px, 반경 12px임을 확인했다. 넓어진 가장자리에서 첫날 안내가 열렸고, 나리의 ‘작은 이웃들’ 행에서 테마 수집으로 이동했다. 게임 테스트 198개 통과. 테스트판 소스 `44013950`. [목록 버튼 여백 기준](design/tokens.md#action-list-spacing)

## 2026-12-02 · 컴포넌트 예시를 위키 안으로

프로젝트 담당자의 요청에 따라 별도 화면이던 [상태별 시각 예시](../docs/design-examples/index.html)를 웹 위키의 왼쪽 목차·‘이 페이지’ 목차가 있는 [컴포넌트 예시](../docs/design-examples/index.html) 페이지로 열리게 했다. 예시 부품은 원본과 같은 게임 CSS와 스크립트를 쓰며, 예시마다 목록 그룹 면 하나에 담았다. 위키 문서의 예시 링크(`#hierarchy`, `#action-reward`, `#furniture-art` 등)는 새 페이지의 같은 구역으로 이어진다. 원본 파일은 그대로 두고 빌드에서 만든다. 링크 검사 문제 0건. [위키 빌드 스크립트](../scripts/build-wiki.py)

## 2026-12-02 · 설정 바로가기 버튼 호버 모서리 보정 (테스트판)

‘게임 새로고침’ 주석에서 확인한 평평한 목록 행 스타일을 보정했다. 설정 그룹 속 ‘게임 새로고침’과 ‘처음 안내 다시 보기’에 동일한 [버튼 반경 12px](design/tokens.md#hover-radius)을 적용했다. 519×725 화면에서 두 버튼의 기본 상태와 실제 포인터 호버 상태 모두 네 모서리 12px를 확인했다. 새로고침은 은하계로 돌아왔고 안내 버튼은 첫날 안내를 열었다. 테스트 198개 통과, 테스트판 소스 `55a1d46c`.

## 2026-12-02 · 웹 위키 화면 정돈

프로젝트 담당자의 요청에 따라 웹 위키의 표시 방식을 정돈했다. 문서 본문은 바꾸지 않았다. 제목 앞의 날짜는 제목 위 보조 정보 줄(12px)로 나누고, ‘이 페이지’ 목차는 같은 날짜의 항목을 날짜 하나 아래에 묶는다. 넓은 화면에서는 왼쪽 목차에 문서 목록만 두고 구역 목록은 오른쪽에만 둔다. 첫 화면 위쪽의 링크 모음은 작은 칩 목록으로, 머리글 바탕과 구분선은 화면 끝까지 이어지게 했다. 표는 목록 그룹 면 안에서 폭을 꽉 채워, 열이 적은 표에서도 행 구분선이 면 끝까지 이어진다. 넓은 표는 면 안에서 가로로 넘긴다. 링크 검사 문제 0건. [위키 빌드 스크립트](../scripts/build-wiki.py) · [위키 스타일](../docs/wiki.css)

## 2026-12-02 · 호버 배경과 모서리 테스트판 반영

프로젝트 담당자의 요청에 따라 [역할별 호버 모서리](design/tokens.md#hover-radius)를 정리했다. 상단 조작·하단 메뉴·엽서 종류 탭은 각 버튼 면에 호버 배경을 표시한다. 탐험 수첩의 밑줄 탭은 글자와 아래 선을 강조한다. 달력 선택일과 완료된 테마의 표현도 유지한다. 테스트판 소스 `ffc54212`, 자동 테스트 198개 통과. 브라우저에서 골드 버튼과 하단 메뉴의 실제 호버 배경 및 12px·999px 반경, 상점 밑줄 탭 0px, 엽서 종류 탭 7px, 별 도감 카드 16px를 확인했다. 공개 게임에는 이전 버전이 배포되어 있다.

## 2026-12-02 · 행동별 모션 토큰 공개 게임 배포

프로젝트 담당자의 공개 반영 요청으로 테스트판 `39d959e7`의 행동별 모션을 공개 게임에 적용했다. 버튼·탭·모달, 별 쓰다듬기, 엽서 잔광, 골드·반짝이 획득, 배치 조작, 직접 탐사 연출이 [행동별 모션 표](design/motion.md#interaction-motion)를 따른다. 공개판 전용 엽서 모듈과 iOS 포커스 처리를 유지했다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/b58053744e06e706d7610ac1a77bb2b42d31f7fe)

공개 저장소 테스트 33개 통과. 공개 URL에서 변경된 웹 파일 13개 모두를 커밋과 대조했다. 기존 솔라 저장에서 생활 수첩의 250ms 진입과 Esc 닫기, 배치 → 별 숨기기·다시 표시, 상점 탭 클릭 및 방향키 이동을 확인했다. ‘움직임 줄이기’를 켜면 스위치 전환은 0초, 안내 스크롤은 즉시 이동이었다. 별도로 실행한 테스트판 검사 175개 중 171개가 통과했다. 개발용 월간 미리보기, 탐험 달력, 과거 저장 샘플, 스툴 발받침의 4개 실패는 배포 전 공개 소스에서도 동일했다. 모바일 실기기 검증은 남아 있다.

## 2026-12-02 · 웹 위키 화면을 디자인 가이드 위계에 맞춤

프로젝트 담당자의 요청에 따라 웹 위키의 스타일(`docs/wiki.css`)을 게임 디자인 가이드의 기준으로 다시 정리했다. 문서 제목 20–24px, 구역 제목 18px, 항목 제목 16px, 읽는 본문 16px(`#D0D8E0`), 표와 안내 14px, 보조 정보 12px를 쓴다. 간격은 4·8·12·16·24px, 면은 화면 `#101216` → 본문 패널 `#161A1F` → 표·안내 면 `#1F242A` → 선택 행 `#252A30` 순으로 밝힌다. 모서리는 역할별 기준(안내 면 10, 버튼 12, 카드·표 16px)을 따른다. 반투명 배경과 카드 중첩을 없애 본문을 불투명한 읽기 면에 두었다. [글자 위계](design/type-spacing.md#hierarchy) · [목록 그룹과 면의 밝기](design/color.md#grouped-list-surfaces) · [역할별 모서리](design/tokens.md#radius-roles)

원격에 올라온 모서리 토큰·행동별 모션 기록(`49ef94f`까지)은 나뉜 문서에 옮겼다. 역할별 모서리 기준은 [기초 토큰](design/tokens.md#radius-roles), 컴포넌트와 행동별 모션은 [모션과 접근성](design/motion.md#interaction-motion)에 있다.

## 2026-12-02 · 문서 정보 블록과 자동 목차

프로젝트 담당자의 요청에 따라 위키 문서 21개 맨 위에 분류·순서·메뉴 정보 블록을 넣었다. 웹 위키의 왼쪽 목차는 이 블록으로 만들어지며, 블록이 없는 문서는 빌드할 때 알린다. 문서 구조와 작성 규칙을 [위키 관리 규칙](../AGENTS.md#문서-구조와-웹-위키)에 추가했다. 본문은 바꾸지 않았다. 링크 검사 문제 0건.

## 2026-12-02 · 디자인 가이드를 주제별 문서로 분리

프로젝트 담당자의 요청에 따라 744줄 단일 문서였던 `wiki/design-guide.md`를 `wiki/design/`의 주제별 문서 9개와 개요로 나눴다. 기초 토큰·색상과 명도·글자와 여백·모션과 접근성·원화와 아이콘, 화면 원칙과 문구·컴포넌트와 패턴·화면별 기준, 디자인 변경 기록이다. 본문 문장은 바꾸지 않았고, 원문의 모든 줄이 새 문서에 있는지 대조했다. 다른 문서의 디자인 가이드 링크는 새 위치로 바꿨고, 웹 위키의 예전 주소 `wiki/design-guide.html#…`는 해당 문서로 넘어간다. 웹 빌드에서 상대 링크와 앵커를 검사해 문제 0건을 확인했다. [디자인 가이드](design/index.md) · [분리 전 문서](https://github.com/crazyjamy/lmmwiki/blob/2a1820a/wiki/design-guide.md)

## 2026-12-02 · 테스트판 행동별 모션 누락 점검

전체 행동 연결 요청에 따라 JavaScript에 남아 있던 쓰다듬기·툴팁·토스트·엽서 잔광 시간과 직접 탐사 캔버스 연출을 [행동별 모션 가이드](design/motion.md#interaction-motion)에 연결했다. 나리 방향키 조작은 다른 탭과 같은 선택 경로를 사용한다. 길게 누르는 표시와 드래그 시작은 같은 시간을 읽는다. 배치·별 숨기기·달력 선택과 스크롤의 동작 줄이기도 보완했다. 테스트판 소스 `39d959e7`, 자동 테스트 197개 통과.

기존 저장을 연 브라우저에서 배치 모드 → 별 숨기기·다시 표시, 나리 ‘오늘’ → 방향키로 ‘별 단서’, 유로파 쓰다듬기 → 두 번째 손길을 확인했다. 루미의 직접 탐사에서 화물 상자를 밀어 숨은 길을 발견하고 포근 재료 한 개를 가지고 귀환했다. 설정에서 움직임 줄이기를 켜면 스위치 전환은 0초, 안내 스크롤은 즉시 이동으로 바뀌었다. 엽서 터치 후 잔광은 타이머 회귀 검사로 확인했다. 모바일 실기기 확인과 GitHub Pages 공개 배포는 대기 중이다.


## 2026-12-02 · 테스트판 인터랙션별 모션 적용

프로젝트 담당자의 참조 사이트와 컴포넌트별 연결 요청을 기준으로 [행동별 모션 표](design/motion.md#interaction-motion)를 추가했다. 버튼·별·드래그·탭·필터·폼·모달·요약 팝업·토스트에 역할별 토큰을 연결했다. 테스트 소스 `14ff1e0d`, 자동 테스트 194개 통과. Chrome에서 생활 수첩 닫기, 설정 모달 진입 250ms 및 Esc 닫기, 상점 탭 클릭·왼쪽 방향키 선택과 포커스, 움직임 줄이기 활성 상태에서 모달 재진입 시 애니메이션 생략을 확인했다. 모바일 실기기 검증은 대기 중이다.

## 2026-12-02 · 테스트판 모션 토큰 연결 확대

프로젝트 담당자의 조정 요청에 따라 별 반응·보상·배경·하단 메뉴의 시간을 토큰으로 연결했다. 소스 `a66074a6`. CSS 모션 선언 158개의 토큰을 실제 값으로 풀어 변경 전후가 일치하는지 비교했다. 자동 테스트 192개 통과. 브라우저에서 유로파 골드 117 수령 후 70 → 187 표시와 보관함 진입을 확인했다. [모션 가이드](design/motion.md#motion-tokens)

## 2026-12-02 · 역할별 모서리 공개 반영

프로젝트 담당자의 공개 승인으로 테스트판의 모서리 기준을 최신 공개 게임에 적용했다. 공개판의 달력 날짜 버튼·입력 필드·표시점도 각 역할의 토큰을 사용한다. 공개 저장소 테스트 27개가 통과했으며, 배포 후 공개 주소의 HTML·버전 파일·변경 CSS 5개가 릴리스와 일치함을 확인했다. [디자인 가이드](design/tokens.md#radius-roles) · [게임 커밋](https://github.com/crazyjamy/dustgame/commit/cfbbe429a5fe1318a3fb1d527966951b66789614) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/46797640781)

## 2026-12-02 · 게임 모서리 토큰 통일 (테스트판)

프로젝트 담당자의 전체 적용 요청에 따라 화면별로 직접 지정하던 반경을 [역할별 모서리 기준](design/tokens.md#radius-roles)에 연결했다. 테스트 소스 `806b67ab`. 생활 수첩 → 은하계 → 작은 상점 → 조합 재료 경로를 확인했다. CSS의 직접 지정·미정의 토큰을 검사하는 회귀 테스트를 포함해 191개가 통과했다.

## 2026-12-02 · 공개 게임 목록 명도와 카드 중첩 정리

프로젝트 담당자의 공개 반영 요청에 따라 테스트판에서 확인한 목록 구조를 게임에 옮겼다. 상점 재료는 한 바탕의 구매 행으로 표시하고, 보관함의 설치물은 설치 중·보관 중으로 나눠 수량을 표시한다. 도감의 독립 카드 격자는 투명한 바탕을 사용한다. 나리·생활 수첩·설정에도 같은 목록 기준을 적용하고 생활 수첩의 수령 가능한 반짝이를 맨 위에 모았다. 공개 소스의 자동 테스트 26개 통과. [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/482770b1f7b3d499f2bec19b111685c4f480352d) · [디자인 가이드](design/color.md#grouped-list-surfaces)

## 2026-12-02 · 테스트판 카드 중첩 제거

프로젝트 담당자의 피드백을 반영해 상점·보관함·도감의 독립 카드를 감싸던 바깥 면을 제거했다. 설치 상태별 제목과 수량은 유지한다. 조합·탐험 재료 목록은 한 면 안에 투명한 구매 행을 둔다. 브라우저에서 상점 꾸미기, 보유 설치물, 별 도감, 조합 기록·엽서 목록의 컨테이너가 투명하고 안쪽 여백이 0px임을 확인했다. 자동 테스트 190개 통과. [목록 가이드](design/color.md#grouped-list-surfaces)

## 2026-12-02 · 테스트판 상점·보관함의 카드 묶음 보완

상점 본문에 남았던 개별 재료 카드와 보관함 목록을 점검했다. 재료 구매 행, 보유 별 목록, 설치 상태별 보유 설치물, 도감의 발견 상태와 목록 면을 정리했다. 테스트판에서 조합·탐험 재료 탭 전환, 설치물 회수와 재설치, 도감의 발견·미발견 구분을 확인했다. 모바일 폭 360px·390px에서 조합 재료와 보유 설치물 가로 넘침 0px. 자동 테스트 190개 통과. [디자인 가이드](design/color.md#grouped-list-surfaces)

## 2026-12-02 · 비공개 테스트판에 목록 묶음 적용

테스트 소스 `acb20f56`에 나리·생활 수첩·설치물 퀘스트·성장과 탐사 기록 등의 그룹 면을 적용했다. 생활 수첩에서 반짝이 한 개 수령과 수령 구역 정리를 확인했고, 새로고침 후 보유 수량이 유지됐다. 나리 오늘의 세 구역은 안쪽 16px와 구역 간 24px로 확인했다. 자동 검사 190개 통과. [가이드](design/color.md#grouped-list-surfaces)

## 2026-12-02 · 목록 묶음과 명도 적용 범위 검토

프로젝트 담당자의 요청에 따라 공개 소스의 목록 바탕과 완료 상태 스타일을 점검했다. 나리 오늘·생활 수첩을 첫 비교 화면으로 제안하고, 토큰 후보와 읽기·엽서·수집 격자의 예외를 기록했다. 이번 변경은 위키의 검토안이다. [디자인 가이드](design/color.md#grouped-list-surfaces)

## 2026-12-01 · 노트와 보유 별 선택 필드 공개 반영

테스트판 최종 승인에 따라 관측 노트의 중립 바탕과 마우스·터치 위치 반사광, 나리 오늘의 보상·목표·부탁 순서, 이야기 표지의 하단 색선 제거, 별 상세의 공통 선택 필드를 공개 게임에 적용했다. 공개 저장소 자동 테스트 26개 통과. [디자인 가이드](design/color.md#card-brightness) · [게임 변경](https://github.com/crazyjamy/dustgame/commit/0508129ebd448c706c49c5188d7ef81d1ea8704b)

## 2026-12-01 · 카드별 명도 가이드와 테스트판 노트 개선

이야기보다 보조 노트가 먼저 눈에 들어온다는 화면 피드백을 근거로 이야기·임무·보상·수집·상점 카드의 강조 범위를 기존 색상 기준과 함께 정리했다. 테스트판의 이야기 아래 노트는 어두운 중립 면과 작성자 점, 나리 ‘오늘’의 두 노트는 캐릭터색 바탕을 사용한다. 가독성 측정 범위와 실기기 미검증 항목을 구분했다. [카드별 명도와 강조 범위](design/color.md#card-brightness)

## 2026-12-01 · 성장 이야기 하단 구분선 제거 공개

공개 빌드 `1.13.81-acfa6f8e`에서 ‘함께 남긴 후일담’ 위의 회색 선을 제거했다. 공개 주소에서 빌드 번호와 후일담 상단 테두리 0 설정을 확인했다. 접기·펼치기 플레이 검증은 아래 테스트판 289 기록에 남겼다. [게임 수정](https://github.com/crazyjamy/dustgame/commit/059a335b4892389b8a80ebb2b54f8daeac4bdc48)

## 2026-12-01 · 성장 이야기 하단 구분선 제거 (비공개 테스트판)

솔라의 첫 이야기 화면 캡처를 기준으로 ‘함께 남긴 후일담’ 위의 회색 선을 제거했다. 테스트판 289 (`25e11493`)과 동일한 빌드에서 솔라 두 마리 합치기 → Lv.2 → 첫 이야기 읽기 → 후일담 펼치기를 확인했다. 접고 펼친 상태 모두 상단 테두리 폭은 0px였다. 자동 검사 190개 통과. iPhone 실기기 확인은 미실시. [디자인 가이드](design/principles.md#story-notes)

## 2026-12-01 · 공통 모션 토큰 실게임 배포

공개 빌드 **1.13.81-79f21877**에서 버튼, 하단 메뉴, 아이콘, 엽서와 이야기 연출이 공통 시간·곡선을 참조한다. 모험·별자리 엽서의 광택은 1.25초, 조작 아이콘은 420ms다. 공개 주소에서 터치·키보드·동작 줄이기를 확인했다. [디자인 기준](design/motion.md#motion-tokens) · [검증 기록](sources.md#motion-tokens)

## 2026-12-01 · 디자인 가이드에 모션 토큰 추가

버튼, 도감 아이콘, 모험·별자리 엽서와 이야기 본문이 참조하는 시간과 곡선을 정리했다. 새 컴포넌트에 쓸 Material 3 단계와 게임 고유의 연출 시간을 문서화했다. 비공개 테스트판 `9649aaf1`에서 기존 재생 시간, 모바일 터치와 동작 줄이기를 확인했다. [모션 토큰 선택 기준](design/motion.md#motion-tokens) · [검증 기록과 원본](sources.md#motion-tokens)

## 2026-12-01 · 엽서와 아이콘 터치 반응 공개

공개 빌드 **1.13.81-4a17d0e8**. 엽서 터치의 시작·해제·취소, 동작 줄이기, 아이콘 재생과 첫 탭 이동을 브라우저 에뮬레이션에서 확인했다. 자동 검사 26개 통과. 같은 소스를 iOS 앱에 동기화하고 iPhone 18 Pro 시뮬레이터 실행과 Release 아카이브 생성을 확인했다. App Store Connect 업로드는 Xcode 계정 접근 권한 부족으로 중단됐다. [공개 배포 기록](https://github.com/crazyjamy/dustgame/actions/runs/46604782026)

## 2026-12-01 · 도감 엽서와 별 고유색 카드 공개

모험·별자리 선택기, 장소 선택, 미수집 스위치, 완성 엽서 모아보기, 별 고유색 줄과 약한 반사광을 적용했다. 공개판의 엽서 제목, 별 소개, 항로 단서와 월간 진행 기록을 이어 쓴다. 공개 코드 자동 검사 26개 통과. 모바일 에뮬레이션에서 320px·615px 화면, 종류 전환, 모험과 월간 엽서 상세 열람 및 복귀, 필터 값 유지를 확인했다. [디자인 기준](design/screens.md#collection-postcard-tabs) · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/5e9dced4b663a685ee858e0fe2f19c16820b9e78)

## 2026-12-01 · 엽서 선택기와 필터 배치 (비공개 테스트판)

테스트 소스 `3a2ff650`에서 종류 선택기와 필터를 목록 폭에 맞췄다. 615px·320px 에뮬레이션에서 배치를 확인했다. 자동 검사 190개 통과. [디자인 가이드](design/screens.md#collection-postcard-tabs)

## 2026-12-01 · 엽서 장소 선택과 미수집 스위치

비공개 테스트 소스 `54cc0659`에 공통 선택 입력과 설정 스위치를 적용했다. 320px 화면에서 미수집 표시 전환, 장소 변경 후 결과, 종류 전환 뒤 선택 유지를 확인했다. 자동 검사 190개 통과. [디자인 기준](design/screens.md#collection-postcard-tabs)

## 2026-12-01 · 도감 엽서 탐색 단순화 (비공개 테스트판)

테스트 소스 `365998dc`를 배포했다. 도감의 엽서 메뉴 안에서 모험과 별자리를 한 줄로 선택한다. 모험의 필터를 접어 목록 공간을 확보했다. 320px 터치 화면에서 종류 전환, 닫은 뒤 복귀, 필터 적용 수를 확인했다. 키보드 방향키로 돌아와도 장소 선택을 유지한다. 자동 검사 190개 통과. [디자인 기준](design/screens.md#collection-postcard-tabs)

## 2026-12-01 · 별자리 엽서를 도감으로 이동 (비공개 테스트판)

테스트판 `57c27c48`에서 보관함 앨범을 제거하고 모험 엽서 안에 별자리 엽서 탭을 추가했다. 320px에서 터치로 두 종류 열람과 복귀, 미완성 제외, 빈 목록을 확인했다. 키보드 화살표로 탭을 바꿔도 장소 필터가 유지됐다. 자동 검사 190개 통과. [디자인 기준](design/screens.md#collection-postcard-tabs)

## 2026-12-01 · 보관함 엽서 앨범 (비공개 테스트판)

프로젝트 담당자의 요청으로 테스트 소스 `afb1a239`를 비공개 테스트 게임에 배포했다. 320px 모바일 터치 에뮬레이션에서 일반 보관함의 두 종류 엽서 열기와 복귀, 미완성 제외, 이전 기록 발신자 표시, 새로고침 후 보관, 빈 앨범 안내를 확인했다. DEV에서는 월간 엽서 미리보기를 열었다. 자동 검사 190개 통과. 실기기 확인은 미진행. [디자인 가이드](design/screens.md#storage-postcard-album) · [자료 목록](sources.md#storage-postcards)

## 2026-12-01 · 진행 목록과 루미 발견 카드 공개 (1.13.81-b32703e2)

테스트판 276의 루미 발견 카드 구성·단서 반짝임과 완료 카드 분리를 공개 게임에 반영했다. 나리의 별 부탁·설치물·관련 테마, 테마 도감, 은하계 성장 지도에도 적용한다. 공개 소스 테스트 26개와 루미의 제작·발견 상태 조합 64개를 검증했고 GitHub Pages 배포에 성공했다. [배포 기록](https://github.com/crazyjamy/dustgame/actions/runs/46590537187)

## 2026-12-01 · 진행 목록의 완료 카드 분리 (테스트판 276)

테스트판 276 (4f9160e0)에 완료 카드 분리를 적용했다. 나리의 별 부탁·설치물 퀘스트, 루미의 발견 장소, 별 단서의 관련 테마·도감 테마 목록, 은하계 성장 지도의 레벨 구간에 완료 묶음과 건수를 표시한다. 받을 보상과 남은 발견은 진행 중에 두며, 완료한 테마·성장 구간에서도 장식 배치와 다시 읽기를 사용할 수 있다. 테스트 소스로 나리의 오늘·은하계 성장·별 단서·설치물 탭을 열고 보유 1/20 상태에서 완료 1 표시를 확인했다. 기존 자동 테스트 188개 통과. [공통 기준](design/components.md#completed-cards)

## 2026-12-01 · 완료 카드 분리 공통 정책

프로젝트 담당자의 요청으로 루미 발견 카드의 정렬 기준을 진행 상태 목록의 공통 정책으로 확정했다. [디자인 가이드](design/components.md#completed-cards)

## 2026-12-01 · 발견 완료 장소 정렬 (테스트판)

프로젝트 담당자의 발견 카드 화면 코멘트를 반영했다. 가구 제작과 해당 장소의 발견을 모두 마친 카드는 진행 중 카드 뒤에 원래 장소 순으로 모은다. 완료 카드는 읽을 수 있는 비활성 색상과 무채색 가구 그림을 쓰고 행동 버튼을 표시하지 않는다. 제작 후에도 발견이 남은 장소는 진행 중에 둔다.

## 2026-12-01 · 루미 발견 카드 시각 위계 (테스트판)

발견 탭에서 장소와 가구 도안의 위계를 구분했다. 풀잎별·물방울별·달빛별 카드의 제목, 도안 단서와 재료, 남은 발견 및 조건을 수첩에서 확인했다. 테스트판 273 · 소스 8f054def · 자동 테스트 188개 통과. [디자인 가이드](design/screens.md#nari-lumi-tabs)

## 2026-12-01 · iOS 앱에 1.13.81-5bcf25d8 반영

프로젝트 담당자의 iOS 테스트 요청으로 공개 웹 빌드를 iOS 앱에 동기화하고 iPhone 18 Pro 시뮬레이터에서 빌드·실행했다. 첫 화면 표시를 확인했고 세부 조작은 미확인. 게임 저장소 커밋 없음. [상세](save-release.md#ios-5bcf25d8)

## 2026-12-01 · 링크 공유 미리보기 공개

프로젝트 담당자의 공개 요청으로 공유 미리보기 태그와 이미지를 게임 `main`에 커밋해 **1.13.81-5bcf25d8**로 배포했다. 자동 테스트 26개 통과, 공개 주소의 버전 파일과 공유 이미지가 저장소와 일치했다. 실제 메신저 미리보기는 미확인. [배포 기록](save-release.md#share-preview)

## 2026-12-01 · 복사 방지 기록과 최신 공개 빌드 확인

프로젝트 담당자의 반영 요청에 따라 위키에 빠져 있던 게임 커밋 `f72b469`(글자·이미지 복사 방지, 별명 입력칸 예외)를 코드 기준으로 기록했다. 공개 주소의 버전 파일이 **1.13.81-549dfa07**인 것도 확인했다. 실제 플레이로 복사 방지를 검증하지는 않았다. [복사 방지](design/principles.md#copy-guard) · [공개 빌드 확인](save-release.md#public-549dfa07)

## 2026-12-01 · 루미 수첩과 나리 임무 공개 반영

프로젝트 담당자의 최종 반영 요청에 따라 테스트 소스 `5b38a5f9`의 수첩 3탭, 직접 탐사 준비·귀환 기록, 나리 4탭과 통합 보상 배지, 탭 전환 시 반짝임 재시작 수정을 공개 게임에 통합했다. 공개 소스로 나리의 네 탭을 왕복하고 루미의 발견 카드, 별자리 달력, 직접 탐사 준비와 귀환 기록을 열었다. 공개 게임 자동 테스트 26개 통과. iPhone 실기기 확인은 미진행. [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/549dfa07486d912c70d301c12c1ae09fb104f082) · [탐험 정책](currency-adventure.md#lumi-notebook) · [디자인 가이드](design/screens.md#nari-lumi-tabs)

## 2026-12-01 · 나리의 오늘과 홈 보상 배지 (테스트판)

프로젝트 담당자가 승인한 4탭 개편을 테스트판 `8dcf7a5f`에 반영했다. 홈과 오늘에서 설치물·은하계 챕터·별 부탁 보상을 함께 집계한다. 준비된 저장으로 설치물과 챕터 수령, 별 부탁 완료와 반짝이 수령, 재접속 후 수령 상태 보존, 마지막 수령 후 배지 해제, 특정 설치물 바로가기를 확인했다. 320px에서 한·영 네 탭의 동일 너비와 가로 넘침 없음, 영문 부탁을 확인했다. 자동 테스트 188개 통과. [디자인 가이드](design/index.md) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site)

## 2026-12-01 · 직접 탐사 레이아웃 테스트판 수정

사용자의 레이아웃 점검 요청에 따라 관측소 준비와 랜덤 출발 카드가 함께 나오는 문제를 수정했다. 320·390·960px에서 준비 화면을 점검했고, 320px 영문 준비·기록 간 본문 폭이 같은지 확인했다. 탐사 중단·재개, 상자 밀기, 숨은 통로 발견, 시료 귀환과 기록 열람을 브라우저에서 확인했다. 테스트 소스 `05787ad0`, 자동 테스트 188개 통과. [수첩 디자인 기준](design/index.md) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site)

## 2026-12-01 · 루미의 수첩 3탭 테스트 배포

프로젝트 담당자의 초보자 기획안 테스트 적용 요청으로 탐험·발견·별자리 달력을 배치했다. 테스트 소스 `47cb15b9`에서 랜덤 출발 → 엽서 → 귀환 결과 → 도안 → 나무 스툴 제작과 재접속 후 보존을 확인했다. 지정 탐험 중 재접속과 귀환 보상, 직접 탐사 진입 및 달력도 확인했다. 자동 테스트 188개 통과. [탐험 정책](currency-adventure.md) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site)

## 2026-11-30 · 전체 기록과 별 생성 아이콘 공개 반영

프로젝트 담당자의 GitHub 반영 요청으로 Menu V4와 Infinity를 게임 main에 반영했다. 390px에서 기록 목록 복귀와 생성 중 은하계·조합 버튼의 Infinity 표시를 확인했다. 게임 테스트 26개 통과. [게임 변경](https://github.com/crazyjamy/dustgame/commit/1b9647fa1cd7c209422ce4621b6faa6f80b6a390)

## 2026-11-30 · 전체 기록과 별 생성 아이콘 (테스트 사이트)

사용자 요청에 따라 성장·공유 이야기의 전체 기록에 Menu V4, 별 생성 대기에 Infinity를 적용했다. 테스트 소스 `572d35e4`에서 랜덤 별 생성 중 Infinity 표시를 확인했다. [아이콘 기준](design/changelog.md#reader-birth-icons)

## 2026-11-30 · 별자리 달력과 미발견 별 상세 여백

모바일 캡처에서 확인된 날짜 입력칸·버튼 겹침과 속성 배지·단서 밀착을 조정했다. Chromium 320·390·402px에서 날짜 이동, 오늘 복귀와 미발견 별 상세 간격을 확인했다. [디자인 가이드](design/changelog.md#mobile-popup-spacing) · [게임 변경](https://github.com/crazyjamy/dustgame/commit/dc7cafe3350cb463198170fd6b89653e425a1a2a)

## 2026-11-30 · 모험 엽서 150장과 엽서·단서 공통 화면 공개

프로젝트 담당자의 요청으로 엽서의 한·영 제목과 공통 읽기 화면을 게임에 배포했다. 위키에서 별과 항로별 제목, 지난 기록에 적용되는 방식, 수첩과 상점의 도안 표시 기준을 확인할 수 있다. [제목 150장](currency-adventure.md#postcard-titles) · [디자인 가이드](design/components.md#journal-components) · [공개 빌드](save-release.md#postcard-release)

## 2026-11-30 · 별 성장 디자인과 라이선스 메뉴를 공개 게임에 반영

테스트 브랜치의 디자인 변경을 웹 게임에 배포했다. 공개 주소에서 별의 다섯 성장 윤곽과 설정의 라이선스 원문 9개를 확인했다. [공개 빌드와 검증 기록](save-release.md#public-game-design)

## 2026-11-30 · 게임 디자인과 라이선스 테스트판을 GitHub에 반영

색상 역할과 여백, 별 다섯 단계의 윤곽, 조작 아이콘과 설정의 라이선스 메뉴를 게임 테스트 브랜치에 올렸다. 자동 테스트 19개가 통과했다. [게임 테스트판 커밋](https://github.com/crazyjamy/dustgame/commit/db864d7d758ec3089f4795bbb312ba26ced61ff3) · [게임 라이선스 목록](https://github.com/crazyjamy/dustgame/blob/db864d7d758ec3089f4795bbb312ba26ced61ff3/LICENSES.md)

## 2026-11-30 · 설정에 라이선스와 출처 추가 (로컬 테스트판)

설정에서 useAnimations·Feather 아이콘, DM Sans·Noto Sans KR 글꼴과 모바일 구성요소의 원문을 열 수 있게 했다. 게임 고유 콘텐츠의 공개 라이선스 표기 상태, 참고한 천문 자료와 사진 저작권도 정리했다. 로컬 Chrome 320px·1080px에서 한국어·영어로 배포 파일 9개를 열고 설정으로 돌아오는 동작을 확인했다. iOS·Android 테스트 번들의 라이선스 파일도 원본과 일치했다. [디자인 가이드](design/art-icons.md#game-licenses) · [원본 자료](sources.md#local-game-licenses)

## 2026-11-30 · 게임 조작 아이콘 확장 (로컬 테스트판)

은하계, 도감, 보관함, 상점, 탐험 수첩, 달력과 설정의 조작에 아이콘 피드백을 적용했다. 로컬 웹 게임에서 터치·마우스·키보드와 움직임 감소·화면 효과 끄기를 확인했다. 320px에서는 한국어·영어 모두 상점의 세 탭이 한 줄에 들어갔다. [디자인 가이드](design/art-icons.md#game-icon-motion)

## 2026-11-30 · 화면 여백과 별 다섯 단계 윤곽 (로컬 테스트판)

도감·보관함·상점의 격자 간격과 팝업 여백을 화면 폭에 맞췄다. 별은 1단계 세 가지 알갱이에서 2단계 여덟 계열로 자라고, 3단계부터 50종의 개별 윤곽이 드러난다. 로컬 웹 게임에서 320·390·768·1100px로 은하계, 도감과 별 상세, 보관함, 상점, 설정을 열었다. 250개 윤곽과 얼굴 위치를 검사했고 자동 테스트 19개가 통과했다. [단계별 원화](design/art-icons.md#star-growth-shapes) · [간격 규칙](design/type-spacing.md#contrast-spacing) · [원본 자료](sources.md#local-growth-spacing)

## 2026-11-30 · iOS 앱에 현재 공개 버전 반영

프로젝트 담당자의 요청으로 iOS 앱에 공개 웹과 같은 1.13.81-40e8e832를 동기화하고, iPhone 18 Pro 시뮬레이터에서 빌드·실행을 확인했다. 앱 안의 세부 화면, 실기기, TestFlight, Android는 미확인이다. [iOS 반영 기록](save-release.md#ios-40e8e832)

## 2026-11-30 · 화면 코멘트 반영과 지정 탐험 공개

프로젝트 담당자가 로컬 게임 화면에 단 코멘트를 반영하고, 별자리 달력 공개분(`048cca4`)을 덮지 않도록 그 위에 합쳐 배포하라는 요청에 따라 **1.13.81-40e8e832**를 공개했다. `dust.mjs`의 겹친 세 곳은 양쪽 변경을 모두 살렸다. 비공개 테스트 사이트는 거치지 않았다. [배포 결과](save-release.md#public-comment-release)

- 나리의 부탁·설치물 탭: 항목을 카드로 나누고, 받을 수 있음·진행 중·완료를 카드 면으로 구분했다. [상태별 목록 카드](design/color.md#status-cards)
- 상점·보관함 설치물 카드: 이름·효과·이야기·버튼을 가운데 정렬했다. 이야기 버튼을 효과 배지 아래로 옮기고, 미보유 카드의 ‘새로운 살림 · 퀘스트 보상’ 문구를 뺐다. 간격은 안쪽 16px·관련 8px·행동 12px 기준으로 줄였다(카드 높이 360px → 274px). [현행 카드 기준](design/components.md#컴포넌트와-상태)의 ‘강화·배치·이야기 버튼 순’과 다르며, 확정되면 기준을 고친다.
- 생활 수첩: 한 기록 안의 본문 줄이 같은 왼쪽 선에서 시작하도록 맞췄다. 글자 크기는 기존에도 위계 기준과 같았다.
- 루미의 탐험 수첩: 랜덤 탐험 카드에서 목적지를 고르는 지정 탐험을 추가했다. 엽서와 별빛은 랜덤 탐험에만 남긴다. [지정 탐험 규칙](currency-adventure.md#chosen-trip)

확인: 자동 테스트 17개 통과(지정 탐험 3개 추가). 공개 웹에서 새 카드와 별자리 달력이 함께 동작하는 것을 확인했다. Chrome 500px 너비로 상점과 나리 설치물 탭을 실제 게임에서 캡처했다. 부탁 카드와 받을 수 있는 설치물 퀘스트는 상태를 만들 수 없어 화면에 표시용 카드를 넣어 모양만 확인했다. 실제 수령 동작, 영어 화면, 실기기는 미확인이다. [화면 코멘트 원본](../raw/2026-11-30-screen-comments/feedback.json) · [추가 코멘트 원본](../raw/2026-11-30-screen-comments/feedback-2.json)

## 2026-11-30 · 별자리 달력 개선 공개

프로젝트 담당자의 요청으로 오늘 밤 별빛, 월간 이야기 진행, 상태에 맞는 다음 행동을 달력 첫 화면에 배치했다. 날짜별 관측 기록과 월간 이야기 목록은 펼쳐서 볼 수 있다. 로컬 320px 화면에서 탐험 시작부터 귀환 보상과 이야기 읽기, 돌아왔을 때 날짜와 이야기 위치를 확인했다. 공개 웹 게임에서 오늘 밤 카드, 이전 달 이동과 ‘오늘’ 복귀를 확인했다. 자동 테스트 14개 통과. [달력 사용법](monthly-constellations.md#sky-calendar-ui) · [배포 기록](save-release.md#public-sky-calendar)

## 2026-11-29 · 공개 빌드 표기 갱신

프로젝트 담당자의 요청으로 공개 게임의 빌드 표기를 `1.13.81-88f9a59f`로 바꿨다(게임 커밋 `117de80`). 바뀐 파일의 캐시 표기도 함께 갱신했다. 테스트 14개 통과, Actions 배포 성공, 라이브 버전 파일 확인. [당시 배포 상태](save-release.md#platform-structure)

## 2026-11-29 · 웹·iOS·Android 구조와 상점 문구 공개

프로젝트 담당자의 요청으로 이날 반영한 게임 변경을 모두 GitHub에 올렸다(`5cb46a4..88f9a59`). 웹·iOS·Android 구조, 설치물 카드 이름 상단 표시, 모아 효과 문구 `골드 한 번에 수령`이 포함된다. Pages는 GitHub Actions 배포로 바꿨고 배포에 성공했다. 공개 주소 응답과 공개 코드의 새 문구를 확인했다. [공개 결과](save-release.md#platform-structure)

## 2026-11-29 · 게임 저장소를 웹·iOS·Android 구조로 정리 (로컬)

프로젝트 담당자의 요청으로 게임 저장소 `main`에 iOS 앱 브랜치를 합치고, 웹 게임을 `web/`으로 옮기고, Android 앱을 추가했다. 자동 테스트 14개 통과, iOS·Android 빌드 성공. 로컬 커밋만 했고 업로드와 공개는 하지 않았다. 공개 전에 Pages 배포 방식을 GitHub Actions로 바꿔야 한다. [구조와 확인 범위](save-release.md#platform-structure)

## 2026-11-29 · 테스트 상점의 모아와 가구 카드

프로젝트 담당자의 요청으로 모아의 효과를 ‘골드 한 번에 수령’으로 줄이고 가구 이름을 카드 맨 위에 배치했다. 상점에서 가구 19장의 효과 배지가 카드 가운데에 놓인 것을 확인했다. 테스트판 커밋 `1fb39264`, 자동 검사 187개 통과. [카드 디자인 가이드](design/type-spacing.md#hierarchy)

## 2026-11-29 · 이야기 노트와 12월 월간 전환 공개 반영

프로젝트 담당자의 최종 요청으로 두 필자의 노트와 쉼터 마지막 관측 문장을 공개판에 반영했다. 월간 탐험 버튼은 수집 대상을 이름으로 알려 준다. 공개 코드에서 월 경계와 버튼의 한·영 표시를 포함한 14개 테스트를 서울·UTC·로스앤젤레스에서 각각 통과했다. 공개용 회귀 검사는 182개 통과, DEV 전용 1개 제외. 실제 12월 운영과 iPhone 자정 경계는 미검증이다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/5cb46a4a96b1a43007947d6dd59e699d8b138813) · [월간 수집 정책](monthly-constellations.md)

## 2026-11-29 · 루미와 나리의 이야기 노트 분리

프로젝트 담당자의 요청으로 나리의 ‘오늘 할 일’에 중첩된 장면과 천문 설명을 두 노트로 분리했다. 테스트판 262 (`52265e5a`)에서는 성장·은하계·설치물·월간 이야기에서도 본문 아래에 해당 필자의 글이 바로 보인다. 쉼터 기억의 마지막 편에는 앞 회차와 달리 별무늬로 다음 별을 찾는 관측 요령을 담았다.

같은 소스의 일반 플레이에서 나리의 두 제목과 출처, 별자리 달력의 카시오페이아자리 2화를 확인했다. DEV에서는 로제타 Lv.2 → 함께 쓴 이야기 → ‘사진 뒤에서’ → 나리의 첫 설치물 보상 → 행성 고리 ‘첫 번째 자리’를 열었다. 새로고침 뒤 로제타 성장 기록 1/5와 설치한 행성 고리를 확인했다.

별 성장 250편·월간 별자리 440편·설치물 200편의 제목·본문과 해당 관측 원고에서 빈 문구, 본문에 섞인 노트 제목, 영어 표시를 검사했다. 대상별 회차 제목과 종류별 본문 전체 중복도 점검했다. 전체 자동 검사 187개 통과. iPhone 실기기 검증은 별도다. [이야기 노트 표시 기준](design/principles.md#story-notes) · [테스트 게임](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-29 · 성장 지도와 작은 이동 버튼

성장 지도의 레벨·자리·비용을 비교표로 정리하고, 생활 수첩의 후일담과 상세 화면 이동 버튼에 공통 꺾쇠와 터치 영역을 적용했다. 화면 캡처를 바탕으로 정한 [작은 이동 버튼 기준](design/components.md#secondary-navigation)을 추가했다. 테스트 사이트에 적용.

## 2026-11-29 · 게임 문구와 세 차례의 디자인 점검

프로젝트 담당자가 문구 점검과 기존 결과의 위키 업로드를 요청했다. 테스트판 v258에서 재료 가방의 소비 재화, 설치물 보유 상태에 따른 목적지, 랜덤 탐험 엽서와 월간 귀환 별빛 안내를 바로잡았다. 한국어로 재료 가방 → 조합 재료 상점, 별 상세 → 나리의 해당 퀘스트, 별자리 달력 → 최근 회차를 확인했다. 영어로 엽서와 재료 안내를 확인했다. 추가한 두 상태 검사를 포함해 자동 테스트 185개 통과. [v256–258 통합 점검 결과](design/principles.md#review)

## 2026-11-29 · 명도와 간격

생활 수첩의 본문과 날짜에 다른 밝기를 적용하고, 구역 제목과 첫 기록을 8px, 기록과 기록을 12px로 정리했다. 달력의 최신 회차는 본문에서 12px 뒤에 높이 44px인 읽기 버튼을 둔다. 나리의 성장 막대와 루미의 귀환 진행률에는 공통 바탕과 채움을 적용했다. 360·390·768px에서 달력과 수첩의 간격·가로 넘침을 측정했고, 360px에서 상점과 보관함의 조작 행을 확인했다. 게임 자동 검사 183개 통과. [적용 기준](design/type-spacing.md#contrast-spacing)

## 2026-11-29 · 화면 제목과 다음 행동의 시각 위계

테스트판 256에 공통 글자 역할을 적용했다. 상점과 보관함은 이름 아래 지속 혜택을 표시하고, 생활 수첩은 기록 제목 다음에 날짜를 표시한다. 월간 이야기의 최근 회차 읽기를 주요 행동으로 올렸다. 상점, 생활 수첩, 나리의 할 일, 별자리 달력에서 최근 회차 읽기까지 브라우저로 확인했다. 게임 자동 테스트 183개 통과. [디자인 가이드](design/type-spacing.md#hierarchy) · [시각 예시](../docs/design-examples/index.html#hierarchy)

## 2026-11-28 · 작은 상점의 혜택과 배경

프로젝트 담당자의 상점 코멘트 5건을 반영했다. 미획득 설치물에서 효과와 첫 이야기 안내의 반복을 줄이고, 모아의 조작을 설치물과 같은 혜택 칩에 담았다. 상점은 차콜 단색 면을 사용한다. 브라우저에서 미획득 19종, 골드 필터의 달 착륙 포드, 보관함의 미세중력 온실과 다음 강화 효과를 확인했다. 자동 테스트 183개 통과. [디자인 가이드](design/color.md#shop-benefits)

## 2026-11-28 · 테마 추천과 기록 화면

테스트판 254에서 도감 번호와 상태를 한 줄에 맞추고, 생활 수첩·조합 기록·달력의 정보 카드를 면으로 구분했다. 나리에서 움브라를 만나면 작은 이웃들 1/5가 2/5, 풀잎 산책 0/9가 1/9이 되는 안내와 수첩의 추천 표시를 확인했다. 자동 검사 183개 통과. [디자인 가이드](design/screens.md#theme-clues)

## 2026-11-28 · 나리의 별 단서와 테마 연결

프로젝트 담당자의 테스트 화면 코멘트 3건을 테스트판 252 (`d9328d7c`)에 반영했다. 나리의 단서에서 관련 테마를 열고, 테마에서 다음 목표를 정해 나리로 돌아갈 수 있다. 테마 카드의 중복 완성 안내, 조합 기록의 반복 제목, 엽서의 중복 장소와 빈 상태 문구를 덜었다. 루미의 탐험 출발과 유사한 정보 카드는 배경 면으로 구분한다.

브라우저에서 나리의 도감 02 단서 → 작은 이웃들 1/5 → 다음 별 목표 지정 → 나리 → 전체 테마 세 종류를 확인했다. 랜덤 탐험과 직접 탐사의 출발 영역은 모두 0px 테두리와 #1F242A 배경을 확인했다. 자동 검사 183개 통과. [디자인 가이드](design/screens.md#theme-clues)

## 2026-11-28 · 별 상세·합치기·재료 조합 팝업

프로젝트 담당자의 화면 코멘트 6건을 기준으로 테스트판 251 (`168849cc`)에 반영했다. 별 상세 상단 버튼 간격과 반짝이 안내 색을 맞추고 공통 합치기 화면의 반복 설명을 덜었다. 재료 조합은 바깥 카드를 제거하고 초기화·가방을 아이콘으로 변경했다.

솔라·로제타의 합치기 후보와 로제타의 최종 확인, 유로파 쓰다듬기 안내 색, 조합 재료 초기화 후 랜덤 상태, 가방 열기 및 44px 버튼을 브라우저에서 확인했다. 자동 검사 183개 통과. [팝업 디자인 가이드](design/components.md#popup-layout)

## 2026-11-28 · 루미 귀환 숫자와 날짜별 별자리 이야기

테스트판 250 (`4960f802`)에 코멘트 11건을 반영했다. 루미의 귀환 숫자와 발견 문장 효과를 추가하고, 열린 별자리 이야기를 모은 별과 달력에서 다시 읽게 했다. 나리의 할 일에는 행동 버튼을 앞에 두고, 별 단서에는 재료 아이콘을 붙였다. 엽서 소개는 한 줄로 줄이고 설치물 강화 예고는 ‘다음 단서’ 양식으로 맞췄다.

브라우저에서 유로파 출발 → 귀환 숫자 1 → 골드 5·나뭇가지 1 수령 → 숫자 해제를 확인했다. 새로 열린 카시오페이아자리 2화와 날짜가 없는 기존 1화를 같은 보관 탭에서 확인했다. 11월 27일과 28일 선택, 해당 날짜의 2화 열기, 새로고침 뒤 수집일·읽음 유지, 나리의 노트·정수 아이콘, 엽서 소개와 보유 가구의 다음 단서를 확인했다. 솔라의 첫 설치물과 탐험을 마친 뒤에는 나리의 할 일에서 부족한 반짝이 74개를 확인하고 ‘별 쓰다듬기’로 솔라 상세의 쓰다듬기 영역을 열었다. 자동 검사 183개 통과. iPhone 실기기는 미검증.

[디자인 가이드](design/color.md#review-surfaces) · [월간 이야기 수집 정책](monthly-constellations.md#collected-dates) · [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 보상과 신규 색상, 나리 성장 카드

프로젝트 담당자의 테스트 화면 코멘트 다섯 건을 테스트판 249 (`c7f1b140`)에 반영했다. 합치기 결과 안내를 단서 카드 표면으로 바꾸고 하단 모은 별 개수를 제거했다. 설치물 이야기에는 함께 쓴 이야기 행과 책·잠금 아이콘을 적용했다. 나리의 목표에서 다음 확장과 레벨별 이야기 보상을 구분했다. 즉시 보상 수령과 신규 상태에 노랑 토큰을, 주요 진행 버튼에 파랑을 적용했다.

일반 테스트에서는 유로파 출발 → 풀잎별 귀환 → 노란 버튼으로 골드 5·나뭇가지 1 수령, 나리에게 받은 미세중력 온실 → 열린 회차 읽기 → 목록 복귀 및 잠긴 회차를 확인했다. DEV에서는 솔라 Lv.2와 Lv.1의 합치기 안내 → Lv.3 도달 → 행성 고리 보상 → 랜덤 탐험 → 나리의 다음 목표에서 Lv.2 증가분과 Lv.10 보상 표기를 확인했다. 자동 검사 180개 통과. iPhone 실기기는 미검증.

[디자인 가이드](design/color.md#action-and-reward-colors) · [버튼과 신규 배지 예시](../docs/design-examples/index.html#action-reward) · [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 공개 게임 반영 · 첫 성장과 탐험 개선

사용자 최종 요청으로 테스트판 243~248에서 확정한 변경을 공개 게임에 병합했다. 첫 솔라 합치기와 생활 수첩, 랜덤 탐험 귀환 팝업, 별자리 이야기 아이콘·첫 탐험 안내·최신 이야기·마지막 편 자동 표시, 나리 설치물 수령 즉시 배치를 포함한다. 공개판의 팝업 포커스 처리와 방문 측정을 보존했다. 공개판 자동 검사 175개 통과, 미리보기 전용 검사 1개 건너뜀. GitHub Pages에서 빌드 `1.13.81-ae1f07f1` 확인. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/32a9ebb24ab2e33c7db5dfcd1e8c8ff612be8dcb) · [공개 게임](https://crazyjamy.github.io/dustgame/)

## 2026-11-28 · 나리 설치물 수령 즉시 배치

테스트판 248 (`ae1f07f1`)부터 나리의 별빛 임무로 처음 받은 설치물을 즉시 은하계에 배치한다. 솔라의 탐험 귀환 보상 수령 → 나리의 설치물 탭 → 운석 표본 캡슐 수령 → 은하계 배치 및 새로고침 후 유지 경로를 브라우저에서 검증했다. 자동 검사 180개 통과. [설치물 정책](room-furniture.md) · [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 탐험 귀환 결과 팝업 정리

테스트판 247 (`677d5823`)에 공용 탐험 헤더, 실제 획득 보상 칩, 별자리 진행 카드와 버튼 계층을 적용했다. 브라우저에서 솔라 첫 엽서 → 귀환 결과 → 골드 +5·나뭇가지 +1·나무 스툴 도안·별빛 1/5 → ‘북쪽 하늘의 W’ 진입을 확인했다. 자동 검사 180개 통과. [디자인 가이드](design/index.md) · [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 월간 별자리 이야기와 탐험 안내

테스트판 246 (`242545c8`)에 최초 탐험 안내와 랜덤 탐험 진입 버튼, 최근 해금 이야기 미리보기, 마지막 편 자동 열기를 적용했다. 브라우저에서 별빛 0개 → 탐험 버튼 → 랜덤 탐험 탭, 별빛 1개 → 최근 이야기와 다음 탐험 안내를 검증했다. 다섯 번째 귀환 별빛의 공개일 대기와 저장 복원은 자동 검사로 확인했다. 전체 자동 검사 180개 통과. [월간 별자리 이야기](monthly-constellations.md) · [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 월간 별자리 이야기 팝업 아이콘

사용자 캡처에서 지정한 ‘북쪽 하늘의 W’ 이야기 팝업에 맞춰 테스트판 245 (`8d5b3160`)의 아이콘을 제목 아래, 별자리 이름·회차와 본문 위에 배치했다. 244판에 임시로 추가했던 귀환 결과 아이콘을 제거했다. 브라우저에서 루미의 별자리 달력 → ‘북쪽 하늘의 W’ → 별 다섯 개 아이콘과 관측 노트 표시를 확인했다. 자동 검사 178개 통과. [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 귀환 결과 팝업 별자리 아이콘

테스트판 244 (`28e422a9`)에서 랜덤 탐험 귀환 결과의 별빛 안내 위에 대상 월간 별자리 아이콘을 배치했다. 카시오페이아자리처럼 기존 별자리 도형이 있는 경우 모인 별빛 수만큼 강조한다. 브라우저에서 솔라의 첫 엽서 → 귀환 결과 → 카시오페이아자리 별 5개와 별빛 1/5 표시를 확인했다. 자동 검사 178개 통과. [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-28 · 첫 성장과 재접속 경험 테스트 적용

플레이 경험 개선 기획서의 첫 합치기·생활 수첩·탐험 귀환을 테스트판 243 (`89a2b90c`)에 적용했다. 브라우저에서 첫 솔라 합치기 → ‘편지를 보냈어요’ 열람 → 새로고침 후 Lv.2 유지, 기존 수첩의 동일 기록 12건 묶음과 반짝이 수령, 첫 엽서 → 귀환 결과 → 별빛 1/5 → 첫 별자리 이야기 → 새로고침 후 골드 65 및 별빛 유지를 확인했다. 자동 검사 178개 통과. iPhone 실기기와 신규 사용자 관찰은 후속 검증 항목이다. [테스트 사이트](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/) · [별 수집과 성장](dust-growth.md) · [재화와 모험](currency-adventure.md)

## 2026-11-27 · 생활 수첩 외곽선과 홈 툴팁

공개 게임의 iPhone 캡처에서 팝업 바깥과 홈 버튼에 나타난 포커스 링을 확인했다. 공용 팝업의 초기 포커스는 내부에 두고 팝업 카드의 윤곽선 표시를 지웠다. 터치로 닫을 때 복원할 버튼이 없으면 홈에 포커스를 부여하지 않는다. 키보드로 이동한 버튼의 포커스 표시는 유지한다. 초기 포커스, 닫은 뒤 터치·키보드 분기와 원래 열기 버튼 복원을 코드로 검사했다. iPhone 실기기 확인은 남아 있다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/6a688c52bda7afd4587092a5a4ba076471243fa3)

## 2026-11-27 · 별 선택 카드의 다음 단서

솔라 Lv.2의 첫 이야기를 읽은 뒤에도 선택 카드가 열린 이야기를 다시 읽으라고 안내하던 문제를 수정했다. 미열람 본편이 있을 때 읽기 안내를 표시하고, 열린 편을 모두 읽었으며 남은 본편이 있으면 같은 종류의 별을 합쳐 성장하는 방법을 안내한다. 후일담 등 별도의 단서는 기존 우선순위를 따른다. 테스트판 242 (`f75ca1b7`). 읽음 상태와 저장 재불러오기 회귀 검사 및 기존 자동 검사 178개 통과. 50종의 해금·읽음 상태 1,050가지와 재접속 시 표시를 검사했다. 2026-11-27 프로젝트 담당자의 최종 반영 요청으로 공개 게임 main에 반영했다. iPhone 실기기 확인은 남아 있다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/f94f972370ca3f7cb2de54b41d2bfafa6db828a7) · [테스트판](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/)

## 2026-11-27 · 팝업 닫기 버튼의 초기 포커스

iPhone의 공개 게임에서 은하계 생활 수첩을 열면 닫기 버튼에 곧바로 파란 포커스 링이 표시됐다. 공용 팝업의 초기 포커스를 팝업 카드로 이동했다. 키보드로 닫기 버튼에 접근하면 포커스 링이 표시된다. 초기 포커스, Shift+Tab 순환, X·Esc로 닫기와 이전 포커스 복원을 코드로 확인했다. iPhone 실기기 검증은 남아 있다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/e3b870e4906232fab00cabe84579f0703dd298c7)

## 2026-11-27 · iOS 은하계 길게 누르기

iOS 앱에서 은하계를 길게 눌렀을 때 화면을 덮는 선택 효과가 보고되어 은하계 화면의 텍스트 선택과 기본 길게 누르기 메뉴를 CSS로 막았다. 별의 길게 누르기·이동 처리와 저장 코드는 유지했다. 스타일 적용 범위와 이동 판정은 코드 검사로 확인했다. iPhone 실기기 검증은 남아 있다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/7bf0c6145063921578666849d5fcf6a1f7fb05b0)

## 2026-11-27 · 탐험 수첩·별 도감 공개 게임 반영

테스트에서 확인한 루미의 탐험 카드와 탭 사이 여백, 나리의 임무 탭, 별 상세의 설치물 단서·보조 버튼, 도감 요약 정리를 공개 게임 main에 반영했다. 빌드 1.13.81-720e20cb. 공개용 모듈 63개 연결 및 테스트 178개 통과. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/cc2404e24575bbaba03be381c7e9f1a8fb1f842e)

## 2026-11-27 · 탐험 카드 배경과 별 상세 단서

프로젝트 담당자의 화면 코멘트에 따라 탐험 카드 배경, 별 상세 힌트·버튼, 도감 요약 표시를 테스트 화면에 반영했다.

## 2026-11-27 · 루미의 탐험 수첩과 상단 재화 간격

프로젝트 담당자의 테스트 화면 코멘트 5건에 따라 탐험 출발 카드, 월간 별자리 회차 및 관측 노트, 모바일 상단 재화 간격 기준을 디자인 가이드에 추가했다.

## 2026-11-27 · 나리의 별 단서 안내와 팝업

나리의 탭은 할 일 · 부탁 · 설치물 · 성장 · 별 단서 순이다. 추천한 미발견 별의 그룹·희귀도·정수 재료가 모두 충분하면 할 일에서 별 단서 보기로 이동할 수 있다. 다섯 탭은 제목과 탭 위치를 공유하고 긴 내용은 본문 안에서 스크롤한다.

## 2026-11-27 · 공개 은하계 배경의 장식 연결선 제거

프로젝트 담당자의 최종 승인으로 공개 게임 빌드 **1.13.81-bd316faf**에서 반복 배경의 장식 연결선 4개를 제거했다. 오늘의 별자리와 달력 진입을 유지했다. 공개 모바일·PC 브라우저에서 배경, 달력 열기, 새로고침 후 저장 유지를 확인했다. [저장과 배포](save-release.md#public-background-lines) · [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/e98b003bfe7d2e5c58d6b3719433bca01d5dfd19)

## 2026-11-27 · 공개 게임 방문 측정과 하단 메뉴

공개 게임 시작 페이지에 Google 태그 관리자 GTM-WHZVQDML을 추가했다. 하단 메뉴 바깥 반경은 16px이며 선택 영역은 모바일 12px, PC 10px이다. GA4 실시간 보고서 수신 여부는 별도 확인 대상이다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/411dbe23e20e7c60148090d8ff1165c71f52b7be)

## 2026-11-27 · 가구 이야기와 영어 설정 공개 배포

프로젝트 담당자의 공개 반영 요청에 따라 테스트판 230의 변경을 공개 게임에 배포했다. 가구 이야기 목록과 본문을 분리하고, 설정의 한국어·영어 선택, 나리의 오늘의 부탁 탭, 가구·재료의 얇은 선화를 적용했다. 공개 주소에서 빌드 1.13.81-64ae6460, 기존 은하계와 생활 수첩, 설정의 두 언어 선택지를 확인했다. 배포본 자동 검사 178개 통과. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/b1e6e445a61e2f8f83d7a78467b4c97ca0a48d2b)

## 2026-11-27 · 가구 이야기 읽기

프로젝트 담당자의 회차 선택 주석을 반영해 테스트판 230(64ae6460)에서 목록과 본문을 분리했다. 미세중력 온실의 첫 편을 열고 목록으로 돌아왔을 때 같은 회차에 포커스가 복원되는 것을 브라우저에서 확인했다. 자동 검사 178개 통과.

## 2026-11-27 · 별빛 창가 기준의 선과 가구 이야기 목록

프로젝트 담당자의 행성 고리와 회차 숫자 주석에 따라 [테스트판 229](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/) (`3e539c16`)에 반영했다. 가구와 재료의 선·면 명도를 별빛 창가에 맞추고 행성 고리의 겹친 궤도선을 정리했다. 가구 이야기 목록은 숫자를 왼쪽, 제목과 잠긴 편 안내를 오른쪽에 맞췄다. 브라우저에서 행성 고리 획득·배치 뒤 첫 편을 열어 확인했고, 미세중력 온실의 1·10회차도 확인했다. 자동 검사 178개 통과. [디자인 기준](design/art-icons.md#가구-원화와-언어-선택--테스트판-227)

## 2026-11-27 · 작은 상점의 가구와 재료

프로젝트 담당자의 항법 비콘 카드 주석을 반영했다. 항법 비콘의 윤곽을 다시 그리고, 조합 재료 12종과 탐험 재료 3종을 은회색 선과 명암으로 통일했다. [테스트판 228](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/) 소스 `d53c8ed3`. 브라우저 미리보기에서 꾸미기·조합·탐험 탭과 도안 재료의 렌더링을 확인했다. 자동 검사 178개 통과. [디자인 가이드](design/art-icons.md#작은-상점의-가구와-재료)

## 2026-11-27 · 가구 원화와 언어 선택

프로젝트 담당자의 화면 주석을 근거로 [가구 원화와 언어 선택](design/art-icons.md#가구-원화와-언어-선택--테스트판-227) 기준을 확정했다. [테스트판 227](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site/) (`734c5e98`)에 설치물 20종과 제작 가구 3종의 은회색 윤곽과 명암, 설정의 언어 선택 영역을 적용했다. 브라우저에서 설정의 양방향 언어 전환과 상점의 원화를 확인했다. 23종 색상 검사와 기존 자동 테스트 177개를 통과했다.

## 2026-11-27 · 설정과 생활 수첩 정렬

화면 주석 4건을 테스트판 226(`ec25b163`)에 반영했다. 언어 라벨과 선택값은 한 줄에 표시한다. 백업이 있을 때만 복구 아이콘을 노출하고 새 시작 버튼은 가운데 정렬한다. 생활 수첩의 이전 기록 제목은 왼쪽 정렬한다. 자동 검사 177개 통과. 모바일 실기기 확인 전이다.


## 2026-11-27 · 나리의 오늘의 부탁과 설정·도안 표시

화면 주석 5건에 따라 테스트판 225(`b41680d2`)에서 오늘의 부탁을 독립 탭으로 옮겼다. 현재 은하계에 미완료·미열람 부탁이 있으면 탭 옆에 점을 표시한다. 탭을 열면 확인 처리하며 새 날짜나 새 별의 부탁은 다시 표시한다. 언어 행은 설정 카드와 선택 필드 양식을 사용하고 상단 보유 수·자동 저장 안내는 숨긴다. 수집 단서에는 추천한 별의 조합 재료를 추리하는 목적을 안내한다. 도안 이름과 재료·수량은 공간이 허용되면 한 줄에 같은 크기로 표시하며 수량은 보통 굵기를 쓴다. 자동 검사 177개 통과. 모바일 실기기 확인은 남아 있다.


## 2026-11-27 · 게임 전체 영어 지원과 언어 설정 위치

프로젝트 담당자의 요청으로 설정의 ‘소리와 화면 효과’ 아래에서 한국어와 English를 선택한다. 기본값은 한국어이며 선택은 브라우저와 내보낸 기록에 보관된다. 언어 변경은 표시 문구에만 적용한다. 플레이어가 지은 별명과 플레이 기록은 보존한다.

테스트판 224(`a4b6fe6e`)에서 화면·안내·보상·저장 메시지, 별 50종의 성장 이야기와 후일담, 가구 이야기, 모험 엽서, 별자리 88개의 월간 이야기·관측 노트·완성 엽서에 영어를 적용했다. 동일 빌드의 브라우저에서 한국어 → 영어, 새로고침 후 영어 유지, 별 도감·보관함·상점·유로파 상세·별자리 달력, 한국어 복귀를 확인했다. 자동 검사 177개 통과. 모바일 실기기 검수와 공개 배포는 남아 있다.


## 2026-11-27 · 설정에서 한국어와 영어 선택

프로젝트 담당자의 영어 우선 지원 요청에 따라 테스트판 223에서 한국어를 기본으로 제공하고 설정의 ‘언어 · Language’에서 English를 선택할 수 있게 했다. 선택은 브라우저에 저장되고 기록 내보내기·불러오기에 포함된다. 예전 기록은 한국어로 열린다. 설정·첫날 안내·주요 메뉴부터 영어를 적용했고 이야기와 일부 플레이 문구는 한국어로 표시한다. 테스트 소스 `474682ae`. 기존 기록 호환 및 영어 설정의 내보내기·복원을 자동 검사했다. 공개 배포는 최종 승인 대기 중이다.


## 2026-11-27 · 생활 수첩과 월간 별자리 이야기 공개 반영

생활 수첩에서 지급된 반짝이와 미확인 부재 소식을 먼저 보여주고, 같은 만남에서 열린 후일담은 첫 만남 카드의 ‘후일담 읽기’로 연결한다. 월간 별자리 본문과 관측 노트에 문장별 빛 효과를 적용했다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/4e210ddb25317d79f3baa272858807a29b3a8325)


## 2026-11-27 · 고양이 개발자 제니

개발 위키의 공개 작성자명을 ‘고양이 개발자 제니’로 정하고, 게임 개요에 제니의 외형과 개발 일지 말투를 기록했다.

## 2026-11-27 · 월간 별자리 이야기의 문장별 빛 효과

디자인 가이드의 문장별 쉬머를 월간 별자리 이야기 본문과 펼친 관측 노트에 적용했다. 본문은 이번 접속에서 편마다 처음 열 때 재생한다. 줄당 2초와 움직임 감소 설정은 공통 이야기 효과를 따른다. 테스트판 222, 소스 `c9675d35`. 거문고자리 첫 편의 실제 애니메이션과 관측 노트, 다음 편에서 이전 편으로 돌아왔을 때의 정적인 본문을 브라우저로 확인했다.


## 2026-11-27 · 첫 만남 카드의 후일담 읽기

프로젝트 담당자의 요청으로 같은 두 별의 첫 만남과 친구 후일담이 동시에 열리면 첫 만남 카드 안에 ‘후일담 읽기’를 표시한다. 새 소식 개수도 카드 한 장으로 센다. 이전 기록에도 같은 기준을 적용한다. 테스트 사이트 버전 221, 소스 `f5d916a6`. 기존 저장 형식과 새 저장 형식에서 후일담 열람과 읽음 상태 복원을 코드로 확인했다.


## 2026-11-27 · 테스트 사이트 생활 수첩

1분 이상 자리를 비운 뒤 수첩을 열면 미확인 부재 기록은 ‘자리를 비운 사이’, 다른 미확인 기록은 ‘새 소식’, 읽은 항목은 ‘이전 기록’에 표시한다. 열람과 함께 읽음 상태를 저장한다. 새 기록에 지급된 작은 부탁·복귀 시 유리병 반짝이가 있으면 최상단에 합계를 표시한다. 기록 속 별과 반짝이는 작은 그림으로 표시하고 복귀 안내·확인 버튼·엽서함 링크는 숨긴다.

근거는 프로젝트 담당자의 생활 수첩 캡처와 변경 요청이다. 테스트 사이트 버전 220, 소스 `41525a5a`. 기존 저장에서 수첩을 열어 이전 부재 기록을 확인했고 자동 검사 174개가 통과했다.


## 2026-11-26 · 가구와 별자리 이야기 검사 수정

가구 이야기 모듈이 다른 주소로 로드돼도 원본 배열을 변경하지 않게 수정했습니다. 별빛 임무 설치물 20종에 각각 이야기 10편이 있는지, 공개판에서 귀환 별빛으로 이야기가 열리는지, DEV 미리보기가 진행 기록을 추가하지 않는지 확인했습니다. 테스트 사이트 소스 d776b641의 자동 검사 174개가 통과했습니다. 프로젝트 담당자의 최종 승인으로 가구 이야기 중복 수정본을 공개 게임에 배포했습니다. 공개판 검사 169개가 통과했고, DEV 전용 미리보기 검사 1개는 제외했습니다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/468122e878337d486f3d6f762b966a3797c31347)

## 2026-11-26 · 가구 성장·별자리·생활 수첩 공개 반영

프로젝트 담당자의 최종 승인으로 가구 강화 원화와 이야기 화면, 배치 모드의 별 숨김, 별자리 이름과 완성 상태, 탐험 탭, 복귀 생활 수첩을 공개 게임에 반영했습니다. 공개판용 검사 167개 중 164개가 통과했습니다. 가구와 월간 이야기 검사 3개는 배포 전 원본에서도 동일하게 실패했습니다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/be124c25066edc404bd20bd15619949af27d76dc)

## 2026-11-26 · 가구 성장·별자리·생활 수첩 테스트

가구 원화의 레벨별 변화, 이야기 쉬머와 읽기 목록, 별 숨김과 탐험 탭 색상, 별자리 완성 표시, 복귀 생활 수첩을 테스트 사이트에 반영했습니다. PC 브라우저에서 가구 강화·쉬머, 별 숨김, 별자리 이름과 탐험 탭, 생활 수첩 확인 및 재접속을 검증했습니다. 별자리 완성 경계는 자동 확인으로 점검했고 테스트 모음 171개가 통과했습니다. [디자인 가이드](design/screens.md#가구-성장별자리생활-수첩)

## 2026-11-26 · 별 레벨 배지 예시와 공개 게임 반영

프로젝트 담당자의 최종 승인에 따라 레벨 배지, 성장 단계·희귀도 줄, 은하계에 배치된 별의 상세에서 집 버튼 제거를 공개 게임 저장소에 반영했습니다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/b97408eff078c0323c56d015deee8badf2c74b2f) · [별 레벨 배지 시각 예시](../docs/design-examples/index.html#star-level-badge)


## 2026-11-26 · 별 선택 카드 기준으로 헤더 디자인 수정

[공통 디자인](design/screens.md#선택-카드와-별-상세의-이름-표시) · 테스트 소스 `ade256fb`. 첫 번째 캡처를 기준으로 별 상세에도 이름 옆 레벨 배지와 아래 줄 ‘성장 단계 · 희귀도’를 적용했습니다. PC 브라우저에서 유로파 선택 카드와 별 상세의 표기가 같은지 확인했습니다. 자동 테스트 171개가 통과했습니다.

## 2026-11-26 · 별 선택 카드와 상세의 이름 표시 통일

[공통 디자인](design/screens.md#선택-카드와-별-상세의-이름-표시) · 테스트 소스 `df5541e8`. PC 브라우저에서 솔라를 선택하고 상세를 열어 이름, 레벨과 성장 단계의 글자 크기와 배치가 같은지 확인했습니다. 상세의 희귀도 태그와 배치된 별의 상세에서 집 버튼이 빠진 것도 확인했습니다. 자동 테스트 171개가 통과했고 비공개 테스트 사이트에 배포했습니다. 모바일 실기기 확인과 공개 게임 반영은 남아 있습니다.

## 2026-11-26 · PC 은하계 배경 연결선 점검

프로젝트 담당자의 공개 PC 화면 제보로 GitHub Pages의 반복 배경에 예전 장식용 연결선 4개가 남아 있음을 확인했다. 테스트 사이트 버전 214(`8244c407`)의 배경은 별빛 점만 표시하며, PC와 390px 화면 모두 카시오페이아자리를 눌러 루미의 별자리 달력을 열 수 있다. 기존 별빛 점을 유지하면서 반복 배경 연결선만 제거하는 공개판 수정안을 준비했다. 당시 공개 반영은 최종 승인 대기 중이었다. [디자인 가이드](design/changelog.md#2026-11-26--은하계-배경의-별자리) · [2026-11-27 공개 반영](save-release.md#public-background-lines)

## 2026-11-26 · 개발 절차 확정

일반 플레이 검증, DEV 장면 재현, 저장 분리 확인, 최종 승인 후 공개하는 순서를 상시 개발 지침에 연결했다. [개발 변경의 테스트·공개 절차](save-release.md#development-workflow)

## 2026-11-26 · 별 50종 두 번째 손길 최종 승인

프로젝트 담당자의 최종 승인으로 별 50종의 두 번째 손길과 별 상세 헤더의 레벨·성장 단계 두 줄 표시를 [게임 main](https://github.com/crazyjamy/dustgame/commit/ce7e7c550c58fb5119b260989bfc4fd2098c8ab6)에 반영했다. DEV 장면은 테스트 사이트 전용이다.

## 2026-11-26 · 일반 테스트와 DEV 장면

헬리아·유로파 상세, 빈 은하계, 별 이야기 미리보기, 실제 합치기와 엽서 귀환을 독립된 DEV 탭에서 재현한다. 브라우저에서 첫 엽서 자동 표시, 중복 엽서 처리와 새로고침 후 수령 상태를 확인했다. 근거는 2026-11-26 프로젝트 담당자의 테스트 사이트 반영 요청과 테스트 소스 `339ab8fc`이다. [저장과 배포](save-release.md#dev-scenes)


## 2026-11-26 · 별 50종의 두 번째 손길 (테스트 적용)

프로젝트 담당자의 요청으로 [저장과 배포](save-release.md)에 ‘최종 확정 후 공개 반영’ 기준을 기록했다. 테스트 사이트에서 두 번째 손길을 별 50종으로 확대했다. 공개 반영은 최종 확정 대기 중이다.

근거: 2026-11-26 프로젝트 담당자 요청, 테스트 사이트 소스 `f69e752a`.

## 2026-11-26 · 별 상세 한 줄 헤더와 쓰다듬기 피드백

이름, 레벨·성장 단계, 상태별 조작, 닫기를 한 줄에 둔다. Lv.1 유로파처럼 실루엣이 작은 별도 자세 변화를 볼 수 있도록 초상화 안에서 몸을 기울인다. 문지르기 완료와 다음 탭을 기다리는 동안 기존 안내 자리에 각각 ‘이제 손을 떼 보세요’, ‘한 번 더 톡 눌러 주세요’를 표시한다. [게임 반영 커밋](https://github.com/crazyjamy/dustgame/commit/cd4d1ec0b3cc66696ca6c7339557e13a0bfda48a)

## 2026-11-26 · 두 번째 손길 대상 변경

프로젝트 담당자의 요청으로 로제타·움브라에서 헬리아·유로파로 변경했다. 테스트 사이트와 공개 게임 저장소에 반영했다. [게임 변경 기록](https://github.com/crazyjamy/dustgame/commit/8f0dab9cb2c4823ee4df778fbba9884febd81f64)

## 2026-11-26 · 별 상세 상단 배치

별 이름은 제목에 표시한다. 바로 아래에 선택한 별의 레벨·성장 단계와 상태별 조작 버튼을 둔다. 같은 종류를 여러 마리 보유한 경우 상단 선택기로 조작과 이야기의 대상을 함께 전환한다. 하단 보유 목록과 이야기 카드의 중복 이름은 생략한다. [게임 반영 커밋](https://github.com/crazyjamy/dustgame/commit/a1aabc72be7e84191e500606ed842be0815f1d55).


## 2026-11-26 · 두 번째 손길 테스트 적용

아래 검토 요청의 대상은 로제타와 움브라로 확정했다. [별 수집과 성장](dust-growth.md)과 [디자인 가이드](design/index.md)에 행동·보상·입력 기준을 기록했다.

근거는 2026-11-26 프로젝트 담당자의 개선 요청과 테스트 사이트 소스 `7d7e8bc5`이다.

## 2026-11-26 · 검토 중인 별 상세 쓰다듬기 요청안

프로젝트 담당자 제안. 은하계에 배치한 두 종류의 별이 문지르기 완료 후 손을 떼면 먼저 반응하고, 초상화를 다시 누르면 성격에 맞게 응답한다. 두 번째 입력은 무보상이며 성장과 이야기 해금은 기존 합치기 기준을 따른다. 대상과 연출은 테스트 후 관련 문서에 기록한다.

## 2026-11-26 · 보유 별의 정보와 동작 구분

프로젝트 담당자의 헬리아 Lv.4 상세 화면 피드백을 반영했다. 이름·레벨을 일반 텍스트로 분리하고 상태별 이동 아이콘과 별명 해금 기준을 [디자인 가이드](design/index.md)에 기록했다. 테스트 사이트 버전 `56a9b07c`에서 적용했다.

## 2026-11-26 · 별 상세 한 줄 조작과 중앙 정렬

프로젝트 담당자의 두 장의 캡처를 기준으로 중복 이야기 버튼을 제거하고 보관·조합을 한 줄에 배치했습니다. 속성 태그와 소개문은 가운데 정렬합니다. [디자인 가이드](design/index.md) · 테스트 소스 `71e9391c`.

## 2026-11-26 · 도움 문구와 획득 보상

[디자인 가이드](design/index.md)에 도움 문구·수량 보상·별 프로필 기준과 예시를 추가했습니다. 2026-11-26 프로젝트 담당자의 솔라 상세 캡처와 공통 스타일 요청을 반영했습니다. 테스트 사이트 소스 `e2b23d53`.

## 2026-11-26 · 쓰다듬기 보상량과 별 상세 디자인

별 상세의 쓰다듬기 안내 옆에 실제 1회 지급량을 표시하고, 취향·이야기 카드와 보유 별 조작을 정리했습니다. [디자인 가이드](design/index.md)에 상태별 예시와 터치 영역 기준을 추가했습니다. 근거는 프로젝트 담당자의 2026-11-26 요청과 테스트 사이트 소스 `8c877493`입니다.

## 2026-11-26 · 손길을 따라가는 별 표정

별 상세의 쓰다듬기 버튼을 초상화 직접 쓰다듬기로 변경했습니다. 은하계에 있는 별의 초상화 위에서 손가락이나 마우스를 움직이면 눈과 표정이 손길 방향을 따라가고, 손을 떼면 원래 위치로 돌아옵니다. 충분히 문지르면 기존 기준으로 반짝이를 지급합니다. 단순 탭으로는 지급하지 않으며 키보드와 보조기기에서는 초상화를 활성화할 수 있습니다. 근거는 프로젝트 담당자의 테스트 요청과 소스 `e0f824af`입니다.

## 2026-11-26 · 별 상세에서 쓰다듬기와 별명 수정

테스트 사이트의 별 선택 카드에서 쓰다듬기 하트와 별명 연필을 제거했습니다. 이름과 레벨은 한 줄에 표시합니다. 은하계에 있는 별은 상세 화면에서 `쓰다듬기`를 눌러 반짝이를 받고, Lv.5부터 상세 제목 옆 연필로 별명을 수정합니다. 근거는 프로젝트 담당자의 변경 확정과 테스트 사이트 소스 `d7a789de`입니다.


- 기준 날짜: 2026-11-25 · v1.13.81
- 최종 수정일: 2026-12-01
- 출처: [자료 목록](sources.md), [위키 구성 요청](../raw/2026-11-18-wiki-request.md)

## 2026-11-26 · 웹 위키 공통 디자인

[상태별 시각 예시](../docs/design-examples/index.html)의 은하계 배경과 글래스 토큰을 웹 위키의 [목차](index.md), 일반 문서, [캐릭터 이야기](../raw/2026-11-24-story-review/star-stories-revised.html), [별자리 월간 이야기](monthly-constellations.md)에 적용했습니다. 목차는 주제별 카드를, 읽기 화면은 관측 노트와 이야기 카드에 공통 표면을 사용합니다.

## 2026-11-26 · 게임 디자인 시스템과 상태별 예시

공개 Dustgame `main`의 [`1c4270d`](https://github.com/crazyjamy/dustgame/commit/1c4270da10a3fc41dfb3204d2d14a50c515b4c35)를 기준으로 [디자인 가이드](design/index.md)에 토큰, 컴포넌트 상태, 재사용 패턴, 원화와 화면별 코드 링크를 정리했습니다. [상태별 시각 예시](../docs/design-examples/index.html)는 해당 커밋의 스타일과 원화를 사용합니다. Next Samsung+ HTML은 목차 구조의 참고 자료입니다.

## 2026-11-26 · 88개 별자리 월간 이야기

프로젝트 담당자의 요청으로 88개 별자리의 월간 원고 440편과 관측 노트 440개, 완성 엽서 88장을 [별자리 월간 이야기](monthly-constellations.md)에 수록했습니다. 테스트 달력에서는 랜덤 탐험 귀환으로 별빛을 모으며, 전체 원고는 미리보기로 확인할 수 있습니다.

## 2026-11-26 · 세 요정의 정체성 정리

프로젝트 담당자의 요청에 따라 [게임 개요](overview.md#루미나리모아의-정체성)에 각 요정을 찾는 순간과 기존 이야기 속 장면을 정리했습니다. 새 대사 예시는 검토 중으로 표시했습니다.

## 2026-11-26 · 새 엽서 첫 수령

테스트 페이지에 [새 엽서 첫 수령 표시](currency-adventure.md)를 적용했습니다. 근거는 프로젝트 담당자의 첫 수령 표시 요청과 테스트 소스 `cfa66303`입니다.

## 2026-11-26 · 나리의 임무 목록

주요 섹션의 아코디언을 제거하고 긴 목록에 전체 보기를 적용했습니다. [디자인 가이드](design/index.md) 근거는 프로젝트 담당자의 추천 구성 적용 요청과 테스트 소스 `febd5994`입니다.

## 2026-11-26 · 나리의 임무 탭

프로젝트 담당자의 요청으로 테스트 페이지의 나리 화면을 두 탭으로 나누고 받을 설치물 보상을 수집과 성장 탭 맨 위에 배치했습니다. [디자인 가이드](design/index.md) · 테스트 소스 `21973086`.

## 2026-11-26 · 은하계 배경의 별자리

테스트 페이지에서는 오늘의 별자리 하나에만 연결선을 표시하고, 주변 별빛은 점으로 표시합니다. 배경의 별자리를 누르면 루미의 별자리 달력에서 같은 날짜의 별자리와 진행도를 확인할 수 있습니다. 근거는 프로젝트 담당자의 화면 수정 요청과 테스트 페이지 소스 커밋 `226cc760`입니다.

## 2026-11-26 · 루미의 도안 단서에서 가구 제작

작은 상점에 더해 **루미의 탐험 수첩 → 도안 단서**에서도 발견한 도안으로 가구를 만들 수 있습니다. 미발견 도안에는 해금 단서를 표시합니다. 발견한 도안의 ‘제작하고 놓기’는 해당 재료가 3개 이상일 때 활성화됩니다. 제작하면 재료 3개를 사용해 은하계에 놓고 해당 도안을 목록에서 뺍니다.

근거 · 프로젝트 담당자의 제작 경로 추가 요청과 [게임 변경](https://github.com/crazyjamy/dustgame/commit/1c4270da10a3fc41dfb3204d2d14a50c515b4c35)

## 2026-11-25 · 테스트 페이지 별자리 달력

서울 밤 9시 기준으로 네 별자리 후보의 대표별 고도를 계산해 배경에 하나를 표시합니다. 랜덤 탐험 귀환 보상 수령 시 해당 별자리의 별빛을 한 칸 켜며, 별자리별 누적 진행과 날짜별 동행 별 이름·엽서 수를 저장합니다. 루미의 탐험 수첩과 배경 별자리에서 달력을 엽니다. 근거는 프로젝트 담당자의 적용 요청 및 [테스트 페이지](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site) 배포 184입니다.

## 2026-11-25 · 스켈레톤 애니메이션

[디자인 가이드](design/index.md)에 문장별 재생 순서, 표시 줄 수에 비례하는 재생 시간(한 줄 2초, 두 줄 4초), 모바일 줄바꿈과 동작 줄이기 기준을 기록했습니다.

## 2026-11-25 · 랜덤 탐험 엽서와 가구 도안

엽서 전용 출발 경로를 제거했습니다. 랜덤 탐험 엽서, 귀환 횟수 반영, 도안 그림과 재료 표기를 게임 빌드와 웹 위키에 기록했습니다.

근거 · [빌드 기록](../raw/build-d7b619b5/VERSION.json) · [탐험 구현](../raw/build-d7b619b5/star-trips.mjs)

## 2026-11-25 · 나리의 수집 단서

나리의 ‘다음 수집 단서’에서 위성 온실 바로가기를 제거했습니다. 정수의 필요 수량과 보유 수량은 이 카드에서 확인하고, ‘단서 살펴보기’로 별의 단서를 읽을 수 있습니다.

근거 · [빌드 1.13.81-3dfe0d36](../raw/build-3dfe0d36/VERSION.json)

## 2026-11-25 · 랜덤 탐험과 제작 가구

랜덤 탐험의 조건·보상과 가구 도안, 상점·보관함의 역할, 가구·재료 아이콘 규격을 구현 기준으로 갱신했습니다. 게임 빌드와 대응하는 원본 파일을 보존했습니다.

근거 · [빌드 기록](../raw/build-1974fe9c/VERSION.json) · [아이콘 가이드](../raw/build-1974fe9c/ICON-GUIDE.md)

## 2026-11-24 · 게임 v1.13.81과 웹 위키 갱신

- [성장 단계](dust-growth.md)와 [별 카드 레이아웃](design/index.md)을 갱신하고 [v1.13.76~81 변경 이력](release-history.md)을 기록했습니다.
- 테스트와 공개 게임의 버전 근거를 [저장과 배포](save-release.md)에 기록했습니다.

## 2026-11-24 · 게임 v1.13.75와 웹 위키 갱신

- 캐릭터 이야기 개정본의 게임 반영 상태와 [v1.13.64~75 변경 이력](release-history.md)을 기록했습니다.
- [디자인 가이드](design/index.md)에 별 상세 카드, 골드 아이콘과 정보 표면, 이야기 빛 효과의 기준을 추가했습니다.
- 주제 문서와 웹 위키 HTML을 함께 갱신했습니다. [자료 S25](sources.md)

## 2026-11-24 · 문서 가독성 개선

- 사용자 요청에 따라 주제 문서에 ‘한눈에 보기’ 요약을 추가하고, 긴 문단을 버전별 표와 목록으로 나눴습니다. 대상: [목차](index.md), [게임 개요](overview.md), [별 수집과 성장](dust-growth.md), [방과 가구](room-furniture.md), [재화와 모험](currency-adventure.md), [저장과 배포](save-release.md), [확인이 필요한 사항](open-questions.md)
- 수치와 사실은 바꾸지 않았습니다. 다만 목차·개요·Q4에 남아 있던 이전 배포 버전(비공개 v1.13.35, 게임 저장소 v1.13.27)을 [S23 검증 기록](../raw/v1.13.63/verification.json)에 맞춰 비공개 v1.13.63, 공개 저장소 v1.13.35로 고쳤습니다. 이전 값은 Q4에 이력으로 남겼습니다.
- 웹 위키 스타일(`docs/wiki.css`)의 글자 크기·줄 간격·본문 폭·표·문서 정보 상자를 조정했습니다. Pandoc이 없어 `docs/`의 HTML 본문은 다시 만들지 않았으므로, 위 Markdown 변경은 웹 위키에 아직 반영되지 않았습니다.

## 2026-11-24 · 캐릭터 이야기 개정본과 웹 위키

- [캐릭터 이야기 개정본](../raw/2026-11-24-story-review/star-stories-revised.html)을 원본으로 보관하고 [별 수집과 성장](dust-growth.md) 및 목차에서 연결했습니다. 게임 반영과 배포 상태는 미확인입니다.
- 기존 위키 문서를 브라우저에서 읽을 수 있는 정적 HTML로 만들었습니다. [웹 페이지 구성](../README.md#웹에서-읽기)

## 2026-11-23 · v1.13.63 배포 패키지 및 변경 이력

- v1.13.35 이후 첫날 안내, 첫 별 인사와 첫 이야기 자리 교체, 재화 수령 피드백, 탭·필터와 글래스 모션을 갱신했습니다. [배포 이력](release-history.md)
- 비공개 사이트의 v1.13.63 배포 성공, 소스 자동 테스트 156개와 GitHub Pages용 ZIP 압축 검사를 확인했습니다. 공개 게임 저장소는 v1.13.35이며 v1.13.63은 업로드용으로 전달합니다. [저장과 배포](save-release.md)

## 2026-11-23 · 별이 머무는 곳 v1.13.35와 이야기·기록 통합

- 명시적 이름 변경 요청에 따라 현행 이름을 **별이 머무는 곳**으로 갱신했습니다. 과거 원본과 이름은 보존했습니다.
- 50종의 연결된 성장 이야기, 루미의 관측 노트, 문장별 쉬머와 플로팅 메뉴, 밑줄형 탭 및 필터 위계를 기록했습니다.
- 플레이 행동의 후일담과 은하계 반응, 별 상세의 ‘함께 쓴 이야기’, 개체별 기록과 종별 공동 엽서의 구분, 선택 단서 하나를 기존 주제 문서에 반영했습니다.
- v1.13.35 패키지 명세·버전 파일·릴리스 노트·검증 결과·요청 발췌를 신규 raw 경로에 추가했습니다. 게임 ZIP과 전체 게임 소스는 공개 위키에 추가하지 않고 사용자에게 다운로드로 제공합니다. 기존 raw 파일은 수정하지 않았습니다.
- 자동 테스트 155개 통과와 Chrome PC·390px 미리보기 확인, 비공개 사이트 v1.13.35 배포 성공을 구분해 기록했습니다.
- 게임 저장소 버전 파일 v1.13.27을 재조회했습니다. 이번 작업에서 게임 저장소 업로드와 GitHub Pages 배포를 수행하지 않았습니다. 위키 문서만 GitHub에 업데이트합니다.
- 목차·자료 목록·로그·저장과 배포·미확인 항목을 함께 갱신했습니다.

## 2026-11-23 · v1.13.25~27 변경 및 배포 패키지

- v1.13.25에서 설치물 20종을 별빛 임무 보상으로 전환했습니다. 획득한 설치물은 상점에서 배치하고 골드로 강화합니다.
- v1.13.26에서 같은 종류라면 레벨이 달라도 합칠 수 있게 했습니다. 결과는 두 별 중 높은 레벨보다 한 단계 높습니다.
- v1.13.27에서 별의 골드 생산량을 낮췄습니다. 시작 은하계의 Lv.1 솔라는 20초마다 1골드를 생산하며 30분에 최대 90골드를 모읍니다.
- 비공개 사이트 88~90번 배포 성공, 자동 테스트 125개 통과, GitHub Pages용 ZIP 압축 무결성을 확인했습니다. [배포 이력](release-history.md), [패키지 버전 파일](../raw/v1.13.27/VERSION.json)

## 2026-11-20 · 공개 GitHub Pages v1.13.24 배포

- [공개 저장소 버전](https://github.com/crazyjamy/dustgame/blob/7c80480e3f8519a4b72e81032a6d96644fd96686/VERSION.json)과 [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/44656398886)를 확인했습니다. [운영 버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json)에서도 v1.13.24를 확인했습니다.

## 2026-11-20 · v1.13.24까지 배포 및 UI 점검 기록

- 비공개 사이트 버전 81~87의 배포 성공과 앱 버전 v1.13.18~24를 확인했습니다.
- 별빛 임무, 도감 필터, 별 상세보기, 아이콘 규격과 모바일 접근성 변경을 관련 문서에 반영했습니다.
- Chrome 320px·390px에서 모바일 버튼 크기, 자리 표시, 도감 수치, 팝업 포커스 복원을 검증했습니다. 소스 자동 테스트 123개가 통과했습니다. iPhone Safari 실기기 검증은 미확인입니다.

## 2026-11-19 · v1.13.17까지 배포 이력과 UI 가이드 갱신

- 사이트 버전 76~80번의 배포 성공을 확인했습니다. 비공개 테스트 최신 버전은 v1.13.17, 공개 게임 저장소와 Pages는 v1.13.12입니다.
- PC 팝업 너비, 이야기 첫 읽기 모션과 목차, 설정과 조합·탐사 폼, 스크롤·단일 선택·알림·도움말을 기록했습니다.
- 배포용 ZIP의 압축 무결성과 정적 파일 경로를 확인했습니다. 최신 [버전 파일](../raw/v1.13.17/VERSION.json)과 [디자인 가이드](../raw/v1.13.17/COLOR-TOKENS.md)를 보관했습니다.

## 2026-11-19 · v1.13.12까지 배포 이력 갱신

- 비공개 사이트 56~75번의 성공 상태와 소스 버전을 확인했습니다. 최신 v1.13.12는 21:16 KST에 배포됐습니다.
- 공개 저장소 `main`과 공개 GitHub Pages에서 각각 v1.11.0을 확인했습니다.
- 글래스 UI, 블루 색상, 행성 윤곽, 자유 배치, 탄생 버튼 위치를 기록하고 v1.13.12 원본 자료를 추가했습니다.

## 2026-11-19 · v1.9.4 기준 배포 이력과 구현 업데이트

- 비공개 사이트의 성공 배포 55건을 확인해 [배포 이력](release-history.md)에 기록했습니다. 최신 버전은 v1.9.4입니다.
- 공개 게임 저장소의 v1.7.1 버전 파일과 GitHub Pages용 v1.9.4 ZIP 생성 기록을 [저장과 배포](save-release.md)에 반영했습니다.
- 가구 20종·최대 Lv.10, 별 50종과 이야기 250편, 외곽 관측소 및 파견 경로 명칭을 주제별로 갱신했습니다.
- v1.5.1~v1.9.4 릴리스 노트 발췌와 색상·글자 크기 토큰 문서를 출처에 추가했습니다. 기존 원본은 보존했습니다.

## 2026-11-18 · 초기 구성

- 사용자가 지정한 crazyjamy/lmmwiki 저장소가 비어 있음을 확인했습니다.
- 작고 소중한 먼지 키우기를 위키 주제로 구성했습니다.
- 기존 기획 README와 v1.4.1 ZIP을 원본 그대로 보관하고, ZIP 내부 파일을 변경 없이 풀어 코드 근거로 연결했습니다.
- 이번 사용자 메시지 발췌와 별도 대화 요약에서 전달된 가구 확장 요청을 출처 유형별로 보관했습니다.
- 게임 개요, 먼지 수집·성장, 방·가구, 재화·모험, 저장·배포, 확인할 사항을 작성했습니다.
- 과거 기획과 코드의 성장 방식·재화 사용 차이를 기록했습니다.
- 가구 20종·10단계 확장은 변경 요청으로 남기고 v1.4.1의 10종·5단계와 구분했습니다.
- 목차·자료 목록·위키 관리 규칙을 추가했습니다.
- 원본 체크섬, 압축 해제본의 바이트 일치, 문서 내부 링크, 코드 데이터 개수와 문서 수치를 확인했습니다.
- 브라우저 플레이와 현재 게임 사이트의 배포 상태는 검증하지 않았습니다.

이 기록의 날짜는 위키에 자료를 반영한 날짜입니다. 원본 자료의 작성·배포 날짜를 뜻하지 않습니다.
GitHub 업로드의 완료 여부는 실제 원격 커밋과 실행 결과 보고를 기준으로 판단합니다.

관련 문서: [목차](index.md), [확인이 필요한 사항](open-questions.md)


- 2026-12-09 마지막 관측 UX/카드 보완: 배웅 전후 원고 분리, 보류 상세 복귀, 실제 성장 완료 후계 별 표시, 독립 기억·비교 카드 5% 경계. 기존 생애 주기 정책 유지. 자동 테스트 97개 통과(신규 회귀 2개 포함). 테스트 브랜치 [8e7f0f10](https://github.com/crazyjamy/dustgame/commit/8e7f0f109817ec675a1a32812dae3cb16c37f0a0); 공개판 미반영. [성장 정책](dust-growth.md) · [색상 가이드](design/color.md).
