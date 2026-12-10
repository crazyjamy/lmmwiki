---
분류: 디자인 기초
순서: 6
메뉴: 원화와 아이콘
---

# 원화와 아이콘

<a id="eye-expression-benchmark"></a>

## 2026-12-10 · 눈 표정 벤치마킹 및 감정별 원화 (검토 중)

2026-12-10 사용자 반달 눈·입 감정 피드백 개선 (테스트판): 반달 눈의 폭·높이·곡률 및 끝 라운딩을 조정하고, 기쁨·놀람·슬픔·수줍음·편안함 5종을 실제 별 50종의 성격에 연결. 눈·입·시선·볼·광택·몸 반응을 조합하며 중립에서 목표 표정으로 연속 보간하고 복귀. 감정 검증 1450ms/감소 0ms, 기존 일반/선호 선물 시간과 보상 정책 유지. 슬픔은 독립 감정 검증이며 선물 실패·패널티 없음. 대표 5종×5감정 실제 원화 정적 렌더, 전체 128개 자동 테스트 통과. 실제 모바일 재생 및 FPS 미검증; 기존 쓰다듬기·경제·저장·공개판 미변경. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/702c54eeb0e4df69205e757808ca4632094ae01e).

2026-12-10 사용자 모션 끊김 피드백 개선: 얼굴 SVG 노드를 단계별 교체하지 않고 눈 좌우·입 각각 동일한 4개 cubic 폐곡선의 제어점과 중심/폭/높이/곡률을 연속 보간(smoothstep). 발그레/광택은 투명도와 위치 보간, 원래 얼굴과 접점만 45ms 투명도 전환. 실제 애니메이션 currentTime으로 동기화, 매 프레임 같은 노드 속성만 변경. 몸은 동일 transform 목록 및 구간별 ease-in-out으로 연결, 일반 1100ms/선호 1450ms, 감소 0ms 정책 유지. 50종×3레벨×2선호 조건의 매 1ms 숫자 연속성 및 원래 얼굴 복귀 자동 검사, 대표 5종 7시점 실제 원화 정적 렌더 확인. 전체 npm test 127/127 통과. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/8eef330f685bc9e4fc1a2225c92b1d9116dd1a73), Vercel success. 실제 모바일 재생/FPS는 기존 인증 제한으로 미검증, 공개판 및 게임 저장/경제 미변경.

2026-12-10 사용자 승인 후 테스트판 독립 선물 모션 검증 화면 반영: 일반/선호 표정 분리, 5개 성격과 움브라 윙크·리라 휴식 예외, 4단계 시간 경계 및 기본 얼굴 복귀 구현. 기존 몸 동작과 원화 유지. 모션 감소 시 정적 표정 표시, 재생 중 설정 변경 시 즉시 정적 전환. 50종×2종×3레벨 표정 생성 및 단계 경계 자동 검사, npm test 126/126. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/fb683020151b29d1099b427007a6ffc7e274a427), Vercel success. 실제 모바일 시각·프레임 검증은 인증 제한으로 미완료. 선물 경제 및 공개 게임 미변경.

