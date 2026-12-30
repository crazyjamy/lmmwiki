---
분류: 게임 기획
순서: 9.5
메뉴: 차기 기획 백로그
---

# 차기 기획 백로그

앞으로 게임에 넣으면 좋을 기획을 쌓아 두는 곳이다. 공개된 기획은 확정된 정책으로 보고 따로 모은다.

- 기준 날짜: 2026-12-29 · [공개 132](release-history-2026-12.md#public132)
- 최종 수정일: 2026-12-30
- 출처: 2026-12-29 프로젝트 담당자 요청 · [공개된 기획의 작업 기록](stellar-life-backlog-released-history.md) · [단계별 기록](stellar-life-backlog-history.md) · [공개 94 코드 대조](sources-2026-12-21.md#backlog94) · [기획 자료와 검토 범위](sources-2026-12-21.md#stellar-life-20261224)

| 찾는 것 | 이동 |
| --- | --- |
| 공개돼서 확정된 정책 | [확정된 정책](#release94) |
| 앞으로 넣을 수 있는 기획 | [다음 기획](#backlog-next) |
| 미루거나 만들지 않기로 한 것 | [보류와 만들지 않음](#backlog-closed) · [티켓이 없는 보류와 제외](#backlog-hold) |
| 새 기획을 더하는 방법 | [기획을 쌓는 방법](#backlog-write) |
| 예전 시안과 판단 | [단계별 기록 찾기](#backlog-stages) |
| 후속 생활감·돌봄 개선 | [차기 기획 13단계 로드맵](stellar-life-roadmap.md) · 공개 132 검증 완료 |

2026-12-29 기준 티켓 24장 · 공개 16장 · 테스트 중 0장 · 검토 대기 0장 · 보류 3장 · 만들지 않음 5장

<a id="release94"></a>
<a id="backlog-after-release"></a>
<a id="backlog-check"></a>

## 확정된 정책

공개판에 들어간 기획이다. 2026-12-29 프로젝트 담당자 결정에 따라 공개된 것은 확정된 정책으로 본다. 자세한 규칙은 각 줄의 기준 문서에 있고, 바꾸려면 새 티켓으로 제안한다.

2026-12-29 프로젝트 담당자가 [공개 게임](https://crazyjamy.github.io/dustgame/)의 [사용감 11건](open-questions-history.md#review124)을 모두 이상 없음으로 정리했다. 휴대폰 실기기 확인은 [앱을 빌드하면 QA로 등록](ux-roadmap.md#roadmap-device)하므로 여기서 세지 않는다.

| 기획 | 확정된 정책 | 공개 | 남은 확인 |
| --- | --- | --- | --- |
| <a id="t-14"></a>**돌아온 별을 반기는 친구**<br>T-14 · [기록](stellar-life-backlog-released-history.md#done-t-14) | 탐험 보상을 받으면 처음 인사를 나눈 별이 결과 화면에 함께 나와 답인사한다. 인사 중에도 버튼은 바로 눌린다. 새 저장과 보상은 없다. [마중 규칙](currency-adventure.md#return-friend) | [공개 128](release-history-2026-12.md#public128) | 없음 |
| <a id="t-13"></a>**처음 인사한 두 별의 재회**<br>T-13 · [기록](stellar-life-backlog-released-history.md#done-t-13) | 처음 반겨 준 별과 같은 화면에 있으면 다시 만나 한마디씩 나눈다. 둘 다 Lv.3부터, 같은 두 별은 접속마다 한 번이다. 새 저장과 보상은 없다. [재회 규칙](dust-growth.md#growth-reunion) | [공개 126](release-history-2026-12.md#public126) | 없음 |
| <a id="t-18"></a>**엽서를 보낸 별 기억하기**<br>T-18 · [기록](stellar-life-backlog-released-history.md#done-t-18) | 새 모험 엽서에 보낸 별의 별명이나 번호를 받은 날 그대로 남긴다. 옛 엽서는 종류만 나온다. [엽서와 보낸 별](currency-adventure.md#postcard-sender) | [공개 124](release-history-2026-12.md#public124) | 없음 |
| <a id="t-12"></a>**합치기 전에 첫 마중 보기**<br>T-12 · [기록](stellar-life-backlog-released-history.md#done-t-12) | 합치기 확인 화면에서 남을 별, 합쳐질 별 순서로 자기 인사를 한다. 인사 이름과 처음 반겨 준 별도 한 줄씩 보여 준다. 합치기를 말리는 문구는 없다. [합치기](dust-growth.md#growth-merge) | [공개 121](release-history-2026-12.md#public121) | 없음 |
| <a id="t-07"></a>**오늘 고른 목표 이어 가기**<br>T-07 · [기록](stellar-life-backlog-released-history.md#done-t-07) | 첫 귀환 뒤 고른 일을 이번 방문에 이어 본다. 목표 아래에서 귀환 보상을 열 수 있다. [나리의 안내](nari-missions.md#nari-order) | [공개 122](release-history-2026-12.md#public122) | 없음 |
| <a id="t-05"></a>**보러 온 별 그대로 두기**<br>T-05 · [기록](stellar-life-backlog-released-history.md#done-t-05) | 귀환 보상을 받아도 보던 별을 유지한다. 돌아온 별에게는 버튼으로 이동한다. [탐험](currency-adventure.md#return-selection) | [공개 122](release-history-2026-12.md#public122) | 없음 |
| <a id="t-24"></a>**한 은하계에서 함께 살기**<br>T-24 · [기록](stellar-life-backlog-released-history.md#done-t-24) | 공간을 나누지 않고 하늘 하나에서 지낸다. 새 게임은 별 자리 50개, 보관함 100칸까지 늘고, 이전 저장의 더 큰 한도는 보장한다. [은하계 크기와 확장](room-furniture.md#current-preview) | [공개 113](release-history-2026-12.md#public113) | 다음 주간 UX 점검에서 확인([T-24-11](stellar-life-backlog-released-history.md#t24-11)) |
| **은하계에서 바로 합치기**<br>[기록](stellar-life-backlog-released-history.md#merge-sky) | 은하계 화면을 떠나지 않고 합친다. 남길 별은 플레이어가 고르고, 보관한 짝도 후보에 나온다. [합치기](dust-growth.md#growth-merge) | [공개 113](release-history-2026-12.md#public113) | 없음 |
| <a id="t-23"></a>**별 도감과 은하계 탄생**<br>T-23 · [기록](stellar-life-backlog-released-history.md#done-t-23) | 도감은 번호순 네 칸이다. 새 별은 은하계의 빛에서 바로 태어나고, 재료를 한두 가지만 놓아도 만난다. 은하계만 가득 차면 새 별은 보관함으로 간다고 나리가 알린다([공개 119](release-history-2026-12.md#public119)). [별 만나기](dust-growth.md#growth-meet) · [모은 별 화면](design/screens.md#screen-collection) | [공개 107](release-history-2026-12.md#public107) | 없음 |
| <a id="t-22"></a>**원정 보낼 별과 별자리 고르기**<br>T-22 · [기록](stellar-life-backlog-released-history.md#done-t-22) | 출발 전에 보낼 별과 갈 수 있는 곳, 시간을 보여 준다. 별자리는 그림으로 고르고, 보내기를 눌러야 떠난다. [원정 규칙](currency-adventure.md#economy-send) | [공개 104](release-history-2026-12.md#public104) | 없음 |
| <a id="t-11"></a>**별마다 다른 인사**<br>T-11 · [기록](stellar-life-backlog-released-history.md#done-t-11) | 모든 별이 여섯 가지 인사 중 하나를 갖는다. 같은 종은 여섯 마리까지 겹치지 않는다. 처음 반겨 준 별도 기억한다. [인사 규칙](dust-growth.md#growth-greeting) | [공개 102](release-history-2026-12.md#public102) | 없음 |
| <a id="t-10"></a>**빛 주고받기 놀이**<br>T-10 · [기록](stellar-life-backlog-released-history.md#done-t-10) | 가까운 두 별이 자기 색으로 빛을 주고받는다. 이웃이 없으면 화면 안에서 가장 가까운 별과 한다([공개 120](release-history-2026-12.md#public120)). 자동으로만 시작하고 보상은 없다. [빛 놀이 규칙](dust-growth.md#growth-light) | [공개 101](release-history-2026-12.md#public101) | 없음 |
| <a id="t-09"></a>**설치물에서 놀기**<br>T-09 · [기록](stellar-life-backlog-released-history.md#done-t-09) | 설치물 23종에서 가까운 별이 논다. [공개 123](release-history-2026-12.md#public123)부터 최소 40초 간격으로 멀리 떨어진 두 장면까지 함께 보여 준다. 놀이에 비용이 들지 않는다. 오늘의 부탁을 마치면 고마움을 따로 받는다. [설치물 놀이](dust-growth.md#growth-play) · [자동 놀이 공통 정책](dust-growth.md#growth-auto-play) | [공개 100](release-history-2026-12.md#public100) | 없음 |
| <a id="t-03"></a>**별명 추천받기**<br>T-03 · [기록](stellar-life-backlog-released-history.md#done-t-03) | 추천은 입력칸만 채운다. 저장을 눌러야 별명이 바뀐다. [별명 규칙](dust-growth.md#growth-name) | [공개 99](release-history-2026-12.md#public99) | 없음 |
| <a id="t-20"></a>**겹친 별 비켜서기**<br>T-20 · [기록](stellar-life-backlog-released-history.md#done-t-20) | 별이 겹치면 한 마리가 옆으로 비켜선다. 저장된 자리는 바꾸지 않는다. [비켜서기 규칙](dust-growth.md#growth-scoot) | [공개 98](release-history-2026-12.md#public98) | 없음 |
| <a id="t-02"></a>**보관함에서 별 찾기**<br>T-02 · [기록](stellar-life-backlog-released-history.md#done-t-02) | 보관한 별이 다섯 마리부터 이름, 별명, 번호로 찾는다. [보관함 화면](design/screens.md#screen-storage) | [공개 97](release-history-2026-12.md#public97) | 없음 |
| <a id="t-01"></a>**방금 만난 별로 바로 가기**<br>T-01 · [기록](stellar-life-backlog-released-history.md#done-t-01) | ‘보관함에서 보기’를 누르면 방금 보관한 별의 카드로 이동한다. [별 만나기](dust-growth.md#growth-meet) | [공개 96](release-history-2026-12.md#public96) | 없음 |
| **함께 맞이하는 새 별**<br>[기록](stellar-life-backlog-released-history.md#done-welcome) | 새 별이 태어나면 은하계의 별들이 인사하고 최대 두 마리가 다가온다. 인사 길이는 지금대로 확정했다(12-29). 첫 발견 여부, 도감 진척, 같은 종의 마릿수를 보여 준다. 자리가 없으면 보관함으로 가고 골드 생산이 멈춘다고 알린다. [별 만나기](dust-growth.md#growth-meet) | [공개 95](release-history-2026-12.md#public95) | 없음 |

<a id="backlog-next"></a>
<a id="backlog-more"></a>
<a id="backlog-review"></a>

## 다음 기획

1~12단계의 생활감 연구를 이어받는 [13단계 · 살아 있는 은하계](stellar-life-roadmap.md)는 별도 로드맵이다. [13-2 밀집 기준](stellar-life-roadmap.md#life-13-2)은 공개 130에 반영했고 [13-1 최종 의견](stellar-life-roadmap.md#life-handoff)을 반영했다. [13-6·13-7](stellar-life-roadmap.md#life-13-6)은 [공개 132 검증](sources-2026-12-21.md#public132)으로 마쳤다. 현재 티켓 수와 상태에는 포함하지 않는다.

검토 대기 중인 티켓은 없다. 2026-12-29 프로젝트 담당자 결정은 [보류와 만들지 않음](#backlog-closed)에 정리했다. 공개 139 이후의 안정화·직접 플레이 및 외부 테스트 보류 순서는 [남은 작업과 보류](ux-roadmap.md#remaining-hold-20261230)에서 관리한다. 기존 티켓을 다시 열지 않는다. 게임 기획 관점의 성장과 선택 가치 검증은 [게임성 개선 로드맵 G1~G8](game-design-roadmap.md)에서 기존 자료를 재사용한다. G단계는 티켓 집계에 넣지 않는다.

<a id="backlog-testing"></a>

### 테스트 중

dev에서 공개 승인을 기다리는 티켓이다. 지금은 없다.

<a id="stellar-plan-10"></a>

### 기획의 방향

> 많은 별을 모으고 싶으면서도, 내가 모은 별 하나하나가 특별하게 느껴지는 게임.

- 50종 수집, 합치기, 별자리 이야기, 나리의 임무, 모험과 엽서는 그대로 둔다.
- 짧게 들러도 아쉽지 않고, 더 머물고 싶으면 할 일을 스스로 고를 수 있어야 한다.
- 시안에 나온 별 3~6마리는 화면을 비교하려고 정한 수다. 보유 제한이 아니다.

<a id="backlog-write"></a>

### 기획을 쌓는 방법

**검토 대기** → **테스트 중** → **공개**(확정된 정책) · 하지 않기로 하면 **보류**나 **만들지 않음**

1. **더하기** · 다음 번호로 [다음 기획](#backlog-next)에 티켓과 변경 내용, 선행 조건, 새 저장 필요 여부를 적고, 아래 상세에 지금 공개판, 넣지 않을 것, 확인할 것을 적는다. 닫은 번호는 다시 쓰지 않는다. 적혀 있다고 개발이나 배포가 승인된 것은 아니다.
2. **테스트** · dev에 넣으면 [테스트 중](#backlog-testing)으로 옮긴다. dev와 공개판은 각각 프로젝트 담당자의 승인을 받는다.
3. **공개** · [티켓별 공개 절차](save-release.md#ticket-release)를 마치면 정책을 한두 문장으로 줄여 [확정된 정책](#release94) 맨 위에 넣는다. 규칙은 기준 문서에, 상세 메모는 [작업 기록](stellar-life-backlog-released-history.md)에 옮긴다.
4. **확인 표시** · 프로젝트 담당자가 직접 보거나 정할 것이 있으면 이름 옆에 빨간 표시를 붙이고, 끝나면 지운다. [붙이는 기준](open-questions.md#need-check-rule)

<a id="backlog-closed"></a>

## 보류와 만들지 않음

| 티켓 | 상태 | 이유 |
| --- | --- | --- |
| [T-15](#t-15) 그날의 인사 다시 보기 `닫음` | 만들지 않음 · 2026-12-29 프로젝트 담당자 결정 | 별 상세의 ‘내 인사’와 ‘처음 반겨 준 별’로 충분하다. 별도 재생 장면은 저장하지 않는다. |
| [T-17](#t-17) 별자리 이야기 책갈피 `닫음` | 만들지 않음 · 2026-12-29 프로젝트 담당자 결정 | 읽음 표시와 이전·다음 이동으로 이야기를 이어 볼 수 있다. 별마다 책갈피를 추가하지 않는다. |
| [T-19](#t-19) 없는 동안 있었던 일 한 줄 `닫음` | 보류 · 2026-12-29 프로젝트 담당자 결정 | 새 기록을 만들지 않는다. 생활 수첩에 같은 글이 반복되는 문제만 나중에 다시 검토한다. |
| [T-04](#t-04) 같은 곳의 엽서 나란히 읽기 `닫음` | 보류 · 2026-12-28 프로젝트 담당자 결정 | 테스트판에서 두 장을 같이 보는 매력이 약했다 |
| [T-16](#t-16) 친구에게 배운 몸짓 `닫음` | 보류 · 2026-12-28 프로젝트 담당자 결정 | 배울수록 같은 종의 인사가 비슷해져 [T-11](#t-11)과 어긋난다 |
| [T-06](#t-06) 기다리던 별 이어서 만나기 `닫음` | 만들지 않음 · 2026-12-29 프로젝트 담당자 승인 | 탐험이 조합 재료를 주지 않고, 고르던 재료는 이미 그대로 남는다 |
| [T-08](#t-08) 관측 엽서에서 별 찾아가기 `닫음` | 만들지 않음 · 2026-12-28 | 공개판에 이미 있다 |
| [T-21](#t-21) 도감에서 보던 카드로 돌아오기 `닫음` | 만들지 않음 · 2026-12-28 프로젝트 담당자 승인 | 공개 103의 목록과 공개 107의 네 칸 목록([T-23](#t-23)) 모두 카드가 움직이지 않는다 |

### 공개판에 이미 있어 새로 만들지 않는 것

시안에서 검토했지만 공개 94 코드에 같은 역할의 기능이 있다. 고칠 때는 지금 기능에서 시작한다.

| 시안에서 원한 것 | 공개판의 기능 |
| --- | --- |
| 합치기 전에 누가 남는지 확인 | ‘남을 친구’와 ‘합쳐질 친구’, 합친 뒤의 레벨과 위치를 보여 주고 다시 고를 수 있다 |
| 같은 종의 별을 구별해서 고르기 | 별 상세에서 번호·이름·레벨로 고른다 |
| 별이 많을 때 찾기 | 보관함의 ‘은하계 별 찾기’에서 은하계에 있는 별을 이름으로 찾는다. 보관 중인 별은 [공개 97](release-history-2026-12.md#public97)부터 따로 찾는다([T-02](#t-02)) |
| 보관함에서 보던 자리 유지 | 별을 꺼낸 뒤 하단 메뉴로 보관함에 돌아오면 옆에 있던 별의 자리로 간다 |
| 다음에 만날 별을 직접 정하기 | 도감에서 수집 목표로 정한다 |
| <a id="t-08"></a>T-08 · 관측 엽서에서 별 찾아가기 | 엽서 아래 ‘별의 기록’이 은하계나 보관함에 있는 바로 그 별을 연다. 배웅한 별은 ‘별자리에서 지내는 별’에서 다시 초대한다. 만들지 않기로 한 날 2026-12-28 · [확인](sources-2026-12-21.md#t08-exists) |
| <a id="t-21"></a>T-21 · 도감에서 보던 카드로 돌아오기 | 목표를 정하거나 상세를 닫아도 보던 카드가 같은 위치에 있다. 만들지 않기로 한 날 2026-12-28 · [측정](sources-2026-12-21.md#t21-still) |
| 같은 곳에 다녀온 엽서 모아 보기 | 모험 엽서를 장소별로 거른다. 두 장을 나란히 읽는 화면은 없다 |

<a id="t-save"></a>

## 다음 기획 상세

새 기록을 저장하는 티켓은 예전 저장, 불러오기, 합치기, 배웅까지 함께 확인해야 한다. 공통 조건은 [10-2](stellar-life-backlog-history.md#thread-10-2)와 [10-3](stellar-life-backlog-history.md#thread-10-3)에 있다.

<a id="t-simple"></a>

## 보류하거나 닫은 티켓 상세

지금 진행하지 않는 티켓이다. 다시 볼 조건과 닫은 이유를 남긴다.

<a id="t-15"></a>

### T-15 · 그날의 인사 다시 보기

**2026-12-29 프로젝트 담당자 결정 · 만들지 않음** · 별 상세의 ‘내 인사’와 ‘처음 반겨 준 별’로 충분하다. 별도 재생 장면은 저장하지 않는다. [검토 근거](stellar-life-roadmap.md#life-tickets)

**기존 시안** · 두 별이 처음 주고받은 귀환 인사를 별마다 한 장면씩 남긴다. 별 상세와 엽서에서 다시 본다.

- **지금 공개판** · 엽서와 후일담은 다시 읽을 수 있다. 인사 장면은 남지 않는다.
- **넣지 않을 것** · 반복할 때마다 장면을 쌓지 않는다. 옛 엽서에 친구를 짐작해 넣지 않는다.
- **확인할 것** · 스스로 다시 열어 보는 사람이 있는가. 저장 용량이 얼마나 느는가.
- **먼저 필요한 것** · [T-13](#t-13), [T-14](#t-14) · 공개 126·128 완료
- **자료** · [11-9 기록](stellar-life-backlog-history.md#thread-11-9) · [시안](../raw/2026-12-26-stellar-11-9/sky.html)

<a id="t-17"></a>

### T-17 · 별자리 이야기 책갈피

**2026-12-29 프로젝트 담당자 결정 · 만들지 않음** · 읽음 표시와 이전·다음 이동으로 이야기를 이어 볼 수 있다. 별마다 책갈피를 추가하지 않는다. [검토 근거](stellar-life-roadmap.md#life-tickets)

**기존 시안** · 별자리 이야기를 함께 읽을 별을 고른다. 그 별에게 마지막으로 읽은 한 편만 책갈피로 남긴다.

- **지금 공개판** · 읽은 이야기와 엽서를 보낸 별은 남는다. 누구와 읽었는지는 남지 않는다.
- **넣지 않을 것** · 별마다 모든 이야기를 읽게 하지 않는다. 함께 읽기에 보상을 붙이지 않는다.
- **확인할 것** · 이름만 바뀐 같은 반응으로 느껴지지 않는가. 읽기가 숙제처럼 되지 않는가.
- **자료** · [8-4 기록](stellar-life-backlog-history.md#thread-8-4) · [시안](../raw/2026-12-25-stellar-8-4/sky.html)

<a id="t-19"></a>

### T-19 · 없는 동안 있었던 일 한 줄

**2026-12-29 프로젝트 담당자 결정 · 보류** · 새 기록을 만들지 않는다. 생활 수첩에 같은 글이 반복되는 문제만 나중에 다시 검토한다. [검토 근거](stellar-life-roadmap.md#life-tickets)

**기존 시안** · 없는 동안 두 별이 놀이를 끝까지 마쳤을 때만 생활 수첩에 한 줄을 남긴다.

- **지금 공개판** · 1분 넘게 비우면 돌아왔을 때의 모습으로 생활 수첩에 글을 쓴다. [공개 116](release-history-2026-12.md#public116)부터 자리를 비운 동안의 소식은 세 줄까지 먼저 보인다. 짧은 복귀 알림도 있다.
- **넣지 않을 것** · 새 팝업을 띄우지 않는다. 오래 비운 만큼 글을 쌓지 않는다.
- **확인할 것** · 지금 수첩의 글보다 나은가. 실제 게임에서 끝난 놀이를 확인할 수 있는가.
- **먼저 필요한 것** · [T-10](#t-10) · 공개 101 완료
- **자료** · [6-7 기록](stellar-life-backlog-history.md#thread-6-7) · [시안](../raw/2026-12-25-stellar-6-7/night.html)

<a id="t-04"></a>

### T-04 · 같은 곳의 엽서 나란히 읽기

**보류 · 2026-12-28 프로젝트 담당자 결정** · 테스트판에 넣어 봤지만 두 장을 같이 보는 매력이 약해 뺐다. 공개한 적은 없다. [기록](sources-2026-12-21.md#t04-hold)

엽서를 읽을 때 같은 장소의 다른 엽서 한 장을 골라 함께 펼친다. 두 별이 같은 곳을 어떻게 다르게 봤는지 읽는다.

- **지금 공개판** · 모험 엽서를 장소별로 거르고 한 장씩 읽는다.
- **넣지 않을 것** · [지금 엽서 디자인](stellar-life-backlog-history.md#postcard-design)을 바꾸지 않는다. 엽서를 은하계에 거는 기능과 추가 보상도 넣지 않는다.
- **약했던 점** · 두 글이 서로 이어지지 않아 함께 놓아도 새 이야기가 생기지 않는다. 별 이름 목록에서 고르는 과정도 읽기보다 비교에 가깝다. 320px에서는 두 장이 한 화면에 들어오지 않는다.
- **다시 볼 때** · 두 별이 서로의 글에 대답하는 엽서처럼 함께 읽을 이유가 생기면 다시 본다. 같은 곳의 엽서를 한 장씩 이전·다음으로 넘기는 방식도 후보다. 둘 다 제안이며 승인 전이다.
- **자료** · [4-7 기록](stellar-life-backlog-history.md#thread-4-7) · [8-6 기록](stellar-life-backlog-history.md#thread-8-6) · [시안](../raw/2026-12-24-stellar-4-7/letters-4-7.html)

<a id="t-16"></a>

### T-16 · 친구에게 배운 몸짓

**보류 · 2026-12-28 프로젝트 담당자 결정** · 만들기 전에 검토만 했다. 테스트판과 공개판에 넣은 적은 없다.

같은 종의 먼저 자란 별이 새 별에게 몸짓을 알려 준다. 다음에는 새 별이 먼저 시작한다.

- **지금 공개판** · 배우는 기능은 없다. 합치면 남은 별의 별명과 위치를 쓴다.
- **넣지 않을 것** · 배우기를 성장 조건이나 할 일로 만들지 않는다.
- **확인할 것** · 합치면 배운 몸짓이 사라질 수 있다. 그래서 합치기를 피하게 된다면 넣지 않는다.
- **약한 점** · 같은 종끼리 배우면 인사가 비슷해져, 인사로 내 별을 알아보는 [T-11](#t-11)의 재미가 줄어든다. [11-7 기록](stellar-life-backlog-history.md#thread-11-7)에서도 한 번의 반전 뒤 반복이 약하다고 봤다.
- **다시 볼 때** · 배운 뒤에도 원래 인사가 남아 별을 구별할 수 있고, 합치기를 꺼리게 하지 않는 방법이 생기면 다시 본다.
- **다른 티켓과의 관계** · [T-13](#t-13)은 이 티켓 없이 따로 진행할 수 있다.
- **자료** · [11-7 기록](stellar-life-backlog-history.md#thread-11-7) · [시안](../raw/2026-12-26-stellar-11-7/sky.html)

<a id="t-06"></a>

### T-06 · 기다리던 별 이어서 만나기

**만들지 않음 · 2026-12-29 프로젝트 담당자 승인** · 기획의 전제가 지금 게임과 맞지 않아 닫았다. 아래는 닫기 전의 기획이다. [확인 기록](sources-2026-12-21.md#t06-check)

조합하다가 재료가 모자라면 바로 탐험을 보내고, 돌아오면 고르던 조합을 이어 간다. 기다리던 별을 만나면 그 별을 찾는 안내를 마친다.

- **지금 공개판** · 단서, 재료를 얻는 곳, 모자란 재료 구매는 이미 있다. 고르던 조합으로 돌아오는 기능은 없다. 목표로 정한 별을 만나도 목표가 남을 수 있다.
- **2026-12-29 다시 확인** · 기획의 전제가 지금 게임과 맞지 않아 만들기 전에 멈췄다. 탐험은 조합 재료를 주지 않는다. 운석 바구니가 있을 때만 정수가 1~2개 나온다. 고르던 재료는 다른 화면이나 별에게 다녀와도 그대로 남고, 새로고침할 때만 비워진다. 직접 정한 수집 목표는 재료 창에서 한 번 누르면 다시 채워진다. [확인 기록](sources-2026-12-21.md#t06-check)
- **넣지 않을 것** · 정답 조합을 미리 채우지 않는다. 별이 나올 확률과 재료 가격도 바꾸지 않는다.
- **확인할 것** · 일부러 다시 만나려고 정한 목표까지 지우지 않는가.
- **먼저 필요한 것** · 조합을 다시 열었을 때도 기억하려면 저장 필요
- **자료** · [8-1 기록](stellar-life-backlog-history.md#thread-8-1) · [시안](../raw/2026-12-25-stellar-8-1/sky.html)

<a id="backlog-hold"></a>

## 티켓이 없는 보류와 제외

티켓으로 만들지 않은 것이다. 보류는 조건이 갖춰지면 다시 본다. 제외는 이 기획에서 넣지 않기로 제안한 것이다. 둘 다 검토 의견이며 프로젝트 담당자의 최종 결정은 아니다.

| 보류 | 다시 볼 때 |
| --- | --- |
| 내가 만든 인사, 빛에 반응하는 시점 ([11-1](stellar-life-backlog-history.md#thread-11-1) · [11-3](stellar-life-backlog-history.md#thread-11-3)) | 이름을 가려도 그 별을 다시 찾는 사람이 있으면 |
| 화면에 보이는 별 수 고르기 ([7-2](stellar-life-backlog-history.md#thread-7-2)) | 별이 많은 공간의 불편과 속도를 실기기에서 확인한 뒤 |
| 성장 비용, 획득 확률, 생산량 조정 ([8-2](stellar-life-backlog-history.md#thread-8-2) · [8-7](stellar-life-backlog-history.md#thread-8-7)) | 여러 사람의 실제 플레이 기록이 생기면 |
| <a id="moa-blender"></a>요정의 Blender 재질 ([비교](design/fairies-art-history.md#moa-blender)) | 요정을 크게 보여 줄 화면이 생기면. 연구만 남기기로 한 것은 담당자 결정 |

**제외** · 별 보유 수 제한, 매일 돌봐야 하는 의무, 별마다 도는 일일 보상, 연속 탄생 보너스, 자동 합치기와 자동 배웅, 같은 종이라는 이유로 다른 별에게 기억 넘기기. 이유는 [4-11](stellar-life-backlog-history.md#thread-4-11)과 [10-1](stellar-life-backlog-history.md#thread-10-1)에 있다.

<a id="backlog-stages"></a>
<a id="thread-3-1"></a>
<a id="thread-4-2"></a>
<a id="thread-4-11"></a>
<a id="thread-5-1"></a>

## 단계별 기록 찾기

시안과 측정값, 바꾼 이유는 [단계별 기록](stellar-life-backlog-history.md)에 그대로 있다.

| 단계 | 다룬 것 | 결론을 볼 곳 |
| --- | --- | --- |
| 1~3 | 초기 논의, 소수의 별과 생활하는 시안 | [3-8](stellar-life-backlog-history.md#thread-3-8) · [3-1 인계](stellar-life-backlog-history.md#thread-3-1) |
| 4 | 공개판과 시안 비교 | [4-11](stellar-life-backlog-history.md#thread-4-11) |
| 5 | 수집과 애착 | [5-11](stellar-life-backlog-history.md#thread-5-11) |
| 6 | 스스로 노는 별과 친구 관계 | [6-9](stellar-life-backlog-history.md#thread-6-9) |
| 7 | 공간과 은하계 | [7-6](stellar-life-backlog-history.md#thread-7-6) |
| 8 | 성장과 오래 하는 플레이 | [8-8](stellar-life-backlog-history.md#thread-8-8) |
| 9 | 첫 5분, 30초 방문, 7일 공백, 50종 완성 | [9단계 목록](stellar-life-backlog-history.md#research-through-10) |
| 10 | 기능별 판단, 저장, 구현 순서 | [10-1](stellar-life-backlog-history.md#thread-10-1) · [승인 검토안](stellar-life-backlog-history.md#approval-review) |
| 11 | 공개판에 이어 붙인 통합 시안 | [11-10](stellar-life-backlog-history.md#thread-11-10) · [시안 비교표](stellar-life-backlog-history.md#review-11-10) |
| 12 | 첫 적용과 공개, 보관함 시안 | [12-3](stellar-life-backlog-history.md#thread-12-3) · [12-6](stellar-life-backlog-history.md#thread-12-6) |

새 시안의 자세한 기록은 단계별 기록에 더하고, 이 문서는 티켓만 고친다.
