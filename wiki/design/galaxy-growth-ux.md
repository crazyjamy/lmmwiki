---
분류: 디자인 적용
순서: 5.5
메뉴: 은하계 성장 UX 점검
---

# 은하계 성장 UX 점검

은하계를 넓히고 이야기를 읽는 화면에서 무엇이 불편했고 어떻게 고쳤는지 모았다. 지금 화면의 규칙은 [화면별 기준](screens.md#screen-galaxy)을 따른다.

- 기준 날짜: 2026-12-26 · [공개 86](../release-history-2026-12.md#public86)
- 최종 수정일: 2026-12-26
- 출처: [공개 86 대조](../sources-2026-12-21.md#galaxy-ux-guide) · [공개 73 검증](../sources-2026-12-21.md#public73) · [검증 자료와 실행 기록](https://github.com/crazyjamy/lmmwiki/tree/main/raw/2026-12-23-galaxy-ux)
- 상태: 1~8차 점검 완료. 게임을 바꾼 3~8차는 [공개 73](../release-history-2026-12.md#public73)에 들어갔다.

| 찾는 것 | 이동 |
| --- | --- |
| 무엇이 달라졌나 | [개선 내용](#gx-result) |
| 비슷한 화면을 만들 때 | [재사용 기준](#gx-reuse) |
| 아직 확인하지 못한 것 | [미확인 항목](#gx-left) |
| 차수별 과정과 화면 비교 | [점검 기록](#gx-stages) |

<a id="gx-result"></a>

<a id="고친-것"></a>

## 개선 내용

| 불편했던 점 | 지금 화면 |
| --- | --- |
| 상점, 나리, 지도가 확장 정보를 다른 순서로 보여 줬다. | 세 곳이 같은 확장 카드를 쓴다. 바뀌는 값 → 새 기능과 이야기 → 비용 순서다. |
| 작은 화면에서는 결제 버튼을 보려면 스크롤해야 했다. | 나리의 첫 화면(320×568)에서 두 결제 버튼이 모두 보인다. |
| 확장한 뒤 얻은 것과 다음 비용이 섞였다. | 도달한 레벨, 늘어난 값, 새 이야기가 다음 확장보다 위에 나온다. |
| 다 읽었다는 말 아래에서 받을 보상을 다시 찾아야 했다. | 읽은 편수와 받을 보상을 따로 표시한다. 새 이야기와 보상이 전체 목록보다 먼저 나온다. |
| 별도 지도에 같은 확장, 이야기, 공방 버튼이 반복됐다. | 나리의 같은 화면에서 성장 단계와 비용을 펼친다. |
| 이야기나 공방을 닫으면 엉뚱한 화면으로 갔다. | 열었던 화면과 펼친 구간으로 돌아간다. |
| 골드가 없으면 반짝이로 넓힐 수 있어도 상점에 골드 가격만 보였다. | 반짝이만 충분하면 반짝이 가격을 보여 준다. |

가격, 보상, 해금 조건, 저장 형식은 바꾸지 않았다.

<a id="gx-reuse"></a>

<a id="다시-쓸-기준"></a>

## 재사용 기준

- **읽는 순서** 지금 상태 → 다음에 얻는 것 → 비용 → 이야기와 보상 → 먼 목표 순서로 둔다.
- **구매 직후** 방금 얻은 것을 먼저 보여 주고 다음 결제는 그 아래에 둔다.
- **아이콘** 화살표는 펼치기와 이동, 책은 이야기 읽기에 쓴다.
- **한 번만** 바로 다음 레벨의 해금과 비용은 확장 카드에서만 설명한다. 같은 이야기로 가는 버튼도 하나만 둔다.
- **검사 조합** Lv.1, 9, 10, 49, 99, 100을 재화 네 가지 상태(둘 다 부족, 골드만 충분, 반짝이만 충분, 둘 다 충분)와 한국어, 영어로 확인한다. 안 읽은 이야기와 안 받은 보상도 섞는다.

<a id="gx-left"></a>

<a id="남은-확인"></a>

## 미확인 항목

| 확인할 것 | 지금까지 |
| --- | --- |
| iPhone에서 손가락으로 누르는 느낌 | 테스트판을 iPhone 18 Pro Safari에서 자동 조작으로만 확인했다. 공개 73 이후 실기기 재검사는 없다. |
| Android | 기록 없음 |
| 바뀐 순서가 실제로 더 읽기 쉬운지 | 화면 관찰에서 나온 판단이다. 사용자 실험은 없다. |

iPhone과 Android 확인은 2026-12-28 프로젝트 담당자 결정으로 닫았고, [앱을 빌드하면 QA로 새로 등록한다](../ux-roadmap.md#roadmap-device). Lv.100 도착 문구를 한 번만 보이게 하는 제안은 이미 한 번만 나오는 것을 확인해 2026-12-26에 [닫았다](../open-questions-history.md#proposals-decided).

<a id="gx-stages"></a>

## 점검 기록

| 점검 | 바꾼 것 | 비교 |
| --- | --- | --- |
| [공개 73 · 공개판 확인](../release-history-2026-12.md#public73) | 3~8차를 공개판에 반영 | [화면](../../docs/design-examples/galaxy-ux/public73/index.html) |
| [8차 · iPhone Safari와 작은 화면](galaxy-growth-ux-history.md#8차--iphone-safari와-작은-화면) | 이야기와 보상 버튼 높이를 44px로 맞춤 | [화면](../../docs/design-examples/galaxy-ux/phase8/index.html) |
| [7차 · 레벨과 재화 조합 종합 점검](galaxy-growth-ux-history.md#7차--은하계-종합-점검) | 상점 요약 가격, 첫 클릭이 빗나가던 목록 수정 | [화면](../../docs/design-examples/galaxy-ux/phase7/index.html) |
| [6차 · 확장 완료](galaxy-growth-ux-history.md#6차--확장-완료와-성장-연출) | 얻은 것과 새 이야기를 다음 비용보다 위로 | [화면](../../docs/design-examples/galaxy-ux/phase6/index.html) |
| [5차 · 성장 지도와 뒤로가기](galaxy-growth-ux-history.md#5차--성장-지도와-경로별-뒤로가기) | 겹치는 버튼을 없애고 실제 이전 화면으로 복귀 | [화면](../../docs/design-examples/galaxy-ux/phase5/index.html) |
| [4차 · 이야기와 보상](galaxy-growth-ux-history.md#4차--은하계-이야기와-보상) | 읽음과 보상 상태를 나누고 회차 목록을 통일 | [화면](../../docs/design-examples/galaxy-ux/phase4/index.html) |
| [3차 · 공통 확장 카드](galaxy-growth-ux-history.md#3차--공통-확장-카드-적용) | 상점, 나리, 지도의 읽는 순서를 통일 | [화면](../../docs/design-examples/galaxy-ux/phase3/index.html) |
| [2차 · 배치 시안](galaxy-growth-ux-history.md#2차-시안--2026-12-23) | 게임 변경 없음 | [화면](../../docs/design-examples/galaxy-ux/phase2/index.html) |
| [1차 · 변경 전 조사](galaxy-growth-ux-history.md#1차-조사--변경-전-첫-화면에서-사용자가-찾는-답) | 게임 변경 없음 | [화면](../../docs/design-examples/galaxy-ux/index.html) |

함께 볼 문서: [은하계 성장 이야기](../galaxy-stories.md) · [나리의 미션](../nari-missions.md) · [진입 경로 조사](galaxy-growth-ux-history.md#진입-경로별-점검) · [단계별 검증 기준](galaxy-growth-ux-history.md#단계별-진행-결과와-검증-기준)