사용자 피드백: 눈을 곡선으로 바꾼 이후에도 반응이 획일적이다. 기준 [22f9b31](https://github.com/crazyjamy/dustgame/tree/22f9b31edb6c6165c9c3ecb66d0485d9a72b9905/web). 실제 giftMotion 50종 전수 실행: content 10, wink 1, blush 10, joy 10, sleep 10, smile 9. CSS에서는 content/joy가 같은 눈웃음, blush/smile이 같은 열린 눈, 일반·선호가 동일 face를 공유한다. 따라서 사실상 4가지 눈 상태로 수렴하며 강도/시간 증가만으로 감정 차이를 만들기 어렵다.

### 참고 사례 및 적용 원칙

- [다마고치 Paradise 공식 자료](https://toy.bandai.co.jp/assets/products/tamagotchi/documents/paradise_comic1/EN.pdf): 돌봄·수면·기쁨을 눈/입 조합으로 구분. [공식 매뉴얼](https://www.bandai.com/amfile/file/download/file/32/product/1275788/).
- [Slime Rancher 공식 미디어](https://www.slimerancher.com/media/?buy=true), [커뮤니티 상태 표정 문서](https://slimerancher.fandom.com/wiki/Agitation): 단순 얼굴에서도 일반 행복/큰 기쁨/배고픔/불편함을 구별. 이 게임에는 부정적 선물 반응 자체는 도입하지 않음.
- [Nintendo Kirby 개발자 인터뷰](https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-4-kirby-and-the-forgotten-land-part-3/): 캐릭터 고유 성질과 몸의 움직임 연계. 기존 별 실루엣 유지.
- [Rive 독립 작가 인터랙티브 마스코트](https://rive.app/community/files/18720-35184-robot-expressions/): 입력을 따라가는 시선과 감정 상태 변화. 참고 원리만 활용, 타 작품 원화/모션 복제 없음.

![실제 별 원화 기반 독자 표정 검토안](assets/ornaments/expression-sheet.svg)

| 성격 | 일반 선물 | 선호 선물 | 대표 동작 |
|---|---|---|---|
| 조용한 관찰자 | 부드러운 반쯤 열린 눈 | 천천히 눈웃음 후 다시 뜸 | 살짝 기대기 |
| 느긋한 꿈꾸미 | 내려간 눈꺼풀과 작은 미소 | 아래 곡선 감은 눈, 느린 복귀 | 웅크림 |
| 수줍은 다정함 | 시선 아래/옆으로 이동 | 한쪽 눈 먼저 감고 볼 발그레 | 빼꼼 |
| 장난꾸러기 | 둥글게 뜨는 눈 | 큰 눈웃음과 열린 입, 다시 반짝이는 눈 | 통통 |
| 호기심 수집가 | 재료 방향으로 양쪽 시선 이동 | 동그란 큰 눈, 작은 열린 입 | 살펴보기 |

일반/선호별 각각 눈+입+시선 조합을 정의하고 기존 5종 고유 동작·평소 표정과 분리한다. 예: 움브라는 윙크 유지, 로제타는 수줍은 시선, 리라는 느린 휴식. 50종에 성격 공통 조합을 연결하되 종별 고유 행동 우선. 눈 위치/획 굵기/실루엣·Lv.1 입 없음 기준 유지. 눈 감기만 반복하지 않으며 부정적인 선물 평가 없음.

### 타이밍 검토안

- 일반 1100ms 유지: 0–150ms 인지/시선, 150–400ms 표정 변화, 400–800ms 유지, 800–1100ms 평소 표정 복귀.
- 선호 1450ms 유지: 0–180ms 인지, 180–550ms 성격별 강조, 550–1050ms 반응 유지, 1050–1450ms 복귀. 감았다 뜨는 경우 전체 시간 중 감은 상태만 계속 유지하지 않음. 감소 설정은 정적 감정과 대사, 버튼 지연 없음.
- 실제 50종×Lv.3~5×2종, 36px/136px 크기, 모션 감소·연속 터치·시선/눈 감기/복귀 검증 필요. 정적 시안 SVG 15개 초상 렌더/XML 확인. 실제 모션 구현 및 모바일 검증 미진행. 게임 경제·저장·공개판 변경 없음.

<a id="star-eye-curves"></a>

## 2026-12-10 · 별 눈 표정 원화 기준 (테스트판)

기존 타원 눈을 세로 압축하면 이미 감은 선까지 얇아져 부자연스럽게 보이는 문제 개선. 공통 SVG 눈 렌더러에서 기존 타원, 아래로 완만한 감은 눈, 위로 완만한 눈웃음의 3개 독립 형태 사용. 중심 41/59, y48 좌표 유지, 감은 눈 선 2.2와 둥근 끝 유지. 윙크는 한쪽만 눈웃음, 기본 졸림/윙크 원화 유지, 기쁜 반응에만 기존 찡그린 입 대신 미소 적용. Lv.1 입 없음 유지. 기존 성장 원화·색·패턴 그대로. 깜빡임과 편안한 휴식은 타이밍 토큰 유지하고 실제 눈 곡선을 교체, 동작 감소 설정에서는 반복 깜빡임 미재생. 별 상세 쓰다듬기와 은하계 행복·휴식, 독립 선물 모션 검증 화면에 동일 원화 적용. 실제 솔라/로제타/움브라 SVG 정적 비교 확인. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/22f9b31edb6c6165c9c3ecb66d0485d9a72b9905), npm test 125개 통과. 모바일 실제 모션 미검증, 공개 미반영.

<a id="ornament-design-sheet"></a>

## 2026-12-10 · 설치물 장식 디자인 시스템 (검토용 디자인 가이드)

[재료 활용 상세 정책안](../currency-adventure.md#surplus-material-audit)에 따른 디자인 기준이다. 실제 테스트 게임 [49c14fa](https://github.com/crazyjamy/dustgame/tree/49c14fa1c3d0b0c4b5c1e903fe079a6ecaea6f70/web)의 `icons.mjs`, `space-items.mjs`, `furniture-designs.mjs`, `galaxy-theme.css`, `color-tokens.css`에서 기본 SVG 원화와 기존 장식을 그대로 가져와 신규 레이어를 별도로 설계했다. 신규 외형 및 제작 정책은 검토 중이며 게임에는 미반영.

### 비교 시트 (23종, 외형 69개)

![기본 설치물 1–8](assets/ornaments/ornament-sheet-1.svg)

![기본 설치물 9–16](assets/ornaments/ornament-sheet-2.svg)

![기본 설치물 17–20 및 탐험 제작 설치물 21–23](assets/ornaments/ornament-sheet-3.svg)

[신규 장식 SVG path·설치물 ID·재료·비용 데이터](assets/ornaments/ornament-proposals.json). 52×52 viewBox 좌표계에서 장식 레이어를 원화 위에 올린다. 시트는 Lv.2의 86px 확대 비교와 Lv.10의 36px 축소 비교이며, 브라우저의 실제 비스케일 스트로크와 실기기 조명/배경은 별도 검증한다. 23종 모두 원화와 기존/신규 레이어를 렌더링했고 3개 SVG 파일 XML 및 확대/축소 시안의 시각 검토를 완료했다.

### 시각 시스템

| 토큰 | 기준 |
|---|---|
| 원화 | 52×52 좌표, 기존 은색 외곽선 및 실루엣, 면 투명도 유지 |
| 암석 | fill #705a3b / stroke #c5af7f |
| 감람석 | fill #647644 / stroke #bed292 |
| 현무암 | fill #76748d / stroke #bbb9d6 |
| 기존 장식 | 기존 레이어 stroke 1.5 유지 |
| 신규 장식 | 1.3 SVG 좌표 기준, 둥근 조인/캡, 실제 작은 화면에서 기존 non-scaling-stroke 적용 |
| 배경 | 기존 #101216 / 카드 #1F242A; 원화 opacity .65 유지 |

- 재료별 색으로 구분하되 형태로도 구분(암석 각진 패널·표본, 감람석 결정·센서, 현무암 받침·차광·타일). 장식 자체가 설치물 기능을 바꾼 것처럼 보이지 않게 설계한다.
- 장식은 원화의 한두 영역에 집중한다. 창·시계침·센서·중심 천체 등 정체성을 나타내는 부분을 가리지 않고, 기존 52×52 영역/배치·클릭 영역을 유지한다. 장식과 원화를 함께 보았을 때 외형 차이를 식별할 수 있어야 한다.
- 기본·기존·신규 장식은 배타적 선택이며 기존 장식은 삭제하지 않는다. 23종 모두 동일한 미리보기/보유·비보유/재료 부족/장착·해제 UI를 사용하고 Lv.2 해금, Lv.10 강화 완료 상태에서도 변경 가능. 비용 초기안은 신규 외형 3개(암석 8종·감람석 9종·현무암 6종). 귀가의 별모빌은 별도 특별 보상으로 제외.
- 실제 게임 반영 전 36px 보관함, 48px 탐험 설치물, 112px 장식 미리보기와 홈에서 확인. 360/390px 모바일, Lv.2 및 Lv.10, 색상·움직임 감소, 한영, 장식 전후 배치 충돌 및 선호 판정, 이전 저장의 장착 상태 유지 확인. 실제 모바일 플레이 및 저장 변경은 아직 미검증.

<a id="moa-solar-flame"></a>

## 모아 태양 불꽃형 · 공개판

솔라와 구별하기 위해 비대칭으로 솟은 불꽃 몸체와 둥근 하단을 쓴다. 따뜻한 황금빛 입체 음영, 반투명 날개, 눈과 미소는 기존 요정 스타일을 유지하고 소품은 추가하지 않는다. 솔라·루미·나리와 수령용 골드는 유지. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/7e0ed6204c7c2720c163abce250c64856afb53e5). [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f66e47a72a35745f4491c4a3f71b3e86ff421ca3). GitHub Pages 배포 #97 성공.

<a id="collectible-gold-size"></a>

### 2026-12-10 · 수령용 골드 크기 조정 (공개판)

별 위 골드의 표시 크기만 28px에서 24px로 줄인다. 기존 44px 터치 영역, 위치, 세로축 360° 회전과 3초 주기, 모션 감소 설정, 보상·저장 정책은 유지한다. 지갑·상점 등 재화 아이콘은 변경하지 않는다. 공개판 24px 적용. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/536be314ba820d8cd050892a818991e602b2d1a0). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/928c73bace322b661f306411f9b820803ddd8748).

<a id="collectible-gold"></a>

## 2026-12-09 · 별 위 수령용 골드 (공개판)

- 별·요정의 부드러운 입체 스타일에 맞춘 둥근 버터 옐로 동전. 중앙 네 꼭짓점 별 문양, 얇은 밝은 테두리와 은은한 광원.
- 28px 원화, 기존 44px 터치 영역 유지. 3초 주기 세로축 360° 회전(1.2초 회전, 1.8초 정지), 모션 감소/간소화 시 정지. 수령 클릭·수량·생산 주기·저장 및 기존 수령 보상 연출은 유지한다.
- `collectibleGoldArt()` 전용 SVG를 사용하고 지갑·상점·재화 아이콘은 변경하지 않는다. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/c11deb784e26549cd07d3cd180903844d8b1e4e3). [회전 복원 커밋](https://github.com/crazyjamy/dustgame/commit/367e97d5ba0df5e041ffb1e52a29bab063c67c56). [공개 커밋](https://github.com/crazyjamy/dustgame/commit/4802c25fb065fc30e7df826adbe6c8d1e7723ef2). GitHub Pages 배포 성공.

<a id="fairy-portraits"></a>

## 2026-12-09 · 요정 공통 초상 (공개판)

별과 같은 부드러운 파스텔 입체 음영, 작은 타원 눈과 미소, 외곽선 없는 몸체, 반투명 날개를 공통으로 사용한다. 루미는 하늘색 초승달, 모아는 황금빛 둥근 별, 나리는 연보라 봉오리로 구별한다. 나침반·골드·수첩·별 장식은 사용하지 않는다. 공통 SVG 렌더러 `fairyArt()`를 기존 `icon()` 진입점에서 재사용하고, 화면마다 고유 그라데이션 ID를 사용한다. 기존 날개 모션과 움직임 감소 설정, 해금·보상·저장 정책은 유지한다. 은하계, 상점, 첫 안내의 초상에 적용한다. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f5e3d47e3b517dc151447d41accdfdb2372d0fa0). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4a7f877830a6f3a1fbba48714d57af68541bf1a3).

