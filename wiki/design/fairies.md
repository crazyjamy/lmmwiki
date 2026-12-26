---
분류: 디자인 기초
순서: 7
메뉴: 요정
---

# 요정 가이드

모아, 루미, 나리를 그리거나 새 장면에 넣을 때 쓰는 현재 기준.

- 기준 날짜: 2026-12-26 · [공개 86](../release-history-2026-12.md#public86)
- 최종 수정일: 2026-12-26
- 출처: 공개판 [원화](https://github.com/crazyjamy/dustgame/blob/5a01264/web/icons.mjs) · [표정과 반응 조건](https://github.com/crazyjamy/dustgame/blob/5a01264/web/fairy-moods.mjs) · [움직임](https://github.com/crazyjamy/dustgame/blob/5a01264/web/dust-growth.css). [대조 기록](../sources-2026-12-21.md#design86)

| 찾는 것 | 이동 |
| --- | --- |
| 모습과 색 | [세 요정](#fairies) · [그릴 때 지킬 점](#drawing) |
| 상황에 맞는 표정 | [표정 여덟 가지](#moods) · [행동별 반응](#reactions) |
| 움직임의 시간 | [가만히 있을 때](#idle) · [방 밖의 화면](#panels) |
| 새 장면 만들기 | [적용 순서](#reuse) |
| 바뀐 이유와 이전 모습 | [바뀐 기획](#changes) · [원화 이력](fairies-art-history.md) · [모션 이력](fairies-motion-history.md) |

<a id="fairies"></a>

## 세 요정

![공개 81의 모아, 루미, 나리 기본 원화](../../docs/design-examples/assets/fairies/public81.svg)

| 요정 | 모습 | 손과 장식 | 역할 |
| --- | --- | --- | --- |
| 모아 | 둥근 금빛 얼굴. 이마에서 S자 불꽃이 이어지고 끝에 빛방울 두 개가 있다. | 가슴 앞에서 두 손으로 별을 안는다. 날개는 없다. | 골드를 한 번에 모은다. |
| 루미 | 하늘색 초승달 | 등에 반투명 날개, 달 옆에 별 | 탐험을 보내고 돌아온 별을 맞는다. |
| 나리 | 연보라 행성 | 몸 앞뒤를 두르는 고리, 고리 위의 별 | 할 일을 안내하고 임무 보상을 전한다. |

이야기 속 역할과 말투 제안은 [게임 개요](../overview.md#루미나리모아의-정체성)에 있다.

<a id="drawing"></a>

## 그릴 때 지킬 점

| 색 | 밝은 면 | 중심색 | 그늘 |
| --- | --- | --- | --- |
| 모아 | `#FFF1AC` | `#F6A084` | `#956784` |
| 루미 | `#EFFFFF` | `#A2DCEF` | `#8286B6` |
| 나리 | `#FFF2FF` | `#DDBFEF` | `#997CB7` |

- 머리와 몸통, 두 손과 두 발로 나눈다. 크고 둥근 눈에 흰 빛점을 하나씩 둔다.
- 윤곽선은 SVG 좌표 기준 0.25다. 모아의 머리는 불꽃이 읽히도록 0.55로 둔다.
- 볼터치는 연하게 쓴다. 불투명도는 모아 0.38, 루미와 나리 0.42다.
- 이마의 반사광은 모아 6초, 루미 7초, 나리 8.6초 주기로 움직인다.
- 발밑 그림자는 넣지 않는다.
- 52px 크기에서 표정과 장식이 구분되는지, 고리나 손이 얼굴을 가리지 않는지 본다.

<a id="moods"></a>

## 표정 여덟 가지

![평온, 기쁨, 설렘, 놀람, 수줍음, 졸림, 심심함, 뿌듯함을 요정별로 비교한 표](../../docs/design-examples/assets/fairies/moods81.svg)

얼굴만 바꾼 정지 화면이다. 게임에서는 손과 장식도 함께 움직인다.

| 표정 | 코드 값 | 쓰는 때 |
| --- | --- | --- |
| 평온 | `calm` | 기본 상태 |
| 기쁨 | `joy` | 받을 보상이 있을 때, 루미의 귀환 맞이, 아침 기지개 |
| 설렘 | `eager` | 새 엽서·도안·이야기 발견, 테마 완성, 모아의 인사 |
| 놀람 | `surprise` | 모아가 합치기를 봤을 때, 루미가 새 별을 봤을 때 |
| 수줍음 | `shy` | 나리가 부탁의 고마움을 받을 때, 상점 모아가 별을 안을 때 |
| 졸림 | `sleep` | 밤 하품, 대기 중 순환 |
| 심심함 | `bored` | 대기 중 순환 |
| 뿌듯함 | `proud` | 골드 모두 받기, 임무 보상, 별자리나 관측소 완료 |

<a id="reactions"></a>

## 행동별 반응

| 플레이어의 행동 | 모아 | 루미 | 나리 |
| --- | --- | --- | --- |
| 1분 이상 비웠다가 돌아오기 | 설렘 | 기쁨 | 수줍음 |
| 처음 만난 종류의 별 | 설렘 → 기쁨 | 놀람 → 설렘 | 수줍음 → 기쁨 |
| 별 합치기 | 놀라며 두 손을 볼 가까이 올림 | 날갯짓하며 두 번 뜀 | 끄덕이고 보석이 고리를 따라 흐름 |
| 모아로 골드 모두 받기 | 별을 안았다가 팔을 펼침 | — | — |
| 탐험 보상 받기 | — | 두 손을 모아 반김. 새 발견은 설렘, 완료는 뿌듯함 | — |
| 임무 보상 받기 | — | — | 두 번 박수치고 윙크. 부탁은 수줍음, 테마 완성은 설렘 |
| 별을 가까이 끌기 | 두 손을 뻗음 | 날개를 펼침 | 보석이 별 쪽으로 움직임 |

- 저장에 성공하고 방이 보일 때 2.7초 동안 한 번 반응한다. 2분이 지난 반응은 생략한다.
- 보상 반응이 합치기와 발견보다 먼저다. 방을 누르면 대기, 합치기, 발견 동작은 멈추고 보상 반응은 이어진다.
- 별을 끌 때는 가까운 한 요정만 바라본다.
- 요정마다 보상을 받은 날을 한국 시간으로 하루 한 번 센다. 세 번째 날부터 재방문과 보상 때 더 반갑게 웃는다. 보상량은 같다. [세는 행동](fairies-motion-history.md#guide-review-6)

<a id="idle"></a>

## 가만히 있을 때

| 요정 | 호흡 | 상하 부유 | 좌우 부유 |
| --- | --- | --- | --- |
| 모아 | 3.7초 | 5초 | 8.6초 |
| 루미 | 4.8초 | 5.8초 | 6.8초 |
| 나리 | 3.2초 | 4.3초 | 10초 |

- 8초 동안 조작이 없으면 보상 대기 중이 아닌 요정이 한 명씩 다른 표정을 보인다.
- 모아가 손을 흔들면 루미와 나리가 번갈아 답한다. 간격은 최소 32초다.
- 기기 시각으로 6시부터 10시 전까지 기지개를 켜고, 21시부터 다음 날 6시 전까지 하품한다. 간격은 최소 45초다.

<a id="panels"></a>

## 방 밖의 화면

| 화면 | 움직임 |
| --- | --- |
| 첫날 안내 | 세 요정이 처음 나올 때 한 번 인사한다. 앞뒤로 넘겨도 반복하지 않는다. |
| 새 별·탐험·임무 결과 창 | 담당 요정이 방과 같은 표정으로 나온다. |
| 나리의 임무 카드 | 1.6초 동안 인사한 뒤 호흡하며 떠다닌다. |
| 상점의 모아 | 0~1.8초 설렘, 1.8~3.3초 기쁨. 이후 18초마다 4.8~6.6초에 뿌듯함, 12.4~14초에 수줍음을 보인다. 초상에 손을 대거나 마우스를 올리면 1.5초 동안 별을 안는다. |

[상점 모아 체험과 공개 80·81 원화 비교](../../docs/design-examples/fairies-81/index.html)

<a id="reuse"></a>

## 새 장면에 넣을 때

1. **담당을 정한다.** 골드는 모아, 탐험은 루미, 임무와 안내는 나리다. 여럿이 나오면 보상을 준 요정의 반응을 먼저 보인다.
2. **표정을 고른다.** [행동별 반응](#reactions)에 같은 상황이 있으면 그대로 쓰고, 없으면 [여덟 표정](#moods)에서 고른다.
3. **원화를 불러온다.** `icon('fairy')`는 모아, `icon('keeper')`는 루미, `icon('nari')`는 나리다. 그림을 복사해 넣지 않는다.
4. **반응을 연결한다.** 팝업에는 `panelFairy(svg, 상황, 결과)`를, 방에는 저장이 끝난 뒤 `guides.signal(상황, 시각, 결과)`를 쓴다. 팝업이 방의 반응을 대신하지 않는다.
5. **멈춘 모습을 확인한다.** 동작 줄이기와 효과 간소화에서는 표정과 자세만으로 뜻이 전해져야 한다.

| 상황 값 | 뜻 | 결과 값 |
| --- | --- | --- |
| `welcome` | 다시 돌아옴 | — |
| `discovery` | 처음 만난 종류의 별 | — |
| `merge` | 합치기 | — |
| `gold` | 골드 모두 받기 | — |
| `return` | 탐험 보상 | `find` 새 발견 · `complete` 완료 |
| `mission` | 임무 보상 | `wish` 부탁 · `theme` 테마 완성 |

**적용 뒤 확인** · 저장 실패와 새로고침에서 반응이 잘못 나오거나 반복되지 않는지, 320px와 PC, 한국어와 영어에서 배지와 글자를 가리지 않는지 본다. 게임 저장소의 `tests/fairy-art.test.mjs`, `tests/fairy-moods.test.mjs`, `tests/fairy-visits.test.mjs`와 `scripts/check-fairy-*.mjs`, `scripts/check-moa-crest.mjs`, `scripts/check-nari-motion.mjs`를 쓴다.

<a id="changes"></a>

## 바뀐 기획

| 항목 | 이전 | 현재 | 기록 |
| --- | --- | --- | --- |
| 모아의 모습 | 둥근 별 → 태양 불꽃 → 금빛 종 → 두 갈래 꼬리의 혜성 | 이마에서 이어지는 S자 불꽃 | [태양 불꽃](fairies-art-history.md#moa-solar-flame) · [금빛 종](fairies-art-history.md#fairy-bell) · [혜성](fairies-art-history.md#moa-comet) · [불꽃 비교](fairies-art-history.md#moa-search) |
| 나리의 모습 | 연보라 봉오리 | 고리를 두른 행성 | [공통 초상](fairies-art-history.md#fairy-portraits) · [빛과 움직임](fairies-art-history.md#fairy-soft) |
| 소품 | 공통 초상에는 두지 않음 | 모아의 별, 루미 옆의 별, 나리의 고리와 별 | [공통 초상](fairies-art-history.md#fairy-portraits) · [성격과 원화](fairies-art-history.md#fairy-moods) |
| 발밑 | 그림자로 높이를 표현 | 그림자 없이 상하와 좌우로 부유 | [이전 시안](fairies-art-history.md#guide-depth) · [현재](fairies-art-history.md#guide-drift) |
| 색과 볼터치 | 짙은 그늘과 진한 홍조 | 연한 그늘과 홍조 | [공개 80과 81 비교](fairies-art-history.md#soft-moa) |
| 나리의 임무 축하 | 팔짱을 끼는 시안 | 두 번 박수치고 윙크 | [시안](fairies-art-history.md#guide-gestures) · [적용](fairies-art-history.md#nari-clap) |
| 상점의 모아 | 표정 변화 없는 초상 | 인사, 눈웃음, 별 안기 | [동작 시간표](fairies-motion-history.md#shop-moa-81) |

<a id="open"></a>

## 아직 정하지 않았거나 확인할 것

- [모아의 별빛 산책](fairies-motion-history.md#moa-search)에 나오는 장거리 이동, 자동 수집과 레벨은 게임에 없는 시안이다. 비용과 획득량은 미정이다.
- [6-1단계 고부하 지연 완화](fairies-motion-history.md#fairy-style) · 테스트판에서 요정 표정이 바뀔 때 방 전체의 스타일을 다시 계산하던 문제를 줄였다.
- [6단계 반복 성능](fairies-motion-history.md#fairy-performance) · Chrome과 Safari 시뮬레이터에서 확인했다. 실제 휴대폰 측정은 남아 있다.
- [5-1단계 24종 연결](fairies-motion-history.md#fairy-cycle) · [테스트판 일반 방에서 찍은 24종과 재생](../../docs/design-examples/fairy-cycle/index.html)
- [5단계 교감과 보상](fairies-motion-history.md#fairy-events-5) · 별을 쓰다듬거나 선물하면 한 명이 반응한다. 친해진 요정은 보상 동작을 마치고 3.2초 더 움직인다.
- [4단계 루미·나리 몸짓](fairies-motion-history.md#companions-4) · 테스트판에서 두 요정의 원화와 16종을 적용했다. [세 요정 함께 보기](../../docs/design-examples/fairy-gestures-stage4/index.html)
- [3-1단계 모아 원화 통일](fairies-motion-history.md#moa-single) · 테스트판에서 방과 보상, 상점, 안내가 같은 모아 원화를 쓴다.
- [SVG 몸짓 개선 3단계](fairies-motion-history.md#moa-svg-stage3)에서 실제 방을 비교했다. 배지 겹침과 전용 동작 중 그림 전환을 확인했다.
- [SVG 몸짓 개선 2단계](fairies-motion-history.md#moa-svg-stage2)에서 테스트판의 방에 모아 8종을 옮겼다.
- [SVG 몸짓 개선 1단계](fairies-motion-history.md#svg-87)에서 공개 87과 검토안을 대조했다. 동작 전체를 유지하는 방향으로 검토 중이다.
- [모아](fairies-art-history.md#moa-gestures)와 [루미·나리](fairies-art-history.md#guide-gestures)의 손짓 각 8종은 테스트판에서 확인할 수 있다. 공개판의 적용 범위는 위 표를 따른다.
- 실제 휴대폰의 장시간 발열과 배터리, 실제 사흘 동안의 친밀도 변화는 확인하지 않았다. [공개 80](../sources-2026-12-21.md#fairies-public80)과 [공개 81](../sources-2026-12-21.md#public81)의 검사 범위

## 이 문서를 고칠 때

이 문서에는 공개판의 현재 기준만 둔다. 기준이 바뀌면 해당 값을 고치고 이전 값은 ‘바뀐 기획’에 한 줄로 남긴다. 검토 과정과 화면은 [원화 이력](fairies-art-history.md)이나 [모션 이력](fairies-motion-history.md)에 추가한다.
