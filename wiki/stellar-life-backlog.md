---
분류: 게임 기획
순서: 9.5
메뉴: 차기 기획 백로그
---

# 차기 기획 백로그

다음에 게임에 넣을지 검토하는 기획을 모았다. 이미 공개된 것과 아직 남은 것을 나눠 적는다.

- 기준 날짜: 2026-12-27 · [공개 94](release-history-2026-12.md#public94)
- 최종 수정일: 2026-12-27
- 출처: [단계별 기록](stellar-life-backlog-history.md) · [공개 94 코드 대조](sources-2026-12-21.md#backlog94) · [기획 자료와 검토 범위](sources-2026-12-21.md#stellar-life-20261224)

| 찾는 것 | 이동 |
| --- | --- |
| 이 기획에서 공개된 것 | [공개판에 들어간 것](#release94) |
| 다음에 할 것 | [다음 후보](#backlog-next) |
| 순서를 정하지 않은 것 | [그 밖의 후보](#backlog-more) |
| 미루거나 뺀 것 | [보류와 제외](#backlog-hold) |
| 예전 시안과 판단 | [단계별 기록 찾기](#backlog-stages) |

<a id="stellar-plan-10"></a>

## 방향

> 많은 별을 모으고 싶으면서도, 내가 모은 별 하나하나가 특별하게 느껴지는 게임.

- 50종 수집, 합치기, 별자리 이야기, 나리의 임무, 모험과 엽서는 그대로 둔다.
- 짧게 들러도 아쉽지 않고, 더 머물고 싶으면 할 일을 스스로 고를 수 있어야 한다.
- 시안에 나온 별 3~6마리는 화면을 비교하려고 정한 수다. 보유 제한이 아니다.
- 여기에 적혀 있다고 개발이나 배포가 승인된 것은 아니다. 테스트판과 공개판은 각각 프로젝트 담당자의 승인을 받는다.

<a id="release94"></a>

## 공개판에 들어간 것

2026-12-27 [공개 94](release-history-2026-12.md#public94)에 이 기획의 첫 결과가 들어갔다. 지금 규칙은 [별 만나기](dust-growth.md#growth-meet)에 있다.

| 공개된 기능 | 나온 단계 |
| --- | --- |
| 새 별이 태어나면 같은 공간의 가장 가까운 친구가 다가와 인사 | [11-4](stellar-life-backlog-history.md#thread-11-4) → [12-2](stellar-life-backlog-history.md#thread-12-2) → [12-3](stellar-life-backlog-history.md#thread-12-3) |
| 첫 발견 여부, 도감 진척, 같은 종의 마릿수 표시 | [11-10](stellar-life-backlog-history.md#thread-11-10) → [12단계](stellar-life-backlog-history.md#thread-12) |
| 보관함으로 간 별의 이름과 번호, 골드 생산이 멈춘다는 안내 | [9-1](stellar-life-backlog-history.md#thread-9-1) → [11-2](stellar-life-backlog-history.md#thread-11-2) → [12단계](stellar-life-backlog-history.md#thread-12) |

휴대폰 실기기 확인은 남아 있다.

### 공개판에 이미 있어 새로 만들지 않는 것

시안에서 검토했지만 공개 94 코드에 같은 역할의 기능이 있다. 고칠 때는 지금 기능에서 시작한다.

| 시안에서 원한 것 | 공개판의 기능 |
| --- | --- |
| 합치기 전에 누가 남는지 확인 | ‘남을 친구’와 ‘합쳐질 친구’, 합친 뒤의 레벨과 위치를 보여 주고 다시 고를 수 있다 |
| 같은 종의 별을 구별해서 고르기 | 별 상세에서 번호·이름·레벨로 고른다 |
| 별이 많을 때 찾기 | 보관함의 ‘은하계 별 찾기’에서 은하계에 있는 별을 이름으로 찾는다. 보관 중인 별은 나오지 않는다 |
| 보관함에서 보던 자리 유지 | 별을 꺼낸 뒤 하단 메뉴로 보관함에 돌아오면 옆에 있던 별의 자리로 간다 |
| 다음에 만날 별을 직접 정하기 | 도감에서 수집 목표로 정한다 |
| 같은 곳에 다녀온 엽서 모아 보기 | 모험 엽서를 장소별로 거른다. 두 장을 나란히 읽는 화면은 없다 |

<a id="backlog-next"></a>

## 다음 후보

12-4부터 12-6까지는 게임과 따로 여는 HTML 시안만 있다. 테스트판과 공개판에는 없다. 저장을 바꾸지 않는 것부터 하는 순서를 제안한다.

| 후보 | 공개 94와 다른 점 | 저장과 상태 |
| --- | --- | --- |
| 1. [12-4 방금 만난 별로 바로 가기](stellar-life-backlog-history.md#thread-12-4) · [시안](../raw/2026-12-27-stellar-12-4/sky.html) | 지금은 보관함의 맨 위가 열린다. 시안은 그 별의 카드로 이동해 금색 테두리로 표시한다 | 저장 변경 없음. 테스트판 승인 대기 |
| 2. [12-6 보관함에서 찾기](stellar-life-backlog-history.md#thread-12-6) · [20마리 시안](../raw/2026-12-27-stellar-12-6/sky.html#20) | 보관한 별을 이름·별명·번호·몸짓으로 찾고, 초상화를 눌러 인사한다 | 몸짓과 첫 마중을 저장. 로컬 시안 |
| 3. [12-5 별마다 다른 인사](stellar-life-backlog-history.md#thread-12-5) · [시안](../raw/2026-12-27-stellar-12-5/sky.html) | 지금은 같은 종이면 인사 몸짓이 같다. 시안은 별마다 몸짓을 정하고 누가 처음 마중했는지 남긴다 | 몸짓과 첫 마중을 저장. 로컬 시안 |
| 4. <a id="resume-12-7"></a>12-7 합치기 직전의 구별 | 합치기 확인 화면에 첫 마중을 함께 보여 줄지 검토한다. 별명은 지금도 나온다 | 12-5의 기록이 먼저 필요. 시작 전 |

12-6의 이름·별명·번호 검색만 먼저 넣으면 저장을 바꾸지 않아도 될 것으로 보인다. 시안에서 따로 나눠 확인한 것은 아니다.

**승인 전에 정할 것**

- 12-4를 테스트판에 넣을지. 인사 뒤 ‘첫 이야기 준비하기’와 버튼이 둘이 되므로 사람들이 망설이는지 함께 본다.
- 별마다 몸짓과 첫 마중을 저장할지. 저장하면 불러오기, 초기화, 합치기 때의 처리도 정해야 한다. 확인할 조건은 [10-2](stellar-life-backlog-history.md#thread-10-2)와 [10-3](stellar-life-backlog-history.md#thread-10-3)에 있다.

<a id="backlog-more"></a>

## 그 밖의 후보

개발 순서를 정하지 않았다. 결정 상태는 [기획 제안 목록](open-questions.md#proposals)에서 관리한다.

| 후보 | 지금 공개판 | 자료 |
| --- | --- | --- |
| 별명 추천 | Lv.5부터 직접 입력. 추천은 없음 | [5-8](stellar-life-backlog-history.md#thread-5-8) |
| 탐험 보상을 받아도 보던 별 유지 | 받으면 돌아온 별로 선택이 바뀜 | [9-2](stellar-life-backlog-history.md#thread-9-2) · [10-1](stellar-life-backlog-history.md#thread-10-1) |
| 같은 장소의 엽서 두 장을 나란히 읽기. [지금 엽서 디자인](stellar-life-backlog-history.md#postcard-design)은 유지 | 장소별로 거르기까지 | [4-7](stellar-life-backlog-history.md#thread-4-7) · [4-11](stellar-life-backlog-history.md#thread-4-11) |
| 별이 겹친 곳을 누르면 누구인지 고르기 | 고르는 창을 코드에서 찾지 못함 | [4-3](stellar-life-backlog-history.md#thread-4-3) · [4-11](stellar-life-backlog-history.md#thread-4-11) |
| 행성 고리에서 친구와 함께 놀기 | 설치물을 좋아하는 별의 자리와 대사가 바뀜 | [11-6](stellar-life-backlog-history.md#thread-11-6) |
| 처음 인사한 두 별이 다시 만나기 | 태어날 때의 인사는 저장하지 않음 | [11-5](stellar-life-backlog-history.md#thread-11-5) |

<a id="backlog-hold"></a>

## 보류와 제외

보류는 조건이 갖춰지면 다시 본다. 제외는 이 기획에서 넣지 않기로 제안한 것이다. 둘 다 검토 의견이며 프로젝트 담당자의 최종 결정은 아니다.

| 보류 | 다시 볼 때 |
| --- | --- |
| 돌아온 친구의 답인사와 그 장면 다시 보기 ([11-8](stellar-life-backlog-history.md#thread-11-8) · [11-9](stellar-life-backlog-history.md#thread-11-9)) | 두 별의 만남을 저장하기로 한 뒤 |
| 친구에게 몸짓 가르치기 ([11-7](stellar-life-backlog-history.md#thread-11-7)) | 합치기가 아까워지는 부담이 없다고 확인되면 |
| 내가 만든 인사, 빛에 반응하는 시점 ([11-1](stellar-life-backlog-history.md#thread-11-1) · [11-3](stellar-life-backlog-history.md#thread-11-3)) | 이름을 가려도 그 별을 다시 찾는 사람이 있으면 |
| 별자리 책갈피, 부재 중 이야기 ([8-4](stellar-life-backlog-history.md#thread-8-4) · [6-7](stellar-life-backlog-history.md#thread-6-7)) | 글이 별을 다시 찾는 데 도움이 되는지 확인한 뒤 |
| 성장 비용, 획득 확률, 생산량 조정 ([8-2](stellar-life-backlog-history.md#thread-8-2) · [8-7](stellar-life-backlog-history.md#thread-8-7)) | 여러 사람의 실제 플레이 기록이 생기면 |
| <a id="moa-blender"></a>요정의 Blender 재질 ([비교](design/fairies-art-history.md#moa-blender)) | 요정을 크게 보여 줄 화면이 생기면. 연구만 남기기로 한 것은 담당자 결정 |

**제외** · 별 보유 수 제한, 매일 돌봐야 하는 의무, 별마다 도는 일일 보상, 연속 탄생 보너스, 자동 합치기와 자동 배웅, 같은 종이라는 이유로 다른 별에게 기억 넘기기. 이유는 [4-11](stellar-life-backlog-history.md#thread-4-11)과 [10-1](stellar-life-backlog-history.md#thread-10-1)에 있다.

<a id="backlog-check"></a>

## 사람이 해 봐야 아는 것

지금까지는 자동 검사와 계산만 했다. 실제로 해 본 사람의 기록은 없다. 공개 94에서 먼저 볼 것은 세 가지다.

1. 새 별이 태어난 뒤 누가 마중 나왔고 새 별이 어디로 갔는지 말할 수 있는가.
2. 별을 연달아 만날 때 인사가 길게 느껴지는가.
3. 보관함에 간 별을 스스로 다시 찾아가는가. 못 찾으면 12-4가 먼저다.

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

새 시안의 자세한 기록은 단계별 기록에 더하고, 이 문서는 후보의 상태만 고친다. 공개되면 ‘다음 후보’에서 ‘공개판에 들어간 것’으로 옮긴다.