### 기존 원화와 최종 게임 원화 비교

![기존 원화와 최종 소품 없는 요정 SVG 비교](../../docs/design-examples/assets/fairy-before-after.svg)

### 최초 컨셉 일러스트

![루미·모아·나리 최초 컨셉 시안](../../docs/design-examples/assets/fairy-concept.jpg)

초기 시안은 역할별 소품을 포함한 디자인 탐색 자료로 보존한다. 최종 확정안은 소품 없이 몸체·표정·날개만 유지한 공통 SVG이며 위 비교 이미지의 아래 행을 기준으로 한다.




## 2026-12-09 · 부재중 알림 zZ (테스트판)

생활 수첩 내부의 `offline` 기록에서 등장 별 초상이 없을 때 사용하던 책 아이콘을 공통 `uiIcon('away')` zZ로 교체한다. 연보라 `--color-tertiary`, 24px 원본 그리드 안에서 zZ 도형만 55%로 축소하고 중앙 정렬한다. 기존 36px 알림 그림 칸과 행 간격을 유지하며 정적으로 표시한다. 등장 별 초상 및 다른 기록의 책, 상단 생활 수첩 진입 아이콘은 유지한다. Notification V4는 미적용. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/6f2853fe449023438d6b7f0d6395816a417944dd).

