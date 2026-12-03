---
분류: 디자인 적용
순서: 2
메뉴: 컴포넌트와 패턴
---

# 컴포넌트와 패턴

버튼·탭·카드·팝업·토스트의 상태와 재사용 흐름.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-03
- 출처: 각 항목의 근거 링크. 2026-12-02에 기존 단일 문서 [디자인 가이드](https://github.com/crazyjamy/lmmwiki/blob/2a1820a/wiki/design-guide.md)에서 내용을 바꾸지 않고 주제별로 옮겼습니다.

<a id="ornament-controls"></a>

## 가구 장식 단서와 버튼

2026-12-03 공개 적용. 은하계 가구 팝업에서는 다음 레벨 안내 뒤, 보관함 카드에서는 강화 버튼 뒤, 탐험 가구 이야기에서는 본문 뒤에 장식 영역을 둔다. 단서와 연필 아이콘이 있는 보조 버튼을 가운데 정렬한다. 앞 내용과의 간격은 12px, 단서와 버튼 사이는 8px다. 제작 가능 여부와 보유 상태에 따라 버튼 이름을 바꾼다. 두 버전 모두 Lv.2부터 재료가 부족하면 ‘장식 미리보기’, 충분하면 ‘장식 제작’, 이미 제작했으면 ‘장식 관리’를 표시한다. [상태별 표시 기준](../room-furniture.md#furniture-customization)

## 이야기 팝업의 이동과 종료

성장 이야기, 함께 쓴 이야기, 후일담, 가구 이야기, 은하계 성장과 쉼터의 기억, 월간 별자리 회차에 적용한다. 헤더 왼쪽의 뒤로가기는 들어온 화면으로 한 단계 돌아가며 가능한 경우 스크롤 위치와 선택한 버튼의 포커스를 복원한다. 부모 팝업 없이 열었으면 닫는다. 오른쪽 닫기는 이야기 탐색을 종료한다. 본문 아래의 이전·다음은 회차 이동으로 처리한다. 여러 회차를 읽어도 뒤로가기는 읽기 전의 목록이나 상세 화면으로 돌아간다.

## 보관함의 가구 행동

일반 가구는 강화·장식 아래에 설치 또는 회수와 이야기 목록 진입을 둔다. 제작한 탐험 가구는 같은 위치에 **상세보기 → 설치 또는 회수** 순으로 두 보조 버튼을 둔다. 상세보기는 가구 이야기와 장식 조건을 열며 배치 상태를 바꾸지 않는다. 설치 중이면 회수, 보관 중이면 설치를 제공한다. 아이콘 버튼의 접근성 이름과 툴팁에 동작을 표시한다.

## 컴포넌트와 상태

| 컴포넌트 | 표시와 상태 | 재사용할 코드 |
| --- | --- | --- |
| 주요·보조 버튼 | 진행은 파란 글래스, 즉시 보상 수령은 노랑, 보조 행동은 차콜 글래스. 호버·키보드 포커스에서 반사가 지나가고, 누르는 동안 짙은 파란 표면. 비활성은 차콜과 비활성 글자색. `aria-pressed`는 계속 유지되는 선택에 사용 | [`.button.primary` / `.button.secondary`](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1128-L1198), [비활성 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L204-L214) |
| 밑줄 탭과 필터 | 도감·보관함은 `aria-selected`와 밑줄, 탐험 수첩은 `aria-pressed`와 파란 밑줄. 도감과 설치물 필터는 투명 표면에서 선택 테두리와 굵은 글자 | [상위 탭·필터 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2022-L2135), [탐험 탭 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2553-L2574) |
| 별·가구·재료 카드 | 별은 발견·미발견 상태를 구분. 상점·보관함의 설치물은 이름·그림·상태(보유 시)·현재 효과 배지·이야기 버튼·강화·배치 버튼 순으로 모두 가운데 정렬한다. 카드 안쪽 16px, 그림 위아래 8px, 배지와 이야기 4px, 하단 버튼 12px(2026-11-30, 1.13.81-40e8e832). 미보유 카드에는 그림 아래 상태 문구를 두지 않는다. 도안도 이름을 맨 위에 두고 발견 상태와 제작 재료를 표시. 보유 가구는 배치 상태와 레벨을 표시 | [도감·보관함 카드](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L199-L245), [가구 카드](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L811), [재료·도안 카드](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L1301-L1331) |
| 공용 팝업·별 상세 | 공용 팝업은 제목과 닫기 버튼을 고정하고 본문을 스크롤. Esc·바깥 클릭으로 닫으며 가능한 경우 이전 포커스를 복원. 은하계의 별 상세는 `#dustPopup .care-dock` | [팝업 열기·닫기](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L416-L424), [공용 표면 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1082-L1119), [별 상세](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2261) |
| 토스트 | `notice` / `gold` / `sparkle` / `recipe` / `check`에 따라 아이콘과 색 변경. 자동 닫힘 2.5초, 호버·포커스 동안 유지, 닫기 버튼 제공 | [타이머와 포커스](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L83-L119), [표시 위치와 상태색](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1632-L1683) |
| 배지와 진행률 | 효과 배지·보상 칩에는 짧은 상태나 보상 종류를 넣고, 이야기 순번은 텍스트로 표시. 탐험 중에는 진행 막대와 남은 시간, 귀환 후에는 보상 버튼. 은하계 성장 지도는 현재·목표 값과 막대를 함께 표시 | [배지 표면](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1208-L1215), [성장 진행률](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L657-L666), [탐험 진행·완료](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L1357-L1364) |
| 스위치와 선택 입력 | 설정 스위치는 꺼짐·켜짐·포커스, 동행 별과 조합 재료는 Select. 목적지 한 곳 선택은 Radio Group으로 표현하고 잠긴 경로에 필요 레벨을 표시 | [설정 스위치 마크업](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L493-L498), [스위치 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1257-L1308), [폼 적용 기준](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/COLOR-TOKENS.md) |

<a id="journal-components"></a>

## 엽서·단서 공통 컴포넌트

[모험 엽서와 별자리 완성 엽서 시각 예시](../../docs/design-examples/index.html#postcards)에서 솔라의 위성 온실 편지와 카시오페이아자리 완성 편지를 비교할 수 있다.

같은 모험 엽서는 도감, 별의 기록, 탐험 귀환에서 제목과 본문을 같은 순서로 읽는다. 다음 버튼은 연 곳에 따라 달라진다. 도감에서는 엽서 목록, 별의 기록에서는 다음 기록, 귀환에서는 보상 결과로 이어진다.

| 화면 | 표시 기준 |
| --- | --- |
| 모험 엽서·별자리 완성 엽서 | 제목과 우표, 편지, 발신자 순으로 표시한다. 모험 엽서에는 도착 시각을 더한다. 별 소개가 반복되는 45종은 **보낸 별의 소개**를 펼쳐 읽는다. |
| 조합·성장 단서 | 조합 목록은 첫 문장으로 훑고, 별 상세에서는 희귀도까지 포함한 단서를 읽는다. 설치물의 다음 효과는 **다음 레벨**로 표시한다. |
| 도안 단서·가구 제작 | 수첩과 상점에서 같은 가구 그림, 발견 상태, 보유·필요 수량, 제작 버튼을 쓴다. 도안과 재료가 모두 준비되면 버튼이 열린다. |
| 목록 필터 | 장소 Select와 **미수집 엽서 포함** 스위치를 독립적으로 조작한다. 결과만 갱신되어 조작한 입력에 포커스가 유지된다. |

2026-11-30 기준. [게임 공통 컴포넌트 가이드](https://github.com/crazyjamy/dustgame/blob/434e6564328c004b331f3bf77ba6dfb16444ef1c/COMPONENT-GUIDE.md) · [한·영 엽서 제목 전체 목록](../currency-adventure.md#postcard-titles) · [공개 빌드 확인](../save-release.md#postcard-release)

<a id="popup-layout"></a>

## 팝업의 카드와 보조 조작

하나의 작업은 팝업 안에서 제목과 여백으로 묶는다. 같은 내용을 둘러싸는 배경·테두리를 여러 겹 두지 않는다. 재료 조합에서는 재료 선택, 예상 결과, 탄생 버튼, 보조 조작 순서로 배치한다. 초기화와 재료 가방은 20px 선 아이콘을 쓰고 누를 수 있는 영역은 44×44px로 둔다. 아이콘 버튼에는 동작 이름과 툴팁을 제공한다.

별을 쓰다듬으면 얻을 반짝이의 아이콘과 수량은 지갑과 같은 반짝이색(#8ECBFF)으로 표시한다. 합칠 친구를 고르는 화면에는 별과 후보를 보여주고, 결과 레벨·별명·자리·기록은 선택 뒤 확인 단계에서 알려준다.

<a id="completed-cards"></a>

## 진행 중 카드와 완료 카드 분리

- 진행 상태를 보여주는 목록에서는 진행 중인 카드를 먼저 배치하고, 완료한 카드는 목록 하단에 모은다. 각 그룹 안에서는 해당 목록의 기존 정렬 순서를 유지한다.
- 카드의 목표를 모두 달성하고 받을 보상이나 남은 발견이 없어야 완료로 분류한다. 예를 들어 풀잎별에서 나무 스툴을 제작했어도 발견할 항목이 남으면 진행 중에 둔다.
- 완료 상태를 글자로 표시하고 제목과 기록을 읽을 수 있는 비활성 색상을 사용한다. 끝난 행동의 버튼은 숨기되, 기록 다시 보기처럼 여전히 가능한 행동은 사용할 수 있게 둔다.

<a id="secondary-navigation"></a>

<a id="galaxy-growth-preview"></a>
## 공개판 · 은하계 성장과 이야기 탐색

현재 상태는 배경 없는 요약, 다음 목표는 한 단계 밝은 단색 카드로 표시한다. 목표 제목(16px) → 보유/필요 반짝이와 진행 막대 → 확장 버튼 순서다. 카드 안쪽 16px, 관련 정보 8px, 행동 앞 12px를 쓴다. 루미 달력의 읽을 회차도 같은 면·여백을 쓰고 별자리와 회차 → 제목 → 첫 문장 → 오른쪽 꺾쇠를 붙인 44px 읽기 버튼 순으로 표시한다. 왼쪽 장식선은 생략한다.

나리의 은하계 성장 탭은 현재 레벨과 바로 다음 레벨의 자리 수·비용을 표시한다. 이미 열린 미수령 이야기와 보상에는 계속 접근할 수 있다. 최고 레벨에서는 다음 확장 버튼을 생략한다. 전체 레벨표와 구간별 이야기·장식은 설정 → 은하계 성장 지도에서 확인한다. 작은 쉼터의 기억은 나리에서 진행도 한 줄로 표시하고 회차 목록은 눌러서 연다.

이야기의 헤더 뒤로가기는 부모 화면으로 복귀할 때 한 번만 표시한다. 직접 연 이야기에는 닫기를 제공한다. 본문 아래에는 실제로 이동할 수 있는 이전·다음 회차만 표시한다. 회차가 하나면 하단 탐색을 생략한다. 2026-12-04 공개 빌드 1.13.81-6393e348 적용. [게임 소스](https://github.com/crazyjamy/dustgame/commit/6393e3487543ce9a4fa03c656a66e3fea3bdeaa8)

## 작은 이동 버튼과 은하계 성장 지도

카드 아래에서 다른 이야기나 상세 화면을 여는 보조 버튼은 행동을 나타내는 글자와 오른쪽 꺾쇠 한 개로 표시한다. 링크 색상, 글자와 꺾쇠 사이 8px, 최소 터치 높이 44px를 사용한다. 긴 제목은 줄바꿈하고 꺾쇠는 한 번만 표시한다. ‘후일담 읽기’, ‘첫 은하계의 이야기 읽기’, ‘모은 별자리 이야기 보기’가 이 패턴에 해당한다.

| 조작 | 표시 |
| --- | --- |
| 내부 상세 화면 열기 | 읽기·보기 문구 뒤에 오른쪽 꺾쇠. 보조 텍스트 버튼에 공통 적용 |
| 같은 구역 펼치기 | 아래쪽 꺾쇠. 펼친 뒤에는 위쪽을 가리킨다 |
| 이전 화면으로 돌아가기 | 돌아갈 곳을 표시하고 기존 뒤로 가기 방향을 따른다 |
| 보상 수령·레벨 확장 | 재화나 상태가 바뀌는 버튼은 기존 보상·주요 행동 스타일을 따른다 |

성장 지도는 구간 제목과 상태를 한 줄에 놓고 구간 사이를 8px 띄운다. 단계별 자리 수와 반짝이 비용은 세 열의 표에서 비교한다. 레벨은 왼쪽, 수치는 오른쪽에 정렬한다. 현재 레벨에는 ‘현재’를 붙이고 아직 열리지 않은 구간에는 잠금 아이콘을 표시한다. 잠긴 구간도 펼쳐서 비용을 미리 볼 수 있다.

## 아이콘이 있는 목록 버튼

설정 바로가기와 나리의 테마 단서처럼 행 전체를 누르는 목록은 첫 아이콘을 그룹 안쪽 16px에 맞춘다. 버튼 배경과 클릭 영역은 아이콘 정렬선 바깥으로 8px씩 넓힌다. 기본·호버·포커스 모두 같은 자리를 사용한다. [공통 여백과 구현 토큰](tokens.md#action-list-spacing)

## 재사용 패턴

| 흐름 | 화면을 구성하는 순서 |
| --- | --- |
| 탐험 | 목적지·동행 별 → 출발 → 진행률·남은 시간 → 귀환 보상. 탐험 전 필수 조건과 잠긴 항로의 조건을 표시합니다. [수첩과 출발 상태](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L1341-L1367) |
| 조합·제작 | 재료의 종류와 보유/필요 수량 → 결과 미리보기 또는 해금 단서 → 실행 가능할 때 주요 버튼 활성화. 루미 수첩과 상점의 제작 버튼은 `craftButton()`을 공유합니다. [조합](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L190-L197) · [제작 버튼과 재료 행](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L1297-L1317) · [제작 조건](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/star-trips.mjs#L65-L78) |
| 합치기·성장 | 합칠 별 선택 → 두 별과 결과 확인 → 성장한 별·새 이야기 표시. 성장 지도에서는 현재 단계와 다음 목표를 함께 표시합니다. [합치기 흐름](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L425-L460) · [성장 지도](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L826-L830) |
| 보상·퀘스트 | 목표와 진행 → 받을 재화·수량 → 수령. 수령 후에는 토스트 또는 획득 수치로 결과를 알려 줍니다. [보상 칩](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L703-L707) · [별빛 임무](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L926-L980) |
| 이야기·엽서 | 목록에서 잠김·읽을 수 있음 표시 → 공용 읽기 팝업 → 이전·목차·다음, 또는 엽서 목록으로 복귀. [이야기 뷰](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L302-L319) · [엽서 상세](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L918-L924) |

[디자인 가이드](index.md) › 컴포넌트와 패턴

### 가구 강화와 나리의 별의 부탁

2026-12-03 · 테스트판·공개판 적용. 은하계에서 가구를 강화하면 열린 패널을 유지하고 레벨·효과·다음 비용을 갱신한다. 나리의 오늘 탭은 별의 부탁을 처음부터 모두 펼친다. 수령 가능한 부탁은 맨 위, 완료한 부탁은 맨 아래에 두고 고마움 받기는 해당 별의 행에 한 번만 표시한다.
