---
분류: 디자인 기초
순서: 2
메뉴: 기초 토큰
---

# 기초 토큰

여백, 크기, 모서리, 글자, 깊이에 어떤 토큰을 쓸지 고르는 현재 기준.

- 기준 날짜: 2026-12-26 · [공개 87](../release-history-2026-12.md#public87)
- 최종 수정일: 2026-12-26
- 출처: 공개판 [토큰 선언](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/color-tokens.css) · [모션 토큰](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/motion-tokens.css). [대조 기록](../sources-2026-12-21.md#base87)

<a id="current-preview"></a>

| 찾는 것 | 이동 |
| --- | --- |
| 토큰 이름 읽는 법 | [토큰 이름과 선택](#token-name) |
| 사이 간격, 화면 폭별 여백 | [여백](#token-space) |
| 버튼 높이, 팝업 너비 | [크기](#token-size) |
| 둥근 정도 | [모서리](#token-radius) |
| 글자 크기 | [글자](#token-type) |
| 유리와 그림자 | [깊이](#token-depth) |
| 새 토큰이 필요할 때 | [추가 순서](#token-new) |
| 이전 기준 | [달라진 점](#token-changes) · [토큰 이력](tokens-history.md) |

색 값은 [색상과 명도](color.md), 시간과 곡선은 [모션과 접근성](motion.md)에 있다.

![여백 다섯 단계, 모서리 다섯 종류, 누르는 높이 견본](assets/token-82/sizes.png)

<a id="token-name"></a>

<a id="이름과-고르는-순서"></a>

## 토큰 이름과 선택

| 앞부분 | 정하는 것 |
| --- | --- |
| `--space-` | 여백 |
| `--size-` | 높이와 너비 |
| `--radius-` | 모서리 |
| `--type-` / `--text-` | 역할별 글자 / 글자 크기 |
| `--line-height-` | 줄 높이 |
| `--glass-` | 비치는 면의 빛과 그림자 |
| `--color-`, `--motion-` | 색, 움직임 |

1. 역할 이름을 먼저 쓴다. 구역 제목이면 `--text-title-small`보다 `--type-section-title`을 고른다.
2. 값이 같아도 역할이 다르면 바꿔 쓰지 않는다. 한쪽 기준만 바뀔 수 있다.
3. 맞는 토큰이 있으면 화면 CSS에 숫자를 적지 않는다.

아래 px 값은 기본 글자 크기 16px일 때다. 여백과 글자는 rem이라 사용자가 글자를 키우면 함께 커진다. 모서리는 px로 고정된다.

<a id="token-space"></a>

## 여백

| 토큰 | 쓰는 곳 |
| --- | --- |
| `caption` 4px | 제목과 날짜 |
| `related` 8px | 이름과 혜택, 나란한 버튼 |
| `action` 12px | 그림과 글, 본문과 행동 |
| `panel` 16px | 카드 안쪽, 탭과 첫 내용 |
| `section` 24px | 구역 사이 |

아래 세 토큰은 화면 너비 701px과 1024px에서 값이 자동으로 바뀐다.

| 토큰 | 너비에 따른 값 |
| --- | --- |
| `page` 화면 좌우 | 16 → 24 → 32px |
| `grid` 카드 사이 | 12 → 16 → 16px |
| `dialog` 팝업 좌우 | 16 → 24 → 24px |

### 행 전체를 누르는 목록

아이콘과 글은 제자리에 두고 누르는 면만 양옆으로 8px 넓힌다. 토큰은 `--space-action-row-outset`이다. 설정 바로가기, 이야기 회차, 이어진 테마, 루미의 관측 자료 링크가 이 모양을 쓴다.

- 그룹 끝에서 글까지 16px, 누르는 면까지 8px
- 높이 44px 이상, 모서리 12px
- 올리거나 포커스해도 아이콘과 글이 움직이지 않는다.

### 탭과 내용 사이

탭과 첫 내용 사이, 마지막 내용 아래에 16px을 한 번씩만 둔다. 탭이 겹치면 바깥 패널이 아래 여백을 맡는다. 나리와 루미의 수첩은 767px 이하에서 내리면 탭을 접고, 올리면 다시 보인다.

<a id="token-size"></a>

## 크기

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `reading-target` | 44px | 버튼과 누르는 행의 최소 높이 |
| `action-large` | 48px | 카드나 팝업의 큰 행동 |
| `primary-touch-target` | 48px | 은하계에서 줍는 것, 휴대폰 상단 메뉴 |
| `cover-min` | 84px | 공방 표지의 최소 높이 |
| `furniture-art` | 36px | 목록의 설치물과 재료 그림 |

팝업 너비는 PC에서 최대 640px(`--dialog-desktop-width`)이다. 두 줄이 되는 버튼은 높이를 늘린다.

<a id="token-radius"></a>

## 모서리

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `tab` | 0px | 밑줄 탭, 이어진 행 |
| `field` | 10px | 선택 필드, 카드 안 작은 면, 툴팁 |
| `button` | 12px | 버튼, 상단 메뉴, 누르는 목록 행 |
| `card` | 16px | 카드, 목록 묶음 |
| `popup` | 24px | 팝업, 토스트 |
| `pill` | 999px | 칩, 하단 메뉴 |
| `circle` | 50% | 점, 원형 표시 |

- 안쪽 면은 바깥 면보다 작은 단계를 고른다. 엽서 종류 전환은 바깥 10px, 안쪽 7px(`--radius-segment`)이다.
- 부모와 이어지는 반사나 장식은 `inherit`를 쓴다.
- 올림, 선택, 비활성에서 모서리를 바꾸지 않는다.
- 휴대폰에서 화면을 채우는 팝업은 0px이다.
- 별, 창문, 말풍선처럼 형태가 정해진 그림은 전용 토큰을 쓴다.

<a id="token-type"></a>

## 글자

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `--type-view-title` | 20~24px | 화면과 팝업 제목 |
| `--type-section-title` | 18px | 구역 제목 |
| `--type-item-title` | 16px | 카드와 항목 이름 |
| `--type-reading` | 16px | 이야기와 기록 본문 |
| `--text-body` | 14px | 설명, 큰 버튼 |
| `--type-metadata` | 12px | 날짜, 상태, 수량 |

역할 이름이 없는 11px(`--text-caption`)도 별 이름표 같은 곳에 쓰인다. 새 글자는 위 역할에서 먼저 고른다. 굵기, 줄 높이, 서체는 [글자와 여백](type-spacing.md)을 따른다.

<a id="token-depth"></a>

## 깊이

| 면 | 기준 |
| --- | --- |
| 하단 메뉴, 토스트 | 비치는 면, 흐림 5px, 위쪽 빛, 바깥 그림자 |
| 이야기의 이전, 목록, 다음 버튼 | 비치는 면, 흐림 16px |
| 팝업 | 불투명한 단색. PC에서만 바깥 그림자 |
| 카드 | 단색과 안쪽 선. [면의 밝기](color.md#color-surface) |
| 그 밖의 버튼 | 단색. 테두리와 그림자 없음 |

투명도 줄이기 설정에서는 흐림을 끄고 단색으로 바꾼다.

<a id="token-new"></a>

<a id="토큰을-새로-만들-때"></a>

## 새 토큰 추가 방법

1. 위 표에 같은 역할이 있는지 먼저 찾는다.
2. 값이 아니라 역할로 이름을 짓고 `color-tokens.css`에 추가한다.
3. 이 문서의 표에 값과 쓰는 곳을 적는다.
4. 게임 저장소에서 `npm run test:design`을 실행한다.
5. 390px, 800px, 1280px에서 확인한다.

모서리와 굵기는 숫자를 직접 쓰면 테스트가 실패한다. 줄 높이는 단계에 있는 값을 숫자로 쓰면 실패한다. 여백과 글자 크기는 검사하지 않으므로 직접 확인한다.

<a id="token-open"></a>

## 확인할 것

- 여백에는 숫자를 직접 쓴 곳이 많다. 6px, 10px처럼 단계에 없는 값도 남아 있다. 한꺼번에 바꾸면 화면이 달라지므로 그 화면을 고칠 때 맞춘다.
- `--glass-control-sheen`, `--modal-scroll-fade`, `--radius-glass-control`은 선언만 있고 쓰는 곳을 찾지 못했다. 게임에서 지우지는 않았다.

<a id="token-changes"></a>

<a id="옛-기준과-달라진-점"></a>

## 이전 기준과 차이

| 이전 기록 | 지금 |
| --- | --- |
| [팝업과 설정도 비치는 유리 면](tokens-history.md#token-values) | 불투명한 단색 |
| [카드에 반사 그라데이션](tokens-history.md#token-values) | 공통 카드는 단색과 안쪽 선 |
| [수첩의 탭은 늘 고정](tokens-history.md#tab-content-spacing) | 767px 이하에서는 내릴 때 접힘 |
| [목록 여백은 설정과 테마 단서에만](tokens-history.md#action-list-spacing) | 이야기 회차와 관측 자료 링크도 같음 |

<a id="이-문서를-고칠-때"></a>

## 문서 수정 방법

공개판의 현재 값만 둔다. 값이 바뀌면 표와 견본 그림을 함께 고치고, 이전 값은 위 표와 [토큰 이력](tokens-history.md)에 남긴다.