## 2026-12-09 · 미발견 별 실루엣 (테스트판)

2026-12-09 공개 웹에 단색 SVG 실루엣 적용. Notification V4는 검토 후보이며 미적용. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/c507389cee0781363ed76f42b370593b4656e7de).

도감 스크롤 중 검정/회색이 번갈아 보이는 현상에 대응해 공통 별 초상의 단색 SVG 방식을 적용한다. 부재 중 알림 아이콘은 useAnimations Notification V4를 후보로 검토하되 아직 적용하지 않는다.

## 2026-12-04 · 공개판 탐험 재료와 이야기

혜성 얼음은 각진 청록색 결정, 소행성 암석 조각은 낮은 갈색 바위, 감람석은 연둣빛 결정, 달 현무암은 짙은 회색 판석으로 그린다. [게임 원화](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/icons.mjs)

별·가구·재료 원화, 조작 아이콘의 움직임, 아이콘 라이선스.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-04
- 출처: 각 항목의 근거 링크. 2026-12-02에 기존 단일 문서 [디자인 가이드](https://github.com/crazyjamy/lmmwiki/blob/2a1820a/wiki/design-guide.md)에서 내용을 바꾸지 않고 주제별로 옮겼습니다.

## 원화와 아이콘

| 리소스 | 재사용 방법 |
| --- | --- |
| UI 아이콘 | `uiIcon()` 또는 `data-ui-icon`으로 24×24 원본을 사용. 16px 보조, 20px 일반, 24px 내비게이션 아이콘. 아이콘 전용 버튼은 접근 가능한 이름을 제공합니다. [UI 아이콘 원본](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/ui-icons.mjs) |
| 별 캐릭터 | `dustArt()`와 `dustPortrait()`로 도감·은하계·탐험에 같은 캐릭터를 표시. 형태와 단계는 `starAppearance()`, 파스텔·희귀 별 빛은 `starLight()`를 사용. [렌더링](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L54-L82) · [별 원화와 색](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/star-art.mjs#L73-L99) |
| 루미·나리·모아 | 탐험 수첩·별빛 임무·골드 수령이라는 각 역할에 맞춰 기존 원화 사용. [요정 역할과 말투 원문](https://github.com/crazyjamy/lmmwiki/blob/afc8124decba4db3a60634073f752db4638aeaaf/wiki/overview.md#루미나리모아의-정체성) · [아이콘 원본](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/icons.mjs) |
| 가구와 재료 | 52×52. 가구와 재료는 [작은 상점의 가구와 재료](#작은-상점의-가구와-재료) 기준을 따릅니다. 작은 돌의자·감람석 등불·달빛 선반을 상점·수첩·보관함·은하계에서 같은 원화로 표시. [그림과 성장 점](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/icons.mjs#L44-L52) · [탐험 목적지와 재료](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/star-trips.mjs#L11-L17) |
| 재화와 엽서 | 골드·반짝이 의미를 색과 아이콘으로 함께 표시. 엽서는 `postcardPaper()`로 발신 별·장소·본문·날짜를 같은 틀에 표시. [재화 아이콘](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/ui-icons.mjs) · [엽서 마크업](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L918-L924) |

<a id="star-growth-shapes"></a>

## 별이 자기 모양을 찾는 다섯 단계

2026-11-30 공개 웹 게임 기준. 처음에는 비슷한 알갱이들이 자라면서 서로 다른 방향으로 뻗는다. 시리온은 꼭짓점이 길어지고, 네뷸라는 꽃잎 사이가 깊어지며, 해왕성은 한쪽에 파인 공간이 생겨 초승달이 된다. [Material Shapes 참고](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes)

![시리온·네뷸라·백색왜성·해왕성의 단계별 윤곽을 왼쪽부터 비교한 그림](../../docs/design-examples/assets/star-growth.svg)

| 단계 | 작은 그림에서 확인할 특징 |
| --- | --- |
| 1 · 우주먼지 | 납작한 알갱이, 둥근 알갱이, 기울어진 알갱이의 세 실루엣으로 시작한다. |
| 2 · 빛방울 | 넓은 모서리, 결정, 봉우리, 꽃잎, 구름, 둥근 지붕, 한쪽으로 흐르는 모양, 긴 타원 등 여덟 계열로 갈라진다. |
| 3 · 별싹 | 각 종의 완성 윤곽을 34% 반영한다. 꽃잎, 각, 패인 면의 방향이 처음 구별된다. |
| 4 · 아기별 | 완성 윤곽을 68% 반영한다. 꼭짓점이 길어지고 굴곡이 깊어진다. |
| 5 · 별 | 50종 각자의 최종 윤곽과 무늬가 나타난다. 이후 레벨에서도 이 모습을 쓴다. |

도감 상세의 다섯 칸, 은하계 초상, 직접 탐사 캐릭터는 같은 단계별 윤곽을 쓴다. 초승달은 몸이 파이는 만큼 얼굴을 안쪽으로 옮긴다. 미발견 별의 도감 카드·단서·상세 초상은 동일한 단색 SVG 윤곽(`--color-outline`)을 사용한다. 원래 캐릭터 색을 CSS brightness/invert 등으로 변환하지 않으며, 발광·그라디언트·몸체 애니메이션을 사용하지 않는다. 스크롤 전후에도 동일 명도를 유지하고 성장 단계의 잠금 표현은 별도 상태로 둔다. [별 수집과 성장](../dust-growth.md) · [로컬 테스트 자료](../sources.md#local-growth-spacing)

<a id="game-icon-motion"></a>

## 게임 조작 아이콘 · 공개 웹 게임

2026-11-30 적용. 메뉴에 마우스를 올리거나, 키보드로 포커스하거나, 터치하면 선택한 조작에 짧은 움직임을 준다. 도감에서는 네 칸이 차례로 반응하고 보관함에서는 뚜껑이 들린다. 책은 페이지, 엽서는 봉투 덮개가 움직인다. 탐험 출발은 종이비행기, 직접 탐사는 조준점, 재료 구매는 카트로 표시한다.

조작 피드백은 한 번 재생한다. 별이 태어나는 동안에는 격자 대기를 반복하고, 가구 제작이나 배치가 끝나면 체크가 한 번 그려진다. 기기·게임의 움직임 감소 또는 게임의 화면 효과 끄기를 적용하면 글과 정지 아이콘으로 같은 상태를 전달한다. [게임 아이콘 원본 가이드](../../raw/2026-11-30-icon-motion/ICON-GUIDE.md) · [useAnimations](https://useanimations.com/#icons)

<a id="game-licenses"></a>

## 게임 코드·에셋 이용 조건과 외부 자료

2026-12-03 기준. 누구나 공식 배포본으로 게임을 플레이할 수 있다. 자체 제작 코드, 별·가구 그림, 이야기, 효과음 등을 복제·수정·재배포하거나 다른 작품에 이용하려면 법령상 허용되는 경우를 제외하고 해당 권리자의 사전 허락이 필요하다. 영리·비영리 목적 모두에 적용된다. 제3자 자료는 각 자료의 이용 조건을 따른다. [게임 이용 조건 원문](../../raw/2026-12-03-game-license/LICENSE)

별의 성장 윤곽은 Material Shapes를 참고했다. AndroidX 공식 도형 구현인 `MaterialShapes.kt`에는 Apache License 2.0이 적용된다. 게임 안에서는 **작은 기록과 설정 → 라이선스와 출처**에서 한·영 안내와 공식 소스를 확인할 수 있다. [공개 게임의 출처 목록](https://github.com/crazyjamy/dustgame/blob/a9fd42e/LICENSES.md) · [Apache License 2.0 원문](https://www.apache.org/licenses/LICENSE-2.0)

### 아이콘과 글꼴 고지

2026-11-30 기준. **작은 기록과 설정 → 라이선스와 출처**에서 항목을 펼치면 사용처와 저작권 원문을 읽을 수 있다. 표준 조작에 맞춘 아이콘은 useAnimations 3.1.1, 별 표시 전환의 눈과 빗금 등 선 도형은 Feather Icons에서 왔다. 두 MIT 아이콘을 수정해 배포할 때도 저작권 표시와 허가문을 함께 제공한다. [아이콘 가이드](../../raw/2026-11-30-game-licenses/ICON-GUIDE.md) · [useAnimations 원문](../../raw/2026-11-30-game-licenses/web/assets/useanimations-LICENSE.txt) · [Feather 원문](../../raw/2026-11-30-game-licenses/web/assets/licenses/feather-MIT.txt)

영문·숫자의 DM Sans와 한글의 Noto Sans KR은 각 글꼴의 SIL OFL 1.1 원문을 제공한다. 같은 메뉴에서 모바일 라이브러리와 빌드 도구의 고지, 장미성운 사진의 촬영자, 천문·디자인 참고 자료를 확인할 수 있다. [게임 라이선스 목록](../../raw/2026-11-30-game-licenses/LICENSES.md) · [확인 자료](../sources.md#local-game-licenses) · [공개 게임의 라이선스 목록](https://github.com/crazyjamy/dustgame/blob/29bfb30a608881e191452d3c73403fdf06df9932/LICENSES.md) · [공개 검증 기록](../save-release.md#public-game-design)

## 가구 원화와 언어 선택 · 테스트판 227

2026-11-27 확정 · 아래 원화 수치는 테스트판 229 기준입니다. 은하계에서는 별의 고유 색과 빛이 먼저 보이고, 가구는 ‘별빛 창가’처럼 어두운 배경 위에 윤곽이 읽히게 그립니다. 일반 설치물 20종과 탐험 제작 가구 3종에 적용합니다.

| 요소 | 그리는 기준 |
| --- | --- |
| 실루엣 | 52×52 안에서 모서리와 선 끝을 둥글게 처리합니다. 작은 돌의자는 납작돌 상판과 두 지지석, 감람석 등불은 연둣빛 결정창, 달빛 선반은 초승달과 선반 받침으로 구분합니다. |
| 선 | 별빛 창가와 같은 은회색 `#A4ABB4`와 불투명도 65%를 사용합니다. 나뭇결·조개 주름 등 작은 선은 `#939DA5`입니다. |
| 면과 빛 | 밝은 회색 `#AAB5C0`을 약 5%, 11%, 16% 농도로 겹쳐 배경이 비치게 합니다. 행성 고리는 원반과 하나의 궤도선으로 그립니다. |
| 성장과 선호 | 레벨 1~10의 선은 화면에서 0.68~0.83px입니다. 가구의 표시 크기가 커져도 선은 굵어지지 않습니다. 좋아하는 설치물의 윤곽은 `#B4BBC1`에 같은 투명도를 적용합니다. |
| 화면 간 일관성 | 은하계 배치, 상점, 보관함, 도안과 가구 이야기에서 같은 실루엣과 색을 씁니다. 테스트판 228부터 제작 재료에도 [상점의 은회색 원화 기준](#작은-상점의-가구와-재료)을 적용합니다. |

[작은 돌의자·감람석 등불·달빛 선반 시각 예시](../../docs/design-examples/index.html#furniture-art)

설정의 ‘언어 · Language’는 왼쪽, 현재 값과 펼침 화살표는 오른쪽에 한 줄로 놓습니다. 선택 영역은 기본 글자 크기에서 120×44px이며, 평상시 배경은 투명하고 키보드 포커스는 윤곽선으로 표시합니다.

## 작은 상점의 가구와 재료

2026-11-27 · 테스트판 228. 별이 먼저 눈에 들어오도록 상점의 가구와 재료에 같은 은회색 윤곽과 차분한 명암을 사용합니다.

| 화면 | 원화 기준 |
| --- | --- |
| 은하계 꾸미기 | 설치물 20종에 같은 은회색 팔레트를 씁니다. 항법 비콘은 받침과 기둥, 삼각 등갓, 짧은 광선을 분리해 작은 크기에서도 알아볼 수 있게 그립니다. |
| 조합 재료 | 그룹 3종, 희귀도 3종, 정수 6종은 각각 다른 외형을 가집니다. 혜성 얼음은 각진 결정면, 이슬은 물방울, 잔불은 안쪽 불꽃으로 구분합니다. |
| 탐험 재료와 제작 도안 | 소행성 암석 조각은 얕은 홈, 감람석 결정은 넓은 결정면, 달 현무암은 납작한 암석층을 강조합니다. 상점, 제작 도안, 루미의 단서에서 같은 재료 그림을 사용합니다. |

재료에도 별빛 창가와 같은 선색과 불투명도를 적용합니다. 외곽선은 0.8px로 고정하고 면에는 가구와 같은 반투명 색을 사용합니다. 가격과 보상의 골드·반짝이 표시는 기존 재화 색상을 사용합니다.

[상점 가구와 제작 재료 시각 예시](../../docs/design-examples/index.html#furniture-art)

[디자인 가이드](index.md) › 원화와 아이콘

## 은하계 탐색 아이콘

2026-12-04 확정 · 하단 네비게이션의 첫 탭 ‘별의 은하계’와 설정의 ‘은하계 성장 지도’는 공통 24×24 고리 행성 아이콘 `planet`을 쓴다. 각 위치의 버튼 크기와 레이블은 기존 네비게이션·설정 행 규격을 따른다.
