---
분류: 운영과 기록
순서: 3
메뉴: 확인이 필요한 사항
---

# 확인이 필요한 사항

프로젝트 담당자가 정할 것과 아직 확인하지 않은 것만 모은 문서.

- 기준 날짜: 2026-12-26 · [공개 86](release-history-2026-12.md#public86)
- 최종 수정일: 2026-12-26
- 출처: 공개 86 코드와 각 항목의 기록. [대조 기록](sources-2026-12-21.md#overview86)

<a id="current-preview"></a>

| 찾는 것 | 이동 |
| --- | --- |
| QA와 분석에서 나온 제안 | [기획 제안 목록](#proposals) |
| 정하지 않은 기준 | [정할 것](#oq-decide) |
| 아직 해 보지 않은 검사 | [확인할 것](#oq-check) |
| 최근 해결을 확인한 것 | [해결된 항목](#oq-done) |
| 지난 점검과 결정 | [확인할 사항 이력](open-questions-history.md) |

게임 결함은 [QA](qa.md), 진행 중인 개선은 [주간 UX 로드맵](ux-roadmap.md)에 있다.

<a id="proposals"></a>

## 기획 제안 목록

QA 검사와 밸런스 분석에서 나온 기획 제안을 한 행씩 쌓는다. 게임 결함이 아니므로 [QA 번호](qa.md)를 붙이지 않는다. 상태는 검토 대기·채택·보류·폐기로 적고, 채택·보류·폐기는 프로젝트 담당자 결정만 적는다. 채택돼도 이 목록은 확정 기준이 아니며 실제 정책은 해당 기획 문서와 변경 기록을 따른다. 결정된 행은 [결정된 제안](open-questions-history.md#proposals-decided)으로 옮긴다.

| 등록일 | 제안 | 근거 | 상태 |
| --- | --- | --- | --- |
| 2026-12-26 | 방이 찬 뒤 새로 태어난 별의 위치를 먼저 보여 주고, 같은 종이어도 그 친구를 다시 찾을 수 있는지 관찰한다. | [8-8 종합 검토](stellar-life-backlog.md#thread-8-8) · [체험 수첩](../raw/2026-12-26-stellar-8-8/review.html) | 검토 대기 |
| 2026-12-26 | 짧은 방문은 재회 한 번으로 마치고, 더 머물면 같은 장소에 다녀온 두 친구의 이야기를 선택해서 보는 안을 검토한다. | [8-7 장기 비교](stellar-life-backlog.md#thread-8-7) · [검사](sources-2026-12-21.md#stellar-8-7) | 검토 대기 |
| 2026-12-25 | 귀환 시 실제 보상과 새 후일담만 먼저 보여 주고 새로 받은 모험 엽서에만 당시 친구의 이름과 번호를 연결하는 안을 검토한다. | [8-6 모험·엽서](stellar-life-backlog.md#thread-8-6) · [검사](sources-2026-12-21.md#stellar-8-6) | 검토 대기 |
| 2026-12-25 | 첫 귀환 뒤 직접 고른 목표를 첫 화면에 유지하고 귀환·고마움·장기 보상을 따로 확인하는 안을 검토한다. | [8-5 퀘스트와 자율 목표](stellar-life-backlog.md#thread-8-5) · [검사](sources-2026-12-21.md#stellar-8-5) | 검토 대기 |
| 2026-12-25 | 별자리 원고의 읽음·엽서 발신자를 유지하면서 각 친구와 마지막으로 함께 읽은 편을 책갈피로 남기는 안을 검토한다. | [8-4 별자리 이야기](stellar-life-backlog.md#thread-8-4) · [검사](sources-2026-12-21.md#stellar-8-4) | 검토 대기 |
| 2026-12-25 | 관측 엽서에서 친구의 첫 만남을 따라 해당 개체의 현재 위치를 보고, 배웅한 친구는 빈자리를 확인한 뒤 직접 초대하는 흐름을 검토한다. | [8-3 성장 완료 이후](stellar-life-backlog.md#thread-8-3) · [규칙 검사](sources-2026-12-21.md#stellar-8-3) | 검토 대기 |
| 2026-12-25 | 합치기 전에 따로 만날 수 없게 되는 친구와 교대할 별을 확인하고, 이전 만남을 회상할 때 원래 주인을 구별하는 안을 검토한다. | [8-2 성장·합치기 경제](stellar-life-backlog.md#thread-8-2) · [저장과 생산 비교](sources-2026-12-21.md#stellar-8-2) | 검토 대기 |
| 2026-12-25 | 특정 종의 단서를 맞췄을 때 탐험 후 조합을 이어 가고, 해당 종을 만나면 발견 안내를 마치는 흐름을 검토한다. | [8-1 발견 주기](stellar-life-backlog.md#thread-8-1) · [공개 84 비교](sources-2026-12-21.md#stellar-8-1) | 검토 대기 |
| 2026-12-24 | 수집·별자리·나리 임무·모험·엽서를 유지하면서 소수 육성 시안의 교감과 행동을 연결한다. 기존 공간의 화면 밀집과 기기 부하를 따로 측정하고 보유 제한 없이 개선할 수 있는지 검토한다. | [5-11 종합 판단](stellar-life-backlog.md#thread-5-11) · [차기 백로그](stellar-life-backlog.md) · [실험 자료](sources-2026-12-21.md#stellar-playtest) · [전체 근거](open-questions-history.md#proposal-refs) | 검토 대기 |
| 2026-12-24 | 한 은하계에서 소수의 별과 생활하고, 방문과 도감을 통해 다른 종을 만나며 반복 돌봄 부담을 줄이는 안을 검토한다. 현행 정책은 유지한다. | [차기 백로그](stellar-life-backlog.md) · [비교 자료](sources-2026-12-21.md#stellar-life-20261224) | 검토 대기 |
| 2026-12-23 | 같은 위치의 수령 대상이 다른 별로 바뀔 때 다음 입력을 짧게 보류하는 안을 비교한다. 다른 위치의 버튼과 교감 답례는 기존 입력을 유지한다. | [3-41 연속 입력](sources-2026-12-21.md#room341) · [3-42 테스트판 비교](sources-2026-12-21.md#room342) | 검토 대기 |
| 2026-12-21 | 성장 지도에서 Lv.100과 최고 단계 도달을 알리는 중복 문구를 한 번만 표시한다. | [12-19 design · skyEnd](sources-2026-12-21.md#play1221-input) | 검토 대기 |
| 2026-12-21 | 성장 지도와 상점에 다음 확장까지 부족한 골드, 예상 접속 횟수와 30분 적립 상한에 닿은 별 수를 표시한다. | [12-21 balance · UX-cand-1](sources-2026-12-21.md#play1221-input) | 검토 대기 |
| 2026-12-21 | Lv.100 이후 남는 골드와 반짝이로 생산량과 도감 완성에 영향이 없는 영구 외형을 선택 구매할 수 있게 한다. | [12-21 balance · UX-cand-2](sources-2026-12-21.md#play1221-input) · [부탁 보상 추정](sources-2026-12-21.md#balance1221-extra) | 검토 대기 |
| 2026-12-21 | 장식이나 별자리 수집을 마친 뒤에는 오늘 선물에 필요한 탐험 1회만 추천하고 추가 파견은 선택임을 알린다. | [12-21 balance · UX-cand-3](sources-2026-12-21.md#play1221-input) · [원정 출발 화면](sources-2026-12-21.md#balance1221-extra) | 검토 대기 |

<a id="oq-decide"></a>

## 정할 것

제안 목록에 없지만 프로젝트 담당자의 결정이 필요한 것이다.

| 정할 것 | 지금 상태 |
| --- | --- |
| 별을 적게 키울 때 이야기 간격을 줄일지 | 추가 관측 안내와 Lv.45~95의 짧은 기록을 제안. [5-4 제안](open-questions-history.md#growth54) |
| 나만의 별자리를 다른 조건으로도 열지 | Lv.90과 도감 5종 유지. [5-4 제안](open-questions-history.md#growth54) |
| 루미의 관측 한 줄을 나머지 47종에 넓힐지 | 솔라, 유로파, 리라만 있음. [기록](dust-growth-history.md#mature-home-notes) |
| 발견을 마친 목적지의 반복 보상을 바꿀지 | 미확정. [2-5 실험](currency-adventure-history.md#repeat-economy-25) |
| 별마다 다른 눈과 입, 고유 재질을 게임에 넣을지 | 위키 검토안. [원화와 아이콘](design/art-icons.md) |
| 날씨와 시간대에 따라 하늘을 바꿀지 | 후보. [색상 이력](design/color-history.md#sky-horizon) |
| 글자 굵기 650을 700과 구분할지 | 화면에서 같게 보임. [글자와 여백](design/type-spacing.md) |
| 글자와 이미지 복사를 막는 기준을 확정할지 | 공개판에 있으나 요청과 승인 기록이 없음. [복사 방지](design/principles.md#copy-guard) |
| 위젯 정책을 고칠지 | **보류** · 공개 기능 전체 점검 뒤 다시 시작. [12-18 결정](open-questions-history.md#widget-20261218) |

<a id="oq-check"></a>

## 확인할 것

오류가 발견된 목록이 아니라 아직 해 보지 않은 검사다.

| 검사 | 지금까지 확인한 범위 |
| --- | --- |
| iPhone과 Android 실기기 | [실기기 점검표](ux-roadmap.md#roadmap-device) 13개로 관리 |
| 앱 실행 (Q8) | iOS는 [공개 72 시뮬레이터](release-history-2026-12.md#public72)까지. iPhone 앱, TestFlight, Android는 기록 없음 |
| 복사 방지 | 공개 84의 PC Chrome에서 [글 복사와 우클릭 차단 확인](sources-2026-12-21.md#copy-guide). 실제 별명 창, 설치물 끌기, iPhone은 확인 필요 |
| 배웅 엽서 50종의 한국어와 영어 감수 | 끝냈다는 기록을 찾지 못함. [12-11 요청](open-questions-history.md#farewell-open-review) |
| 오래 플레이할 때의 재미와 재화 균형 | 계산과 자동 실행만 있음. 여러 사람이 플레이한 기록을 찾지 못함 |

<a id="oq-done"></a>

## 해결된 항목

이전 문서에 열린 것처럼 남아 있던 항목이다. 공개 83에서 확인했고, 공개 86까지 관련 규칙이 바뀌지 않았다.

| 항목 | 지금 |
| --- | --- |
| [여러 날 뒤의 하루 반짝이](sources-2026-12-21.md#overview86) | 며칠을 비워도 별마다 하루치만 놓임. 4일 뒤로 맞춘 기록에서 확인 |
| [두 탭에서 동시에 저장](open-questions-history.md#audit52) | 저장 순서를 잠그고, 다른 탭의 기록이 있으면 저장을 멈춰 안내 |
| [저장 실패 때 골드와 반짝이 증가](open-questions-history.md#audit52) | 저장에 성공해야 받음. 이야기 보상과 생활 수첩도 같음 |
| [합친 별이 남긴 반짝이의 위치](open-questions-history.md#audit51) | 별이 마지막에 있던 공간에 남음 |
| [손님이 들른 공간](open-questions-history.md#audit51) | 손님 이야기에 공간 이름 표시 |
| [다른 공간의 친구 안내](open-questions-history.md#audit51) | 같은 공간에 놓아야 한다고 안내 |
| [혜성 얼음 시료 조건](open-questions-history.md#audit51) | 외곽 관측소 완주도 조건에 표시 |
| [배웅한 별 찾기](open-questions-history.md#farewell-open-review) | 별 도감에 ‘배웅’ 필터 |

## 이 문서를 고칠 때

- 제안은 [기획 제안 목록](#proposals)에 한 행으로 더한다. 상태는 프로젝트 담당자만 바꾼다.
- 결정되거나 확인이 끝난 행은 근거와 함께 [확인할 사항 이력](open-questions-history.md)으로 옮긴다.
- 자료가 서로 다르면 양쪽 내용과 날짜를 적고 ‘정할 것’에 둔다.
