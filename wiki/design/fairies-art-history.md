---
분류: 디자인 기초
순서: 7.1
메뉴: 요정 원화 이력
목차: 이력
---

# 요정 원화 이력

모아, 루미, 나리의 원화와 화면을 검토하고 바꾼 기록이다. 지금 쓰는 기준은 [요정 가이드](fairies.md)에 있다.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-26
- 출처: 각 항목의 근거 링크. 2026-12-24에 [원화와 아이콘](art-icons.md)에서 본문을 바꾸지 않고 옮겼다.

제목을 누르면 본문이 열린다. 움직임의 조건과 검사 과정은 [요정 모션 이력](fairies-motion-history.md)에 있다.

<a id="art92"></a>

## 2026-12-26 · 공개 92에서 바뀐 원화

몸짓 24종을 넣으면서 기본 원화도 [몸짓 검토안](../../docs/design-examples/guide-gestures/index.html?v=light-1)의 모습으로 바뀌었다. 공개 81과 92의 코드를 비교했다. [대조 기록](../sources-2026-12-21.md#fairy-guide92)

| 공개 81~91 | 공개 92 |
| --- | --- |
| ![공개 81 원화](../../docs/design-examples/assets/fairies/public81.svg) | ![공개 92 원화](../../docs/design-examples/assets/fairies/public92.svg) |

| 항목 | 공개 81~91 | 공개 92 |
| --- | --- | --- |
| 모아의 불꽃 | 이마에서 이어지는 S자 한 갈래와 빛방울 두 개 | 머리 뒤의 두 갈래. 빛방울은 몸짓을 할 때만 나온다. |
| 루미의 중심색과 그늘 | `#A2DCEF` · `#8286B6` | `#77DDFF` · `#5551A5` |
| 나리의 중심색과 그늘 | `#DDBFEF` · `#997CB7` | `#E4A6FC` · `#693D9F` |
| 눈 | 셋 다 둥근 눈 | 모아는 동그란 눈, 루미는 세로로 긴 눈, 나리는 눈꼬리가 올라간 눈 |
| 볼 | 셋 다 연한 타원 | 모아는 밝은 점 세 개, 루미는 타원, 나리는 분홍 사선 |
| 팔 | 몸에서 떨어진 손 | 어깨부터 손끝까지 이어진 팔 |

**확인할 점** · 루미와 나리의 색은 [공개 81](#soft-moa)에서 연하게 바꾸기 전의 값과 같다. 4단계 작업 기록에는 색을 바꾼 이유가 없다. 의도한 변경인지 프로젝트 담당자에게 확인했다.

<a id="art92-color"></a>

**결정 · 2026-12-26 보류** · 프로젝트 담당자는 색을 지금 그대로 두고 나중에 다시 다루기로 했다. 이후 레벨제를 만들 계획이 있기 때문이다. 레벨제의 대상과 단계, 색이나 모습이 달라지는지는 아직 정하지 않았다. 그때까지 공개 92의 색을 기준으로 쓴다. 게임은 바꾸지 않았다.

<a id="moa-blender"></a>

## 2026-12-26 · 모아의 SVG와 Blender 재질 비교

**연구 종료 · 게임 적용 보류.** 게임 크기인 52px에서는 두 시안의 차이가 작았다. 확대하면 Blender 쪽의 얼굴과 몸통에 둥근 음영이 더 보인다. 프로젝트 담당자는 연구만 기록하고 [백로그](../stellar-life-backlog.md#moa-blender)로 남기도록 요청했다. 현행 요정의 원화와 동작 기준은 그대로다.

[두 시안을 같은 시점에서 비교하기](../../docs/design-examples/moa-blender/index.html) · [세 요정의 손짓 검토안](../../docs/design-examples/guide-gestures/index.html?v=light-1) · [측정과 확인 범위](../sources-2026-12-21.md#moa-blender)

### 손짓에서 달라진 점

처음에는 손 이미지만 옮겨 인사할 때 손이 몸에서 떨어져 보였다. 최종 비교에서는 기존 SVG 검토안처럼 손끝부터 어깨까지 이어진 팔을 그렸다. 양손을 번갈아 흔들고 두 갈래 머리카락과 빛방울이 뒤따른다. 두 시안에 같은 동작을 사용해 재질 차이를 비교했다.

| 비교 항목 | 확인한 내용 |
| --- | --- |
| 기존 SVG 검토안 | 인사, 기쁨, 설렘, 놀람, 수줍음, 졸림, 심심함, 뿌듯함의 여덟 몸짓을 재생한다. 공개 게임에는 일부 동작만 적용됐다. |
| Blender 혼합 시안 | 얼굴·몸통·양발을 Blender에서 투명 WebP 네 장으로 렌더링했다. 팔·표정·머리카락·별빛은 SVG로 움직인다. |
| 용량 | 4초짜리 전신 PNG 96장은 약 10.27MB였다. 최종 비교 화면은 두 시안과 조작부를 합쳐 약 55KB였다. 해상도와 동작 구성이 달라 게임의 용량 절감률로 환산하지 않았다. |

52px에서 보이는 차이는 시안을 나란히 본 정성 평가다. 실시간 3D 구동, 실제 게임의 성능과 배터리 사용량, 루미와 나리의 재질 변경은 검증하지 않았다.

## 공개 81과 80에 적용

공개판에 들어간 순서의 역순이다. 1~11단계의 제목에는 작성 당시 상태인 ‘테스트판’이 남아 있다.

<a id="soft-moa"></a>

### 공개 81 · 세 요정의 색과 상점 모아 · 2026-12-24

[원화 비교와 모아 인사 재생](../../docs/design-examples/fairies-81/index.html) · [동작 시간표](fairies-motion-history.md#shop-moa-81) · [공개 화면 확인](../sources-2026-12-21.md#public81) · [배포 이력](../release-history-2026-12.md#public81)

![위는 공개 80, 아래는 공개 81의 루미·모아·나리](../../raw/2026-12-24-soft-moa/fairy-soft.png)

| 요정 | 공개 80 → 공개 81의 대표 색 | 이마 반사광 한 주기 |
| --- | --- | --- |
| 루미 | 달의 푸른 그림자 `#5551A5` → `#8286B6` | 7초 |
| 모아 | 불꽃 중앙의 자주색 `#6F3363` → `#996685` | 6초 |
| 나리 | 얼굴의 보라색 그림자 `#693D9F` → `#997CB7` | 8.6초 |

이마의 흰 타원은 세 요정 모두 SVG 좌표 기준 가로 6.2, 세로 1.8이다. 눈과 입의 윤곽은 유지했다. [원화 코드](https://github.com/crazyjamy/dustgame/blob/a3b44a6b034ef46d1df93c27b0558990028a19d8/web/icons.mjs)

별 옆에서 요정의 빛이 너무 강해 보이지 않도록 그림자와 볼 색을 연하게 했다.

상점에서 모아는 손을 흔들고 눈웃음을 지은 뒤 쉰다. 가끔 별을 내보이거나 수줍게 끌어안는다. 초상화에 손을 대거나 마우스를 올려도 별을 안는다. 동작 줄이기에서는 눈웃음을 유지한다. [테스트판 확인 기록](../sources-2026-12-21.md#soft-moa)

| 인사 | 눈웃음 | 수줍음 |
|---|---|---|
| ![인사](../../raw/2026-12-24-soft-moa/shop375start.png) | ![눈웃음](../../raw/2026-12-24-soft-moa/shop375joy.png) | ![수줍음](../../raw/2026-12-24-soft-moa/shop375shy.png) |

<a id="fairies-public80"></a>

### 공개 80 · 첫날 안내와 나리의 첫 임무

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 새 기록으로 진입해 375px 화면을 촬영했다. [배포 기록](../release-history-2026-12.md#public80) · [동작 비교](../../docs/design-examples/guide-panels/index.html)

| 첫날 안내 4쪽 | 방에서 나리를 누른 뒤 |
| --- | --- |
| ![처음 만나는 세 요정](../../raw/2026-12-24-fairies-public80/public-intro.png) | ![첫 임무를 설명하는 나리](../../raw/2026-12-24-fairies-public80/public-nari.png) |

<a id="guide-review-12"></a>

### 12단계 · 나리의 보상 표정

[공개 전 검수](fairies-motion-history.md#guide-review-12) · 375px 한국어 테스트판에서 완료 조건을 미리 준비하고 수령 버튼을 눌러 촬영했다.

| 테마 완성 · 기대 | 은하계 이야기 10레벨 · 뿌듯함 |
| --- | --- |
| ![눈을 반짝이는 나리](../../raw/2026-12-24-guide-check/theme.png) | ![활짝 웃는 나리](../../raw/2026-12-24-guide-check/chapter.png) |

<a id="guide-review-11"></a>

### 안내와 보상 창 · 11단계

[인사와 보상 비교 재생](../../docs/design-examples/guide-panels/index.html) · [확인 순서](fairies-motion-history.md#guide-review-11) · [검사 기록](../sources-2026-12-21.md#guide-review-11)

테스트판에서 375px 너비로 촬영했다. 표정과 손끝, 글자 사이의 간격을 함께 본다.

| 첫날 안내 4쪽 | 새 별을 반기는 모아 |
| --- | --- |
| ![첫날 안내의 세 요정](../../raw/2026-12-24-guide-panels/intro-375.png) | ![별과 인사하는 모아](../../raw/2026-12-24-guide-panels/discovery-375.png) |

| 새 도안을 발견한 루미 | 고마움을 받은 나리 |
| --- | --- |
| ![귀환 결과의 루미](../../raw/2026-12-24-guide-panels/trip-375.png) | ![보상 곁의 나리](../../raw/2026-12-24-guide-panels/wish-375.png) |

<a id="guide-review-10"></a>

### 상황별 표정 · 10단계

[일곱 장면 확대 및 52px 비교](../../docs/design-examples/guide-results/index.html) · [반응 조건](fairies-motion-history.md#guide-review-10) · [검사 기록](../sources-2026-12-21.md#guide-review-10)

375px 테스트판에서 결과 창을 닫은 뒤의 모습이다. 위쪽 두 장은 같은 발견에서 이어지는 장면이다.

| 첫 표정 | 약 1.5초 뒤 |
| --- | --- |
| ![새 별을 본 세 요정](../../raw/2026-12-24-guide-results/discovery.png) | ![미소로 바뀐 모아와 나리, 기대하는 루미](../../raw/2026-12-24-guide-results/settled.png) |

| 새 도안을 가져온 루미 | 고마움을 받은 나리 |
| --- | --- |
| ![눈을 반짝이는 루미](../../raw/2026-12-24-guide-results/trip.png) | ![볼을 붉힌 나리](../../raw/2026-12-24-guide-results/wish.png) |

<a id="guide-review-9"></a>

### 별을 만난 세 요정 · 9단계

[확대와 52px 비교 재생](../../docs/design-examples/guide-bond/index.html) · [확인 순서](fairies-motion-history.md#guide-review-9) · [검사 결과](../sources-2026-12-21.md#guide-review-9)

375px 테스트판에서 별을 가까이 끌었다가 조금 물린 장면과 합치기 결과 창을 닫은 뒤의 장면을 담았다. 오른쪽 열은 같은 성장 반응의 서로 다른 순간이다.

| 요정 | 별 가까이 | 합치기 성공 |
| --- | --- | --- |
| 모아 | ![모아 근접](../../raw/2026-12-24-guide-bond/near-fairy.png) | ![모아 성장 반응](../../raw/2026-12-24-guide-bond/moa.png) |
| 루미 | ![루미 근접](../../raw/2026-12-24-guide-bond/near-keeper.png) | ![루미 성장 반응](../../raw/2026-12-24-guide-bond/lumi.png) |
| 나리 | ![나리 근접](../../raw/2026-12-24-guide-bond/near-nari.png) | ![나리 성장 반응](../../raw/2026-12-24-guide-bond/nari.png) |

<a id="guide-review-8"></a>

### 루미와 나리 · 8단계 보상 반응

[확대와 52px로 함께 재생](../../docs/design-examples/guide-personality/index.html) · [확인 순서](fairies-motion-history.md#guide-review-8) · [검사 결과](../sources-2026-12-21.md#guide-review-8)

375px 테스트판을 촬영했다. 루미는 귀환 보고서를 닫은 뒤, 나리는 첫 임무 보상을 받고 방으로 돌아온 뒤의 모습이다.

| 요정 | 첫 장면 | 반응 | 대기 복귀 |
| --- | --- | --- | --- |
| 루미 | ![보상 수령 전](../../raw/2026-12-24-guide-personality/live-lumi-375-before.png) | ![날개를 펴고 두 손을 모은 루미](../../raw/2026-12-24-guide-personality/live-lumi-375-welcome.png) | ![루미 대기](../../raw/2026-12-24-guide-personality/live-lumi-375-after.png) |
| 나리 | ![첫 박수](../../raw/2026-12-24-guide-personality/nari-clap.png) | ![고개를 기울이고 윙크하는 나리](../../raw/2026-12-24-guide-personality/nari-wink.png) | ![나리 대기](../../raw/2026-12-24-guide-personality/nari-end.png) |

<a id="moa-crest"></a>

### 모아 · 테스트판의 일괄 수령

[확대와 실제 크기로 재생](../../docs/design-examples/moa-crest/index.html) · [움직임 기준](fairies-motion-history.md#moa-crest)

| 수령 가능 | 별을 감싸는 순간 | 팔을 펼친 순간 | 대기 복귀 |
| --- | --- | --- | --- |
| ![수령 전](../../raw/2026-12-24-moa-crest/375-ready.png) | ![별 안기](../../raw/2026-12-24-moa-crest/375-hug.png) | ![팔 펴기](../../raw/2026-12-24-moa-crest/375-open.png) | ![기본 불꽃](../../raw/2026-12-24-moa-crest/375-rest.png) |

<a id="guide-drift"></a>

### 7단계 · 별처럼 떠다니는 요정

[세 요정 함께 재생](../../docs/design-examples/guide-drift/index.html) · [나리 임무 카드 재생](../../docs/design-examples/nari-intro/index.html?v=drift1) · [움직임 기준](fairies-motion-history.md#guide-review-7)

| 방 | 오늘 할 일 |
| --- | --- |
| ![세 요정이 있는 방](../../raw/2026-12-24-guide-drift/375.png) | ![나리 임무 카드](../../raw/2026-12-24-guide-drift/320-normal-rest.png) |

<a id="guide-familiar"></a>

### 2026-12-24 · 세 번째 보상일과 재방문 (테스트판)

[사흘 체험하기](../../docs/design-examples/guide-familiar/index.html) · [기본과 비교하기](../../docs/design-examples/guide-welcome/index.html) · [단계별 점검표](fairies-motion-history.md#guide-review-6)

이틀치 기록을 준비한 뒤 게임에서 세 번째 보상을 받았다. 아래 재방문 사진은 세 요정 모두 기준을 채운 저장본으로 촬영했다. 나리가 웃을 때 고리가 입을 가리지 않게 낮췄다.

| 요정 | 세 번째 보상일 | 재방문 |
|---|---|---|
| 모아 | ![모아 골드 수령](../../raw/2026-12-24-guide-familiar/live-familiar-gold-fairy.png) | ![모아의 눈웃음](../../raw/2026-12-24-guide-familiar/live-familiar-welcome-fairy.png) |
| 루미 | ![루미 귀환 보상](../../raw/2026-12-24-guide-familiar/live-familiar-return-keeper.png) | ![두 손을 모은 루미](../../raw/2026-12-24-guide-familiar/live-familiar-welcome-keeper.png) |
| 나리 | ![임무 수령 뒤 나리](../../raw/2026-12-24-guide-familiar/live-familiar-mission-nari.png) | ![반짝이는 눈의 나리](../../raw/2026-12-24-guide-familiar/live-familiar-welcome-nari.png) |

<a id="guide-routine"></a>

### 2026-12-23 · 아침 기지개와 밤 하품 (테스트판)

[세 요정의 아침·낮·밤 비교](../../docs/design-examples/guide-routine/index.html) · [5단계 점검표](fairies-motion-history.md#guide-review-5)

모아는 팔 길이를 유지하며 손을 양옆으로 펼친다. 루미와 나리는 입의 위치에 맞춰 손을 올리는 높이가 다르다. 아래는 테스트판에서 서로 다른 시간과 화면 너비로 확인한 장면이다.

| 모아 · 07시 기지개 | 루미 · 23시 하품 | 나리 · 22시 하품 |
|---|---|---|
| ![기지개를 켜는 모아](../../raw/2026-12-23-guide-routine/live-day-fairy.png) | ![하품하는 루미](../../raw/2026-12-23-guide-routine/live-day-keeper.png) | ![손을 올려 하품하는 나리](../../raw/2026-12-23-guide-routine/live-day-nari.png) |

<a id="guide-greeting"></a>

### 2026-12-23 · 모아의 손짓과 두 가지 화답 (테스트판)

[인사 상대 선택과 0.5배속 재생](../../docs/design-examples/guide-greeting/index.html) · [4단계 점검표](fairies-motion-history.md#guide-review-4)

테스트판에서 모아와 루미는 375px, 나리는 390px 화면을 확대했다. 모아는 별을 든 채 오른쪽 손을 흔들고, 상대는 한 번만 답한다. 나리의 인사에서는 임무 수령 때의 박수와 윙크를 쓰지 않는다.

| 모아 · 손 흔들기 | 루미 · 눈웃음과 끄덕임 | 나리 · 짧은 점프 |
|---|---|---|
| ![손을 흔드는 모아](../../raw/2026-12-23-guide-greeting/live-pair-moa.png) | ![미소 짓는 루미](../../raw/2026-12-23-guide-greeting/live-pair-lumi.png) | ![가볍게 뛰는 나리](../../raw/2026-12-23-guide-greeting/live-pair-nari.png) |

<a id="guide-follow"></a>

### 2026-12-23 · 몸을 뒤따르는 장식 (테스트판)

[0.5배속과 52px로 비교하기](../../docs/design-examples/guide-follow/index.html) · [3단계 점검표](fairies-motion-history.md#guide-review-3)

한국어 375px 테스트판에서 노란 별을 끌 때의 모습이다. 정지 화면에서는 머리카락과 날개의 연결, 고리와 배지 사이의 간격을 살펴본다. 움직이는 순서는 비교 화면에서 확인한다.

| 모아 · 머리끝 | 루미 · 날개 | 나리 · 고리 |
|---|---|---|
| ![모아의 머리카락](../../raw/2026-12-23-guide-follow/live-follow-moa.png) | ![루미의 날개](../../raw/2026-12-23-guide-follow/live-follow-lumi.png) | ![나리의 고리와 배지](../../raw/2026-12-23-guide-follow/live-follow-nari.png) |

<a id="guide-gaze"></a>

### 2026-12-23 · 별을 따라가는 시선 (테스트판)

[직접 움직여 보기](../../docs/design-examples/guide-gaze/index.html) · [2단계 점검표](fairies-motion-history.md#guide-review-2)

한국어 375px 화면에서 별을 끌고 있는 장면을 확대했다. 비교 화면에서 **보상 대기 표정**을 켜면 웃는 눈을 유지한 채 몸만 기울이는 모습도 볼 수 있다.

| 모아 · 넓게 움직이는 눈 | 루미 · 깊은 기울기 | 나리 · 가까운 별에 반응 |
|---|---|---|
| ![모아가 별을 바라보는 장면](../../raw/2026-12-23-guide-gaze/live-zoom-moa.png) | ![루미가 별 쪽으로 기울어지는 장면](../../raw/2026-12-23-guide-gaze/live-zoom-lumi.png) | ![나리가 가까운 별에 반응하는 장면](../../raw/2026-12-23-guide-gaze/live-zoom-nari.png) |

<a id="nari-clap"></a>

### 2026-12-23 · 나리의 임무 보상 축하 (요정 모션 1단계, 테스트판)

[6단계 점검표](fairies-motion-history.md#guide-review) · [검증 기록](../sources-2026-12-21.md#guide-review)

임무 창에서 첫 설치물인 행성 고리를 받고 방으로 돌아왔을 때의 모습이다. 기존 뿌듯한 표정에서 두 손이 맞닿고 고리의 별빛이 따라온다. 두 번째 박수 무렵 한쪽 눈을 감고, 2.7초 뒤 대기 상태로 돌아온다.

| 손을 벌림 | 박수 | 윙크 | 대기 복귀 |
|---|---|---|---|
| ![손을 벌린 나리](../../raw/2026-12-23-guide-review/nari-clap.png) | ![손이 만난 모습](../../raw/2026-12-23-guide-review/nari-apart.png) | ![윙크하는 나리](../../raw/2026-12-23-guide-review/nari-wink.png) | ![다시 대기](../../raw/2026-12-23-guide-review/nari-end.png) |

[세 요정 대기 동작 비교](../../docs/design-examples/guide-idle/index.html)에서 기본 표정과 보상 대기 표정을 바꿔 볼 수 있다. [호흡 주기와 적용 조건](fairies-motion-history.md#guide-idle)

## 비교용 시안과 제안

게임에 그대로 들어가지 않은 검토 자료다. 일부 동작만 골라 적용했다.

<a id="moa-search"></a>

### 모아의 별빛 산책 · 감정 비교 시안

[확대와 0.5배속으로 재생](../../docs/design-examples/moa-search/index.html?v=crown1) · [관찰 순서](fairies-motion-history.md#moa-search)

프로젝트 담당자가 제공한 콘셉트 원화에서 이마와 이어진 금빛 굴곡, 자주색 안쪽과 두 개의 작은 빛방울을 참고했다. 멈춘 뒤에도 기본 불꽃이 남고 이동 중의 잔광만 사라진다.

| 반짝이 쪽으로 | 돌아오는 길 | 멈춘 뒤 |
| --- | --- | --- |
| ![왼쪽으로 휘는 불꽃](../../raw/2026-12-24-moa-search/crown-fly.png) | ![오른쪽으로 흐르는 불꽃](../../raw/2026-12-24-moa-search/crown-return.png) | ![기본 불꽃이 남은 모아](../../raw/2026-12-24-moa-search/crown-stop.png) |

**이전 표정 검토 기록** · 아래는 머리카락을 불꽃으로 바꾸기 전의 모습이다.

| 반짝이 발견 | 수집 직후 | 새 별과 인사 · 확대 |
| --- | --- | --- |
| ![놀란 모아](../../raw/2026-12-24-moa-search/search375notice.png) | ![활짝 웃는 모아](../../raw/2026-12-24-moa-search/search375happy.png) | ![볼을 붉히는 모아](../../raw/2026-12-24-moa-search/search320happy.png) |

<a id="guide-welcome"></a>

### 2026-12-23 · 다시 만나 반가워 (위키 시안)

[표정과 손짓을 함께 재생하기](../../docs/design-examples/guide-welcome/index.html) · [6단계 점검표](fairies-motion-history.md#guide-review-6)

각 그림의 왼쪽은 테스트판의 기본 반응, 오른쪽은 더 반가운 표정과 손짓을 더한 시안이다. 비교 화면을 375px 너비로 캡처했다. 게임에 친밀도 판정을 추가한 화면은 아니다.

| 요정 | 재방문 | 보상 수령 |
|---|---|---|
| 모아 | ![모아의 눈웃음과 손짓](../../raw/2026-12-23-guide-welcome/welcome-visit-fairy.png) | ![골드 모두 받기](../../raw/2026-12-23-guide-welcome/welcome-reward-fairy.png) |
| 루미 | ![루미의 두 손과 고개 기울이기](../../raw/2026-12-23-guide-welcome/welcome-visit-keeper.png) | ![탐험 보상 받기](../../raw/2026-12-23-guide-welcome/welcome-reward-keeper.png) |
| 나리 | ![나리의 반짝이는 눈](../../raw/2026-12-23-guide-welcome/welcome-visit-nari.png) | ![임무 보상 받기](../../raw/2026-12-23-guide-welcome/welcome-reward-nari.png) |

<a id="guide-room"></a>

### 2026-12-23 · 방에서 만나는 세 요정 (테스트판 적용 제안)

[방에서 여섯 상황 재생](../../docs/design-examples/guide-room/index.html) · [원화와 감정 비교](#guide-light) · [확인 범위](../sources-2026-12-21.md#guide-room)

먼저 **골드 수령 → 탐험 복귀 → 임무 보상** 순으로 연결한다. 모아는 방에서 바로 결과를 확인할 수 있다. 루미와 나리는 팝업을 닫고 돌아올 때까지 기다린다. 보상 가능 여부는 기존 배지로 보여 주고, 수령에 성공한 순간에만 담당 요정 한 명이 움직인다.

| 상황 | 테스트판의 기존 반응 | 적용 제안 |
|---|---|---|
| 골드 모두 받기 | 모아 뿌듯함 | 저장에 성공하고 0.22초 뒤 가슴을 펴며 금빛이 번진다. 개별 동전에는 반응하지 않는다. |
| 탐험에서 돌아온 별 맞이 | 루미 기쁨 | [테스트판 적용](#lumi-return) · 두 손을 모으고 날개를 편다. |
| 임무 보상 받기 | 나리 뿌듯함 | 임무 창을 닫으면 윙크하고 고리와 이마의 별이 차례로 빛난다. |
| 별 합치기 | 세 요정이 각자 반응 | 합친 별이 먼저 보이도록 0.44초 뒤 모아만 놀란다. 모아가 없으면 생략한다. |
| 1분 이상 비웠다가 돌아오기 | 세 요정이 각자 반응 | 루미만 손을 흔든다. 탐험 복귀와 겹치면 복귀를 우선한다. |
| 8초간 입력 없음 | 수령 대기 중인 요정을 빼고 한 명씩 순환 | 기존 순환을 유지한다. 예시는 나리가 고리의 별을 굴리는 차례다. 입력이 오면 즉시 멈춘다. |

**구현 순서** · 방의 세 버튼에만 새 원화를 넣고 기존 버튼 영역과 보상 판정은 유지한다. 기존 반응 시간 2.7초와 대기 동작 3.3초에 맞춰 3.2초 원화를 한 번만 재생한다. 같은 요정의 미처리 반응은 마지막 한 건만 남기고 기존 120초 만료를 유지한다. 드래그나 배치 중에는 시작하지 않는다. 동작 줄이기에서는 대표 자세를 정지 표시한다.

**테스트판 확인 기준** · 보상이 없거나 저장에 실패하면 성공 동작이 없어야 한다. 연속 수령과 창 재진입 시 보상과 동작이 중복되지 않아야 한다. 320px 화면에서 별 장식이 숫자를 가리지 않고 기존 버튼 영역으로 눌려야 한다. 현재 시안은 정적인 방 캡처 위에 요정만 재생하므로 이 판정과 실제 저장은 게임 적용 후 확인한다.

<a id="guide-gestures"></a>

### 2026-12-23 · 루미와 나리의 손짓과 몸짓 8종 (검토안)

<a id="guide-light"></a>

**감정색과 별 반짝임** · [세 요정 함께 재생](../../docs/design-examples/guide-gestures/index.html?v=light-1)에서 기쁨을 0.35배속으로 보면 루미의 달 옆 별이 떠오르고, 나리는 두 번 박수칠 때마다 고리의 별이 먼저 빛난 뒤 이마의 별이 따라온다. 모아는 두 번째 점프에서 별이 조금 작게 반짝인다.

일시정지한 채 **감정색**과 **별 반짝임**을 따로 눌러 같은 자세를 비교할 수 있다. 반짝임을 꺼도 고리를 따라 별이 구르거나 모아가 별을 던지는 동작은 유지된다.

| 감정 | 몸에 섞이는 빛 | 별 장식의 반응 |
|---|---|---|
| 인사 | 옅은 살구 | 손을 흔들거나 인사할 때 한 번 |
| 기쁨 | 연노랑 | 날갯짓과 박수, 점프에 맞춰 커졌다 작아짐 |
| 설렘 | 분홍 | 두 번째 박동이 더 크게 보임 |
| 놀람 | 크림 | 짧게 커진 뒤 작게 한 번 더 흔들림 |
| 수줍음 | 살구 | 잠시 뒤 작게 반짝임 |
| 졸림 | 보라 | 천천히 작아지고 어두워짐 |
| 심심함 | 민트 | 기지개와 별을 굴리거나 던지는 시점에 반응 |
| 뿌듯함 | 금빛 | 자세를 잡을 때 한 번 빛남 |

몸색은 동작이 끝나면 기본 원화 색으로 돌아온다. 눈과 입, 볼터치의 색은 유지한다. 방에서 줍는 반짝이는 이번 변경 대상에 포함하지 않았다.

**눈매와 볼터치** · 인사에서 기본 눈매를 보고, 기쁨과 뿌듯함을 번갈아 선택해 웃는 눈을 비교할 수 있다. 입 모양과 몸짓은 유지했다.

| 요정 | 눈매와 표정 | 볼터치 |
|---|---|---|
| 루미 | 세로로 둥근 눈에 작은 빛점이 맺힌다. 기쁠 때는 눈이 높게 휘고 졸릴 때는 살짝 감긴다. | 작고 옅은 타원형 홍조가 수줍을 때 진해진다. |
| 나리 | 눈꼬리가 살짝 올라간다. 기쁘면 두 눈을 꼭 감고 뿌듯하면 윙크한다. | 짧은 사선 두 줄이 감정에 따라 세 줄로 늘어난다. |
| 모아 | 동그란 눈에 큰빛과 작은빛이 함께 맺힌다. 웃을 때는 눈이 높게 휜다. | 둥근 홍조 위에 작은 별빛 주근깨가 세 점씩 있다. |

[세 요정의 동작 비교](../../docs/design-examples/guide-gestures/index.html?v=light-1) · [루미 기본 원화](../../docs/design-examples/guide-gestures/lumi.svg?v=lumi-2) · [루미 표정 8종 확대](../../docs/design-examples/guide-gestures/lumi-poses.png?v=light-1) · [나리 기본 원화](../../docs/design-examples/guide-gestures/nari.svg) · [검토 기록](../sources-2026-12-21.md#guide-gestures)

루미는 감정이 날개 끝까지 번지고 나리는 몸을 움직인 뒤 고리가 한 박자 늦게 따라온다. 모아처럼 팔은 짧고 둥글게 이어지며 몸과 손목의 테두리를 없앴다. 달빛과 별빛은 잠깐 떠올랐다가 흐르듯 사라진다.

**기쁨**을 0.35배속으로 재생하면 루미가 손을 모으고 기다리는 동안 나리는 두 번 박수를 친다. **수줍음**에서는 루미의 날개가 앞으로 감기는 순간을 멈춰 52px 크기에서도 손과 날개가 구분되는지 살펴본다.

| 감정과 상황 | 루미 | 나리 |
|---|---|---|
| 인사 | 한 손 흔들기 | 고개 숙이기 |
| 기쁨 | 두 손 모아 반기기 | 두 번 박수 치기 |
| 설렘 | 한 손을 가슴에 대기 | 손을 모으고 들썩이기 |
| 놀람 | 양팔과 날개 펼치기 | 기울어진 고리 붙잡기 |
| 수줍음 | 날개로 몸 감싸기 | 손끝 꼼지락거리기 |
| 졸림 | 두 손을 베고 눕기 | 입을 가리고 하품하기 |
| 심심함 | 날개를 펴며 기지개 켜기 | 고리 위로 별빛 굴리기 |
| 뿌듯함 | 손 모아 끄덕이기 | 팔짱 끼고 가슴 펴기 |

![루미, 나리, 모아의 동작별 대표 자세](../../docs/design-examples/guide-gestures/poses.png?v=light-1)

위키 검토용이며 게임에는 아직 반영하지 않았다.

<a id="moa-gestures"></a>

### 2026-12-23 · 모아의 손짓과 몸짓 8종 (검토안)

머리 뒤의 두 점은 두 갈래 머리카락에서 번갈아 피어나는 빛방울이다. 처음에는 머리카락을 따라 움직이다가 뒤로 흘러가며 작아지고 사라진다. 두 빛방울이 모두 사라진 뒤 잠깐 쉬었다가 다시 나타난다. **기쁨**을 0.35배속으로 재생하면 점프하는 동안 빛방울이 떨어져 나가는 모습을 볼 수 있다.

[모아의 머리카락과 빛방울 움직임 보기](../../docs/design-examples/moa-gestures/index.html?v=light-1) · [수정 전](../../docs/design-examples/moa-gestures/poses-before-flow.png) · [수정 후](../../docs/design-examples/moa-gestures/poses.png?v=drift-1)

인사와 만세에서는 손이 몸에서 너무 멀어지지 않도록 팔을 줄였다. 얼굴을 가리거나 눈을 비빌 때는 손이 닿는 위치를 유지했다. 두 갈래 머리카락은 머리 쪽에서 끝으로 갈수록 크게 휘며, 긴 쪽이 조금 더 늦게 따라온다. 기쁨에서는 착지한 뒤의 흔들림을, 졸림에서는 잔잔하게 흐르는 머리카락을 비교할 수 있다.

머리·몸통·다리·꼬리의 외곽선을 빼고 팔과 같은 방식으로 색과 명암으로만 형태를 구분했다. 표정과 손에 든 별빛의 선은 유지했다. 검토 화면의 기본 원화와 움직이는 모아에 모두 적용했다.

[모아 동작 재생하기](../../docs/design-examples/moa-gestures/index.html?v=light-1) · [외곽선 없는 기본 SVG](../../docs/design-examples/moa-gestures/moa-soft.svg?v=faces-1) · [제작 및 검증 기록](../sources-2026-12-21.md#moa-gestures)

[손목 수정 전](../../docs/design-examples/moa-gestures/poses-before.png) → [손과 팔을 이은 모습](../../docs/design-examples/moa-gestures/poses-arm-only.png) → [몸 전체의 윤곽선을 뺀 모습](../../docs/design-examples/moa-gestures/poses-before-flow.png)

![인사, 만세, 두 손을 볼에 대기, 입 가리기, 손 사이로 보기, 눈 비비기, 별빛 던지고 받기, 허리에 손 얹기](../../docs/design-examples/moa-gestures/poses.png?v=drift-1)

모아의 머리와 몸통, 양팔과 손, 두 발, 꼬리, 별빛을 나눠 움직인다. 확대 화면과 52px 화면은 같은 순간을 보여 준다. 재생 막대를 움직이면 그 시점에 멈춘다.

| 동작 | 비교할 부분 |
| --- | --- |
| 인사 | 양손이 시차를 두고 흔들릴 때 손이 얼굴 양쪽에서 잘 보이는지 |
| 기쁨 | 웅크리고 만세한 뒤 두 번째로 낮게 뛰는 흐름이 자연스러운지 |
| 설렘 | 두 볼을 감싸도 반짝이는 눈이 보이는지 |
| 놀람 | 눈이 커진 뒤 두 손이 입가에 모이는지 |
| 수줍음 | 얼굴을 가렸다가 한 손을 내리면 눈이 드러나는지 |
| 졸림 | 고개를 기울이고 한쪽 눈을 비비는 손이 눈에 닿는지 |
| 심심함 | 별빛이 한 손에서 다른 손으로 날아갈 때 눈이 따라가는지 |
| 뿌듯함 | 팔꿈치를 펴고 허리에 손을 얹은 자세가 작은 크기에서도 읽히는지 |

이번 검토는 모아만 대상으로 한다. 인사는 [테스트판의 평온 표정](#fairy-moods)으로 시작하는 별도 동작이다. 게임과 루미·나리의 동작은 그대로 두었다.

<a id="fairy-review"></a>

### 2026-12-23 · 세 요정의 원화와 모션 검토안

[감정 7가지와 움직임 비교하기](../../docs/design-examples/fairies/index.html) · [기존 테스트판 원화](#fairy-originals)

![검토용 모아, 루미, 나리 원화](../../docs/design-examples/fairies/lineup.svg)

| 원화 | 평소와 기쁠 때 | 적용 전에 살펴볼 점 |
| --- | --- | --- |
| [모아 · 황금빛 혜성](../../docs/design-examples/fairies/moa.svg) | 두 갈래 꼬리를 흔들고 골드가 모이면 두 번 뛴다. | 52px에서 솔라와 구별되는지, 오른쪽 위 골드 표시가 꼬리를 가리지 않는지 확인한다. |
| [루미 · 초승달](../../docs/design-examples/fairies/lumi.svg) | 날갯짓하며 천천히 떠다니다 귀환한 별 쪽으로 기울어 반긴다. | 초승달 안의 별빛이 귀환 알림처럼 보이지 않는지 살핀다. |
| [나리 · 고리 행성](../../docs/design-examples/fairies/nari.svg) | 고리를 기울이다 보상이 생기면 두 번 끄덕인다. | 수줍거나 놀랄 때 고리가 표정을 가리지 않는지 살핀다. |

먼저 **정지 원화**로 윤곽과 얼굴을 비교하고, **다시 보기**로 기쁨·놀람처럼 한 번만 나오는 동작을 확인한다. 세 요정이 함께 반응하는 것은 비교를 위한 연출이다. 게임의 이벤트 연결과 원화 교체는 검토 후 결정한다. [검토 범위](../sources-2026-12-21.md#fairy-review)

## 이후 바뀐 원화와 동작

뒤의 기획으로 대체됐다. 새 작업의 기준으로 쓰지 않는다.

<a id="guide-depth"></a>

### 이전 시안 · 발밑 그림자

2026-12-24 · [그림자 켜기와 끄기](../../docs/design-examples/guide-depth/index.html) · [부유 높이와 주기](fairies-motion-history.md#guide-review-7) · [검사 결과](../sources-2026-12-21.md#guide-depth)

| 한국어 375px | 영어 1280px |
| --- | --- |
| ![모바일 방](../../raw/2026-12-24-guide-depth/375.png) | ![PC 방](../../raw/2026-12-24-guide-depth/1280.png) |

테스트판에서 각 요정이 뜨는 시점에 맞춰 멈춘 화면이다. 루미의 날개 아래, 모아의 발끝, 나리의 고리 아래에 남는 빛을 비교한다.

<a id="nari-intro"></a>

### 나리 · 임무 카드의 인사와 대기

**이전 시안** · 아래는 그림자를 검토할 때의 기록이다. [현재 나리 재생](../../docs/design-examples/nari-intro/index.html?v=drift1)

| 변경 전 | 변경 후 | 임무 완료 |
| --- | --- | --- |
| ![기존 대기](../../raw/2026-12-24-nari-intro/320-normal-rest.png) | ![그림자가 있는 대기](../../raw/2026-12-24-nari-shadow/320-normal-rest.png) | ![보상 카드](../../raw/2026-12-24-nari-shadow/375-earned-intro.png) |

**이전 버전의 인사 동작 기록**

2026-12-24 · [확대·반속 재생](../../docs/design-examples/nari-intro/index.html) · [동작 기준](fairies-motion-history.md#nari-intro) · [검증 기록](../sources-2026-12-21.md#nari-intro)

| 눈웃음과 손짓 | 인사 뒤 대기 | 첫 임무 |
| --- | --- | --- |
| ![인사](../../raw/2026-12-24-nari-intro/320-normal-intro.png) | ![대기](../../raw/2026-12-24-nari-intro/320-normal-rest.png) | ![첫 임무](../../raw/2026-12-24-nari-intro/390-first-intro.png) |

기존 나리 원화의 눈과 손, 고리와 별을 따로 움직인다. 왼쪽 두 화면에서 카드 제목과 버튼이 같은 자리에 남는지 비교한다.

<a id="lumi-return"></a>

### 2026-12-23 · 루미가 탐험에서 돌아온 별을 반길 때 (테스트판 2단계)

[테스트 게임](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [재생 조건](fairies-motion-history.md#lumi-return) · [검증 기록](../sources-2026-12-21.md#lumi-return)

방 오른쪽 위의 루미를 누르고 탐험 보상을 받은 다음 결과 창을 닫는다. 루미가 두 손을 모으며 날개를 펴고, 몸에 밝은 달빛이 번지며 초승달 옆 별이 떠오른다. 수령 전에 보이던 숫자와 웃는 얼굴은 보상이 준비됐다는 표시다.

| 수령 전 | 방으로 돌아온 순간 | 기본 자세 복귀 |
|---|---|---|
| ![보상 대기](../../raw/2026-12-23-lumi-return/live-lumi-375-before.png) | ![두 손을 모은 루미](../../raw/2026-12-23-lumi-return/live-lumi-375-welcome.png) | ![기본 자세](../../raw/2026-12-23-lumi-return/live-lumi-375-after.png) |

<a id="moa-gold"></a>

### 2026-12-23 · 모아가 골드를 모두 받았을 때 (테스트판 1단계)

[테스트 게임](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [실제 방 375px](../../raw/2026-12-23-moa-gold/livemoa375.png) · [모션과 재생 조건](fairies-motion-history.md#moa-gold) · [검증 기록](../sources-2026-12-21.md#moa-gold)

모아가 있는 방에서 동전이 생기면 오른쪽 아래 모아를 누른다. 획득량이 왼쪽에 뜨고 모아가 금빛으로 물들며 가슴을 편다. 볼에 빛점이 보이고 가슴과 이마의 별이 차례로 반짝인다. 아래는 테스트판에서 같은 버튼을 확대한 모습이다.

| 수령 전 | 수령 직후 | 별빛 | 기본 자세 복귀 |
|---|---|---|---|
| ![받을 골드가 있는 모습](../../raw/2026-12-23-moa-gold/moa-before.png) | ![금빛 모아와 획득량](../../raw/2026-12-23-moa-gold/moa-proud.png) | ![이마와 가슴 별빛](../../raw/2026-12-23-moa-gold/moa-star.png) | ![기본 자세](../../raw/2026-12-23-moa-gold/moa-rest.png) |

[여섯 상황 시안](#guide-room) 중 모아의 골드 수령, [루미의 탐험 복귀](#lumi-return), [나리의 임무 보상](#nari-clap)을 테스트 게임에 반영했다. 나리는 시안의 팔짱을 두 번의 박수로 바꿨다.

<a id="fairy-moods"></a>

### 2026-12-23 · 세 요정의 기본 원화와 성격 (테스트판)

[표정과 모션 직접 비교하기](../../docs/design-examples/fairy-moods/index.html) · [감정 24종 한눈에 보기](../../docs/design-examples/fairy-moods/atlas.png) · [테스트판 검증](../sources-2026-12-21.md#fairy-moods)

![왼쪽부터 별빛을 안은 모아, 초승달 루미, 고리 행성 나리의 기본 원화](../../docs/design-examples/fairy-moods/portraits.svg)

#### 기본 원화 · 투명 배경 SVG

| 원화 | 성격 | 몸짓으로 드러나는 특징 |
| --- | --- | --- |
| [모아 · 황금빛 혜성](../../docs/design-examples/fairy-moods/moa.svg) | 작은 빛도 놓치지 않는 발랄한 수집가 | 심심하면 손안의 별빛을 굴리고, 수줍으면 입가로 들어 올린다. |
| [루미 · 초승달](../../docs/design-examples/fairy-moods/lumi.svg) | 돌아오는 별을 기다리는 다정한 여행자 | 먼 곳을 올려다보다 졸리면 옆으로 기운다. 귀환을 확인한 뒤에는 눈을 감고 안도한다. |
| [나리 · 고리 행성](../../docs/design-examples/fairy-moods/nari.svg) | 다음 할 일을 찾는 호기심 많은 안내자 | 놀라면 고리가 기울고 수줍으면 고리를 볼 가까이 올린다. 임무를 마치면 눈꼬리가 올라간다. |

#### 같은 상황에서 달라지는 반응

| 상황 | 모아 | 루미 | 나리 |
| --- | --- | --- | --- |
| 1분 이상 자리를 비운 뒤 복귀 | 설렘 | 기쁨 | 수줍음 |
| 별 합치기 성공 | 놀람 | 설렘 | 뿌듯함 |
| 각자 맡은 보상이 준비됨 | 골드 앞에서 두 팔을 벌린다. | 귀환한 별을 향해 기울어진다. | 임무 보상을 알리며 끄덕인다. |
| 보상 수령 성공 | 모아로 골드를 모으면 별빛을 내민다. | 귀환한 별을 맞이하고 편안히 웃는다. | 임무 보상을 받으면 고리를 기울여 미소 짓는다. |

결과 창을 닫고 은하계로 돌아오면 반응이 약 2.7초 동안 이어진다. 2분 넘게 지난 반응은 건너뛴다. 이후 받지 않은 보상이 있으면 기쁨으로, 없으면 평온으로 돌아간다. 약 8초간 입력이 없으면 보상이 없는 요정이 한 번에 하나씩 다른 표정을 보인다. 모션 감소 시에는 표정과 자세로 감정을 구분한다.

![평온, 기쁨, 설렘, 놀람, 수줍음, 졸림, 심심함, 뿌듯함을 세 요정별로 비교한 표](../../docs/design-examples/fairy-moods/atlas.png)

[이전 원화와 동작 비교](#fairy-soft) · [모아의 콘셉트 원화](#moa-comet)

<a id="fairy-soft"></a>

### 2026-12-23 · 세 요정의 빛과 움직임 (테스트판)

[이전 원화와 새 모션 비교하기](../../docs/design-examples/fairy-motion/index.html) · [게임 화면과 검증 결과](../sources-2026-12-21.md#fairy-soft)

![위쪽의 작은 그림은 이전 원화, 아래쪽은 새 모아·루미·나리](../../docs/design-examples/fairy-motion/rest.png)

몸의 외곽선은 SVG 좌표 기준 0.25로 가늘게 하고, 세 요정의 눈에 작은 반사광을 넣었다. 모아의 기존 외곽선은 부위에 따라 0.65~0.8이었다. 눈웃음과 고리처럼 작은 화면에서도 알아봐야 하는 부분은 두께를 유지한다.

| 게임용 원화 | 평소 | 받을 것이 생겼을 때 |
| --- | --- | --- |
| [모아 · 혜성](../../docs/design-examples/fairy-motion/fairy.svg) | 몸이 떠오른 뒤 꼬리가 조금 늦게 따라온다. 졸릴 때 몸을 낮추는 폭을 줄였다. | 골드가 준비되면 두 팔을 0.45초에 걸쳐 열고 두 번째에는 조금 더 낮게 뛴다. |
| [루미 · 초승달](../../docs/design-examples/fairy-motion/keeper.svg) | 달 안쪽에 작은 별빛을 두고 양 날개를 천천히 움직인다. | 탐험에서 돌아온 별을 맞으며 몸을 가볍게 기울인다. |
| [나리 · 고리 행성](../../docs/design-examples/fairy-motion/nari.svg) | 보랏빛 몸 앞뒤의 고리가 한 축을 따라 기울어진다. | 임무 보상이 생기면 두 번째는 가볍게 끄덕인다. |

![보상이 준비된 모아·루미·나리의 눈웃음과 자세](../../docs/design-examples/fairy-motion/joy.png)

비교 화면의 **보상 준비**는 세 반응을 한꺼번에 보여 준다. **느리게**는 0.35배속, **52px**은 모바일 표시 크기다. 게임에서는 각 요정의 실제 상태에 따라 따로 반응한다. [모아의 콘셉트 원화](#moa-comet)와 [세 요정의 감정 7종 검토안](#fairy-review)은 이전 기록으로 보관한다.

<a id="moa-comet"></a>

### 2026-12-23 · 별빛을 모으는 혜성 정령 모아 (테스트판)

모아는 작은 두 손으로 별빛을 안고 다닌다. 금빛 가장자리 안쪽에 살구색과 자줏빛 성운이 흐르고, 머리에서 이어진 두 갈래 꼬리가 몸을 따라 흔들린다. 태양의 불꽃에서 태어난 설정과 골드를 한 번에 모으는 역할은 유지한다.

#### 콘셉트 원화

![별빛을 안은 모아, 두 팔을 벌려 기뻐하는 모아, 웅크리고 잠든 모아](../../docs/design-examples/assets/moa-comet/concept.png)

[원화 원본 PNG](../../docs/design-examples/assets/moa-comet/concept.png) · [이전 금빛 종](#fairy-bell) · [초기 혜성 시안](#fairy-review)

#### 게임용 원화와 움직임

![게임용 모아의 평소, 졸림, 골드 수령 가능 표정](../../docs/design-examples/assets/moa-comet/poses.svg)

| 투명 배경 SVG | 은하계에서 보이는 모습 |
| --- | --- |
| [평소](../../docs/design-examples/assets/moa-comet/rest.svg) | 두 손으로 별빛을 안고 눈을 깜박인다. |
| [졸림](../../docs/design-examples/assets/moa-comet/sleep.svg) | 골드가 모이는 동안 가끔 눈을 감고 몸을 낮춘다. |
| [기쁨](../../docs/design-examples/assets/moa-comet/joy.svg) | 골드가 준비되면 두 번 뛰고, 받을 때까지 팔을 벌리며 웃는다. |

작은 화면에서는 눈과 손이 구분되도록 원화의 빛 입자와 반사를 줄였다. 모션 감소 시에도 골드를 받을 수 있는지 표정과 배지로 구분한다. 루미와 나리의 원화는 유지했다. [테스트 화면과 검증 기록](../sources-2026-12-21.md#moa-comet)

<a id="fairy-bell"></a>

### 2026-12-23 · 불꽃을 단 금빛 종과 요정의 표정 (테스트판)

작은 화면에서 솔라와 구분하도록 모아의 몸을 넓은 밑단과 방울이 있는 금빛 종으로 바꿨다. 꼭대기의 작은 불꽃은 태양에서 태어난 설정을 잇는다. 홈에서 세 요정은 서로 다른 때에 눈을 깜박인다. 골드가 준비되면 모아는 좌우로 흔들리고, 귀환한 별이 있으면 루미는 떠오르고, 임무 보상이 있으면 나리는 두 번 끄덕인다. 받을 것이 있는 동안에는 눈웃음과 볼 홍조가 남는다. 모션 줄이기에서는 표정으로만 알린다. [근거와 화면](../sources-2026-12-21.md#fairy-bell)

<a id="fairy-originals"></a>

#### 세 요정의 원화와 표정

![위에서부터 모아, 루미, 나리. 왼쪽은 평소 표정이고 오른쪽은 보상이 준비됐을 때의 눈웃음과 홍조다.](../../docs/design-examples/assets/fairies/expressions.svg)

테스트판의 `fairyArt()`가 그린 SVG에서 표정별로 눈과 볼의 표시 상태를 고정했다. 아래 파일은 배경이 투명하며 날개와 몸의 움직임은 정지한 상태다.

| 요정 | 기본 원화 | 웃는 원화 |
| --- | --- | --- |
| 모아 | [금빛 종](../../docs/design-examples/assets/fairies/moa.svg) | [골드가 모였을 때](../../docs/design-examples/assets/fairies/moa-happy.svg) |
| 루미 | [초승달](../../docs/design-examples/assets/fairies/lumi.svg) | [별이 돌아왔을 때](../../docs/design-examples/assets/fairies/lumi-happy.svg) |
| 나리 | [봉오리](../../docs/design-examples/assets/fairies/nari.svg) | [임무 보상이 생겼을 때](../../docs/design-examples/assets/fairies/nari-happy.svg) |

#### 모아의 실루엣 변화

![공개 72의 불꽃 모아와 테스트판의 금빛 종 모아를 같은 배율로 비교](../../docs/design-examples/assets/fairies/moa-comparison.svg)

[공개 72 원화](../../docs/design-examples/assets/fairies/moa-public72.svg)에서 몸 전체를 이루던 불꽃을 종 꼭대기로 옮겼다. 넓게 퍼지는 밑단과 아래로 드러나는 방울이 솔라와 구별되는 부분이다. [게임 원본과 추출 기준](../sources-2026-12-21.md#fairy-originals)

<a id="fairy-portraits"></a>

### 2026-12-09 · 요정 공통 초상 (공개판)

별과 같은 부드러운 파스텔 입체 음영, 작은 타원 눈과 미소, 외곽선 없는 몸체, 반투명 날개를 공통으로 사용한다. 루미는 하늘색 초승달, 모아는 황금빛 둥근 별, 나리는 연보라 봉오리로 구별한다. 나침반·골드·수첩·별 장식은 사용하지 않는다. 공통 SVG 렌더러 `fairyArt()`를 기존 `icon()` 진입점에서 재사용하고, 화면마다 고유 그라데이션 ID를 사용한다. 기존 날개 모션과 움직임 감소 설정, 해금·보상·저장 정책은 유지한다. 은하계, 상점, 첫 안내의 초상에 적용한다. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f5e3d47e3b517dc151447d41accdfdb2372d0fa0). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/4a7f877830a6f3a1fbba48714d57af68541bf1a3).

#### 기존 원화와 최종 게임 원화 비교

![기존 원화와 최종 소품 없는 요정 SVG 비교](../../docs/design-examples/assets/fairy-before-after.svg)

#### 최초 컨셉 일러스트

![루미·모아·나리 최초 컨셉 시안](../../docs/design-examples/assets/fairy-concept.jpg)

초기 시안은 역할별 소품을 포함한 디자인 탐색 자료로 보존한다. 최종 확정안은 소품 없이 몸체·표정·날개만 유지한 공통 SVG이며 위 비교 이미지의 아래 행을 기준으로 한다.

<a id="moa-solar-flame"></a>

### 모아 태양 불꽃형 · 공개판

솔라와 구별하기 위해 비대칭으로 솟은 불꽃 몸체와 둥근 하단을 쓴다. 따뜻한 황금빛 입체 음영, 반투명 날개, 눈과 미소는 기존 요정 스타일을 유지하고 소품은 추가하지 않는다. 솔라·루미·나리와 수령용 골드는 유지. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/7e0ed6204c7c2720c163abce250c64856afb53e5). [공개 커밋](https://github.com/crazyjamy/dustgame/commit/f66e47a72a35745f4491c4a3f71b3e86ff421ca3). GitHub Pages 배포 #97 성공.
