---
분류: 운영과 기록
순서: 2
메뉴: 배포 이력
---

# 배포 이력

공개 게임이 언제 어떻게 바뀌었는지 찾는 목록이다. 번호를 누르면 커밋, 빌드, 검사 결과가 있는 상세 기록으로 간다.

- 기준 날짜: 2027-01-01 · 공개 146
- 최종 수정일: 2027-01-01
- 출처: 번호, 날짜, 커밋은 게임 저장소 `main`의 `web/VERSION.json` 변경 기록과 대조했다. 바뀐 것은 상세 기록과 커밋 제목을 줄여 적었다.

| 찾는 것 | 이동 |
| --- | --- |
| 지금 공개된 판 | [현행 기준](save-release.md#current-preview) |
| 공개 번호로 찾기 | [2027년 1월](#rel-jan27) · [12월 21일부터](#rel-late) · [12월 18~20일](#rel-mid) · [12월 12~17일](#rel-early) |
| 공개 번호를 쓰기 전 | [12월 초 이전](#rel-before) |
| 커밋, 빌드, 검사 결과 | [2027년 1월 배포 기록](release-history-2027-01.md) · [12월 배포 기록](release-history-2026-12.md) · [11월 배포 기록](release-history-2026-11.md) |
| 배포한 뒤 기록하기 | [적는 방법](#rel-write) |
| 공개해도 되는지 판단하기 | [테스트와 공개 절차](save-release.md#development-workflow) |

아래는 웹 게임의 배포다. iOS 앱은 웹 배포와 따로 설치한다. 테스트판에만 있는 변경은 넣지 않는다.

<a id="rel-jan27"></a>

## 2027년 1월

| 공개 | 바뀐 것 | 배포 |
| --- | --- | --- |
| [146](release-history-2027-01.md#public146) | 테마 장식 수령과 목표 정렬, 탐험 귀환 버튼, 별 대사 서체 | 01-01 · [adbcdf1](https://github.com/crazyjamy/dustgame/commit/adbcdf106dd1e1140bcdbf92cec6ece138ac5ad9) |

<a id="rel-late"></a>

## 12월 21일부터

| 공개 | 바뀐 것 | 배포 |
| --- | --- | --- |
| [145](release-history-2026-12.md#public145) | 수집 표정, 첫 발견과 도감 완성, 성장 이야기 목차 | 12-31 · [2ef72ff](https://github.com/crazyjamy/dustgame/commit/2ef72ff5f3bcf29f6d2678bed23b490e96d3ab68) |
| [144](release-history-2026-12.md#public144) | 별 도감 번호, 이야기 책장, 엽서와 별 상세 | 12-31 · [94a7278](https://github.com/crazyjamy/dustgame/commit/94a7278bd3d6069ab2daebbc4b075c51e26e015f) |
| [143](release-history-2026-12.md#public143) | 정식 주소 통합과 최초 새 출발 | 12-31 · [a5e6f19](https://github.com/crazyjamy/dustgame/commit/a5e6f19c3b1e34937f0789b4b6dce689f8a1025a) |
| [142](release-history-2026-12.md#public142) | E 별도 저장, 50종 탄생·골드와 긴 탐험 | 12-31 · [e6f2e13](https://github.com/crazyjamy/dustgame/commit/e6f2e13201ae82b0cd0212f6378acca4c7fc5584) |
| [141](release-history-2026-12.md#public141) | 첫 관측 뒤 새 별 보관 안내, 모은 별 탭과 상점 필터의 누름 폭, 성장 완료 표시 | 12-31 · [e25e25b](https://github.com/crazyjamy/dustgame/commit/e25e25b36d604326614de8fce20ec5dbd8fda105) |
| [140](release-history-2026-12.md#public140) | 탐험 귀환 보상과 이야기 진행 구분, 제작·설치물 획득·테마 장식 쿠폰 | 12-31 · [df9993f](https://github.com/crazyjamy/dustgame/commit/df9993fad26cd11abf2c32752b217bacd1e9f341) |
| [139](release-history-2026-12.md#public139) | 루미의 출발 카드 통합, 고른 날짜와 지역만 보이는 별자리 일정, 흐린 글자와 아이콘 개선 | 12-30 · [6512737](https://github.com/crazyjamy/dustgame/commit/6512737dc8e5a2369f66a5487ef5f5e8e9c077e5) |
| [138](release-history-2026-12.md#public138) | 화면 바탕·탭·상점 구조 통일, 탐험 귀환과 별자리 정리, 부족한 탄생 재료 채우기, 게임 안내 통합 | 12-30 · [a85b4d9](https://github.com/crazyjamy/dustgame/commit/a85b4d994a8777784331f913f50f86c0e0a185bc) |
| [137](release-history-2026-12.md#public137) | 나리 목표와 성장 지도, 상점 확장과 이야기 보상 | 12-30 · [8e1951a](https://github.com/crazyjamy/dustgame/commit/8e1951a23e019d305bf6919129c5f9f6d51639c4) |
| [136](release-history-2026-12.md#public136) | 성장 지도와 확장 결제, 추억 앨범 두 탭과 이야기 복귀 | 12-30 · [780d90a](https://github.com/crazyjamy/dustgame/commit/780d90a) |
| [135](release-history-2026-12.md#public135) | 나리의 첫 목표 전체 표시와 다른 목표 한 번에 펼치기 | 12-30 · [0f48435](https://github.com/crazyjamy/dustgame/commit/0f48435) |
| [134](release-history-2026-12.md#public134) | 나리 곁에서 비켜 선 별이 설치물 가운데를 덮지 않게(QA-051) | 12-30 · [2ea5324](https://github.com/crazyjamy/dustgame/commit/2ea5324) |
| [133](release-history-2026-12.md#public133) | 합치기 창을 가리던 iOS 메뉴 숨김과 버튼 정리, 은하계 성장 행 통일, 휴대폰 알림을 화면 폭으로(QA-043·049) | 12-29 · [24afc97](https://github.com/crazyjamy/dustgame/commit/24afc97) |
| [132](release-history-2026-12.md#public132) | 나리의 고마움을 작은 알림으로 표시해 연속 수령 가능 | 12-29 · [6014a09](https://github.com/crazyjamy/dustgame/commit/6014a09) |
| [131](release-history-2026-12.md#public131) | 홈의 별 1.25배, 나리 점, 별 선택 창 정리, 첫 별을 만나기 전 탄생 빛 안내 | 12-29 · [b14db76](https://github.com/crazyjamy/dustgame/commit/b14db76) |
| [130](release-history-2026-12.md#public130) | 휴대폰 한 구역 12마리까지 별이 계속 움직임, 첫 탐험 버튼 이름과 수첩 조사(QA-047·048) | 12-29 · [c4a33be](https://github.com/crazyjamy/dustgame/commit/c4a33be) |
| [129](release-history-2026-12.md#public129) | 버튼에 가리던 별이 비켜 서고 보상 버튼이 노랑으로(QA-045·046) | 12-29 · [9a8e3fe](https://github.com/crazyjamy/dustgame/commit/9a8e3fe) |
| [128](release-history-2026-12.md#public128) | 탐험에서 돌아온 별을 친구가 반김(T-14) | 12-29 · [a0196e7](https://github.com/crazyjamy/dustgame/commit/a0196e7) |
| [127](release-history-2026-12.md#public127) | 별빛 창가의 겹치는 원정·달력 삭제, 골드 대기 시간은 표시만, 상점 설치물 줄에 획득 조건 | 12-29 · [bd70ddb](https://github.com/crazyjamy/dustgame/commit/bd70ddb) |
| [126](release-history-2026-12.md#public126) | 처음 인사한 두 별이 다시 만나 한마디씩 나눔(T-13) | 12-29 · [3a55f4d](https://github.com/crazyjamy/dustgame/commit/3a55f4d) |
| [125](release-history-2026-12.md#public125) | 합치기 창 ‘취소’ 44px·창이 열린 동안 메뉴 숨김, 탄생 슬롯이 설치물을 비켜 섬(QA-043·044) | 12-29 · [c086f49](https://github.com/crazyjamy/dustgame/commit/c086f49) |
| [124](release-history-2026-12.md#public124) | 새 모험 엽서에 보낸 별의 이름과 번호를 남김(T-18) | 12-29 · [0c0837f](https://github.com/crazyjamy/dustgame/commit/0c0837f) |
| [123](release-history-2026-12.md#public123) | 배치에 맞는 부탁과 설치물 놀이, 자동 놀이 두 장면 | 12-29 · [329644a](https://github.com/crazyjamy/dustgame/commit/329644a2df1955b10e5477428ca775e461938dfb) |
| [122](release-history-2026-12.md#public122) | 나리에서 목표 이어 보기와 귀환 뒤 별 선택 | 12-29 · [0dacf8a](https://github.com/crazyjamy/dustgame/commit/0dacf8a) |
| [121](release-history-2026-12.md#public121) | 합치기 전에 두 별이 차례로 인사하고 처음 반겨 준 별을 보여 줌(T-12) | 12-29 · [f4819b3](https://github.com/crazyjamy/dustgame/commit/f4819b3) |
| [120](release-history-2026-12.md#public120) | 별이 많거나 떨어져 있어도 빛을 주고받게 함 | 12-29 · [71bbb19](https://github.com/crazyjamy/dustgame/commit/71bbb19) |
| [119](release-history-2026-12.md#public119) | 은하계만 가득 찼을 때 나리가 새 별은 보관함에서 지낸다고 알림 | 12-29 · [0f6e122](https://github.com/crazyjamy/dustgame/commit/0f6e122) |
| [118](release-history-2026-12.md#public118) | 생활 수첩과 탐험 일지의 날짜 굵기를 본문과 같게 낮춤 | 12-29 · [02b5ab8](https://github.com/crazyjamy/dustgame/commit/02b5ab8) |
| [117](release-history-2026-12.md#public117) | 작은 화면에서 별 말풍선이 재료 칸을 가리지 않게 별 바로 아래에 띄움 | 12-29 · [831f82e](https://github.com/crazyjamy/dustgame/commit/831f82e) |
| [116](release-history-2026-12.md#public116) | 생활 수첩을 별 옆 설명으로 맞추고 부재 소식을 세 줄로 줄임 | 12-28 · [53a637e](https://github.com/crazyjamy/dustgame/commit/53a637e) |
| [115](release-history-2026-12.md#public115) | 접속 알림 문구를 “생활 수첩에 새 소식이 있어요.”로 줄임 | 12-28 · [e2bac63](https://github.com/crazyjamy/dustgame/commit/e2bac63) |
| [114](release-history-2026-12.md#public114) | 모은 별 네 탭 정리, 추억 앨범을 작은 엽서와 수집·미수집 필터로 | 12-28 · [09fb5a1](https://github.com/crazyjamy/dustgame/commit/09fb5a1) |
| [113](release-history-2026-12.md#public113) | 한 은하계에서 가로 이동, 보관한 짝 합치기, 짧은 인사와 이전 기록 보호 | 12-28 · [d729e82](https://github.com/crazyjamy/dustgame/commit/d729e82) |
| [112](release-history-2026-12.md#public112) | 작은 화면에서 토스트와 별 말풍선, 말풍선과 하단 메뉴가 겹치지 않게 함 | 12-28 · [deec319](https://github.com/crazyjamy/dustgame/commit/deec319) |
| [111](release-history-2026-12.md#public111) | 토스트를 가운데로, 토스트와 별 말풍선 폭을 글 길이에 맞춤 | 12-28 · [014634a](https://github.com/crazyjamy/dustgame/commit/014634a) |
| [110](release-history-2026-12.md#public110) | 보유 설치물 위쪽을 한 줄로, 겹치는 문구 삭제 | 12-28 · [600d205](https://github.com/crazyjamy/dustgame/commit/600d205) |
| [109](release-history-2026-12.md#public109) | 게임 파일을 못 받으면 준비를 확인한 뒤 한 번 자동 새로고침 | 12-28 · [7651e3d](https://github.com/crazyjamy/dustgame/commit/7651e3d) |
| [108](release-history-2026-12.md#public108) | 보관함 위쪽 문구를 한 줄로 | 12-28 · [5cb2182](https://github.com/crazyjamy/dustgame/commit/5cb2182) |
| [107](release-history-2026-12.md#public107) | 별 도감을 정사각형 네 칸으로, 별은 은하계에서 바로 태어나게(T-23) | 12-28 · [5640e17](https://github.com/crazyjamy/dustgame/commit/5640e17) |
| [106](release-history-2026-12.md#public106) | 게임 문구 전체 점검. 영어 화면의 한글, 영어 이야기 본문, 띄어쓰기와 이름 통일 | 12-28 · [80975cc](https://github.com/crazyjamy/dustgame/commit/80975cc3a09827f6fdcc700f4c5a4474ef085b5a) |
| [105](release-history-2026-12.md#public105) | 영어 문구 24곳 고침 | 12-28 · [ee1ad49](https://github.com/crazyjamy/dustgame/commit/ee1ad49d23306c3ca18b5b7de81878fe95ff4aa3) |
| [104](release-history-2026-12.md#public104) | 원정 보낼 별과 먼 하늘 별자리를 보고 고르기(T-22) | 12-28 · [111686e](https://github.com/crazyjamy/dustgame/commit/111686e92581d6f5649e719f6025e631b8446506) |
| [103](release-history-2026-12.md#public103) | 별명 팝업 버튼, 영어 이름표, 좁은 화면 설치물 카드 디자인 수정(QA-032·037~040) | 12-28 · [9b6551e](https://github.com/crazyjamy/dustgame/commit/9b6551ee49acb41d5e65b4827598dc20c6ab2af8) |
| [102](release-history-2026-12.md#public102) | 별마다 다른 인사, 처음 반겨 준 별 기억하기 | 12-28 · [a00de43](https://github.com/crazyjamy/dustgame/commit/a00de43d6286f44b7ecc62b8352ca4c24b6a2def) |
| [101](release-history-2026-12.md#public101) | 두 별이 자기 색으로 빛을 주고받고 표정으로 답하기 | 12-28 · [103a3ee](https://github.com/crazyjamy/dustgame/commit/103a3eea6a4ccf299730f73da2220ef4dec8aa7b) |
| [100](release-history-2026-12.md#public100) | 별 50종이 설치물 23종에서 놀기 | 12-28 · [d29c4bb](https://github.com/crazyjamy/dustgame/commit/d29c4bbcfb9edab2f5eab4ba9928dacbc8ab9157) |
| [99](release-history-2026-12.md#public99) | 별명 창에서 어울리는 이름 추천받기 | 12-28 · [450d2d5](https://github.com/crazyjamy/dustgame/commit/450d2d585fc69284e3ae756bf1f4fc457be7922f) |
| [98](release-history-2026-12.md#public98) | 겹친 별이 한마디 하고 옆으로 비켜서기 | 12-28 · [b3bf990](https://github.com/crazyjamy/dustgame/commit/b3bf99003ce67cfa8b20de93a07ff14a4e6e02b0) |
| [97](release-history-2026-12.md#public97) | 보관한 별을 이름·별명·번호로 검색하고 보던 자리로 복귀 | 12-28 · [fe23e13](https://github.com/crazyjamy/dustgame/commit/fe23e1379edc3feeefc049780657ea7c18a06dcf) |
| [96](release-history-2026-12.md#public96) | 방금 보관한 별로 이동하고 카드 배경 강조 | 12-28 · [ccadbbd](https://github.com/crazyjamy/dustgame/commit/ccadbbd7d2a772cc8a4a13f0362ae6049892cbf3) |
| [95](release-history-2026-12.md#public95) | 확대 없이 같은 공간의 별들이 함께 환영 | 12-27 · [44d0180](https://github.com/crazyjamy/dustgame/commit/44d0180a1d114e69a7380b34a88acbf347a3866f) |
| [94](release-history-2026-12.md#public94) | 가까운 친구가 은하계 안에서 새 별을 맞이하고 보관 여부를 안내 | 12-27 · [6d7beb8](https://github.com/crazyjamy/dustgame/commit/6d7beb8f961ee5bcd05b17abb2afdf46a70db5fe) |
| [93](release-history-2026-12.md#public93) | 이미 만난 별을 한 번 더 만나는 나리의 안내 | 12-26 · [897a7c4](https://github.com/crazyjamy/dustgame/commit/897a7c4) |
| [92](release-history-2026-12.md#public92) | 모아·루미·나리 몸짓 24종과 교감·보상 반응 | 12-26 · [964c233](https://github.com/crazyjamy/dustgame/commit/964c2337a6b29923e8e14574e21d2d8770ecc667) |
| [91](release-history-2026-12.md#public91) | 루미의 관측 한 줄 50종 | 12-26 · [de151e4](https://github.com/crazyjamy/dustgame/commit/de151e4) |
| [90](release-history-2026-12.md#public90) | 마지막 관측 엽서 앞면의 별별 한마디 | 12-26 · [f8baacc](https://github.com/crazyjamy/dustgame/commit/f8baacc) |
| [89](release-history-2026-12.md#public89) | 탐험 출발 안내 문구 | 12-26 · [a3323f9](https://github.com/crazyjamy/dustgame/commit/a3323f9) |
| [88](release-history-2026-12.md#public88) | 글자 굵기 650을 700으로 통일 | 12-26 · [c9ca23b](https://github.com/crazyjamy/dustgame/commit/c9ca23b) |
| [87](release-history-2026-12.md#public87) | 별자리 ‘더 보기’ 버튼과 별 도감 구역 간격 | 12-26 · [820ffaa](https://github.com/crazyjamy/dustgame/commit/820ffaa) |
| [86](release-history-2026-12.md#public86) | ‘설치물’ 용어 통일 | 12-25 · [5a01264](https://github.com/crazyjamy/dustgame/commit/5a01264) |
| [85](release-history-2026-12.md#public85) | 엽서 위치 안내와 맞춤법 | 12-25 · [1b24e60](https://github.com/crazyjamy/dustgame/commit/1b24e60) |
| [84](release-history-2026-12.md#public84) | 반짝이 장식 효과 끄기 | 12-25 · [f3062e3](https://github.com/crazyjamy/dustgame/commit/f3062e3) |
| [83](release-history-2026-12.md#public83) | 큰 행동 버튼과 보관함 카드 여백 | 12-25 · [52efc69](https://github.com/crazyjamy/dustgame/commit/52efc69) |
| [82](release-history-2026-12.md#public82) | 도안 제작 버튼을 파랑으로 | 12-25 · [a6ed7e6](https://github.com/crazyjamy/dustgame/commit/a6ed7e6) |
| [81](release-history-2026-12.md#public81) | 세 요정의 빛, 상점 모아의 인사 | 12-24 · [a3b44a6](https://github.com/crazyjamy/dustgame/commit/a3b44a6) |
| [80](release-history-2026-12.md#public80) | 모아, 루미, 나리의 표정과 움직임 | 12-24 · [fe2e15c](https://github.com/crazyjamy/dustgame/commit/fe2e15c) |
| [79](release-history-2026-12.md#public79) | 별 말풍선이 창가에 가리는 문제 | 12-24 · [6f932f6](https://github.com/crazyjamy/dustgame/commit/6f932f6) |
| [78](release-history-2026-12.md#public78) | 나리의 다음 행동과 임무 보상 | 12-23 · [2871908](https://github.com/crazyjamy/dustgame/commit/2871908) |
| [77](release-history-2026-12.md#public77) | 별 50종의 직접 교감과 보상 위치 | 12-23 · [8baac2f](https://github.com/crazyjamy/dustgame/commit/8baac2f) |
| [76](release-history-2026-12.md#public76) | 선택 창이 가리는 별 옮기기 | 12-23 · [d4bb162](https://github.com/crazyjamy/dustgame/commit/d4bb162) |
| [75](release-history-2026-12.md#public75) | 모바일 별 선택 버튼을 아이콘으로 | 12-23 · [5c1dc43](https://github.com/crazyjamy/dustgame/commit/5c1dc43) |
| [74](release-history-2026-12.md#public74) | 골드 표시 맞춤, 팝업 닫기 정렬 | 12-23 · [b645969](https://github.com/crazyjamy/dustgame/commit/b645969) |
| [73](release-history-2026-12.md#public73) | 은하계 성장 카드와 이야기 이동 | 12-23 · [2334638](https://github.com/crazyjamy/dustgame/commit/2334638) |
| [72](release-history-2026-12.md#public72) | 팝업의 뒤로가기와 닫기 통일 | 12-23 · [9c8588d](https://github.com/crazyjamy/dustgame/commit/9c8588d) |
| [71](release-history-2026-12.md#public71) | 앱 상단의 상점 탭 고정 | 12-22 · [c3976f1](https://github.com/crazyjamy/dustgame/commit/c3976f1) |
| [70](release-history-2026-12.md#public70) | 은하계 지평선과 작은 상점 | 12-22 · [09ca687](https://github.com/crazyjamy/dustgame/commit/09ca687) |
| [69](release-history-2026-12.md#public69) | 첫 화면과 정보량 정리(UX 14단계) | 12-22 · [1f6dc73](https://github.com/crazyjamy/dustgame/commit/1f6dc73) |
| [68](release-history-2026-12.md#public68) | 재화 자릿수 표시, 수첩을 닫을 때 설정 안내가 뜨는 문제 | 12-22 · [43ba8a4](https://github.com/crazyjamy/dustgame/commit/43ba8a4) |
| [67](release-history-2026-12.md#public67) | 별이 많은 공간의 직접 수령, 보관함에서 별 찾기 | 12-22 · [4959058](https://github.com/crazyjamy/dustgame/commit/4959058) |
| [66](release-history-2026-12.md#public66) | iOS 앱 토스트 위치 | 12-21 · [86e5909](https://github.com/crazyjamy/dustgame/commit/86e5909) |
| [65](release-history-2026-12.md#public65) | 루미 탭 키보드 조작, 영어 엽서 버튼 | 12-21 · [9767719](https://github.com/crazyjamy/dustgame/commit/9767719) |
| [64](release-history-2026-12.md#public64) | 목성과 성간운 3화의 화난 표정 | 12-21 · [52bd0bb](https://github.com/crazyjamy/dustgame/commit/52bd0bb) |
| [63](release-history-2026-12.md#public63) | 이야기 이름, 무료 관측 안내, 모은 별 네 탭 | 12-21 · [6630268](https://github.com/crazyjamy/dustgame/commit/6630268) |
| [62](release-history-2026-12.md#public62) | 선택한 별 이름 잘림, 창가 옆 말풍선 | 12-21 · [eb80116](https://github.com/crazyjamy/dustgame/commit/eb80116) |
| [61](release-history-2026-12.md#public61) | 작은 쉼터의 기억을 나리의 오늘 탭으로 | 12-21 · [ec3c790](https://github.com/crazyjamy/dustgame/commit/ec3c790) |
| [60](release-history-2026-12.md#public60) | 다 자란 별의 대사, 창가 말풍선 폭 | 12-21 · [fff2441](https://github.com/crazyjamy/dustgame/commit/fff2441) |

<a id="rel-mid"></a>

## 12월 18~20일

| 공개 | 바뀐 것 | 배포 |
| --- | --- | --- |
| [59](release-history-2026-12.md#public59) | 태양풍 감지기의 처음 자리 | 12-20 · [114ae1a](https://github.com/crazyjamy/dustgame/commit/114ae1a) |
| [58](release-history-2026-12.md#public58) | iOS 탭 바 높이, 노트북 화면 아래 여백 | 12-20 · [8e87fe2](https://github.com/crazyjamy/dustgame/commit/8e87fe2) |
| [57](release-history-2026-12.md#public57) | 영어 강조 옆 띄어쓰기 | 12-20 · [bcb643e](https://github.com/crazyjamy/dustgame/commit/bcb643e) |
| [56](release-history-2026-12.md#public56) | 도감 단서 줄바꿈, 주 버튼 48px | 12-20 · [a17fe84](https://github.com/crazyjamy/dustgame/commit/a17fe84) |
| [55](release-history-2026-12.md#public55) | 영어 말풍선, 보관함 탭, 골드 안내 | 12-20 · [c9c0cf7](https://github.com/crazyjamy/dustgame/commit/c9c0cf7) |
| [54](release-history-2026-12.md#weight54) | 글자 굵기 여섯 단계 | 12-18 · [810dd63](https://github.com/crazyjamy/dustgame/commit/810dd63) |
| [53](release-history-2026-12.md#notice53) | Lv.6 첫 안내 가림 | 12-18 · [7298f15](https://github.com/crazyjamy/dustgame/commit/7298f15) |
| [52](release-history-2026-12.md#weight52) | 공통 카드와 글자 굵기 | 12-18 · [ec99222](https://github.com/crazyjamy/dustgame/commit/ec99222) |
| [51](release-history-2026-12.md#line51) | 줄 높이 통일 | 12-18 · [09a0429](https://github.com/crazyjamy/dustgame/commit/09a0429) |
| [50](release-history-2026-12.md#bond50) | 별 50종 일상 교감과 친구 대화 | 12-18 · [d49ce56](https://github.com/crazyjamy/dustgame/commit/d49ce56) |
| [49](release-history-2026-12.md#economy1010) | 선물과 장식 제작 고르기 | 12-18 · [7fb3172](https://github.com/crazyjamy/dustgame/commit/7fb3172) |
| [48](release-history-2026-12.md#public48) | 모아 첫 수령, 관측 할인, 먼 하늘 원정 보상 | 12-18 · [ad51fff](https://github.com/crazyjamy/dustgame/commit/ad51fff) |
| [47](release-history-2026-12.md#growth98) | 보관한 두 별로 첫 이야기 열기 | 12-18 · [da06a96](https://github.com/crazyjamy/dustgame/commit/da06a96) |
| [46](log-2026-12-11.md#sky-goal-public46) | 별자리 첫 목표, 귀환 결과로 돌아가기 | 12-18 · [31789a7](https://github.com/crazyjamy/dustgame/commit/31789a7) |

<a id="rel-early"></a>

## 12월 12~17일

상세 기록은 당시의 변경 기록에 있다.

| 공개 | 바뀐 것 | 배포 |
| --- | --- | --- |
| [45](log-2026-12-11.md#theme-members-en-public45) | 영어 테마 수집의 칸 배치 | 12-17 · [3285095](https://github.com/crazyjamy/dustgame/commit/3285095) |
| [44](log-2026-12-11.md#theme-next-public44) | 테마 수집의 영어 줄바꿈 | 12-17 · [e259e8c](https://github.com/crazyjamy/dustgame/commit/e259e8c) |
| [43](log-2026-12-11.md#seoul-expedition-public43) | 서울에서 보이는 별자리 지정 원정 | 12-17 · [9666570](https://github.com/crazyjamy/dustgame/commit/9666570) |
| [42](log-2026-12-11.md#album-studio-public42) | 별빛 공방 입구, 추억 앨범, 조합 수첩 | 12-17 · [fedeee0](https://github.com/crazyjamy/dustgame/commit/fedeee0) |
| [41](log-2026-12-11.md#story-target-public41) | 이야기 이동 버튼의 누름 범위 | 12-17 · [af7247f](https://github.com/crazyjamy/dustgame/commit/af7247f) |
| [40](log-2026-12-11.md#sky-public40) | 별자리 수집 목록 간격 | 12-17 · [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2d) |
| [39](log-2026-12-11.md#nari-expansion-receipt-public39) | 은하계 확장 완료 문구 정렬 | 12-17 · [63ca3d8](https://github.com/crazyjamy/dustgame/commit/63ca3d8) |
| [38](log-2026-12-11.md#bond-public38) | 교감 7단계, 오래 켜 둘 때의 안정성 | 12-16 · [1b7317e](https://github.com/crazyjamy/dustgame/commit/1b7317e) |
| [37](log-2026-12-11.md#bond-public37) | 교감 6단계, 별이 많은 방의 그림자 | 12-16 · [6c51d30](https://github.com/crazyjamy/dustgame/commit/6c51d30) |
| [36](log-2026-12-11.md#bond-public36) | 별 50종 교감 1~5단계 | 12-16 · [66c0794](https://github.com/crazyjamy/dustgame/commit/66c0794) |
| [35](log-2026-12-11.md#mobile-75-78-public) | 추억 앨범 복귀와 나리 성장 이야기 이동 | 12-16 · [210be98](https://github.com/crazyjamy/dustgame/commit/210be98) |
| [34](log-2026-12-11.md#mobile-74-public) | 나리 설치물 조건 목록의 스크롤과 복귀 | 12-16 · [d7064c9](https://github.com/crazyjamy/dustgame/commit/d7064c9) |
| [33](log-2026-12-11.md#mobile-73-public) | 후일담의 겹치는 목록 버튼 제거 | 12-16 · [fa440ca](https://github.com/crazyjamy/dustgame/commit/fa440ca) |
| [32](log-2026-12-11.md#public-stage5) | 설치물 강화와 장식, 은하계 성장 이야기 100편 | 12-15 · [fbba7c1](https://github.com/crazyjamy/dustgame/commit/fbba7c1) |
| [31](log-2026-12-11.md#reading-public31) | 추억 카드, 이야기 가독성, 선물과 보관 상세 | 12-15 · [18a3cc4](https://github.com/crazyjamy/dustgame/commit/18a3cc4) |
| [30](log-2026-12-11.md#journal-public30) | 예전 저장에 남은 겹친 일상도 한 번만 표시 | 12-15 · [0009bd2](https://github.com/crazyjamy/dustgame/commit/0009bd2) |
| [29](log-2026-12-11.md#journal-public30) | 생활 수첩에서 겹치는 일상을 한 번만 표시 | 12-15 · [743480a](https://github.com/crazyjamy/dustgame/commit/743480a) |
| [28](log-2026-12-11.md#2026-12-15--4-24-3-선호-선물-ux-공개-배포) | 별이 좋아하는 선물 재료 표시 | 12-15 · [13559fd](https://github.com/crazyjamy/dustgame/commit/13559fd) |
| [27](log-2026-12-11.md#units-public27) | 별 카드의 영어 마릿수 | 12-15 · [fbe62ad](https://github.com/crazyjamy/dustgame/commit/fbe62ad) |
| [26](log-2026-12-11.md#home-public26) | 은하계 홈 위쪽 버튼과 설치물 누름 범위 | 12-15 · [691fd4d](https://github.com/crazyjamy/dustgame/commit/691fd4d) |
| [25](log-2026-12-11.md#catalog-public25) | 별 도감 윗부분과 조합 수첩 | 12-15 · [5b63e50](https://github.com/crazyjamy/dustgame/commit/5b63e50) |
| [24](log-2026-12-11.md#journal-public24) | 복귀 때의 생활 수첩 | 12-15 · [10c1af8](https://github.com/crazyjamy/dustgame/commit/10c1af8) |
| [23](log-2026-12-11.md#scope-public23) | 명조 서체를 이야기와 엽서 본문에만 사용 | 12-15 · [54ade12](https://github.com/crazyjamy/dustgame/commit/54ade12) |
| [22](log-2026-12-11.md#startup-public22) | 로딩 화면과 재시도 버튼 | 12-15 · [e930603](https://github.com/crazyjamy/dustgame/commit/e930603) |
| [21](log-2026-12-11.md#public-fonts21) | 이야기용 한영 서체 | 12-15 · [1d82504](https://github.com/crazyjamy/dustgame/commit/1d82504) |
| [20](log-2026-12-11.md#webboot20) | 웹 첫 접속 속도, 늦어질 때 다시 시도 | 12-15 · [18e15ca](https://github.com/crazyjamy/dustgame/commit/18e15ca) |
| [19](log-2026-12-11.md#public-story19) | 이야기 읽기 버튼과 목록 간격 | 12-15 · [26d38f2](https://github.com/crazyjamy/dustgame/commit/26d38f2) |
| [18](log-2026-12-11.md#2026-12-15--3-5-보관-중인-별의-성장-안내-공개-배포) | 보관 중인 별도 성장 목표로 안내 | 12-15 · [21d1a05](https://github.com/crazyjamy/dustgame/commit/21d1a05) |
| [17](log-2026-12-11.md#2026-12-15--3-2-성장-목표-공개-배포) | 별을 모두 발견한 뒤의 성장 목표 | 12-15 · [410dbb3](https://github.com/crazyjamy/dustgame/commit/410dbb3) |
| [16](log-2026-12-11.md#2026-12-15--2-62-7-공개-배포) | 발견을 마친 뒤 재료를 쓸 곳 안내 | 12-15 · [8b794b0](https://github.com/crazyjamy/dustgame/commit/8b794b0) |
| [15](log-2026-12-11.md#expedition-discoveries-public-25) | 목적지별 발견 임무와 도안 단서 | 12-15 · [dd2dc04](https://github.com/crazyjamy/dustgame/commit/dd2dc04) |
| [14](log-2026-12-11.md#expedition-departure-public-22) | 지정 탐험 출발 전 시간과 보상 표시 | 12-14 · [585f255](https://github.com/crazyjamy/dustgame/commit/585f255) |
| [13](log-2026-12-11.md#expedition-return-public-20261214) | 탐험 귀환과 모은 별 연결 | 12-14 · [91f09a2](https://github.com/crazyjamy/dustgame/commit/91f09a2) |
| [12](log-2026-12-11.md#2026-12-13--보조-버튼-고정-면과-레이블-호버-공개판) | 보조 버튼 배경 고정 | 12-13 · [4f1b0dc](https://github.com/crazyjamy/dustgame/commit/4f1b0dc) |
| [11](log-2026-12-11.md#2026-12-13--모아-영입-후-상점-비노출-공개-배포) | 모아를 데려온 뒤 상점의 초대 카드 숨김 | 12-13 · [9f6af66](https://github.com/crazyjamy/dustgame/commit/9f6af66) |
| [10](log-2026-12-11.md#2026-12-13--나리-별-단서와-배웅-번호-친구-이야기-카드-공개-배포) | 나리의 별 단서, 배웅 번호, 친구 이야기 카드 | 12-13 · [231f6b8](https://github.com/crazyjamy/dustgame/commit/231f6b8) |
| [9](log-2026-12-11.md#growth-map-focus-public-20261213) | 성장 지도를 다음 목표 중심으로 정리 | 12-13 · [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe526) |
| [8](log-2026-12-11.md#farewell-memories-public-20261213) | 함께한 별의 추억과 성장 완료 별 상세 | 12-13 · [f2a0953](https://github.com/crazyjamy/dustgame/commit/f2a0953) |
| [7](log-2026-12-11.md#shared-card-scale-public-20261213) | 이야기와 카드의 눌림 크기 통일 | 12-13 · [b10d808](https://github.com/crazyjamy/dustgame/commit/b10d808) |
| [6](log-2026-12-11.md#shared-card-feedback-public-20261213) | 공통 카드의 누름 반응 | 12-13 · [4922dc6](https://github.com/crazyjamy/dustgame/commit/4922dc6) |
| [5](log-2026-12-11.md#story-touch-public-20261213) | 모바일 이야기 목록의 눌림과 스크롤 수정 | 12-13 · [902b9f6](https://github.com/crazyjamy/dustgame/commit/902b9f6) |
| [4](log-2026-12-11.md#story-hover-public-20261213) | 이야기 목록을 누를 때의 반응 통일 | 12-13 · [5f44247](https://github.com/crazyjamy/dustgame/commit/5f44247) |
| [3](log-2026-12-11.md#map-reading-public-20261212) | 성장 지도 윗부분 읽기 순서, 별빛 임무로 가는 길 | 12-12 · [4b4c018](https://github.com/crazyjamy/dustgame/commit/4b4c018) |
| [2](log-2026-12-11.md#map-layout-public-20261212) | 은하계 성장 지도 배치 정리 | 12-12 · [cc21d56](https://github.com/crazyjamy/dustgame/commit/cc21d56) |
| [1](log-2026-12-11.md#public-integrated-20261212) | 5-12 통합 공개. 공간 나누기와 꾸미기, 손님, 추억 앨범, 저장 보호 | 12-12 · [2c63413](https://github.com/crazyjamy/dustgame/commit/2c63413) |

<a id="rel-before"></a>

## 공개 번호를 쓰기 전

| 기간 | 기록 |
| --- | --- |
| 12월 4~12일 | [12-11부터의 변경 기록](log-2026-12-11.md) · [12-10까지의 변경 기록](log-2026-12-01.md) |
| 11월 25~27일 | [랜덤 탐험, 제작 도안, 배경](release-history-2026-11.md) |
| 11월 24일까지 | [v1.13.28~81과 옛 사이트 배포 1~90번](release-history-2026-11.md) |

<a id="rel-write"></a>

## 새 배포를 적는 방법

1. 위 목록 맨 위에 한 줄을 더한다. 바뀐 것은 플레이어가 알아볼 말로 짧게 쓴다.
2. [이번 달 배포 기록](release-history-2026-12.md)의 첫 묶음 맨 위에 `<a id="public번호"></a>`와 `### YYYY-MM-DD · 공개 번호 · 제목`을 넣는다. 승인, 옮긴 커밋, 배포 커밋, Pages 결과, 빌드, 테스트판 병합을 적는다.
3. [현행 기준](save-release.md#current-preview)과 저장소 첫 화면의 공개 번호를 바꾼다.
4. 달이 바뀌면 `release-history-YYYY-MM.md`를 새로 만든다.

상세 기록에 있는 공개 번호가 이 목록에 없거나, 3번의 현행 기준·저장소 첫 화면·[위키 목차](index.md)가 최신 공개 번호와 다르면 위키 빌드가 실패한다. [QA](qa.md) 상단의 공개 번호는 이 목록에서 자동으로 가져온다.
