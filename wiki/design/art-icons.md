---
분류: 디자인 기초
순서: 6
메뉴: 원화와 아이콘
---

# 원화와 아이콘

별, 설치물, 재료, 골드, 조작 아이콘을 그리고 고르는 현재 기준.

- 기준 날짜: 2026-12-26 · [공개 87](../release-history-2026-12.md#public87)
- 최종 수정일: 2026-12-30
- 출처: 공개판 [별 원화](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/star-art.mjs) · [눈](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/star-eyes.mjs) · [재료와 골드](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/icons.mjs) · [설치물](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/space-items.mjs) · [조작 아이콘](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/ui-icons.mjs). [대조 기록](../sources-2026-12-21.md#base87)

<a id="current-preview"></a>

| 찾는 것 | 이동 |
| --- | --- |
| 별의 윤곽, 눈과 입, 미발견 표시 | [별](#art-star) |
| 설치물 23종과 장식, 재료, 수령용 골드 | [설치물과 재료](#art-items) |
| 이미 있는 아이콘, 크기, 움직임 | [조작 아이콘](#art-icon) |
| 요정 | [요정 가이드](fairies.md) |
| 별의 감정과 몸짓 | [별 교감 가이드](bond.md#bond-rank) |
| 새 그림을 넣는 순서 | [새 원화 제작 기준](#art-new) |
| 외부 자료의 사용 조건 | [이용 조건](#art-terms) |
| 표정과 재질 시안, 이전 기준 | [달라진 점](#art-changes) · [원화 이력](art-icons-history.md) |

이 문서의 그림표는 공개 82 코드로 그렸다. 공개 87까지 원화는 바뀌지 않았다.

<a id="art-star"></a>

## 별

![시리온, 네뷸라, 백색왜성, 해왕성의 Lv.1부터 Lv.5까지 모습과 미발견 실루엣](assets/art-82/stars.png)

공통 윤곽에서 시작해 Lv.5에 50종의 모양이 모두 갈린다. 방의 빛 효과는 뺀 그림이다.

| 레벨 | 윤곽 | 얼굴 |
| --- | --- | --- |
| Lv.1 | 알갱이 3종 | 눈만 |
| Lv.2 | 여덟 계열 | 눈과 작은 입 |
| Lv.3 | 완성 윤곽 34% | 눈과 작은 입 |
| Lv.4 | 완성 윤곽 68% | 별의 기본 표정 |
| Lv.5부터 | 완성 윤곽과 무늬 | Lv.4와 같음 |

크기는 Lv.1부터 76, 83, 89, 95, 100%로 커진다.

### 얼굴

100×100 좌표에 그린다.

| 요소 | 기준 |
| --- | --- |
| 색 | 모든 별이 `#352743` |
| 뜬 눈 | 중심 x 41과 59, y 48. 가로 5, 세로 7.2의 타원 |
| 감은 눈, 웃는 눈 | 너비 6, 선 2.2, 둥근 끝. 뜬 눈을 납작하게 누르지 않고 따로 그린다. |
| 입 | 선 2.6, 둥근 끝. Lv.1에는 그리지 않는다. |
| 기본 표정 | 졸림 9종, 수줍음 9종, 윙크 9종, 놀람 8종, 미소 15종 |
| 초승달 | 몸이 파이는 만큼 얼굴을 안쪽으로 옮긴다. Lv.3부터 3, 6, 9 |

방에서는 Lv.1~2의 눈 크기와 간격이 [별마다 다르다](bond.md#bond-reuse).

### 몸과 빛

- 몸은 별 고유색에 흰빛과 보랏빛을 섞은 그라데이션, 왼쪽 위에는 옅은 반사광을 둔다. 색은 `starLight()`가 만든다.
- 무늬는 점, 띠, 반짝임, 결정면, 물결 다섯 가지다. 얼굴색을 24%로 얹고 윤곽 밖으로 나가지 않게 자른다.
- 미발견 별은 완성 윤곽을 `--color-outline` 한 색으로 채운다. 원래 그림을 어둡게 하는 필터는 스크롤 중 깜빡여서 쓰지 않는다.
- 마지막 이야기를 마친 별은 눈을 감는다. 같은 종이 이미 귀가한 뒤 다 자란 별은 금빛 점선 고리를 두른다.

<a id="art-items"></a>

## 설치물과 재료

별의 색과 빛이 먼저 보이도록 은회색 선과 비치는 면으로 그린다. 52×52 좌표를 쓴다.

| 요소 | 설치물 | 재료 |
| --- | --- | --- |
| 선 | Lv.1 0.68px → Lv.10 0.83px | 0.8px |
| 선 색 | `#A4ABB4`, 작은 선 `#939DA5` | `#A4ABB4` |
| 면 | `#AAB5C0`을 5, 11, 16%로 겹침 | 같다. 일부만 고유색 |
| 전체 불투명도 | 65% | 65% |

- 그림이 커져도 선은 굵어지지 않는다.
- 선택한 별이 좋아하는 설치물은 방에서 윤곽만 `#B4BBC1`로 밝힌다.
- 은하계, 상점, 보관함, 도안, 이야기에서 같은 그림을 쓴다.

<a id="art-ornaments"></a>

### 설치물 23종과 장식

장식은 원화 위에 얹는다. 세 모습 중 하나를 고르며 [제작 조건과 비용](../room-furniture.md#장식)은 설치물 정책을 따른다.

![설치물 23종의 기본, 120골드 장식, 240골드 장식 비교](assets/art-82/furniture.png)

| 장식 재료 | 면 / 선 | 형태 |
| --- | --- | --- |
| 소행성 암석 조각 | `#705A3B` / `#C5AF7F` | 각진 판, 표본 |
| 감람석 결정 | `#647644` / `#BED292` | 결정, 감지기 |
| 달 현무암 | `#76748D` / `#BBB9D6` | 받침, 가림막 |

- 선은 두 장식 모두 1.5px이다.
- 화면, 시곗바늘, 감지기처럼 무엇인지 알려 주는 부분은 가리지 않는다.
- 색을 빼도 기본 모습과 구별되어야 한다.

<a id="art-materials"></a>

### 재료와 골드

![조합 재료 12종, 탐험 재료 3종, 수령용 골드](assets/art-82/materials.png)

- 재료는 윤곽만으로 구별한다. 혜성 얼음과 탐험 재료 세 가지에만 고유색을 쓴다.
- 수령용 골드는 24px 입체 동전이다. 3초마다 1.2초 동안 한 바퀴 돌고 멈춘다. 동작 줄이기와 효과 끄기에서는 돌지 않는다.
- 상단, 상점, 보상의 골드는 평면 `gold` 아이콘이다. 두 그림을 바꿔 쓰지 않는다. 받는 자리와 누르는 영역은 [별 교감](bond.md#bond-pickup)에 있다.

<a id="art-icon"></a>

## 조작 아이콘

새로 그리기 전에 같은 뜻의 아이콘이 있는지 먼저 찾는다. 프로젝트 담당자의 [12월 30일 기준](../sources-2026-12-21.md#icons6)에 따라 기존 게임 아이콘을 먼저 쓰고, 새 표준 조작은 [useAnimations](https://useanimations.com/#icons)에서 우선 고른다. 적합한 도형이 없는 게임 고유 동작은 같은 규격으로 그린다. 이름은 `uiIcon('이름')`에 그대로 쓴다.

![조작 아이콘 39개의 모양, 뜻, 코드 이름](assets/art-82/icons.png)

`menu4`, `send`, `moon`, `upgrade`도 코드에 있지만 공개 87 화면에서 부르는 곳을 찾지 못했다.

| 규격 | 기준 |
| --- | --- |
| 그리기 | 24×24, 선 1.6, 둥근 끝. 가장자리 2~3을 비운다. |
| 표시 크기 | 보조 정보 16px, 일반 20px, 하단 메뉴 24px |
| 색 | 글자색을 따른다. 골드, 반짝이, 부재중은 고유색 |
| 버튼 | 누르는 영역 44px 이상. 아이콘만 있으면 접근성 이름을 붙인다. |

헷갈리기 쉬운 아이콘:

| 뜻 | 아이콘 |
| --- | --- |
| 같은 화면에서 이어 보기 / 설정에서 다른 창 열기 | `next` / `arrow` |
| 하루의 기록 / 읽는 이야기 | `journal` / `story` |
| 별 도감 / 별과 설치물 보관함 | `collection` / `storage` |
| 하단 메뉴의 은하계 / 보관한 별 꺼내기 | `planet` / `home` |

<a id="art-icon-motion"></a>

### 움직임

- 마우스를 올리거나, 터치하거나, 키보드로 포커스하면 0.42초 동안 한 번 움직인다. 버튼에 아이콘이 여럿이면 첫 번째만 움직인다.
- 뚜껑은 들리고, 책장은 넘어가고, 화살표는 가는 방향으로 움직인다. 물건이 실제로 움직이는 방식을 따른다.
- 별이 태어나는 동안에는 `infinity`가 반복된다. 제작이나 배치가 끝나면 `check`가 한 번 그려진다.
- 비활성 버튼과 잠긴 항목은 움직이지 않는다. 동작 줄이기와 효과 끄기에서는 모두 멈춘다.

<a id="art-new"></a>

<a id="새로-그릴-때"></a>

## 새 원화 제작 기준

| 대상 | 넣는 곳 | 먼저 볼 것 |
| --- | --- | --- |
| 별 | `star-art.mjs`의 윤곽, 무늬, 계열 | [새 별을 넣는 순서](bond.md#bond-reuse) |
| 설치물 | `space-items.mjs` | 36px에서 비슷한 설치물과 구별되는가 |
| 장식 | `furniture-designs.mjs`(120골드), `ornament-variants.mjs`(240골드) | 기본, 두 장식을 나란히 놓고 비교 |
| 재료 | `icons.mjs`의 `materialShapes` | 24px 도안 칸에서 읽히는가 |
| 조작 아이콘 | `ui-icons.mjs`의 `paths` | 같은 뜻의 기존 아이콘 |

1. 위 규격으로 그리고 색은 토큰을 쓴다.
2. 가장 작은 표시 크기와 가장 큰 표시 크기에서 본다. 이름을 가리고도 알아볼 수 있어야 한다.
3. 390px와 PC, 동작 줄이기에서 확인한다.
4. 외부 도형을 가져왔으면 [이용 조건](#art-terms)에 적힌 고지를 추가한다.

게임 저장소의 `tests/star-eyes.test.mjs`, `tests/unknown-silhouette.test.mjs`, `tests/ornament-full-audit.test.mjs`, `tests/collectible-gold-art.test.mjs`, `tests/component-qa.test.mjs`가 이 기준을 검사한다.

<a id="art-terms"></a>

## 이용 조건

| 자료 | 조건 |
| --- | --- |
| 게임의 별과 설치물 그림, 이야기, 코드 | 복제, 수정, 재배포에 권리자의 사전 허락이 필요하다. |
| 표준 조작 아이콘과 동작 (useAnimations 3.1.1) | MIT. 수정해 배포해도 저작권 표시와 허가문을 함께 넣는다. |
| 별의 성장 윤곽 (Material Shapes 참고) | 원본 구현은 Apache License 2.0 |
| 글꼴 (Noto Sans KR, 이야기 본문 Noto Serif KR) | SIL OFL 1.1. 원문을 함께 제공한다. |

게임에서는 **작은 기록과 설정 → 라이선스와 출처**에서 원문을 볼 수 있다. 외부 자료를 추가하면 `web/licenses.mjs`, `LICENSES.md`, `web/assets/`의 원문을 함께 고친다. [공개판 전체 목록](https://github.com/crazyjamy/dustgame/blob/820ffaa/LICENSES.md) · [자체 제작물 이용 조건](https://github.com/crazyjamy/dustgame/blob/820ffaa/LICENSE)

<a id="art-open"></a>

## 확인할 것

- 32가지 감정 전체를 공개판에서 눈으로 확인한 기록이 없다.
- 장식의 선택, 제작, 재접속을 휴대폰 실기기에서 확인한 기록이 없다. [실기기 점검표](../ux-roadmap.md#roadmap-device)의 10번이다.
- 별마다 다른 [눈과 입](art-icons-history.md#individual-faces), [고유 재질](art-icons-history.md#star-material-guide), [표정 6쌍](art-icons-history.md#face-variants-21)은 위키 검토안이다. 눈과 입, 고유 재질은 2026-12-26에 [보류했다](../open-questions-history.md#decided-1226). 표정 6쌍은 정하지 않았다.

<a id="art-changes"></a>

<a id="옛-기준과-달라진-점"></a>

## 이전 기준과 차이

| 이전 기록 | 지금 |
| --- | --- |
| [수령용 골드](art-icons-history.md#collectible-gold) 28px | 24px |
| [장식 시트](art-icons-history.md#ornament-design-sheet)의 새 장식 선 1.3, 게임 미반영 | 1.5px, 공개판에 있음 |
| [별빛 분광기와 궤도 실험실](art-icons-history.md#ornament-audit)의 장식 수정, 공개 여부 미확인 | 공개판에 있음 |
| [눈 원화](art-icons-history.md#star-eye-curves)와 [32종 감정](art-icons-history.md#emotion-library-32)은 테스트판 | 공개판에 있음 |
| 별이 태어날 때 [격자 대기](art-icons-history.md#game-icon-motion) | `infinity` |
| 탐험 출발은 [종이비행기](art-icons-history.md#game-icon-motion) | 부르는 곳을 찾지 못함 |
| 별 표시 전환에 [Feather Icons](art-icons-history.md#game-licenses) | useAnimations의 Visibility V3 |
| 영문 글꼴 [DM Sans](art-icons-history.md#game-licenses) | 한국어와 영어 모두 Noto Sans KR |

<a id="이-문서를-고칠-때"></a>

## 문서 수정 방법

공개판의 현재 기준만 둔다. 값이 바뀌면 해당 줄을 고치고 이전 값은 위 표에 남긴다. 시안과 검사 과정은 [원화 이력](art-icons-history.md)에 추가한다. 원화가 바뀌면 그림표도 새 코드로 다시 만든다.
