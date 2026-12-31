---
분류: 시작하기
순서: 1.5
메뉴: 최근 바뀐 정책
---

# 최근 바뀐 정책

12월 28일부터 30일까지 바뀐 게임 규칙을 한 장에 모았다. 자세한 규칙은 각 줄의 링크에 있다.

- 기준 날짜: 2026-12-31 · 공개 96~140
- 최종 수정일: 2026-12-31
- 출처: [배포 이력](release-history.md) · [확정된 정책](stellar-life-backlog.md#release94) · [검증 기록](sources-2026-12-21.md) · 공개판과 dev 커밋 대조

| 표시 | 뜻 |
| --- | --- |
| 빨간 점 | 직접 보고 정할 것. 아래 [공개 여부 확인](#policy-check)에만 있다. |
| 표시 없음 | 이미 공개된 확정 정책. 읽기만 하면 된다. |
| 흐린 줄 | 끝난 일. 다시 보지 않아도 된다. |

<a id="policy-check"></a>

<a id="확인할-것"></a>

## 공개 여부 확인

[dev](https://crazyjamy.github.io/playground/dustgame/)에만 있고 [공개 게임](https://crazyjamy.github.io/dustgame/)에는 아직 없는 변경을 적는다. 줄마다 **공개할지**만 정하면 된다.

| 항목 | dev에서 달라진 점 | 검증 |
| --- | --- | --- |
| [도감과 추억 앨범](design/screens.md#screen-collection) `확인 필요` | 별 도감 50칸과 발견 수, 별자리 목록과 읽음 표시, [이야기 책장과 네 탭](sources-2026-12-21.md#covers31), 모험과 나리 엽서 152장 통합 | [도감](sources-2026-12-21.md#catalog31) · [엽서 통합](sources-2026-12-21.md#slots31) |

<a id="policy-new"></a>

## 공개된 정책

### 은하계와 자리

| 정책 | 지금 | 공개 |
| --- | --- | --- |
| [은하계](room-furniture.md#current-preview) | 하나의 은하계에서 모두 함께 산다.<br>*전에는 · 여러 공간으로 나뉨* | [113](release-history-2026-12.md#public113) |
| [별 자리와 보관함](room-furniture.md#room-levels) | 새 게임은 별 자리 50개, 보관함 100칸까지 늘어난다.<br>더 컸던 이전 저장의 한도는 그대로 보장한다. | [113](release-history-2026-12.md#public113) |
| [자리가 찼을 때](dust-growth.md#growth-meet) | 은하계만 차면 새 별은 보관함으로 간다고 나리가 알린다.<br>*전에는 · 자리를 먼저 비우라고 안내* | [119](release-history-2026-12.md#public119) |
| [가려진 별](design/screens.md#screen-home) | 버튼에 가린 별은 빈자리에 보인다. 설치물 가운데도 피한다. 저장된 자리는 그대로다.<br>*전에는 · 버튼이나 설치물과 겹침* | [129](release-history-2026-12.md#public129) · [134](release-history-2026-12.md#public134) |

### 별의 생활

| 정책 | 지금 | 공개 |
| --- | --- | --- |
| [태어나는 곳](dust-growth.md#growth-meet) | 은하계의 빛에서 바로 태어난다. 재료를 한두 가지만 놓아도 된다. | [107](release-history-2026-12.md#public107) |
| [합치기](dust-growth.md#growth-merge) | 은하계에서 바로 합치고 남길 별을 고른다. 합치기 전에 두 별이 인사한다. | [113](release-history-2026-12.md#public113) · [121](release-history-2026-12.md#public121) |
| [합칠 짝이 없을 때](design/screens.md#screen-nari) | 모자란 탄생 재료만 골라 산다. 사기만 해서는 조합되지 않는다. | [138](release-history-2026-12.md#public138) |
| [인사](dust-growth.md#growth-greeting) | 별마다 여섯 가지 인사 중 하나를 갖고, 처음 반겨 준 별을 기억한다. | [102](release-history-2026-12.md#public102) |
| [재회](dust-growth.md#growth-reunion) | 처음 반겨 준 별과 다시 만나면 한마디씩 나눈다. 둘 다 Lv.3부터, 접속마다 한 번이다. | [126](release-history-2026-12.md#public126) |
| [빛 주고받기](dust-growth.md#growth-light) | 가까운 이웃이 없으면 화면 안의 가장 가까운 별과 한다.<br>*전에는 · 떨어져 있으면 나오지 않음* | [101](release-history-2026-12.md#public101) · [120](release-history-2026-12.md#public120) |
| [설치물 놀이](dust-growth.md#growth-auto-play) | 40초 이상 간격으로, 떨어진 두 곳까지 함께 논다. 비용은 없다. | [100](release-history-2026-12.md#public100) · [123](release-history-2026-12.md#public123) |
| [휴대폰에서의 움직임](design/bond.md#bond-quiet) | 한 구역에 12마리까지 계속 움직인다.<br>*전에는 · 은하계 전체의 별 수로 멈춤을 정함* | [130](release-history-2026-12.md#public130) |

### 나리와 보상

| 정책 | 지금 | 공개 |
| --- | --- | --- |
| [목표 카드](nari-missions.md#nari-screen) | 대표 목표는 항상 펼쳐 두고, ‘다른 목표’를 누르면 나머지가 한 번에 나온다. | [135](release-history-2026-12.md#public135) |
| [추천 순서](nari-missions.md#nari-order) | 직접 고른 별이 맨 앞이다. 그다음은 받을 보상, 함께 사는 별의 성장, 새 별 순이다.<br>*전에는 · 새 별을 성장보다 먼저 추천* | [137](release-history-2026-12.md#public137) |
| [이야기 보상](nari-missions.md#nari-stories) | 나리, 성장 지도, 추억 앨범이 읽음과 수령을 공유한다. 한 곳에서 받으면 끝난다. | [137](release-history-2026-12.md#public137) |
| [오늘의 부탁](nari-missions.md#nari-wishes) | 별마다 지금 배치에 맞는 부탁을 하고 자정까지 바뀌지 않는다. | [123](release-history-2026-12.md#public123) |
| [고마움](nari-missions.md#nari-wishes) | 작은 알림으로 알려 연달아 받을 수 있다. 받는 양은 같다. | [132](release-history-2026-12.md#public132) |
| [나리의 알림](design/screens.md#screen-home) | 받을 보상이 있으면 노란 점을 단다.<br>*전에는 · 숫자로 표시* | [131](release-history-2026-12.md#public131) |

### 탐험과 엽서

| 정책 | 지금 | 공개 |
| --- | --- | --- |
| [원정 보내기](currency-adventure.md#economy-send) | 보낼 별과 별자리를 직접 고르고, 보내기를 눌러야 떠난다. | [104](release-history-2026-12.md#public104) |
| [귀환 뒤 보던 별](currency-adventure.md#return-selection) | 보상을 받아도 보던 별을 그대로 둔다. | [122](release-history-2026-12.md#public122) |
| [마중](currency-adventure.md#return-friend) | 처음 인사를 나눈 별이 결과 화면에서 반긴다. 추가 보상은 없다. | [128](release-history-2026-12.md#public128) |
| [귀환 결과](design/screens.md#screen-lumi) | 결과 화면에서 도안을 바로 제작하고 새 이야기로 이어 간다. 루미는 첫 귀환, 새 도안, 별자리 완성 때만 나온다.<br>*전에는 · 별 방문과 탐험 기록 바로가기가 있음* | [138](release-history-2026-12.md#public138) |
| [제작과 수령 쿠폰](design/components.md#comp-ticket) | 귀환과 수집의 제작, 설치물 획득은 완료 도장을 보여 준다. 테마 장식은 첫 수령 후 보관·재배치 버튼으로 바뀐다. | [140](release-history-2026-12.md#public140) |
| [탐험 출발](design/screens.md#screen-lumi) | 카드 하나에서 랜덤, 지정, 별자리 관측을 고르고 출발한다. 보상과 조건은 같다.<br>*전에는 · 방식마다 카드와 보내기 버튼이 따로 있음* | [139](release-history-2026-12.md#public139) |
| [별자리 탭](design/screens.md#screen-sky) | 오늘의 별자리와 다음 할 일 하나만 먼저 보인다. 날짜, 비교, 추천, 기록은 한 번에 펼친다.<br>*전에는 · 모두 펼쳐져 있음* | [138](release-history-2026-12.md#public138) |
| [별자리 일정](design/screens.md#screen-sky) | 고른 날짜와 지역의 일정만 보인다. 지난 관측 기록은 이야기 상세에서 연다.<br>*전에는 · 수집 상태와 주말로도 걸러 봄* | [139](release-history-2026-12.md#public139) |
| [모험 엽서](currency-adventure.md#postcard-sender) | 보낸 별의 이름이나 번호가 받은 날 그대로 남는다.<br>옛 엽서는 별 종류만 나온다. | [124](release-history-2026-12.md#public124) |

### 화면과 안내

| 정책 | 지금 | 공개 |
| --- | --- | --- |
| [은하계 홈](design/screens.md#screen-home) | 별 그림은 1.25배다. 보관은 별 상세에서만 한다.<br>*전에는 · 별 선택 창에도 보관 버튼이 있음* | [131](release-history-2026-12.md#public131) |
| [추억 앨범](design/screens.md#screen-collection) | 엽서와 이야기 두 탭이다. 이야기는 기록이 있는 분류만 보인다. | [136](release-history-2026-12.md#public136) |
| [성장 지도와 상점](design/screens.md#screen-galaxy) | 다음 이야기, 임무, 효과, 두 가지 결제를 함께 보여 준다.<br>*전에는 · 새 이야기는 접어 둠* | [137](release-history-2026-12.md#public137) |
| [별빛 창가](release-history-2026-12.md#public127) | 관측한 별자리와 이야기만 둔다.<br>*전에는 · 원정과 별자리 달력도 있음* | [127](release-history-2026-12.md#public127) |
| [상점의 얻지 않은 설치물](release-history-2026-12.md#public127) | 줄에 획득 조건을 적고, 채웠을 때만 ‘받기’가 나온다.<br>*전에는 · 줄을 누르면 획득 퀘스트가 열림* | [127](release-history-2026-12.md#public127) |
| [생활 수첩](design/screens.md#screen-journal) | 자리를 비운 동안의 소식은 세 줄까지 먼저 보인다.<br>*전에는 · 다시 올 때마다 계속 쌓임* | [116](release-history-2026-12.md#public116) |
| [휴대폰 알림](design/components.md#comp-feedback) | 화면 폭 700px 이하에서는 화면 너비를 쓴다.<br>*전에는 · 글 길이에 맞춤* | [133](release-history-2026-12.md#public133) |
| [상점](design/screens.md#screen-shop) | 분류 탭이 맨 위에 있다. 은하계 확장과 모아는 ‘은하계 꾸미기’ 탭 안에 있다.<br>*전에는 · 확장과 모아가 탭보다 위에 있음* | [138](release-history-2026-12.md#public138) |
| [설정의 게임 안내](design/components.md#settings-action-rows) | 사용법, 게임 설명, 성장과 골드, 설치물 효과를 ‘게임 안내’ 하나에서 연다.<br>*전에는 · 설정에 안내 메뉴 네 개* | [138](release-history-2026-12.md#public138) |
| [창, 탭, 펼침 줄](design/components.md#page-frame) | 어느 화면에서나 바탕색, 탭, 펼침 줄, 이동 링크 모양이 같다. | [138](release-history-2026-12.md#public138) |
| [글자와 아이콘 대비](design/color.md#color-text) | 읽는 글자는 4.5:1, 뜻이 있는 아이콘은 3:1 이상이다. | [139](release-history-2026-12.md#public139) |
| [이야기 읽기](design/components.md#comp-story) | 문단 간격은 14px이다. 추억 앨범에서도 관측 노트와 출처가 보인다. | [138](release-history-2026-12.md#public138) |
| [도감과 탐험 목적지](design/screens.md#screen-collection) | 재료가 모자라면 버튼이 다음 할 일을 알려 준다. 고른 목적지는 체크, 잠긴 곳은 자물쇠와 조건으로 표시한다. | [138](release-history-2026-12.md#public138) |
| [탐험 설치물 상세](design/screens.md#current-preview) | 이야기를 먼저, 재료와 조건은 아래에 둔다. 끝낸 발견 임무는 숨긴다. | [138](release-history-2026-12.md#public138) |

<a id="policy-done"></a>

<a id="끝난-것"></a>

## 완료·종료

다시 확인하지 않아도 되는 일이다. 문제가 생기면 [QA](qa.md)에 새로 올린다.

| 항목 | 결과 |
| --- | --- |
| 공개판 사용감 11건 `완료` | 이상 없음 · [12-29 담당자 결정](open-questions-history.md#review124) |
| QA-041~051 `완료` | 열한 건 모두 해결. 지금 [진행 중인 QA](qa.md#issues)는 없다. |
| 차기 기획 13단계 `완료` | [공개 132](release-history-2026-12.md#public132)에서 종료 |
| 옛 기획 제안 10건 `완료` | [결정된 제안](open-questions-history.md#proposals-decided)으로 정리 |
| [T-06](stellar-life-backlog.md#t-06) · [T-08](stellar-life-backlog.md#t-08) · [T-15](stellar-life-backlog.md#t-15) · [T-17](stellar-life-backlog.md#t-17) · [T-21](stellar-life-backlog.md#t-21) `닫음` | 만들지 않음. 이미 있거나 전제가 맞지 않는 기획 |
| [T-04](stellar-life-backlog.md#t-04) · [T-16](stellar-life-backlog.md#t-16) · [T-19](stellar-life-backlog.md#t-19) `닫음` | 보류. 다시 볼 조건은 각 티켓에 있다. |

<a id="이-문서를-고칠-때"></a>

## 문서 수정 방법

- 공개되면 ‘공개 여부 확인’에서 줄을 빼고 ‘공개된 정책’의 알맞은 표에 지금 규칙과 공개 번호를 적는다.
- 표마다 한 줄에 한 정책만 적고, 검사 수치와 커밋 설명은 배포 이력에 둔다.
- 한 달이 지난 정책은 이 문서에서 빼고 기준 문서에만 남긴다.
