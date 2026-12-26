---
분류: 게임 기획
순서: 1
메뉴: 별 수집과 성장
---

# 별 수집과 성장

별을 모으고 합쳐 키우는 규칙, 성장 이야기와 성장 완료, 교감과 기록을 다룬다. 이 문서에는 현재 공개판 기준만 두고, 바뀐 과정은 [변경 이력](dust-growth-history.md)에 둔다.

- 기준 날짜: 2026-12-24 · [공개 81](release-history-2026-12.md#public81). [코드 대조](sources-2026-12-21.md#plan-history)
- 최종 수정일: 2026-12-24
- 출처: [S1 기존 기획](../raw/earlier-plan/README.md), [S2-R 버전 설명](../raw/v1.4.1/source/README.md), [먼지 데이터](../raw/v1.4.1/source/dust-data.mjs), [성장 코드](../raw/v1.4.1/source/dust-engine.mjs)
- 상태: 코드 확인. 실제 플레이 검증·최종 기획 승인은 별도입니다.

<a id="current-preview"></a>

## 현재 기준 · 2026-12-24 · 공개 81

공개판에 들어간 규칙만 모았다. 각 줄의 링크가 근거가 되는 변경 이력이다. 채널별 배포 상태는 [저장과 배포](save-release.md#current-preview)를 따른다.

### 수집과 합치기

- 별은 50종이다. 같은 종류 두 마리를 합치면 높은 쪽보다 한 레벨 성장하며 최대 Lv.6이다([v1.13.26부터](dust-growth-history.md#merge-rule)).
- 발견한 종수, 성장 완료 종수, 현재 함께 지내는 개체 수는 따로 센다. 미발견 별은 원화 대신 실루엣과 단서만 보여 준다([12-12 기준](dust-growth-history.md#growth-baseline-20261212)).
- 나리 ‘별 단서’는 50종을 발견한 뒤 남은 성장 목표를 안내하고([공개 17](dust-growth-history.md#collection-growth-32)), 합칠 짝이 보관함에 있으면 보관함으로 연결한다([공개 18](dust-growth-history.md#collection-growth-35)). 보관함에 같은 종 Lv.1 두 마리가 있으면 50종 발견 전에도 두 별을 꺼내 첫 이야기를 열도록 추천한다([공개 47](dust-growth-history.md#growth98)).

### 성장 이야기와 성장 완료

- 종류마다 성장 이야기 다섯 편이 있고, 합쳐서 레벨을 올리면 열린다. 플레이 행동에 따라 후일담이 생기며 별 상세의 ‘함께 쓴 이야기’에서 읽는다.
- 성장 완료는 Lv.6 도달, 성장 이야기 다섯 편 읽기, 마지막 관측 확정을 모두 마친 상태다. 그 뒤 함께 지내기, 보관함에서 쉬기, 배웅 중에서 플레이어가 고른다. 배웅한 별은 같은 개체로 다시 초대할 수 있고 빈 은하계도 저장할 수 있다([12-11 확정 정책](dust-growth-history.md#player-choice-farewell) · [공개 반영](log-2026-12-11.md#farewell-public-20261211)).
- 은하계 홈에 Lv.6 별이 보이면 가까이 보는 방법을 한 번 안내한다. 솔라·유로파·리라는 5화 뒤에 루미의 관측 한 줄이 붙는다([12-07 확정](dust-growth-history.md#mature-home-notes)).

### 교감과 감정

- Lv.3 이상의 보이는 별이 성격별 표정 풀에서 감정을 하나씩 표현한다. 감정은 저장하지 않으며 성장·보상·재화에 영향을 주지 않는다([생활 감정 정책](dust-growth-history.md#live-emotion-policy) · [12-11 공개](log-2026-12-11.md#public-launch-20261211)).
- 별 50종마다 성장 단계별 교감 표현이 있다([공개 36~38](dust-growth-history.md#bond-public36)). 나흘 주기로 일상 몸짓과 대사가 바뀌고, Lv.1~2는 몸짓으로, Lv.3부터는 말로 반응한다. 후일담의 친구가 가까이 있으면 친구 이름을 부른다([공개 50](dust-growth-history.md#bond50)).
- 은하계에서 별을 누르면 인사하고, ‘한 번 더 톡’을 누르면 답례한다. 가까운 친구 한 마리가 함께 반응할 수 있다([공개 77](release-history-2026-12.md#public77) · [별 교감 가이드](design/bond.md)).
- 선택한 Lv.5 이상 별은 일상이나 기억을 말하지 않는 날에도 성장 대사를 한다([공개 60](release-history-2026-12.md#public60)).
- 좋아하는 선물을 기억하고 별 상세에 발견한 선호 재료명을 보여 준다([공개 28](dust-growth-history.md#bond-ux-45-public)).

### 기록

- 모은 별 → 추억 앨범에서 엽서, 첫 만남, 읽은 성장 이야기와 Lv.30부터 손님 추억을 본다. 조합 수첩은 새 별 만나기의 책 아이콘에서 열고, 50종 성장 완료 뒤에는 별 상세 → 성장·조합에서 읽는다([공개 42](dust-growth-history.md#album-studio-public42)).

### 검토 중 · 미확정

- 소수 배치의 이야기 간격 개선안과 Lv.85·95 추가 단서([5-4](dust-growth-history.md#growth54) · [확인할 사항](open-questions.md#oq-decide)).
- 마지막 관측 한 줄을 나머지 47종으로 넓히는 것([12-07 기록](dust-growth-history.md#mature-home-notes)).
- 생활 감정에는 강한 분노·슬픔·두려움을 쓰지 않는다([생활 감정 정책](dust-growth-history.md#live-emotion-policy)). 다만 [성장 이야기 지정 감정 250개](dust-growth-history.md#story-emotions-2026)는 12-11 공개부터 Lv.3 이상 첫 읽기 때 재생되며, 슬픔·두려움 장면이 있다. 2026-12-21 프로젝트 담당자가 이야기 연출에는 분노도 허용했다. [테스트판 30f56bd](https://github.com/crazyjamy/dustgame/commit/30f56bd)에서 목성 3화 ‘지워지지 않은 자국’과 성간운 3화 ‘안 열리는 노트’를 짜증(annoyed)에서 화남(angry)으로 바꿨고, [공개 64](release-history-2026-12.md#public64)에 반영했다. 생활·맥락 감정에는 계속 분노를 쓰지 않는다([화면](../raw/2026-12-21-story-angry/cookie-ch3-ko-390-550ms.png))([QA-007 대조](sources-2026-12-21.md#qa007)).
- 친구 관계·공간별 거리 판정([4-3](dust-growth-history.md#map43) · [4-6](dust-growth-history.md#zone46))은 12-12 테스트판 기록이다. 같은 공간 친구 판정은 공개 63 코드에 있다. 공개 81의 거리 기준은 방 좌표 14 이내다([QA-007 대조](sources-2026-12-21.md#qa007) · [공개 81 대조](sources-2026-12-21.md#plan-history)).
