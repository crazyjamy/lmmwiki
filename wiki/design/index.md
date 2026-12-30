---
분류: 디자인 기초
순서: 1
메뉴: 디자인 가이드 개요
---

# 디자인 가이드

「별이 머무는 곳」의 화면을 만들거나 고칠 때 맞는 문서를 찾는 곳이다.

- 기준 날짜: 2026-12-26 · [공개 87](../release-history-2026-12.md#public87) · 배경 강조는 [공개 96](../release-history-2026-12.md#public96)
- 최종 수정일: 2026-12-28
- 출처: 공개판 [토큰 선언](https://github.com/crazyjamy/dustgame/blob/820ffaa/web/color-tokens.css)과 아래 문서. [대조 기록](../sources-2026-12-21.md#base87)

| 하려는 일 | 먼저 볼 문서 |
| --- | --- |
| 새 화면을 만들거나 배치를 바꾼다 | [화면별 기준](screens.md) → [컴포넌트와 패턴](components.md) |
| 버튼, 카드, 팝업을 고른다 | [컴포넌트와 패턴](components.md) · [직접 눌러 보는 예시](../../docs/design-examples/index.html) |
| 새 소식이나 방금 찾은 카드를 강조한다 | [스켈레톤 배경](components.md#arrival) · [직접 재생](../../docs/design-examples/index.html#ex-arrival) |
| 색이나 글자, 간격을 정한다 | [색상과 명도](color.md) · [글자와 여백](type-spacing.md) |
| 별이나 요정을 새 장면에 넣는다 | [별 교감](bond.md#bond-reuse) · [요정](fairies.md#reuse) |
| 움직임을 더한다 | [모션과 접근성](motion.md#move-time) |
| 버튼 이름과 안내 문구를 쓴다 | [화면 원칙과 문구](principles.md#ui-copy) |
| 예전 시안이나 바뀐 이유를 찾는다 | [기록](#기록) |

## 한눈에 보기

자주 쓰는 값이다. 기준을 바꿀 때는 오른쪽 문서를 먼저 고친다.

| 항목 | 기준 | 문서 |
| --- | --- | --- |
| 글꼴 | Noto Sans KR. 별의 이야기와 편지는 Noto Serif KR | [서체](type-spacing.md#type-font) |
| 읽는 본문 | 16px | [글자 크기](type-spacing.md#type-size) |
| 간격 | 4 · 8 · 12 · 16 · 24px | [여백](tokens.md#token-space) |
| 누르는 높이 | 44px 이상, 큰 행동은 48px | [크기](tokens.md#token-size) |
| 모서리 | 버튼 12 · 카드 16 · 팝업 24px | [모서리](tokens.md#token-radius) |
| 본문 대비 | 배경과 4.5:1 이상 | [글자색](color.md#color-text) |
| 진행하는 버튼 | 파랑 `#265AA3` | [뜻에 맞는 색](color.md#color-use) |
| 지금 받을 보상 | 노랑 `#F1D397` | [뜻에 맞는 색](color.md#color-use) |
| 계속 적용되는 혜택 | 연보라 `#D6C4FF` | [뜻에 맞는 색](color.md#color-use) |
| 누름 반응 | 누를 때 80ms, 돌아올 때 160ms | [누름](motion.md#move-press) |

## 기초

| 문서 | 내용 | 지난 기록 |
| --- | --- | --- |
| [기초 토큰](tokens.md) | 여백, 크기, 모서리, 글자, 깊이의 코드 값 | [이력](tokens-history.md) |
| [색상과 명도](color.md) | 색의 뜻, 면의 밝기, 글자 대비, 은하계 하늘 | [이력](color-history.md) |
| [글자와 여백](type-spacing.md) | 읽는 순서, 글자 크기와 굵기, 간격, 줄바꿈 | [이력](type-spacing-history.md) |
| [모션과 접근성](motion.md) | 누름, 팝업, 화면 전환의 시간, 움직임 줄이기 | [이력](motion-history.md) |
| [원화와 아이콘](art-icons.md) | 별, 설치물, 재료 그림과 조작 아이콘 | [이력](art-icons-history.md) |
| [요정](fairies.md) | 모아, 루미, 나리의 모습과 표정, 반응 | [원화](fairies-art-history.md) · [모션](fairies-motion-history.md) |
| [별 교감](bond.md) | 별을 눌렀을 때의 순서, 성장과 성격별 표정 | [적용](bond-history.md) · [시안](bond-study-history.md) |

## 적용

| 문서 | 내용 | 지난 기록 |
| --- | --- | --- |
| [화면별 기준](screens.md) | 홈, 도감, 나리, 루미, 상점, 위젯에서 보여 줄 것과 순서 | [이력](screens-history.md) |
| [컴포넌트와 패턴](components.md) | 버튼, 탭, 카드, 이야기, 팝업, 토스트 | [이력](components-history.md) |
| [컴포넌트 예시](../../docs/design-examples/index.html) | 상태별 모습을 직접 눌러 비교 | |
| [화면 원칙과 문구](principles.md) | 버튼 이름, 안내 문장, 보상 표시, 이야기 노트 | [이력](principles-history.md) |

## 기록

- [디자인 가이드 이력](index-history.md) · 이 문서에 있던 12월 10~24일의 단계별 소식, 우주 배경 1~6단계 링크
- [은하계 성장 UX 점검](galaxy-growth-ux.md) · 고친 것과 다시 쓸 기준 · [1~8차 기록](galaxy-growth-ux-history.md)
- [은하계 디자인 12-13 기록](public-galaxy-20261212.md) · 지난 공개판의 은하계 화면
- [디자인 변경 기록](changelog.md) · 11월 25일부터 12월 18일까지의 지난 기록
- [전체 변경 기록](../log.md) · 12월 19일부터의 디자인 변경

<a id="새-자료를-반영할-때"></a>

## 새 자료 반영 방법

1. 같은 주제의 문서에서 현재 기준을 고치고 날짜와 근거를 적는다.
2. 이전 기준과 시안은 그 문서의 이력에 남긴다. 이 문서에는 단계별 소식을 쌓지 않는다.
3. 모든 화면 변경은 [전체 변경 기록](../log.md)에 적는다. 맞는 문서가 없는 변경도 여기에만 남긴다.
4. 문서를 추가하거나 옮기면 이 목록과 [전체 목차](../index.md)를 함께 고친다.
