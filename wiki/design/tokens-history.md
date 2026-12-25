---
분류: 디자인 기초
순서: 2.05
메뉴: 토큰 이력
목차: 이력
---

# 기초 토큰 이력

여백, 모서리, 목록 버튼, 노트 카드의 값을 정한 기록이다. 지금 쓰는 기준은 [기초 토큰](tokens.md)에 있다. 제목을 누르면 본문이 열린다. 상태 표기(테스트판·공개)는 기록 당시 그대로다. 지금과 다른 부분은 [달라진 점](tokens.md#token-changes)에 모았다.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-25
- 출처: 각 항목의 근거 링크. 2026-12-25에 [기초 토큰](tokens.md)에서 본문을 바꾸지 않고 옮겼다.

## 역할과 버튼 크기 (2026-12-09~12-12)

### 역할 토큰 · 5-6 테스트판 기준

[토큰 선언](https://github.com/crazyjamy/dustgame/blob/1e238731842642cb6f2b16a10de4c277570b7fcd/web/color-tokens.css) · [공통 역할 스타일](https://github.com/crazyjamy/dustgame/blob/1e238731842642cb6f2b16a10de4c277570b7fcd/web/card-surfaces.css) · [적용 화면](screens-history.md#shared56).

| 역할 | 공통 토큰 |
| --- | --- |
| 독립 카드·그룹 외곽의 내부 경계 | `--color-card-edge: rgba(163, 175, 188, .05)` · 1px 내부 경계 |
| 구역/항목/설명/메타 | `--type-section-title` 18px / `--type-item-title` 16px / `--text-body` 14px / `--type-metadata` 12px |
| 기본/큰 행동 | `--size-reading-target` 2.75rem / `--size-action-large` 3rem |
| 공방 표지 최소 높이 | `--size-cover-min` 5.25rem (84px) |
| 그룹의 연속 행 | `--color-border-subtle` 1px 구분선; 개별 카드 경계와 겹치지 않음 |

공통 표면과 반경은 [컴포넌트 역할](components.md#comp-cards)과 연결한다. 기존 토큰을 참조하며 원화·특수 상태·장문 읽기에는 적합한 전용 표현을 유지한다.

### 버튼 크기 토큰 (2026-12-09 테스트판)

- 주요 행동: `--size-action-large: 3rem` (48px), 콘텐츠에 따라 늘어날 수 있다.
- 개별·상세·하단 행동: 기존 `--size-reading-target: 2.75rem` (44px) 이상.
- 개별 버튼 안쪽 여백: 세로 `--space-related`(8px), 가로 `--space-action`(12px), `--radius-button`(12px).
- 아이콘 단독: 44px 정사각형. 색상 상태와 기존 역할별 반경 토큰 유지.

### 모바일 수첩 탭 접기 (2026-12-09 테스트판)

기존 고정 탭 원칙의 모바일 예외: 나리·루미(767px 이하)는 아래 방향 12px 이상 스크롤하면 탭을 접고 위 방향 스크롤 또는 상단 복귀 시 표시한다. 제목·닫기는 고정하며 데스크톱 탭은 기존 정책 유지. 본문 상단 여백은 기존 `--space-panel` 사용. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/3182156c07c0e82677a4a4f099b1e4fe8811f498).

## 기본 값과 모서리 (2026-11-30~12-02)

<a id="token-values"></a>

### 2026-11-30 · 색, 글자, 여백, 깊이의 코드 값

2026-11-30 로컬 테스트판은 기존 게임 색을 Material 3 역할에 연결한다. `primary`와 `on-primary`는 주 행동의 표면과 글자에, `surface-container` 계열은 카드와 팝업에, `outline`과 `outline-variant`는 조작과 구분선에 쓴다. 별의 몸색은 종별 원화 색을 따른다. [게임의 색상 역할표](../../raw/2026-11-30-growth-spacing/COLOR-TOKENS.md)

| 역할 | 현재 코드 값과 적용 |
| --- | --- |
| 강조와 재화 | `--color-brand-primary` `#8DBDFF` (선택 표시), `--color-glass-action` `#265AA3` (주요 버튼 표면), `--color-currency-gold` `#F1D397`, `--color-currency-sparkle` `#8ECBFF` |
| 표면 | `--color-surface-page` `#101216`, `--color-surface-panel` `#161A1F`, `--color-surface-raised` `#1F242A`, `--color-surface-tag` `#252A30` |
| 반투명 표면 | `--color-glass-card` `#161A1FB0` (카드), `--color-glass-overlay` `#161A1FED` (팝업), `--color-glass-reading` `#161A1FF5` (설정·토스트), `--color-glass-surface` `#1F242ABF` (하단 메뉴) |
| 글자와 포커스 | `--color-text-primary` `#EEF5FB`, `--color-text-secondary` `#A4ABB4`, `--color-text-disabled` `#8B939D`, `--color-focus` `#A9D1FF` |
| 글꼴과 크기 | Noto Sans KR → sans-serif, 이야기 본문은 Noto Serif KR → serif. 기본 16px 환경에서 `--text-caption` / `--text-meta` 11 / 12px, `--text-label` 13px, `--text-body` / `--text-body-large` 14 / 16px, `--text-title-small` / `--text-title` / `--text-title-large` 18 / 20 / 24px, `--text-heading` / `--text-heading-large` 28 / 32px. 장식 문자와 기호는 40–68px |
| 여백과 크기 | `--size-reading-target` 2.75rem (44px), `--dialog-desktop-width` 40rem. 공통 간격은 4·8·12·16·24px이며 개별 화면의 예외는 컴포넌트별 선언을 참조합니다. 로컬 테스트판의 은하계 별 돌봄 패널 안쪽 상하 12px·좌우 16px, 도안 헤더 간격 12px·아래 10px, 도안 재료 행 간격 6px |
| 모서리 | `--radius-tab` 0px, `--radius-field` 10px, `--radius-button` 12px, `--radius-card` 16px, `--radius-popup` 24px, `--radius-pill` 999px |
| 반사와 깊이 | `--glass-backdrop` 5px 블러, `--glass-panel-sheen` 카드 그라데이션, `--glass-edge-light` 가장자리 반사, `--glass-card-shadow` 안쪽 1px, `--glass-floating-shadow` 안쪽 반사와 바깥 0 12px 32px −16px 그림자 |

근거 · [토큰 선언](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/color-tokens.css#L5-L122) · [기본 글꼴과 컨트롤](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.css#L1-L2) · [별 상세 여백](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2261) · [도안 여백](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2630-L2634)

<a id="tab-content-spacing"></a>

### 탭 콘텐츠 여백

모은 별·보관함·상점의 탭과 첫 콘텐츠 사이, 마지막 콘텐츠 아래에는 `--space-panel`(기본 16px)을 한 번 적용한다. 엽서처럼 탭이 중첩되면 마지막 콘텐츠 아래 여백은 바깥 패널이 담당한다.

나리의 별빛 임무와 루미의 탐험 수첩은 탭을 고정하고 본문만 스크롤한다. 시작 여백 16px은 본문 안쪽에 둔다. 본문을 올린 거리만큼 여백도 줄어 16px 이상 올리면 탭 아래 고정 여백은 0px이다. 맨 위로 돌아오면 16px이 다시 보인다.

2026-12-02 프로젝트 담당자 확정. [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/14fd799e58721e375fa6a146d126d72ef30b9b1c)

<a id="radius-roles"></a>

### 역할별 모서리 기준 · 2026-12-02 공개 게임 적용

| 역할 | 공통 반경 |
| --- | --- |
| 밑줄 탭 / 한 그룹의 연속 행 | 0px |
| 선택 필드·카드 안의 작은 안내 면 | 10px |
| 독립 행동 버튼 | 12px |
| 콘텐츠 카드·목록 그룹 외곽 | 16px |
| 팝업 외곽 | 24px |
| 캡슐 칩 / 원형 요소 / 별 이름 옆 레벨 배지 | 999px / 50% / 5px |

게임 CSS에서는 `color-tokens.css`의 역할별 `--radius-*`를 참조한다. 부모와 윤곽이 이어지는 장식은 `inherit`를 쓴다. 누를 수 있는 이야기 카드는 카드 반경을, 카드 안의 행동 버튼은 버튼 반경을 따른다. 한 바탕을 공유하는 상점 구매 행은 평평하게 연결한다. 선택·완료·비활성 상태와 화면 폭이 바뀌어도 같은 역할은 같은 반경을 사용한다. 캐릭터·창문 등의 비대칭 실루엣은 전용 형태 토큰으로 관리한다.

<a id="hover-radius"></a>

### 호버 시 모서리 · 2026-12-02 공개판

호버 배경은 조작 요소 자체에 그린다. 반경은 기본 상태의 역할 토큰을 따르고, 버튼 위를 덮는 반사광에는 `border-radius: inherit`를 쓴다. 별이나 재화의 뱃지, 포커스 링처럼 바깥에 표시할 요소는 유지한다.

| 조작 | 반경 | 포인터를 올렸을 때 |
| --- | --- | --- |
| 상단 골드·반짝이·생활 수첩·설정 | `--radius-button` · 12px | 버튼 안쪽 배경을 밝힌다. |
| 설정 바로가기와 나리의 테마 단서 목록 | `--radius-button` · 12px | 포인터가 올라간 행 하나를 밝힌다. [목록 버튼의 좌우 여백](#action-list-spacing)을 따른다. |
| 하단 메뉴 | `--radius-pill` · 999px | 선택 전 메뉴의 캡슐 안을 밝힌다. 현재 메뉴는 선택 표시를 유지한다. |
| 상점·도감·탐험 수첩의 밑줄 탭 | `--radius-tab` · 0px | 글자와 아래 선을 강조한다. |
| 엽서 종류 탭 | `--radius-segment` · 현재 7px | 바깥 필드의 10px에서 안쪽 여백 3px을 뺀 모양으로 강조한다. |
| 별 도감·엽서 카드 | `--radius-card` · 16px | 누를 수 있는 카드 면을 밝힌다. 카드 안 버튼은 자체 반경을 쓴다. |

이번에 추가한 호버는 호버를 지원하는 입력 환경에 적용한다. 선택한 날짜와 엽서 종류의 선택색을 유지하고, 잠긴 항목과 완료된 테마 링크에는 새 호버 배경을 적용하지 않는다. 키보드 탐색에는 기존 포커스 표시를 사용한다.

<a id="action-list-spacing"></a>

### 아이콘이 있는 목록 버튼의 좌우 여백

그룹 안에서 한 행 전체를 눌러 이동하거나 실행하는 목록에 적용한다. 설정의 ‘게임 새로고침’·‘처음 안내 다시 보기’, 나리의 ‘별 단서 → 이 별과 이어진 테마’가 이 패턴을 쓴다.

| 재는 위치 | 기준 |
| --- | --- |
| 그룹 가장자리에서 콘텐츠 정렬선까지 | 16px · `--space-panel` |
| 그룹 가장자리에서 버튼 면까지 | 좌우 8px |
| 버튼 면에서 첫 아이콘 또는 오른쪽 끝 콘텐츠까지 | 8px · `--space-action-row-outset` (`--space-related`) |
| 버튼 높이와 모서리 | 최소 44px · `--size-reading-target`, 반경 12px · `--radius-button` |

설정 바로가기와 테마 단서의 각 행에는 같은 여백 토큰을 적용한다. 버튼 면을 콘텐츠 정렬선에서 양옆으로 8px씩 넓히고 같은 값만큼 안쪽 여백을 준다. 기본·호버·키보드 포커스에서 같은 크기를 유지하므로 아이콘과 텍스트가 움직이지 않는다. 넓어진 면 전체가 클릭·터치 영역이다. 호버 배경은 호버를 지원하는 환경에서 활성 행에 표시한다.

<a id="lumi-note-spacing"></a>

#### 루미의 관측 노트와 나리의 노트

공개 게임에서는 ‘오늘’ 탭과 이야기 화면의 노트를 작성자별로 한 장씩 펼친다. 작성자, 본문, 해당 출처를 같은 카드에 담는다. ‘오늘’에서는 지금 할 일 카드 다음에 노트를 배치한다.

**공통 노트 카드 스타일**

나리의 ‘오늘’ 탭과 월간 별자리 이야기를 포함해 노트가 있는 팝업에는 단색 `--color-surface-panel`(#161a1f)을 쓴다. 그 위에 `--color-surface-raised`(#1f242a) 노트를 놓아 이야기 본문과 작성자의 글을 구분한다. 예를 들어 오리온자리 1일편 〈나란한 단추〉는 이야기 본문 → 루미의 관측 노트 → 회차 탐색 순서로 표시한다.

두 카드 모두 단색 차콜 바탕 `--color-surface-raised`, 모서리 `--radius-card`(16px), 안쪽 여백 `--space-panel`(16px)을 쓴다. 나란히 이어지는 노트 사이는 `--space-related`(8px)이다. 제목과 본문은 왼쪽에 맞추고 제목 앞 점은 나리는 분홍, 루미는 연보라로 표시한다. 처음 읽을 때와 다시 읽을 때 모두 정적인 본문을 쓴다.

루미의 ‘관측 자료 읽기’ 링크는 본문과 왼쪽을 맞춘다. 단색 호버 영역은 카드 양 끝에서 8px 안쪽까지 표시하고 `--radius-button`(12px)을 쓴다. 클릭·터치 영역 높이는 최소 44px이다.
