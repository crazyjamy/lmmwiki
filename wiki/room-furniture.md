---
분류: 게임 기획
순서: 4
메뉴: 방과 설치물
---

# 방과 설치물

<a id="방과-가구"></a>

은하계 크기와 확장, 설치물 자리·수령·강화, 장식, 공간을 다룬다. 이 문서에는 현재 공개판 기준만 두고, 바뀐 과정은 [변경 이력](room-furniture-history.md)에 둔다. 예전 문서 이름은 ‘방과 가구’다. 지난 기록의 ‘가구’는 지금의 설치물이다([물건을 부르는 말](design/principles.md#copy-left)).

- 기준 날짜: 2026-12-26 · [공개 86](release-history-2026-12.md#public86). [코드 대조](sources-2026-12-21.md#room-rename)
- 최종 수정일: 2026-12-26
- 출처: [방 코드](../raw/v1.4.1/source/rooms.mjs), [재화 코드](../raw/v1.4.1/source/economy.mjs), [설치물 코드](../raw/v1.4.1/source/furniture.mjs), [추가 설치물 데이터](../raw/v1.4.1/source/furniture-extra.mjs), [변경 요청 맥락](../raw/2026-11-18-context-excerpt.md)
- 상태: v1.4.1 구현은 코드 확인. v1.9.4 배포본에서 확장 구현을 확인했습니다. v1.4.1의 10종 표는 [변경 이력](room-furniture-history.md#가구-10종--최대-5단계--v141)에 있습니다.

<a id="current-preview"></a>

## 현재 기준 · 2026-12-26 · 공개 86

공개판에 들어간 규칙만 모았다. 각 줄의 링크가 근거가 되는 변경 이력이다. 채널별 배포 상태는 [저장과 배포](save-release.md#current-preview)를 따른다.

### 은하계 크기와 확장

- 은하계는 Lv.1~100이고 별 자리는 레벨 × 2(2~200)다. 탐험 중인 별도 돌아올 자리 하나를 쓴다. Lv.25의 50자리는 50종 성장 완료 조건이 아니다([이전 기준](room-furniture-history.md#room-baseline-20261212) · [자리 세는 법](room-furniture-history.md#galaxy-capacity)).
- 확장마다 골드와 반짝이 중 하나를 골라 결제한다. 도달 레벨 Lv.5~24의 골드 가격을 낮췄다([12-12 3단계 공개](room-furniture-history.md#galaxy-prices) · [재화별 선택](currency-adventure-history.md#galaxy-wallets)).
- 나리, 상점, 설정에서 같은 확장 카드를 쓴다. 도달한 레벨과 실제 증가량, 새 이야기를 다음 결제보다 먼저 보여 준다([공개 73](release-history-2026-12.md#public73)).
- 은하계 레벨에 따라 지평선이 달라진다([공개 70](release-history-2026-12.md#public70) · [화면 기준](design/color.md#color-sky)).
- Lv.6에 도달한 별은 홈에서 75% 크기로 보인다([12-07 공개 반영](room-furniture-history.md#home-star-size)).

<a id="가구-자리와-수령"></a>

### 설치물 자리와 수령

- 일반 설치물 20종과 제작 설치물 3종이 설치물 자리를 함께 쓴다. 자리는 Lv.1의 2개에서 Lv.100의 23개까지 늘고, 별 자리·테마 장식·귀가의 별모빌·설치물에 붙이는 장식은 자리를 쓰지 않는다([12-12 2단계 공개](room-furniture-history.md#furniture-slots)).
- 빈자리가 있으면 나리 임무 수령과 도안 제작 때 자동으로 놓이고, 가득 차면 보관된다. 보관 중에는 효과가 쉰다([12-12 2단계 공개](room-furniture-history.md#furniture-slots)).
- 태양풍 감지기의 기본 자리는 새 별 만나기 위 하늘이다. 직접 옮긴 자리는 유지한다([공개 59](release-history-2026-12.md#public59)).
- 작은 상점의 제작 버튼은 빈자리에 따라 ‘제작하고 놓기’ 또는 ‘제작 후 보관’이다. 보관함 → 보유 설치물에서 보관과 다시 놓기를 한다([5-1 공개판](room-furniture-history.md#shelf-51)).
- 설치물마다 해금에 필요한 은하계 최소 레벨과 임무가 있다([12-12 3.5단계 공개](room-furniture-history.md#balance35) · [나리의 미션](nari-missions.md#current-preview)).

### 강화

- 설치물은 Lv.1~10이다. 강화마다 필요한 은하계 레벨이 있고(Lv.2 강화는 은하계 Lv.3부터), 일반 설치물 한 종의 총 강화비는 39,350골드, 제작 설치물은 900골드다([12-12 3.5단계 공개](room-furniture-history.md#balance35)).
- 강화 전에 현재 효과와 다음 레벨 효과, 비용과 부족액을 비교해 본다([5-2 공개판](room-furniture-history.md#upgrade-52)).

### 장식

- 설치물 Lv.2부터 장식을 만든다. 최초 제작에만 재료와 골드가 들고, 보유 장식으로 바꾸는 것은 무료다. 장식은 외형만 바꾸고 효과에 영향을 주지 않는다([5-3 공개판](room-furniture-history.md#ornaments-53) · [12-11 골드 소비처 공개](room-furniture-history.md#2026-12-11--골드-소비처-개선-공개-반영)).
- 마지막 재료로 선물할지 장식을 만들지 고를 수 있고, 고르기 전에는 차감하지 않는다([공개 49](release-history-2026-12.md#economy1010) · [10-9 검증](room-furniture-history.md#economy109)).

### 공간과 장기 콘텐츠

- Lv.10 별빛 공방과 공간 분리(매 10레벨마다 무료 공간 1개, Lv.100에 총 11공간), 공간별 꾸미기, Lv.30 손님, Lv.90 나만의 별자리, Lv.100 완성 이야기와 귀가의 은하수 장식은 12-12 통합 공개에 들어갔다([5-12 통합 공개](log-2026-12-11.md#public-integrated-20261212) · [게임 개요](overview.md#current-preview)). 공간이 늘어도 설치물·별 한도와 재화는 공간별로 늘지 않는다([이전 기준](room-furniture-history.md#room-baseline-20261212)).
- 별을 옮길 때 배치된 선호 설치물과 위치를 확인하고, 다른 공간의 선호 설치물 곁에 놓으면 그 공간으로 이동한다([5-4 공개판](room-furniture-history.md#zones-54)).
- Lv.100에서는 성장 지도에서 보유 설치물 탭을 열어 남은 강화를 한다([6-5 공개](design/screens-history.md#economy-63)).

### 검토 중 · 미확정

- 10-5에서 검토 중이던 ‘선물 먼저’ 안은 [10-8 테스트판](room-furniture-history.md#economy108)을 거쳐 공개 49의 선물·장식 제작 선택으로 이어졌다. 10-8에 함께 적힌 다른 항목(취향 재료가 없을 때 탐험 준비 안내, 정해진 장소에서 엽서·별자리 별빛 미지급)은 10-8보다 앞선 11-30·12-01 커밋부터 공개 코드에 있었다. 공개 63에서도 동작한다([QA-007 대조](sources-2026-12-21.md#qa007)).
- 12-12 이전 기준 절에는 장기 콘텐츠와 공간 꾸미기가 ‘테스트’로 적혀 있다. 이후 12-12 통합 공개에 들어갔다([이전 기준](room-furniture-history.md#room-baseline-20261212) · [공개 기록](log-2026-12-11.md#public-integrated-20261212)).
