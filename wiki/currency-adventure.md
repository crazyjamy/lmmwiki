---
분류: 게임 기획
순서: 5
메뉴: 재화와 모험
---

# 재화와 모험

골드와 반짝이의 획득·사용, 생산과 정산, 탐험과 발견 임무, 선물과 장식 재료를 다룬다. 이 문서에는 현재 공개판 기준만 두고, 바뀐 과정은 [변경 이력](currency-adventure-history.md)에 둔다.

- 기준 날짜: 2026-12-24 · [공개 81](release-history-2026-12.md#public81). [코드 대조](sources-2026-12-21.md#plan-history)
- 최종 수정일: 2026-12-26
- 출처: [재화 코드](../raw/v1.4.1/source/economy.mjs), [골드 누적 코드](../raw/v1.4.1/source/gold-clock.mjs), [하루 반짝이 코드](../raw/v1.4.1/source/daily-sparkles.mjs), [모험 코드](../raw/v1.4.1/source/adventures.mjs), [직접 탐험 코드](../raw/v1.4.1/source/desk-exploration.mjs), [과거 기획](../raw/earlier-plan/README.md)
- 상태: 버전별 구현은 코드에서 확인했습니다. 배포 상태는 [저장과 배포](save-release.md)를 참고하세요.

<a id="current-preview"></a>

## 현재 기준 · 2026-12-24 · 공개 81

공개판에 들어간 규칙만 모았다. 각 줄의 링크가 근거가 되는 변경 이력이다. 채널별 배포 상태는 [저장과 배포](save-release.md#current-preview)를 따른다.

### 골드와 반짝이

- 골드는 은하계를 키우는 재화다. 설치물 강화, 장식 최초 제작(지정 재료와 함께, 보유 장식 재장착은 무료), 소행성 암석 조각 구매(6골드), 별빛 공방 소장품 구매에 쓴다([결제 기준표](currency-adventure-history.md#currency-roles) · [12-11 공개](currency-adventure-history.md#2026-12-11--골드-소비처-개선-공개-반영)).
- 반짝이는 별을 만나는 재화다. 별 조합 재료, 감람석 결정(2개)·달 현무암(3개) 구매, 모아 영입에 쓴다([결제 기준표](currency-adventure-history.md#currency-roles)).
- 골드는 별 가까이에, 하루 반짝이는 별이 흘린 바닥에 놓인다. 별이 많은 공간에서도 방에서 바로 받는다([공개 67](release-history-2026-12.md#public67) · [공개 77](release-history-2026-12.md#public77) · [자리와 수령 기준](design/bond.md#bond-pickup)).
- 은하계 확장은 매번 골드와 반짝이 중 한 가지를 골라 전액 결제한다. 합산이나 부족분 자동 대체는 없다. Lv.5~24는 골드 가격을 완화했다([3단계 공개](currency-adventure-history.md#galaxy-wallets)).
- <a id="moa-price"></a>모아 영입 비용은 공개판과 테스트판 모두 반짝이 80개다. 영입하면 작은 상점에서 영입 카드와 수령 버튼이 사라지고, 은하계의 모아를 눌러 골드를 한 번에 받는다([5-12 통합 공개](log-2026-12-11.md#public-integrated-20261212) · [상점 표시 12-13 공개](currency-adventure-history.md#모아-영입-후-상점-표시--2026-12-13-확정)).

<a id="gold-qa002"></a>

### 생산과 정산

- 별마다 골드를 최대 30분까지 쌓는다. 배치·회수·강화·확장 전에 이미 끝난 생산분을 먼저 확정한다. 우주 전파 수신기는 은하계 전체에서 5분마다 레벨만큼 반짝이를 적립하며 미수령은 30분까지다. 미세중력 온실과 별빛 분광기의 보너스는 별마다 한국 날짜 하루 첫 교감 때만 준다([3.5단계 공개](currency-adventure-history.md#balance35)).
- 탐험 중에는 생산이 멈춘다. **예정 귀환 시각부터** 다시 생산하지만, 그 별의 골드를 직접 받거나 재파견하려면 먼저 귀환 보상을 받아야 한다. [12월 12일 당시 기준](currency-adventure-history.md#trip-clock)과 달라졌다.
- 모아를 영입한 은하계는 Lv.99까지 한국 날짜별 첫 골드 수령 시점에 쌓인 생산분의 25%를 추가로 받는다. 나눠 받아도 소수 잔여분을 합산한다. Lv.100에는 적용하지 않는다. [공개 54와 테스트판 대조](sources-2026-12-11.md#qa002-gold)
- 모아 영입 후 관측 재료 부족분을 하루 처음 유료 일괄 구매할 때 반짝이 최대 20개를 할인한다([공개판 계산](https://github.com/crazyjamy/dustgame/blob/810dd63/web/economy-support.mjs#L6-L12)).
- 태양 관측기의 추가 반짝이는 한국 날짜 하루 첫 골드 수령 때 배치되어 있어야 받는다([12-11 공개](currency-adventure-history.md#2026-12-11--가구-보상의-일일-제한-및-표시-공개-반영)).

### 탐험

- 목적지는 작은 소행성(Lv.1, 20초, 5골드와 암석 조각 1개), 감람석 능선(Lv.3·이슬 정수 별, 45초, 8골드와 감람석 1개), 달의 바다(Lv.5, 90초, 10골드와 현무암 1개)다([12-04 공개](currency-adventure-history.md#expedition-release)).
- 랜덤 탐험은 수령일의 서울 밤하늘 별빛과 조건부 새 모험 엽서를 준다. 지정 탐험은 재료와 골드만 준다. 먼 하늘 원정은 출발 때 고른 별자리의 이야기 별빛 1개를 준다. 출발 전에 시간과 예상 보상을 보여 준다([12-14 공개](currency-adventure-history.md#expedition-departure-22)). 서울 별자리 지정 원정은 [별자리 이야기](monthly-constellations.md#sky-collect)(공개 43)에 있다.
- 귀환한 뒤에는 이야기 읽기·제작·선물 같은 다음 행동으로 이어진다([12-14 공개](currency-adventure-history.md#expedition-return-ux-20261214)). 귀환할 때마다 목적지·동행 별·실제 지급량을 기록한다([12-10 공개](currency-adventure-history.md#expedition-return-history)).
- 직접 탐사는 새로 시작할 수 없다. 이미 진행 중인 탐사는 이어서 마치거나 귀환할 수 있다([12-10 공개](currency-adventure-history.md#survey-backlog)).

### 발견 임무와 도안

- 장소마다 발견 임무가 둘 있고, 처음 완료한 임무가 도안을 주면 같은 재료 3개로 설치물을 만든다. 진행은 2 / 2처럼 요약한다([2-3 공개](currency-adventure-history.md#expedition-discoveries-23)).
- 두 임무를 모두 마친 장소에서는 출발 전에 지금 재료로 할 수 있는 일을 안내한다([2-6·2-7 공개](currency-adventure-history.md#2026-12-15--발견-완료-후-재료-안내-공개-반영)).

### 선물과 장식

- Lv.3 이상이며 보관·탐험 중이 아닌 별에게 탐험 재료 한 개를 선물한다. 개체마다 한국 날짜 하루 한 번이고, 50종 모두 선호 재료가 있다. 선물은 재화·성장 보상을 주지 않는다([선물 정책](currency-adventure-history.md#gift-live-test) · [12-11 공개](currency-adventure-history.md#2026-12-11-공개-반영)).
- 마지막 재료로 선물할지 장식을 만들지 고를 수 있고, 고르기 전에는 차감하지 않는다([공개 49](release-history-2026-12.md#economy1010) · [방과 설치물](room-furniture-history.md#economy109)).
- 은하계 Lv.100에서는 성장 지도에서 보유 설치물 탭을 열어 남은 강화를 할 수 있다([6-5 공개](design/screens-history.md#economy-63)).

### 검토 중 · 미확정

- [10-7 제안](currency-adventure-history.md#economy107)과 [10-8 테스트 기록](currency-adventure-history.md#economy108)은 당시 검토 자료다. 공개판에서 확인한 모아 혜택과 탐험 후 생산 규칙은 [생산과 정산](#gold-qa002)을 따른다.
- 발견을 마친 목적지의 반복 탐험 동기([2-5 다음 실험](currency-adventure-history.md#repeat-economy-25)), 루미의 별빛 산책([기획 초안·미구현](currency-adventure-history.md#walk-draft)), 직접 탐사 재활용([백로그](currency-adventure-history.md#survey-backlog)).
- 12-12 이전 기준 절에는 모아 영입가가 ‘공개 120개’로 적혀 있다. 5-12 통합 공개에서 80개가 공개판에 들어갔다([이전 기준](currency-adventure-history.md#economy-baseline-20261212) · [공개 기록](log-2026-12-11.md#public-integrated-20261212)).
