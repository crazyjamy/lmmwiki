---
분류: 디자인 기초
순서: 1
메뉴: 디자인 가이드 개요
---

# 디자인 가이드

2026-12-10 추가 기준 · [별 감정 32종 원화 시트](art-icons.md#emotion-library-32) · [별 모션·접근성](motion.md#star-emotion-motion) · [루미 기록 탭 4상태](screens.md#record-tab-states) · [선물 및 장식 모바일 검토안](screens.md#gift-ornament-ui-review) · [설치물 장식 69개 외형](art-icons.md#ornament-design-sheet). 상태별로 공개/테스트/검토를 구분한다.

「별이 머무는 곳」 게임 화면의 색상·글자·여백·모션 기준과 컴포넌트, 화면별 적용 기록을 주제별로 나눠 정리합니다.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-02
- 출처: 하위 문서의 근거 링크. 2026-12-02에 기존 단일 문서 [디자인 가이드](https://github.com/crazyjamy/lmmwiki/blob/2a1820a/wiki/design-guide.md)를 내용 변경 없이 주제별 문서로 나눴습니다.

## 한눈에 보기

아래 값은 하위 문서에 기록된 기준을 모은 것입니다. 바꿀 때는 해당 문서를 먼저 고칩니다.

| 항목 | 기준 | 문서 |
| --- | --- | --- |
| 글꼴 | DM Sans → Noto Sans KR → sans-serif | [기초 토큰](tokens.md) |
| 읽는 본문 | 16px · `--type-reading` | [글자와 여백](type-spacing.md#hierarchy) |
| 간격 단계 | 4 · 8 · 12 · 16 · 24px | [글자와 여백](type-spacing.md#contrast-spacing) |
| 최소 터치 높이 | 44px · `--size-reading-target` | [기초 토큰](tokens.md) |
| 본문 대비 | 배경과 4.5:1 이상 | [글자와 여백](type-spacing.md#contrast-spacing) |
| 주요 행동 | 파랑 `#265AA3` | [색상과 명도](color.md#action-and-reward-colors) |
| 지금 받기·새 소식 | 노랑 `#F1D397` | [색상과 명도](color.md#action-and-reward-colors) |
| 지속 혜택 | 연보라 `#D6C4FF` | [색상과 명도](color.md#shop-benefits) |
| 모서리 | 버튼 12 · 카드·목록 그룹 16 · 팝업 24px | [기초 토큰](tokens.md#radius-roles) |
| 모션 | `motion-tokens.css`의 역할 토큰 | [모션과 접근성](motion.md#motion-tokens) |
| 행동별 모션 | 컴포넌트와 사용자 행동마다 `--motion-*` 토큰 연결 (공개판) | [모션과 접근성](motion.md#interaction-motion) |

## 기초

- [기초 토큰](tokens.md) · 색·글꼴·여백·모서리·깊이의 공통 토큰과 코드 값, 역할별 모서리 기준
- [색상과 명도](color.md) · 파랑·노랑·연보라의 역할, 카드별 명도, 목록 그룹의 면 밝기
- [글자와 여백](type-spacing.md) · 읽는 순서와 글자 크기, 명도 대비, 간격 단계와 화면 폭별 여백
- [모션과 접근성](motion.md) · 모션 토큰의 시간·곡선, 컴포넌트와 행동별 모션, 개별 연출, 동작 줄이기
- [원화와 아이콘](art-icons.md) · 별·가구·재료 원화, 조작 아이콘의 움직임, 아이콘 라이선스

## 적용

- [화면 원칙과 문구](principles.md) · 화면 점검 결과, 버튼 문구, 이야기 노트 순서, 도움 문구, 복사 방지
- [컴포넌트와 패턴](components.md) · 버튼·탭·카드·팝업·토스트의 상태와 재사용 흐름
- [화면별 기준](screens.md) · 도감·나리·루미·별 상세 등 화면 단위의 표시 기준 · [오늘 밤 별자리 위젯](screens.md#tonight-widget)
- [컴포넌트 예시](../../docs/design-examples/index.html) · 버튼·탭·도안·진행률·팝업·토스트의 상태를 위키 안에서 직접 눌러 비교

## 기록

- [디자인 변경 기록](changelog.md) · 2026-11-25 이후 화면별 디자인 변경과 테스트 적용 기록
- [전체 변경 기록](../log.md) · 위키 전체의 자료 추가와 변경

## 새 자료를 반영할 때

같은 주제의 문서에서 기준을 고치고, 날짜와 근거를 함께 적습니다. 어느 문서에도 맞지 않는 화면 변경은 [디자인 변경 기록](changelog.md)에 남깁니다. 문서를 추가하거나 옮기면 이 목록과 [전체 목차](../index.md)를 함께 갱신합니다.
