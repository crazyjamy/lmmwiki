---
분류: 게임 기획
순서: 5
메뉴: 재화와 모험
---

# 재화와 모험

<a id="expedition-journal-limit"></a>

## 2026-12-10 · 탐험 일지 보관 및 더 보기 (테스트판)

일반 탐험 귀환 수령 상세는 수령 시각 최신순 30개만 보존한다. 30개 초과 시 가장 오래된 상세만 정리하며 저장 복원 시에도 상한을 적용한다. 최초 5개, 더 보기 5개씩, 30개까지. 누적 탐험 횟수(표시 시 기존 직접 탐사 완주 제외), 기존 보상·설치물 해금·엽서·별자리 이야기와 직접 탐사 원본은 그대로 보존. 과거 상세 부재 및 보관 범위 밖의 횟수는 이전 탐험으로 안내한다. 공개판 별도 승인 전 미변경.

[테스트 커밋](https://github.com/crazyjamy/dustgame/commit/49c14fa1c3d0b0c4b5c1e903fe079a6ecaea6f70) · 자동 테스트 120개 통과.

<a id="surplus-material-draft"></a>

## 2026-12-10 · 잉여 탐험 재료 활용 (검토 중)

- 선물하기: 별 Lv.3부터 현재 은하계 생활 중인 개체에게 하루 1회 탐험 재료 1개를 선물. 별 종류별 선호 재료, 표정·행동·짧은 대사, 첫 선물/첫 취향 발견은 함께 쓴 이야기에 영구 기록. 선호하지 않아도 불이익 없음. 별도 친밀도·일일 퀘스트·성장 보너스 없음. 반복 선물 3/10회 소소한 추억은 검토.
- 꾸미기: 이미 있는 장식 제작 기능 확장. 설치물 소유 시 이용, 강화(골드/효과)와 분리. 기본 외형 및 기존 장식 유지, 추가 외형 1~2종(지정 재료 3개, 특별 외형 재료 3종 각 2개는 초기 비용안). 한번 제작한 외형은 영구 소유, 무료 교체와 기본 복귀. 완료 강화 여부와 관계없이 사용 가능. 외형은 능력치에 영향 없음.
- 재료 가방 내 서로 같은 탐험 재료 재고를 사용하되 제작 재료가 부족하면 경고 및 명시적 선택. 선물 비용·선호표·외형 원화·해금은 확정 전 미구현. 직접 탐사 재활성화 없음. 기존 재료 경로 및 장식 소유 상태 보존.

<a id="hide-survey-records"></a>

## 2026-12-10 · 직접 탐사 기록 비노출 (테스트판)

직접 탐사 신규 진입 보류에 이어 루미 기록 탭과 별의 함께 쓴 이야기에서 직접 탐사 기록·완주 횟수·전용 귀환 기록 링크를 숨긴다. 진행 중인 기존 탐사만 재개 또는 즉시 귀환할 수 있으며 귀환 결과와 실제 보상은 유지한다. 저장된 deskArchive와 adventureCount, 기존 완주에 의한 혜성 얼음 시료 해금 및 기존 누적 임무 조건은 유지한다. 탐험 일지의 표시 횟수는 직접 탐사 완주를 제외한 일반 탐험 횟수이며 기존 상세 없는 탐험 수와 신규 귀환 수령 기록만 표시한다. 공개판 별도 승인 전 미변경.

[테스트 커밋](https://github.com/crazyjamy/dustgame/commit/654293176974375648296df0aac6e05840c786a8) · 자동 테스트 119개 통과.


<a id="expedition-return-history"></a>

## 2026-12-10 · 탐험 귀환 기록 저장 (확정, 공개판)

기존에는 직접 탐사 기록만 일지에 표시했다. 변경 후에는 일반 랜덤·지정·먼 하늘 원정 및 기존 모험의 귀환 보상 수령 시점에 목적지, 동행 별, 유형, 수령 시각, 결과, 실제 지급한 골드·반짝이·재료와 수량을 별도 기록한다. 같은 보상 재수령 시 새 기록도 생성하지 않는다. 이전 저장에는 상세가 없을 수 있으므로 누적 탐험 횟수만 보여주고 임의로 날짜·재료를 복원하지 않는다. 기존 직접 탐사 기록과 재화, 해금, 수령 조건은 유지한다.

[화면 기준](design/screens.md#lumi-records-refresh) · [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/b71f8031fc753f3e0678b57aa82b16840515d427). 12월 10일 공개 승인 및 [공개 배포](https://github.com/crazyjamy/dustgame/commit/e3538109e9e9a85c7966bfefdab344ffa75a551c) 완료.


<a id="lumi-three-tabs"></a>

## 2026-12-10 · 루미의 탐험 · 별자리 · 발견과 보상 (갱신 확정, 테스트판)

현재 공개판의 탭 구성과 표시 조건은 [기록 탭 공개 기준](design/screens.md#lumi-records-order)을 따른다.

- 사용자 재검토 승인에 따라 2탭 대신 3탭을 동일 너비로 표시한다. 탐험은 랜덤/목적지 탐험, 먼 하늘 원정 및 진행 상태 중심. 별자리는 날짜 선택과 서울/다른 하늘 관측, 기존 달력 기능을 바로 표시한다. 중복 오늘 카드 및 달력 별도 진입/복귀 버튼 제거.
- 별빛 모으기와 먼 하늘 원정은 탐험 탭으로 전환하고 해당 원정 대상을 선택할 수 있게 연결한다. 귀환 완료는 발견과 보상에서 수령한다. 달력 선택 날짜 유지, 이야기 상세 복귀는 기존 공통 동선 사용. 기존 보상·저장·직접 탐사 기록 유지.
- 별빛 산책, 센서, 위젯은 여전히 기획 초안. 공개판 별도 승인. 아래 2탭 절은 이전 설계 이력이다.

<a id="lumi-two-tabs"></a>

## 2026-12-10 · 루미의 탐험 / 발견과 보상 (테스트판 승인)

현재 공개판의 탭 구성과 표시 조건은 [기록 탭 공개 기준](design/screens.md#lumi-records-order)을 따른다.

- 기존 3탭을 2탭으로 통합. 탐험은 오늘의 서울 밤 9시 별자리(관측 별빛·이야기 진행), 랜덤/목적지 탐험, 먼 하늘 원정 진입, 진행 상태와 기존 직접 탐사 재개. 달력은 탐험의 상세 경로로 유지한다.
- 발견과 보상은 미수령 귀환을 최상단에, 새 별자리 이야기, 받은 엽서·모은 이야기·기존 탐사 기록, 장소별 도안/재료/제작을 연결한다. 받을 보상이 없으면 해당 구역을 숨긴다. 루미 진입 시 귀환이 있으면 발견과 보상 우선, 귀환 건수만 탭 배지에 표시한다.
- 기존 지정/랜덤/먼 하늘 원정의 조건·시간·골드·재료·엽서·별빛 및 설치물 획득 조건과 저장 형식은 변경하지 않는다. 기존 직접 탐사 재개·기록과 혜성 얼음 시료 정책 유지. 공개 배포 별도 승인.
- 별빛 산책과 센서·위젯은 [기획 초안](#walk-draft)으로 별도 관리하고 구현 전까지 게임에 걸음 수나 보상 버튼을 표시하지 않는다.

<a id="walk-draft"></a>

## 2026-12-10 · 루미의 별빛 산책 (기획 초안 · 미구현)

목표: 일상 걸음에서 오늘의 별자리와 작은 발견을 연결하되 게임 플레이를 강제하지 않는다. 별도 탭/재화/도감은 만들지 않고 탐험의 별빛 산책 카드와 발견과 보상 수령 경로를 사용한다.

| 누적 걸음 (검토안) | 일일 보상 |
| --- | --- |
| 1,000 | 기존 조합 재료 1개 |
| 3,000 | 루미 관측 메모 |
| 5,000 | 해당 한국 날짜의 오늘 별자리 이야기 별빛 1개 |
| 이후 | 추가 경제 보상 없음 |

- 보상 수치 미확정. 기존 랜덤 탐험으로 동일 이야기 획득 가능. 골드/반짝이 직접 지급 없음, 탐험 귀환 횟수·설치물 도안 조건에 포함하지 않음. 연속 출석·미참여 불이익 없이 하루 최대 각각 1회. 완성 별자리 보상 중복 불가. 관측 별점과 이야기 별빛은 별도 지표 유지. 날짜별 적립/수령/재설치·기기 변경 시 중복 방지 정책은 구현 전 확정.
- iOS Core Motion(CMPedometer), Android Health Connect(StepsRecord 집계) 후보. 명시 동의, 걸음만 최소 수집, GPS/심박/체중 제외, 권한 거절 및 미지원 웹도 정상 플레이, 연동 해제 후 기존 보상 유지. 오프라인 동기화 및 한국 자정 기준 중복 검증. 웹 가짜 센서는 DEV에서만 검토.
- 홈 화면 위젯: 소형 오늘의 별자리 또는 산책 진행, 중형 두 정보 통합. 앱 해당 탭으로 열기, 운영체제 갱신 주기 고려. iOS/Android 실기기·권한·위젯 갱신 검증 후 배포.
- 단계: P1 두 탭(이번 승인 범위) → P2 산책 보상·시뮬레이션 → P3 iOS/Android 센서 → P4 위젯 및 Watch 가능성 검토. 데이터 정책·밸런스 수치·위젯 디자인은 검토 후 확정한다.


<a id="survey-backlog"></a>

## 2026-12-10 · 직접 탐사 신규 진입 보류 (공개판 확정)

현재 공개판의 탭 구성과 표시 조건은 [기록 탭 공개 기준](design/screens.md#lumi-records-order)을 따른다.

- 신규 직접 탐사 진입은 숨긴다. 코드·지도·원화는 백로그로 보존한다. 신규 진입을 공개판에서도 숨긴다.
- 기존 진행 중 탐사는 이어서 완주 또는 수집한 재료와 즉시 귀환할 수 있다. 완주 조건 충족 시 기존 경험치·시료 효과·완주 기록을 그대로 지급한다. 기존 귀환 기록은 탐험 수첩과 별 상세에서 유지하며 보유 재화, 별, 강화 레벨, 엽서는 보존한다.
- 혜성 얼음 시료는 모험 귀환 10회 또는 기존 외곽 관측소 완주 1회로 획득 가능. 모험 귀환 누적은 기존 값을 그대로 쓴다. 설치 중일 때 한국 시간 기준 하루 첫 시간제 탐험(랜덤·지정·먼 하늘 원정·기존 항로) 귀환에 레벨만큼 반짝이 +1~10. 날짜를 저장하여 재접속·중복 수령을 방지한다. 기존 진행 중 직접 탐사의 완주 보너스는 별도로 종전대로 보존한다.
- 직접 탐사 채집 재료는 위성 온실·작은 소행성·감람석 능선에서 이미 얻을 수 있어 기존 경로를 유지한다. 운석 표본 캡슐 안내는 모험 주 정수 보너스로 간소화한다. 달력·엽서·월간 이야기 조건은 변경하지 않는다.
- 백로그: 직접 탐사 재활용 여부, 만보기 기반 루미의 별빛 산책, 오늘 별자리 연계, iOS/Android 및 위젯. 산책은 선택 기능, 걷지 않아도 동일한 콘텐츠 접근, 중복 보상 방지, 위치 수집 없이 검토. 실제 센서 연동·걸음 보상은 미확정 및 미구현.

[테스트 커밋](https://github.com/crazyjamy/dustgame/commit/f65bcf104dc7c4ac8e7660ddcbc88529d7aade0f) · 자동 테스트 112개 통과. 12월 10일 [공개 커밋](https://github.com/crazyjamy/dustgame/commit/e3538109e9e9a85c7966bfefdab344ffa75a551c) 및 [배포 기록](log.md#public-lumi-survey-sync), 공개 후보 118개 통과.


## 2026-12-06 · 테스트판의 골드 사용처

골드를 설치물 강화와 탐험 재료 구매에 쓰거나, 처음 두 번의 은하계 확장에 쓸 수 있다. 확장할 때는 반짝이와 골드 중 한 가지를 선택한다. 모아와 조합 재료의 가격 및 반짝이 획득량은 기존 기준을 따른다. [단계별 확장 가격과 적용 범위](room-furniture.md#early-expansions)

<a id="expedition-release"></a>

## 2026-12-04 · 공개판 탐험 재료와 이야기

조합 정수 풀잎은 혜성 얼음으로 표시한다. 이전 탐험 재료 나뭇가지·빛조개·달빛석은 각각 소행성 암석 조각·감람석 결정·달 현무암으로 이어진다. 직접 탐사의 온실 얼음 표본도 혜성 얼음 정수를 지급한다. 탐험의 출발 조건·기본 시간·재료 수량·가격과 도안 획득 임무 순서는 이전 공개판과 같다.

| 목적지 (이전 → 현재) | 출발 조건 | 기본 시간 | 귀환 기본 보상 | 상점 단가 | 도안 발견 임무 |
| --- | --- | --- | --- | --- | --- |
| 풀잎별 → 작은 소행성 | Lv.1 이상 | 20초 | 5골드 + 소행성 암석 조각 1개 | 6골드 | 분화구의 암석 조각 모으기 |
| 물방울별 → 감람석 능선 | Lv.3 이상 · 이슬 정수 별 | 45초 | 8골드 + 감람석 결정 1개 | 2반짝이 | 바위 틈의 감람석 찾기 |
| 달빛별 → 달의 바다 | Lv.5 이상 | 90초 | 10골드 + 달 현무암 1개 | 3반짝이 | 평원의 검은 돌 찾기 |

탐험 임무를 완료하고 귀환 보상을 받으면 해당 발견 이야기가 열린다. 표의 임무를 처음 완료하면 도안도 얻는다. 발견한 도안과 같은 재료 3개를 모아 루미의 발견 탭 또는 작은 상점에서 제작하면 가구가 바로 놓인다. 랜덤 탐험은 엽서와 별빛을 얻을 수 있고, 목적지 지정 탐험은 재료와 골드를 받는다. 설치물 효과가 있으면 시간이나 보상이 달라질 수 있다. [탐험 조건과 보상](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/star-trips.mjs)

<a id="lumi-notebook"></a>

## 2026-12-01 · 루미의 탐험 수첩 (공개 기준)

기존 다섯 탭을 탐험·발견·별자리 달력으로 줄였다. 탐험에서는 선택된 별을 바로 랜덤 탐험에 보내거나 목적지 고르기를 열 수 있다. 직접 탐사를 중단했다면 이어가기를 우선하고, 귀환 보상이 있으면 수령을 먼저 안내한다.

발견에서는 목적지별로 루미의 메모, 미완료 임무, 가구 도안과 재료를 확인한다. 장소를 골라도 임무는 현지에서 정해진다. 해당 임무로 도안을 얻고 재료 3개를 모으면 같은 카드에서 제작하고 설치한다. 수령 결과에서 해당 도안으로 바로 이동한다. 지정 탐험은 재료와 골드를 주며 엽서와 별자리 별빛은 랜덤 탐험에서 얻는다. 직접 탐사 준비와 귀환 기록은 탐험 탭 안에서 오간다. 공개판의 도안 카드는 상점과 같은 제작 조건을 표시한다.

[공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/549dfa07486d912c70d301c12c1ae09fb104f082) · [수첩·임무 디자인](design/screens.md#nari-lumi-tabs)

<a id="postcard-titles"></a>

## 모험 엽서 제목 150장

별 50종이 세 항로에서 한 장씩 보내는 엽서다. 위성 온실에서 솔라는 잎을 꾹 눌러 자국을 남기고, 로제타는 잎 뒤에 숨은 벌레와 눈이 마주친다. 두 장은 각각 **잎에 남긴 동그라미**, **잎 뒤에서 둘이 빼꼼**이라는 제목으로 도착한다.

**도감 → 엽서 → 모험**에서 장소를 고르면 받은 편지를 다시 읽을 수 있다. 별 상세의 **함께 쓴 이야기**에서도 같은 카드를 연다. 이전 기록을 불러오면 게임이 붙였던 제목과 해당 수신 기록이 함께 갱신되고, 편지와 받은 날짜는 보존된다. [엽서와 단서의 화면 구성](design/components.md#journal-components)

기준 및 최종 확인일은 2026-11-30이다. 아래 표는 도감 순서로 정리했다. [게임 제목 원본](https://github.com/crazyjamy/dustgame/blob/434e6564328c004b331f3bf77ba6dfb16444ef1c/web/postcard-titles.mjs) · [자료 목록](sources.md#postcard-titles)

<details>
<summary>위성 온실에서 온 엽서 50장</summary>

| 보낸 별 | 한국어 제목 | 영어 제목 |
| --- | --- | --- |
| 솔라 | 잎에 남긴 동그라미 | A Little Circle in the Leaf |
| 움브라 | 잎맥에 걸려 멈춘 날 | Where a Leaf Vein Stopped My Roll |
| 로제타 | 잎 뒤에서 둘이 빼꼼 | Two Faces Peeking Out |
| 네뷸라 | 바람 종에 가르쳐 줄 박자 | A Beat to Teach the Wind Chime |
| 리라 | 잎 그늘에서 깜박 | I Nodded Off in the Shade |
| 시리온 | 사각, 한 걸음 더 | One More Step, One More Rustle |
| 아이오 | 조금만 더, 이 잎에서 | Just a Little Longer on This Leaf |
| 베가 | 아침 인사의 답은 풀잎 | A Leaf for My Good Morning |
| 청휘성 | 내 옆에서 자란 그림자 | The Shadow Growing Beside Me |
| 미라 | 아직 비워 둔 모퉁이 | A Corner Left Blank |
| 구상성단 | 잠깐 쉬어 간 잎맥 | A Rest Along the Leaf Vein |
| 장밋빛성 | 나뭇잎이 흔들어 준 낮잠 | Rocked to Sleep by a Leaf |
| 루나 | 잎 아래 먼저 건넨 손 | A Hand Held Out Under a Leaf |
| 적색거성 | 숲에서 새어 나온 웃음 | I Heard the Forest Laugh |
| 카펠라 | 잎을 뒤집어 찾은 행운 | Luck on the Underside of a Leaf |
| 설원성 | 발밑에서 난 사각 소리 | The Rustle Underfoot |
| 셀레네 | 이슬이 쉬어 간 잎 | Where a Dewdrop Took a Nap |
| 태양핵 | 말 대신 내민 초록 한 장 | One Green Leaf Instead of Words |
| 해왕성 | 숨은 곳을 아는 그림자 | The Shadow That Knew My Hiding Place |
| 백색왜성 | 무늬가 바뀌는 모퉁이 | A New Pattern at Every Turn |
| 타이탄 | 담요의 올을 닮은 길 | A Path Like Threads in a Blanket |
| 목성 | 짧은 낮잠 한 조각 | A Crumb of a Nap |
| 은하수 | 풀잎 한 장이 건너왔어 | A Little Leaf Came My Way |
| 태양풍 | 그림자보다 늦게 숨었어 | My Shadow Beat Me to It |
| 황금성 | 다음 산책을 위한 빈칸 | A Blank Space for Our Next Walk |
| 중성자별 | 길은 끝나도 사각사각 | The Path Ends, the Rustle Stays |
| 코마 | 잎사귀에 둥실 누워 | Floating on a Leaf |
| 장미성운 | 인사를 접어 둔 풀잎 | A Greeting Tucked into a Leaf |
| 왜행성 | 깨알만 한 숨바꼭질 | Hide-and-Seek, Sesame-Sized |
| 유로파 | 돌아가는 길은 잎 뒷면에 | Home Is on the Back of the Leaf |
| 헬리아 | 잎 위에 귀를 기울이면 | Listen Closely to a Leaf |
| 스텔라 | 바람이 재워 준 오후 | An Afternoon Lulled by the Wind |
| 트리톤 | 잎 한 장의 답례 | A Leaf in Return |
| 소행성 | 내 가시까지 숨었을까? | Did I Hide My Prickles Too? |
| 아리아 | 잎 뒷면에 그린 갈림길 | A Fork in the Road on a Leaf |
| 나비성운 | 날개를 접고 걸은 길 | The Path I Walked with Folded Wings |
| 얼음위성 | 모서리까지 받쳐 준 잎 | A Leaf That Held All My Corners |
| 전파별 | 흙 위에서 받은 첫인사 | A Hello Above the Soil |
| 오로라 | 잎에 가려도 보이는 것 | What a Leaf Couldn’t Hide |
| 아이손 | 꼬리처럼 이어 그린 길 | A Trail Drawn Long as My Tail |
| 펄서 | 잎맥을 따라 들린 자장가 | A Lullaby Along the Leaf Veins |
| 중력파 | 흔들리는 잎에 몸을 맡겨 | Swaying with the Leaf |
| 초신성 | 내 손에 건네준 이파리 | The Leaf You Put in My Hand |
| 스피카 | 숲이 먼저 웃은 날 | The Day the Forest Laughed First |
| 산개성단 | 다음에 내려앉을 빈칸 | An Empty Space for My Next Landing |
| 암흑성운 | 안개 속에서도 들리는 길 | A Path You Can Hear Through the Mist |
| 성간운 | 잎사귀에 풀어 놓은 낮잠 | A Nap Unfurled on a Leaf |
| 칼리스토 | 도토리 모자 아래서 인사 | A Hello from Under My Acorn Cap |
| 우주전파 | 사각사각, 숲의 웃음소리 | Rustle, Rustle, the Forest Laughs |
| 프리즘성 | 잎 뒷면의 무늬 수첩 | A Pattern Book on the Back of a Leaf |

</details>

<details>
<summary>태양풍 항로에서 온 엽서 50장</summary>

| 보낸 별 | 한국어 제목 | 영어 제목 |
| --- | --- | --- |
| 솔라 | 러그에 가져갈 온기 | A Little Warmth for the Rug |
| 움브라 | 한 바퀴는 집에서 | One Last Roll for Home |
| 로제타 | 볼까지는 못 가렸어 | My Blush Gave Me Away |
| 네뷸라 | 창틀을 두드리는 바람 | The Wind Taps on the Sill |
| 리라 | 세 번만 숨을 쉬려다가 | I Only Meant to Take Three Breaths |
| 시리온 | 빛이 지나간 뒤의 바닥 | After the Light Moved On |
| 아이오 | 눈꺼풀에 덮은 햇살 | A Quilt of Sunlight |
| 베가 | 새도 내 인사를 봤어 | The Bird Saw Me Wave |
| 청휘성 | 햇살이 한 칸 앞서 | One Square Behind the Sun |
| 미라 | 주머니를 열면 창가 냄새 | Open My Pocket and Smell the Window Air |
| 구상성단 | 기대앉아 보던 빛 | Leaning Back to Watch the Light |
| 장밋빛성 | 복숭앗빛 눈꺼풀 | Peach-Pink Eyelids |
| 루나 | 창 안에서 먼저 손을 흔들면 | A Wave from Inside the Window |
| 적색거성 | 햇살을 놓칠 때마다 | Every Time the Sunlight Slipped Away |
| 카펠라 | 바람 대신 챙긴 향기 | A Scent to Take Home |
| 설원성 | 겨울 창가에 번진 빛 | Light Across the Winter Sill |
| 셀레네 | 눈 뜨면 다른 풍경 | Another View When I Wake |
| 태양핵 | 고개를 갸웃한 내 관객 | My Audience Tilted Its Head |
| 해왕성 | 집 앞까지 마중 나온 햇살 | Sunlight Walked Me Home |
| 백색왜성 | 모양 없는 기념품 | A Souvenir Without a Shape |
| 타이탄 | 햇살 한 폭을 펼치면 | When a Length of Sunlight Unfolds |
| 목성 | 눈 감고 다녀온 먼 길 | A Long Trip with My Eyes Shut |
| 은하수 | 유리에 뜬 내 얼굴 | My Face Afloat in the Glass |
| 태양풍 | 한 칸쯤 앞서 가도 돼 | Go On, Sunlight, Take the Lead |
| 황금성 | 담아 오고 싶던 바람 | The Breeze I Wanted to Bring You |
| 중성자별 | 빛이 지운 바닥색 | The Color the Light Erased |
| 코마 | 창가에서 떠난 꿈 여행 | A Dream Trip from the Sill |
| 장미성운 | 창에 비친 분홍빛 인사 | A Pink Hello in the Glass |
| 왜행성 | 작은 발로 쫓은 햇살 | Tiny Feet After the Sun |
| 유로파 | 창가 향 한 모금 | A Sip of Windowsill Air |
| 헬리아 | 레몬빛이 옮겨 간 자리 | Where the Lemon Light Landed |
| 스텔라 | 눈꺼풀에 내려앉은 오후 | An Afternoon Resting on My Eyelids |
| 트리톤 | 창 너머에서 고개를 갸웃 | A Head Tilt Beyond the Glass |
| 소행성 | 잡으려면 또 한 칸 | One More Square Out of Reach |
| 아리아 | 주머니에 남은 창가 내음 | Windowsill Air in My Pocket |
| 나비성운 | 리본처럼 길어진 햇살 | Sunlight Unfurling Like a Ribbon |
| 얼음위성 | 설탕별의 달콤한 낮잠 | A Sugar Star’s Sweet Nap |
| 전파별 | 유리 한 장 사이의 우리 | A Pane of Glass Between Us |
| 오로라 | 잡을 때마다 달라지는 빛 | A Different Light at Every Catch |
| 아이손 | 빈 주머니를 따라온 향기 | The Scent That Followed My Empty Pocket |
| 펄서 | 빛이 움직이는 동안 | While the Light Was Moving |
| 중력파 | 눈 감으면 퍼지는 꿈 | A Dream Rippling Outward |
| 초신성 | 집에 가면 네게 먼저 | You Get My First Hello at Home |
| 스피카 | 쫓다 보니 집 앞이야 | The Chase Ended at My Door |
| 산개성단 | 씨앗은 바람을 담고 싶어 | Can a Seed Carry the Wind? |
| 암흑성운 | 흐린 유리 너머 바닥빛 | Floor Colors Through Misted Glass |
| 성간운 | 매듭도 느슨해지는 햇살 | Sunlight to Loosen a Knot |
| 칼리스토 | 유리에 비친 모자에게 | To the Cap I Saw in the Glass |
| 우주전파 | 끝까지 따라온 햇살 | The Sunbeam That Followed Me Home |
| 프리즘성 | 비 갠 창가의 냄새 | The Scent of a Window After Rain |

</details>

<details>
<summary>달 뒤편 성운에서 온 엽서 50장</summary>

| 보낸 별 | 한국어 제목 | 영어 제목 |
| --- | --- | --- |
| 솔라 | 두 번 꾹, 별 하나 | Two Pats and Out Popped a Star |
| 움브라 | 이번 판은 달이 이겼어 | The Moon Won This Round |
| 로제타 | 달 뒤에 비워 둔 자리 | A Seat Saved Behind the Moon |
| 네뷸라 | 눈으로 듣는 합주 | A Duet You Can See |
| 리라 | 별 하나로 눈을 가리고 | A Little Star for a Sleep Mask |
| 시리온 | 한참을 마주 본 별 | The Star I Stayed to Watch |
| 아이오 | 구름 담요 한 귀퉁이 | A Corner of the Cloud Blanket |
| 베가 | 달에게 맡긴 아침 인사 | A Good Morning for the Moon to Deliver |
| 청휘성 | 눈을 깜박여도 선물 | A Gift Even If You Blink |
| 미라 | 천천히 이은 귀갓길 | Home, One Star at a Time |
| 구상성단 | 묻고 싶은 말도 잠깐 쉬어 | Even Questions Need a Rest |
| 장밋빛성 | 구름 한 장을 나눠 덮자 | Room for Two Under One Cloud |
| 루나 | 달빛으로 돌아올 안부 | Come Back to Me by Moonlight |
| 적색거성 | 별이랑 눈싸움한 얘기 | About My Staring Contest with a Star |
| 카펠라 | 별을 이으니 우리 집 | Join the Stars and There’s Home |
| 설원성 | 찬 밤에 가벼워진 마음 | A Lighter Heart on a Cold Night |
| 셀레네 | 달구름에 또르르 | Rolling onto a Moon Cloud |
| 태양핵 | 달이 웃은 걸까? | Did the Moon Just Smile? |
| 해왕성 | 불 꺼진 뒤의 눈싸움 | A Staring Contest After Lights Out |
| 백색왜성 | 아직 이름을 붙이지 마 | Let’s Leave It Unnamed |
| 타이탄 | 마음의 주름이 펴지는 밤 | A Night to Smooth Out the Creases |
| 목성 | 쿠션을 닮은 달구름 | A Moon Cloud Just Like My Cushion |
| 은하수 | 달에 띄운 한 줄 | A Line for the Moon to Carry |
| 태양풍 | 눈싸움은 딱 한 번만 더 | Just One More Staring Contest |
| 황금성 | 별 사이로 난 우리 집 길 | Our Way Home Between the Stars |
| 중성자별 | 대답 없이도 가벼워 | Lighter Without an Answer |
| 코마 | 손에 안 잡히는 이불 | The Quilt I Couldn’t Catch |
| 장미성운 | 꽃갈피 사이에 끼울 답장 | A Reply to Slip Beside My Flower Bookmark |
| 왜행성 | 지고 나서 받은 반짝이 | A Sparkle for Second Place |
| 유로파 | 컵받침 곁으로 가는 지도 | A Map Back to My Coaster |
| 헬리아 | 별 하나에 건넨 물음 | A Question for One Star |
| 스텔라 | 달구름 위의 쉼표 | A Rest on the Moon Clouds |
| 트리톤 | 달을 거쳐 네 창까지 | By Way of the Moon to Your Window |
| 소행성 | 눈을 깜박인 건 나였어 | I Was the One Who Blinked |
| 아리아 | 별을 작게 불러 본 밤 | A Night of Calling Softly to the Stars |
| 나비성운 | 날개가 가벼워진 밤 | A Night of Lighter Wings |
| 얼음위성 | 달구름은 모서리도 포근해 | A Soft Landing for Every Corner |
| 전파별 | 답장은 창가에서 기다릴게 | I’ll Wait at the Window for Your Reply |
| 오로라 | 이번엔 별이 더 오래 봤어 | This Time the Star Held My Gaze |
| 아이손 | 별 끝에서 우리 집까지 | From the Tip of a Star to Home |
| 펄서 | 조용히 곁을 내준 별 | The Star That Kept Me Company |
| 중력파 | 구름 담요 끝이 닿는 곳 | Where the Cloud Blanket Reaches |
| 초신성 | 안부를 듣고 밝아진 달 | The Moon Lit Up at Your Hello |
| 스피카 | 별이 나눠 준 한 톨 | One Little Sparkle from a Star |
| 산개성단 | 떠돌다 찾아낸 집 모양 | A Familiar Shape After Wandering |
| 암흑성운 | 안개처럼 풀린 물음 | A Question Lifting Like Mist |
| 성간운 | 함께 덮을 만큼 긴 구름 | A Cloud Long Enough for Two |
| 칼리스토 | 오늘 달에게 네 얘길 했어 | I Told the Moon About You Today |
| 우주전파 | 다음 판에 대답할게 | My Answer Will Come in the Rematch |
| 프리즘성 | 우리 은하계를 닮은 점들 | A Few Dots That Look Like Our Galaxy |

</details>

<a id="chosen-trip"></a>

## 2026-11-30 · 목적지를 정하는 지정 탐험

프로젝트 담당자의 화면 코멘트(‘랜덤 탐험 말고 정해서 갈 수 있는 탐험도 만들어줘’)에 따라 적용하고 같은 날 **1.13.81-40e8e832**로 [공개 배포](save-release.md#public-comment-release)했다. 아래 세 가지 규칙은 같은 날 프로젝트 담당자가 선택지 중에서 정했다.

| 항목 | 결정 |
| --- | --- |
| 위치 | 탐험 수첩의 ‘탐험’ 탭에서 목적지를 고른다(랜덤 · 작은 소행성 · 감람석 능선 · 달의 바다). 별의 조건에 맞지 않는 목적지는 잠금 아이콘과 조건(예: Lv.3 이상 · 이슬 별)을 표시하고 고를 수 없다. |
| 보상 | 골드·탐험 재료·정수 보너스·도안 해금·귀환 횟수는 랜덤 탐험과 같다. 엽서 추첨(30%), 별자리 달력의 별빛, 월간 별빛은 랜덤 탐험에서만 받는다. |
| 임무 | 목적지만 고르고, 목적지 안의 두 임무는 기존 규칙대로 뽑는다(아직 하지 않은 임무가 2배 확률). |

- 화면: 선택한 목적지에 따라 버튼이 ‘작은 소행성 탐험 시작’처럼 바뀌고, 목적지 선택지에 재료 이름이 표시된다. 지정 탐험을 고르면 ‘재료를 가져와요. 엽서와 별빛은 랜덤 탐험에서 얻어요.’라는 안내를 볼 수 있다. 선택은 저장하지 않으며 조건이 안 맞게 되면 랜덤으로 돌아간다.
- 2026-11-30 당시 검증 기록: Chrome에서 새 별(Lv.1)로 풀잎별 지정 탐험을 보내 20초 뒤 받았다. 골드 +5, 나뭇가지 +1, 나무 스툴 도안이 열렸다. 엽서 수와 별자리·월간 기록은 바뀌지 않았고 귀환 결과에 별빛 진행 카드가 나오지 않았다. 자동 테스트 17개 통과(지정 탐험 단위 테스트 3개 추가). 출발·귀환은 로컬에서 확인했고 공개 웹에서는 하지 않았다. 물방울별·달빛별 실제 출발, 영어 화면, 실기기는 미확인이다.
- 근거: [화면 코멘트 원본](../raw/2026-11-30-screen-comments/feedback-2.json) · [게임 커밋 40e8e83](https://github.com/crazyjamy/dustgame/commit/40e8e83) `web/star-trips.mjs`(`depart`, `canVisit`), `web/dust.mjs`(`tripTargetPicker`, 귀환 처리)

## 재료를 사는 곳과 귀환 보상 · 2026-11-29

재료 가방에서 ‘반짝이로 조합 재료 사기’를 누르면 작은 상점의 ‘조합 재료’ 탭이 열린다. 탐험 재료 가격은 소행성 암석 조각 6골드, 감람석 결정 2반짝이, 달 현무암 3반짝이다. 랜덤 탐험의 귀환 보상을 받으면 골드와 탐험 재료가 들어오고, 해당 별에 아직 없는 장소 엽서를 가끔 받는다. 엽서는 ‘도감 → 엽서 → 모험’에서 다시 읽는다. [문구 점검](design/principles.md#ui-copy)

## 2026-11-28 · 루미의 귀환 알림

별이 도착하면 은하계의 루미 옆에 받을 수 있는 귀환 건수를 표시한다. 예전 저장에 남은 모험 귀환도 한 건씩 센다. 루미를 눌러 발견 문장과 보상을 확인한 뒤 수령하면 해당 건수가 빠진다. 탐험 중에는 남은 시간을 보여준다. [표시 기준](design/color.md#review-surfaces) · [날짜별 별자리 이야기](monthly-constellations.md#collected-dates)

## 2026-11-28 · 랜덤 탐험 귀환 결과 테스트 적용

귀환 대기 카드에 별과 장소, 실제 임무의 발견 장면과 재료·골드를 표시한다. 보상을 받은 뒤 같은 귀환 흐름에서 발견과 보상, 월간 별빛 진행, 이번에 열린 편을 확인한다. 첫 엽서가 있으면 기존대로 전문을 먼저 펼치고, 닫으면 귀환 결과로 이동한다. 기존 재화·엽서 추첨·이야기 공개일·별빛 적립을 적용한다.

- 기준 날짜: 2026-11-18 · 확인한 코드 v1.4.1
- 최종 수정일: 2026-11-30
- 출처: [재화 코드](../raw/v1.4.1/source/economy.mjs), [골드 누적 코드](../raw/v1.4.1/source/gold-clock.mjs), [하루 반짝이 코드](../raw/v1.4.1/source/daily-sparkles.mjs), [모험 코드](../raw/v1.4.1/source/adventures.mjs), [직접 탐험 코드](../raw/v1.4.1/source/desk-exploration.mjs), [과거 기획](../raw/earlier-plan/README.md)
- 상태: 버전별 구현은 코드에서 확인했습니다. 배포 상태는 [저장과 배포](save-release.md)를 참고하세요.

## 2026-11-26 · 88개 별자리 월간 이야기

랜덤 탐험 귀환 보상은 이달 또는 선택한 지난달의 별빛도 1개 채웁니다. 한국 시간 1·7·14·21·28일에 이야기 한 편씩 열리고, 다섯 번째 별빛을 채운 별이 완성 엽서를 남깁니다. [월간 이야기와 기존 모험 엽서의 보관 방식](monthly-constellations.md)에서 다시 읽는 경로를 확인할 수 있습니다.

## 2026-11-26 · 새 엽서 첫 수령

별 종류와 장소 조합의 엽서를 처음 받으면 귀환 보상 수령 즉시 엽서 전문을 한 번 펼칩니다. 다시 접속하면 받은 모험 엽서에서 읽을 수 있습니다. 근거는 프로젝트 담당자의 첫 수령 표시 요청과 테스트 소스 `cfa66303`입니다.

## 2026-11-25 · 테스트 페이지 별자리 달력

서울 밤 9시 기준으로 네 별자리 후보의 대표별 고도를 계산해 배경에 하나를 표시합니다. 랜덤 탐험 귀환 보상 수령 시 해당 별자리의 별빛을 한 칸 켜며, 별자리별 누적 진행과 날짜별 동행 별 이름·엽서 수를 저장합니다. 루미의 탐험 수첩과 배경 별자리에서 달력을 엽니다. 근거는 프로젝트 담당자의 적용 요청 및 [테스트 페이지](https://little-dragon-nest-hyerin.coursemos-3149.chatgpt.site) 배포 184입니다.

## 2026-11-25 · 랜덤 탐험 엽서와 가구 도안

루미의 수첩에서 별 한 마리를 랜덤 탐험에 보냅니다. 열린 항로 중 그 별 종류가 엽서를 보내지 않은 곳이 있으면 30% 확률로 한 곳을 뽑습니다. 귀환 보상 수령 시 엽서를 보관합니다. 도감은 장소별 열람과 수집 기록을 제공합니다. 랜덤 탐험 귀환은 첫 모험 임무와 가구 해금 횟수에 포함하며, 이전 랜덤 탐험 완료 횟수도 한 번 합산합니다.

근거 · [빌드 기록](../raw/build-d7b619b5/VERSION.json) · [탐험 구현](../raw/build-d7b619b5/star-trips.mjs)

## 2026-11-25 · 나리의 수집 단서

나리의 ‘다음 수집 단서’에서 위성 온실 바로가기를 제거했습니다. 정수의 필요 수량과 보유 수량은 이 카드에서 확인하고, ‘단서 살펴보기’로 별의 단서를 읽을 수 있습니다.

근거 · [빌드 1.13.81-3dfe0d36](../raw/build-3dfe0d36/VERSION.json)

## 2026-11-25 · 랜덤 탐험과 제작 가구

루미의 수첩에서 선택한 별 한 마리가 떠납니다. 레벨과 정수 조건을 충족하는 목적지를 추린 뒤 별 하나와 임무 하나를 뽑습니다. 목적지마다 임무가 두 개이고, 같은 목적지에서는 미완료 임무의 추첨 가중치가 완료 임무의 두 배입니다. 귀환 시 보상을 한 번 수령합니다.

현재 목적지별 수치와 임무는 [공개판 탐험 표](#expedition-release)에서 확인한다.

도안 단서는 아직 제작하지 않은 가구를, 남은 발견은 미완료 임무를 표시합니다. 직접 탐사는 수첩의 별도 탭에서 이어갑니다.

근거 · [빌드 기록](../raw/build-1974fe9c/VERSION.json) · [아이콘 가이드](../raw/build-1974fe9c/ICON-GUIDE.md)

## 한눈에 보기

- **골드**는 별이 생산하고 설치물 강화에 씁니다. v1.13.27부터 Lv.1 솔라 기준 20초마다 1골드입니다.
- **반짝이**는 쓰다듬기, 하루 바닥 반짝이, 모험 보상 등으로 얻습니다.
- 기존 시간제 파견은 최대 3마리를 보냈습니다. 현재 랜덤 탐험은 한 마리씩 출발합니다.
- 직접 걷는 탐험은 지금 **외곽 관측소**, v1.4.1에서는 **책상 아래**라고 불렀습니다.

## 이전 파견 방식 · 우주 테마 모험

**이름 변경 (v1.8.7~)**

| 구분 | 현재 이름 |
| --- | --- |
| 루미의 시간제 파견 | **위성 온실**, **태양풍 항로**, **달 뒤편 성운** |
| 직접 걷는 탐험 | **외곽 관측소** (v1.4.1의 **책상 아래**) |

[배포 이력](release-history.md), [자료 목록](sources.md)

**버전별 변경**

| 버전 | 변경 내용 |
| --- | --- |
| v1.11.0 | 루미에게 별을 드래그하거나 탐험 수첩에서 골라 한 번에 1~3마리 파견. 인원과 별 레벨에 따라 보상 증가. 외곽 관측소는 홈의 **탐사 구역**에서 입장 ([공개 커밋](https://github.com/crazyjamy/dustgame/commit/b940e28fc44a8c5bda2b2c8c17a007111b053a50)) |
| v1.13.53 | 탐험과 직접 탐사의 정수 보상, 채집 바구니 보너스 조정 |
| v1.13.55 | 은하계 수령 연출: 획득 숫자는 누른 자리에 표시하고, 골드·반짝이 아이콘은 상단 잔액 쪽으로 이동 |

## 재화의 역할

### 골드 생산량 조정 · v1.13.27

별 골드 생산 계산의 나눗수를 3에서 6으로 조정했습니다.

| 시작 은하계 Lv.1 솔라 기준 | 조정 전 | 조정 후 |
| --- | ---: | ---: |
| 20초마다 | 2골드 | 1골드 |
| 30분 최대 | 180골드 | 90골드 |

- 지갑에 받은 골드는 그대로 유지됩니다.
- 아직 수령하지 않은 생산분에는 새 생산량이 적용됩니다.
- 골드는 설치물 강화에 사용합니다.

[자료 S19](sources.md)

### 재화별 획득과 사용 · v1.4.1

| 재화 | 확인한 획득 경로 | 확인한 사용처 |
| --- | --- | --- |
| 골드 | 방에 있는 먼지의 생산·수령 | 가구 구매·업그레이드 |
| 반짝이 | 쓰다듬기, 하루 바닥 반짝이, 시간제 모험 보상, 일부 가구 효과 등 | 조합 재료 구매, 방 업그레이드, 요정 모아 구매 |

- 골드는 최대 30분 상당의 완성된 생산 회분을 누적하는 코드가 있습니다. 보관·모험 중에는 생산을 쉽니다.
- 모아는 반짝이 120개로 구매하고 골드를 일괄 수령하는 기능입니다. 완전 자동 수령 여부로 확대 해석하지 않습니다.

**기획과 코드의 차이:** S1 기획은 골드로 방·재료를 구매하는 구조를 설명하지만, v1.4.1의 buyMaterial·upgradeRoom·buyFairy는 반짝이를 차감합니다. 양쪽 근거를 유지하며, 승인된 기획 변경 여부는 [확인이 필요한 사항](open-questions.md)에 남깁니다.

## 먼지가 흘리는 하루 반짝이 · v1.4.1

| 항목 | v1.4.1에서 확인한 규칙 |
| --- | --- |
| 하루 기준 | 한국 시간 자정(UTC+9) |
| 대상 | 방에 있으며 보관·모험 중이 아닌 먼지 |
| 수량 | 먼지 한 마리당 반짝이 1개 |
| 획득 행동 | 바닥의 별을 선택해 수령 |
| 새 먼지 | 태어난 날의 날짜를 기록하여 다음 날부터 생성 |
| 기존 기록 | 날짜 필드가 없는 먼지는 초기화 시 전날로 설정하여 첫 방문에 생성 가능 |
| 미수령 누적 | 먼지 식별자별 최대 1개. 여러 날 치를 누적하지 않음 |
| 늦게 수령한 날 | 해당 먼지가 남아 있으면 그날 새 반짝이를 다시 만들지 않도록 날짜 갱신 |
| 이동·보관·합치기 | 이미 생성한 반짝이 데이터는 별도로 유지하며 수령 가능 |
| 배치 모드 | 선택 처리에서 수령하지 않음 |

- 마지막 두 항목은 [화면 처리 코드](../raw/v1.4.1/source/dust.mjs)의 dailySparkle 처리와 함께 확인했습니다.
- 반짝이는 게임 실행 중 방 렌더링·업데이트에서 생성됩니다. 앱을 닫은 상태에서 별도의 서버가 생성하는 기능으로 기록하지 않습니다.

## 시간제 모험과 직접 탐험 · v1.4.1

| 구분 | 경로 | 기본 시간 / 진행 방식 | 보상 |
| --- | --- | --- | --- |
| 시간제 모험 | 책장 아래 숲 | 20초, 기본 해금 | 재료·반짝이 2개 |
| 시간제 모험 | 햇살 창가 | 45초, 방 Lv.20 | 재료·반짝이 3개 |
| 시간제 모험 | 달빛 다락길 | 90초, 방 Lv.70 | 재료·반짝이 5개 |
| 직접 탐험 | 책상 아래 | 이동하며 시야 확장, 수집, 지우개 밀기, 출구로 귀환 | 수집한 재료와 귀환 기록 |

- 시간제 모험은 바람 종의 효과로 시간을 줄일 수 있습니다.
- 기존 저장 데이터에서 이미 열린 경로는 유지할 수 있습니다.
- 직접 탐험의 ‘책상 아래’와 시간제 경로 ‘책장 아래 숲’은 서로 다른 기능입니다.
- 직접 탐험은 솜뭉치·풀잎·이슬방울을 찾고 숨은 길을 여는 구조이며, 중단 후 이어가기 데이터가 있습니다.
- 이 경험이 충분히 재미있는지는 코드만으로 판단하지 않습니다.

관련 문서: [목차](index.md), [방과 가구](room-furniture.md), [별 수집과 성장](dust-growth.md), [저장과 배포](save-release.md)
