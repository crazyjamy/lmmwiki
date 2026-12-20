---
분류: 운영과 기록
순서: 4
메뉴: 변경 기록
---

# 변경 기록

위키의 자료 추가와 문서 변경 기록이다. 새 기록은 이 문서 맨 위에 추가한다. 이 문서에는 현재 열흘 기간(1~10일, 11~20일, 21일~말일)의 기록을 두고, 지난 기간은 기간별 보관 문서로 옮긴다.

**기간별 기록**

- 2026-12-11부터: 이 문서
- [2026-12-01~12-10](log-2026-12-01.md)
- [2026년 11월](log-2026-11.md)

이 기록의 날짜는 위키에 자료를 반영한 날짜입니다. 원본 자료의 작성·배포 날짜를 뜻하지 않습니다.
GitHub 업로드의 완료 여부는 실제 원격 커밋과 실행 결과 보고를 기준으로 판단합니다.

<a id="roadmap-parent-rows-20261220"></a>

## 2026-12-20 · 주간 UX 로드맵 3·4단계 상위 행 갱신

프로젝트 담당자 요청. [주간 UX 로드맵](ux-roadmap.md#stages-1-7)의 3단계(‘제안’)와 4단계(‘점검 진행’) 상위 행이 하위 행보다 늦게 갱신돼 있어 하위 행 기준으로 바꿨다. 3단계는 3-2·3-5 공개 반영, 4단계는 4-2·4-3·4-5 공개 배포이며 둘 다 실기기 검증이 남았다. 3-3·3-4·4-4는 게임 변경 없는 검증이다. 이전 표기는 표에 함께 남겼다. 하위 행은 바꾸지 않았다.

<a id="wiki-images-20261220"></a>

## 2026-12-20 · 웹 위키 그림 표시 정리

[원화와 아이콘](design/art-icons.md)에서 요정 비교·컨셉 그림이 원본 크기(960·1300px)로 표시돼 본문 폭을 넘고 오른쪽 목차를 덮었다. 본문 그림이 본문 폭을 넘지 않도록 했다. `wiki/design/assets`의 그림 7개(원화와 아이콘 5개, [화면별 기준](design/screens.md) 2개)는 GitHub 파일 화면 주소로 연결돼 웹 위키에서 깨져 보였다. 빌드가 이 그림을 웹 위키 폴더에 복사해 바로 표시한다. 문서 내용은 바꾸지 않았다.

<a id="art-icons-structure-20261220"></a>

## 2026-12-20 · 원화와 아이콘 문서 구조 정리

프로젝트 담당자 요청. [원화와 아이콘](design/art-icons.md)을 정보 블록 → [현재 기준](design/art-icons.md#current-preview) → 리소스 재사용 기준·별 원화·요정과 수령용 골드·가구·설치물·재료·UI 아이콘·이용 조건과 고지 순서로 정리했다. 묶음 안은 날짜 역순이고 날짜 없는 절은 뒤에 둔다. 모아 절 아래에 들어가 있던 ‘수령용 골드 크기 조정’을 같은 묶음의 독립 절로 옮겼다. 공개 여부는 변경 기록과 공개 커밋 611d007의 파일로 대조했다. 각 절의 원문과 상태 표기는 바꾸지 않았다.

<a id="qa-merge-20261220"></a>

## 2026-12-20 · QA 문서 구조 정리

프로젝트 담당자 요청. [QA 및 정합성 관리](qa.md)를 진행 목록 → QA-002 점검표 → 해결 이력 → 기록 기준 순서로 재배치했다. ‘QA 해결 이력’ 문서의 월별 기록과 기록 기준을 [QA 문서의 해결 이력](qa.md#qa-months)으로 합치고 메뉴 항목을 하나로 줄였다. 옛 주소는 새 위치로 넘어간다. 월별 문서를 열면 사이드바에 QA 메뉴가 현재 위치로 표시된다. 문구와 상태 표기는 바꾸지 않았다.

<a id="qa-i18n57-20261220"></a>

## 2026-12-20 · 공개 57과 영어 번역 QA 종료

프로젝트 담당자 요청. 영어 강조 옆 공백 수정을 [공개 57](release-history.md#public57)로 배포했다. 공개 57·58 실서버에서 재검증한 [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20)·[QA-011](qa-2026-12.md#closed-qa-011-2026-12-20)을 해결로 옮겼다. 13단계 UX 검수 D(영어 DEV 도구 막대의 장면 이름 섞임)는 QA 번호 없이 테스트판 [432d723](https://github.com/crazyjamy/dustgame/commit/432d723)에서 장면 선택 창과 같은 영어 이름을 쓰도록 고쳤다. DEV 장면은 테스트판 전용이라 공개 배포 대상이 아니다. [검증 근거](sources.md#qa-public57-1220)

<a id="mature-base-voice-20261220"></a>

## 2026-12-20 · 성숙한 별 기본 성장 날 대사 (테스트판)

프로젝트 담당자 결정. 테스트판 [bb24200](https://github.com/crazyjamy/dustgame/commit/bb24200931f060b6443c8bf1cda2e9ab7d052e0f)에서 선택한 Lv.5 이상 별이 기본 성장 날에도 성장 원본 대사를 하도록 바꿨다. [기획](dust-growth.md#mature-base-voice)

- `npm test` 1112/1112(실패·건너뜀 0), Design checks 성공, Vercel success
- 기본 성장 날(12-20, UID 1)에 혼자 있는 Lv.5·6 별을 문구가 긴 5종(라벤더·무지개·버섯·불꽃·물결), 한영 6개 화면 크기로 측정했다. 말풍선이 수정 전 0/60에서 수정 후 60/60으로 나왔다. 로컬과 배포 화면의 결과가 같다.
- 말풍선은 모두 방 안에 있고 새 별 만나기·탭 바와 겹치지 않는다. Design checks의 320 말풍선·새 별 만나기 검사를 기본 성장 날로 고정해도 10/10 통과했다.
- 기존 현상: 모바일에서 말풍선이 ‘별빛 창가’ 이름표 일부를 가린다. 수정 후 기본 성장 날 29/60이고, 수정 전 일상 날(12-21)에도 21/60이었다. 말풍선은 누름을 통과시켜(`pointer-events: none`) 별빛 창가는 모든 크기에서 눌린다. 기본 성장 날 대사가 일부 더 길어 390 한국어에서도 생긴다. [320 라벤더](../raw/2026-12-20-mature-voice/preview-bb24200-ko-320-lavender.jpg) · [1280 버섯](../raw/2026-12-20-mature-voice/preview-bb24200-en-1280-mushroom.jpg)

<a id="design-checks-20261220"></a>

## 2026-12-20 · Design checks 320 말풍선 실패 원인과 조치

테스트판 GitHub Design checks가 320 단계 `.selected .life-bubble` 대기에서 실패했다. 선택한 Lv.5 이상 별은 (한국 날짜 + UID) % 4가 0인 날 일부러 말하지 않는다(`daily-bond` baseline). 검사가 실제 날짜를 써서 나흘에 하루 실패했고, 12-20이 그날이었다. 게임 동작은 바꾸지 않았다. 검사 스크립트만 [8110d9e](https://github.com/crazyjamy/dustgame/commit/8110d9e)에서 말하는 날(phase 1)로 시계를 고정했다. 오늘과 +1~3일로 시계를 옮겨 10/10 통과했고, npm test 1110/1110, [Design checks 성공](https://github.com/crazyjamy/dustgame/actions/runs/50615304997).

<a id="qa014-close-20261220"></a>

## 2026-12-20 · QA-014 종료

프로젝트 담당자 요청으로 QA-014를 종료했다. 태양풍 감지기는 공개 59 실서버까지 320~430에서 모두 눌리는 것을 확인했다. 실기기 터치는 Claude가 확인하지 않았다. [해결 기록](qa-2026-12.md#closed-qa-014-2026-12-20)

<a id="qa013-close-20261220"></a>

## 2026-12-20 · QA-013 종료, QA-014 실서버 확인

공개 59 실서버에 마지막 관측 직전 상태와 손님 장면 상태의 저장을 넣어 확인했다. ‘마지막 관측 완료하기’가 320·390·1280에서 48px여서 [QA-013을 종료](qa-2026-12.md#closed-qa-013-2026-12-20)했다. 태양풍 감지기는 320~430에서 모두 눌렸다. QA-014는 실기기 터치 확인만 남았다. [기록](qa-2026-12.md#closed-qa-014-2026-12-20)

<a id="public59-20261220"></a>

## 2026-12-20 · 공개 59 · 태양풍 감지기 기본 자리 이동

프로젝트 담당자 승인. QA-014 수정(테스트판 efd0a9c)을 공개 59에 반영했다. [배포 이력](release-history.md#public59) · [검증](sources.md#public59)

<a id="qa014-preview-20261220"></a>

## 2026-12-20 · QA-014 테스트판 수정

프로젝트 담당자 결정. 태양풍 감지기 기본 자리를 테스트판 [efd0a9c](https://github.com/crazyjamy/dustgame/commit/efd0a9cd89c38cc6d6763dee49e1c4cae653a601)에서 새 별 만나기 위 하늘(44, −24)로 옮겼다. 320·375에서 설치물 중앙이 새 별 만나기에 가리던 문제가 사라졌다. npm test 1108/1108, Vercel success. 공개판은 바꾸지 않았다. [기록](qa-2026-12.md#closed-qa-014-2026-12-20)

<a id="public58-20261220"></a>

## 2026-12-20 · 공개 58 · iOS 탭 바와 노트북 하단 여백

프로젝트 담당자 승인. 12-18 로컬에만 있던 탭 바·노트북 여백 변경을 테스트판 원본 083e7e6 기준으로 공개 58에 반영했다. [배포 이력](release-history.md#public58)과 [저장과 배포 현행 기준](save-release.md#current-preview)을 갱신했다. [검증](sources.md#public58)

<a id="qa014-recheck-20261220"></a>

## 2026-12-20 · QA-014 재측정과 재분류

프로젝트 담당자 요청으로 QA-014를 수정하려고 재측정했다. 설치물 너비 39px는 기존 투명 누름 영역(44px)을 반영하지 않은 측정 오탐이었다. 320·375 화면에서 ‘새 별 만나기’가 태양풍 감지기 중앙을 덮는 겹침은 남아 있어 [결정 필요](qa-2026-12.md#closed-qa-014-2026-12-20)로 바꿨다. 게임 코드 변경 없음.

<a id="public56-20261220"></a>

## 2026-12-20 · 공개 56 · QA-012 해결, QA-013 공개 반영

프로젝트 담당자 승인. 테스트판의 QA-012·QA-013 수정을 [공개 56](https://github.com/crazyjamy/dustgame/commit/a17fe84)으로 배포했다([배포 이력](release-history.md#public56)). 실서버 검증 후 [QA-012를 종료](qa-2026-12.md#closed-qa-012-2026-12-20)했다. QA-013은 ‘마지막 관측 완료하기’ 공개 화면 확인이 남아 [진행 목록](qa-2026-12.md#closed-qa-013-2026-12-20)에 두었다. [저장과 배포 현행 기준](save-release.md#current-preview)을 공개 56으로 갱신했다. [검증 근거](sources.md#public56)

<a id="qa013-preview-20261220"></a>

## 2026-12-20 · QA-013 테스트판 수정

프로젝트 담당자 요청. ‘보관함에서 꺼내기 →’와 ‘마지막 관측 완료하기’ 주 버튼을 테스트판 [1b8ab7a](https://github.com/crazyjamy/dustgame/commit/1b8ab7a39ee3fc7ff08b4e90839d33080f10547d)에서 48px로 고쳤다. npm test 1106/1106 통과, Vercel success. 로컬 Chrome 540화면에서 두 버튼이 44px 미만 목록에서 빠진 것을 확인했고, 배포 화면은 인증 보호로 미확인이다. 공개판은 바꾸지 않았다. [기록](qa-2026-12.md#closed-qa-013-2026-12-20)

<a id="qa-i18n-20261220"></a>

## 2026-12-20 · 영어 번역 QA 수정과 공개 55

프로젝트 담당자 요청. 영어 화면의 한국어 섞임을 테스트판 [811ac89](https://github.com/crazyjamy/dustgame/commit/811ac89)·[28334b1](https://github.com/crazyjamy/dustgame/commit/28334b1)에서 고쳐 [공개 55](release-history.md#public55)로 배포했다. [QA-010](qa-2026-12.md#closed-qa-010-2026-12-20)은 공개판 6개 화면 크기 재검증 후 해결로 옮겼다. [QA-011](qa-2026-12.md#closed-qa-011-2026-12-20)은 일반 플레이 첫 인사 확인이 남았다. [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20)의 강조 뒤 공백은 테스트판 [5008630](https://github.com/crazyjamy/dustgame/commit/5008630)에서만 고쳐 공개 대기다. [검증 근거](sources.md#qa-public55-1220)

<a id="qa012-preview-20261220"></a>

## 2026-12-20 · QA-012 테스트판 수정

프로젝트 담당자 요청. 도감 미발견 카드 단서의 한국어 어절 중간 줄바꿈을 테스트판 [2a1296d](https://github.com/crazyjamy/dustgame/commit/2a1296d8814585a4739c5fe1fa45f324d8cecbbf)에서 고쳤다. npm test 1105/1105 통과, Vercel success. 로컬 Chrome에서 한영 6개 화면 크기의 단어 분리 0건을 확인했고, 배포 화면은 인증 보호로 미확인이다. 공개판은 바꾸지 않았다. [기록](qa-2026-12.md#closed-qa-012-2026-12-20)

<a id="qa-design-20261220"></a>

## 2026-12-20 · 디자인 검사 결과 QA 등록

프로젝트 담당자 요청. 12-19 디자인·공통 컴포넌트 검사에서 고칠 문제 5건을 [QA-010~014](qa.md#issues)로 등록하고 [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20)에 성장 안내 재현을 추가했다. [검사 근거](sources.md#qa-design-1219). 게임 코드 변경 없음.

## 2026-12-19 · 공개 54 골드 수령과 영어 안내 검사

[QA-002-1](qa.md#qa002-1)에 수령 후 저장 결과를, [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20)에 영어 여섯 화면 크기에서 재현한 결과를 추가했다. [검사 근거](sources.md#qa-play-1219)

<a id="roadmap-structure-20261219"></a>

## 2026-12-19 · 주간 UX 로드맵 문서 구조 정리

프로젝트 담당자 요청. [주간 UX 로드맵](ux-roadmap.md)을 정보 블록 → [현재 상태](ux-roadmap.md#current-preview)(1~7단계 표, 8~13단계 후속 로드맵과 8단계 세부 표) → [운영 원칙](ux-roadmap.md#operating-rules)(갱신 방법, 검증·운영 원칙) → [단계별 결과 기록](ux-roadmap.md#stage-results)(24개, 최근 단계가 위) 순서로 정리했다. 현재 상태 머리에 상위 행이 하위 행보다 늦게 갱신됐을 수 있다는 안내를 붙였다. 표와 본문 문구, 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="galaxy-stories-structure-20261219"></a>

## 2026-12-19 · 은하계 성장 이야기 문서 구조 정리와 공개 원고 대조

프로젝트 담당자 요청. [은하계 성장 이야기](galaxy-stories.md)를 정보 블록 → [현재 기준 · 공개 54](galaxy-stories.md#current-preview) → 변경 이력 → 원고 보존본(기존 11편, 신규 초안, 21편 보완본) 순서로 정리했다. 기존 ‘현행 공개 정책 · 2026-12-15’는 ‘공개 32 · 성장 이야기 100편 정책’으로 바꿔 변경 이력에 두었다(`growth-55` 앵커 유지).

공개 32(fbba7c1)와 공개 54(810dd63)의 `web/galaxy-stories.mjs`를 받아 이 문서의 원고와 문장 단위로 대조했다. 두 파일은 같고, 추가 89편은 보완본 21편과 나머지 초안 68편으로 이뤄져 있다. 보완본으로 바뀐 21편의 초안 문장은 들어 있지 않다. 원고 본문과 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="qa002-gold"></a>

## 2026-12-19 · QA-002-1 골드 생산과 수령

[QA-002 세부 점검표](qa.md#qa002)를 추가하고 [영어 안내 오류](qa-2026-12.md#closed-qa-008-2026-12-20)를 등록했다. 공개 54에 맞춰 [개요](overview.md)와 [재화 문서](currency-adventure.md#gold-qa002)의 골드 생산 재개와 모아 혜택 안내를 정정했다. [검사 근거](sources.md#qa002-gold) · [QA-009 해결](qa-2026-12.md#closed-qa-009-2026-12-19)

<a id="monthly-structure-20261219"></a>

## 2026-12-19 · 별자리 월간 이야기 문서 구조 정리

프로젝트 담당자 요청. [별자리 월간 이야기](monthly-constellations.md)를 정보 블록 → [현재 기준 · 공개 54](monthly-constellations.md#current-preview) → 변경 이력(날짜 역순, 12개) → 이전 월간 편성 기록(3개) → 별자리 찾기와 88종 원고 순서로 정리했다. 정보 블록은 ‘탐험 귀환 시 이야기 진입’ 절 안에서 맨 위로 옮겼다. 제목에 날짜가 없는 절은 앵커 이름과 본문 첫 줄의 날짜로 배치했다. 제목이 테스트판인 12-09 달력 흐름·수집 기록 분리는 같은 날 공개 배포 기록에 포함돼 그 기록에 앵커(`calendar-public-20261209`)를 붙여 연결했다. 88종 원고와 본문 문구, 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="widget-hold-20261218"></a>

## 2026-12-18 · 위젯 보류와 날짜 미정 기록 표시

프로젝트 담당자 결정. 위젯 확인과 정리를 현재 공개 기능 전체 점검 뒤로 보류하고 [확인할 사항](open-questions.md#widget-20261218)에 남겼다. 이 문서의 [탐험 UX 2-3 테스트판 기록](#expedition-discoveries-23)은 제목에 날짜가 없고 담당자도 날짜를 확인하지 못해 제목 앞에 ‘날짜 미정’을 붙였다. 본문은 바꾸지 않았다. 변경 기록 기간 교체(12-11~20 보관)는 12-21 이후에 한다. 게임 코드 변경 없음.

<a id="save-motion-structure-20261218"></a>

## 2026-12-18 · 저장과 배포, 모션과 접근성 문서 구조 정리

프로젝트 담당자 요청. [저장과 배포](save-release.md)는 문서 중간의 정보 블록을 맨 위로 올리고, 기존 [현행 기준](save-release.md#current-preview) 아래에 계속 적용하는 절 5개를 [운영 기준](save-release.md#operating-rules)으로 모았다. 날짜가 있는 절 53개는 변경 이력(날짜 역순), 이전 요약과 v1.4.1 자료 4개는 이전 기록으로 옮겼다. [모션과 접근성](design/motion.md)은 절 27개를 묶음 5개(모션 토큰·등장·동작 줄이기, 별 교감과 감정, 누름과 카드 상태, 스크롤·탭·전환, 개별 연출)로 모으고 맨 위에 [현재 기준 표](design/motion.md#current-preview)를 두었다. 스크롤 묶음은 12-09 공개 동기화와 5-12 통합 공개 기록을 직접 연결했다. 마지막 관측 엽서 연출과 팝업 등장 354·355의 공개 여부는 미확인으로 표시했다. 앵커가 없던 절에는 앵커를 추가했다. 본문 문구와 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="qa001"></a>

## 2026-12-18 · QA-001 모아 영입가 안내 정정

[재화와 모험](currency-adventure.md#moa-price)·[게임 개요](overview.md)·[나리](nari-missions.md)에서 공개판과 테스트판의 영입가를 반짝이 80개로 안내한다. 통합 공개 전 가격과 비교 자료를 보존했다. [검증 근거](sources.md#qa001) · [QA-001 해결 기록](qa-2026-12.md#closed-qa-001-2026-12-18)

<a id="qa-history-20261218"></a>

## 2026-12-18 · QA 월별 해결 이력

[QA 진행 목록](qa.md#issues)과 [월별 해결 이력](qa.md#qa-months)을 분리했다. 웹 위키는 월별 기록에서 최근 5건을 표시한다. 기존 7건은 진행 목록에 유지했다. [근거](sources.md#qa-history-20261218)

<a id="room-structure-20261218"></a>

## 2026-12-18 · 방과 가구 문서 구조 정리

프로젝트 담당자 요청. [방과 가구](room-furniture.md)를 정보 블록 → [현재 기준 · 공개 54](room-furniture.md#current-preview) → 변경 이력(날짜 역순, 41개) → 이전 기준과 초기 기록(5개) 순서로 정리했다. 제목에 날짜가 없는 절은 목차 기록(10-8·10-9)과 본문 첫 줄 날짜로 배치했다. 기존 ‘현행 성장·공간·가구 기준 · 2026-12-12’는 ‘이전 성장·공간·가구 기준’(`room-baseline-20261212`)으로 바꿨다. 이 절에 ‘테스트’로 적힌 공간·장기 콘텐츠가 12-12 통합 공개에 들어갔다는 점과, 10-8 일부 항목의 공개 49 포함 여부가 미확인이라는 점을 현재 기준에 적었다. 본문 문구와 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="log-split-20261218"></a>

## 2026-12-18 · 변경 기록 기간별 분리

프로젝트 담당자 요청. 530KB가 넘던 이 문서를 기간별로 나눴다. 11월 기록 108건은 [2026년 11월](log-2026-11.md), 12월 1~10일 기록 217건은 [12월 1~10일](log-2026-12-01.md)로 옮기고, 12월 11일부터의 기록은 이 문서에 남겼다. 기록 내용과 상태 표기는 바꾸지 않았다. 다른 문서와 보관 문서 안의 `log.md#…` 링크는 옮긴 문서로 고쳤다. 이후 기간 교체 규칙은 [위키 관리 규칙](../AGENTS.md#문서-구조와-웹-위키)에 추가했다. 게임 코드 변경 없음.

<a id="components-structure-20261218"></a>

## 2026-12-18 · 컴포넌트와 패턴 문서 구조 정리

프로젝트 담당자 요청. [컴포넌트와 패턴](design/components.md)의 절 68개를 묶음 9개(자동 검사, 상태와 재사용, 버튼, 카드·그룹 행·보상 칩, 이야기 목록과 읽기, 탐험 출발과 귀환, 팝업·설정·첫 안내, 기록 목록·아코디언·날짜별 별자리, 성장 지도·이동·PC)로 모으고 묶음 안에서는 날짜 역순으로 정렬했다. 맨 위에 정보 블록과 묶음별 [현재 기준 표](design/components.md#current-preview)를 두었다. 제목이 테스트판이지만 같은 날 공개된 12-09 기록 묶음과 12-14 이야기 읽기는 공개 기록을 직접 연결했다. 앵커가 없던 절에는 앵커를 추가했다. 본문 문구와 상태 표기는 바꾸지 않았다.

정리 중 12-09 누락 UI 공개 동기화 기록에서 zZ 아이콘 공개를 확인해 [원화와 아이콘의 점검 안내](design/art-icons.md#review-20261218)에 남긴 ‘공개 여부 미확인’을 고쳤다. 게임 코드 변경 없음.

<a id="screens-structure-20261218"></a>

## 2026-12-18 · 화면별 기준 문서 구조 정리

프로젝트 담당자 요청. [화면별 기준](design/screens.md)의 절 87개를 화면 묶음 10개(은하계 홈, 별 상세, 모은 별·도감·추억 앨범, 나리, 루미, 별자리, 성장 지도와 공간, 상점·공방·설치물·선물, 앱 위젯, 공통)로 모으고, 묶음 안에서는 날짜 역순으로 정렬했다. 맨 위에 정보 블록과 묶음별 [현재 기준 표](design/screens.md#current-preview)를 두었다. 상점 묶음은 제목이 테스트판인 절 일부가 이후 공개 32·42와 12-11 공개 출시에 포함돼 공개 기록을 직접 연결했다. 앵커가 없던 절에는 앵커를 추가했다. 본문 문구와 상태 표기는 바꾸지 않았다. 위젯 절은 보류 중이라 옮기기만 했다. 게임 코드 변경 없음.

<a id="currency-structure-20261218"></a>

## 2026-12-18 · 재화와 모험 문서 구조 정리

프로젝트 담당자 요청. [재화와 모험](currency-adventure.md) 맨 위에 정보 블록과 [현재 기준](currency-adventure.md#current-preview)을 두고, 날짜 항목 62개를 날짜 역순의 변경 이력으로, 날짜 없는 정책표·초기 기록 7개를 맨 아래로 옮겼다. 날짜가 제목에 없는 10-1~10-8은 [전체 목차](index.md#recent-updates)의 12-18 기록, 2-3은 [12-15 공개 기록](log.md#expedition-discoveries-public-25)에 따라 배치했다. 현재 기준은 공개 기록이 있는 규칙만 근거 링크와 함께 요약했고, 검토 중 항목과 모아 영입가 표기 차이(이전 기준의 공개 120개, 5-12 공개 이후 80개)를 따로 적었다. 기존 12-12 현행 기준 절은 ‘이전 재화·탐험 기준’으로 이름을 바꿔 보존했다. 본문 문구와 상태 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="qa-20261218"></a>

## 2026-12-18 · QA 및 정합성 관리 분리

주간 UX 로드맵의 단계 번호를 유지하고 [QA 및 정합성 관리](qa.md)를 운영과 기록에 추가했다. QA-001~007의 초기 상태와 검증 범위를 기록했다. [근거](sources.md#qa-20261218)

<a id="dust-growth-structure-20261218"></a>

## 2026-12-18 · 별 수집과 성장 문서 구조 정리

프로젝트 담당자 요청. [별 수집과 성장](dust-growth.md) 맨 위에 정보 블록과 [현재 기준](dust-growth.md#current-preview)을 두고, 날짜 항목 48개를 날짜 역순의 변경 이력으로, 날짜 없는 이전 기준·초기 기록 10개를 맨 아래로 옮겼다. 현재 기준은 공개 기록이 있는 규칙만 근거 링크와 함께 요약했고, 검토 중·미확인 항목은 따로 구분했다. 기존 12-12 현행 기준 절은 ‘이전 성장·수집 기준’으로 이름을 바꿔 보존했다. 본문 문구와 상태 표기는 바꾸지 않았다. 참조용으로 합치기 규칙과 12-11 배웅 공개 기록에 앵커를 추가했다. 게임 코드 변경 없음.

<a id="stale-review-20261218"></a>

## 2026-12-18 · 오래된 문서 세 개 점검

프로젝트 담당자 요청. 12-02~12-04 이후 최종 수정일이 멈춘 문서를 이후 공개 기록과 대조했다. 원문과 상태 표기는 그대로 두고 각 문서 위에 점검 안내를 달았다.

- [화면 원칙과 문구](design/principles.md#review-20261218): 엽서 경로가 공개 42에서 추억 앨범으로 바뀜, 줄 높이·굵기는 토큰 참조로 바뀜(값 유지), 직접 탐사 신규 진입 비노출.
- [앱 위젯](widget-ideas.md#review-20261218): 12-08 월간 순차 해금 폐지와 12-11 루미 탭 개편 이후 위젯 표시·이동 화면이 미확인. [확인할 사항](open-questions.md#widget-20261218)에 추가.
- [원화와 아이콘](design/art-icons.md#review-20261218): 맨 아래에 있던 정보 블록을 맨 위로 옮김. ‘테스트판’으로 적힌 장식 23종·32종 감정이 12-11에 공개됨, 미발견 실루엣 제목과 본문의 상태 불일치, zZ 공개 여부 미확인.

이 기록에서 참조하려고 12-11 공개 기록 두 곳에 앵커를 추가했다. 게임 코드 변경 없음.

<a id="overview-public54"></a>

## 2026-12-18 · 게임 개요 현행 공개 구조를 공개 54로 갱신

프로젝트 담당자 요청. [게임 개요](overview.md#current-preview)의 현행 공개 플레이 구조를 2026-12-13에서 공개 54 기준으로 다시 썼다. 공개 24~54의 기록에 있는 변경(별 50종 교감과 친구 대화, 선호 선물, 보관한 두 별의 첫 이야기, 설치물 보관·공간 이동, 성장 이야기 100편, 선물·장식 선택, 서울 지정 원정, 별자리 첫 목표, 추억 앨범·조합 수첩, 줄 높이·글자 굵기, Lv.6 첫 안내)만 근거 링크와 함께 반영했다. 검토 중인 수급 조정안은 넣지 않았다. 12-13 표는 [이전 기준](overview.md#public-structure-20261213)으로 그대로 보존했다. [현행 공개 은하계 디자인](design/public-galaxy-20261212.md)에는 12-13 기준 기록이라는 안내를 추가했다. 게임 코드 변경 없음.

<a id="weight54"></a>

## 2026-12-18 · 공개 54 · 글자 굵기 여섯 단계

프로젝트 담당자가 승인한 [굵기 전환](release-history.md#weight54)을 공개했다. [테스트판 병합 1cb07af](https://github.com/crazyjamy/dustgame/commit/1cb07af)에서 테스트 전용 화면과 빌드 설정을 유지했다. [검증 결과](sources.md#weight54) · [결정 기록](open-questions.md#design-type-weight-tokens)

<a id="readme-public53"></a>

## 2026-12-18 · 저장소 안내의 현행 공개 기준 갱신

프로젝트 담당자 요청. [저장소 안내](../README.md)의 현행 공개 기준을 12-13의 23fe526 / public.9에서 [저장과 배포의 현행 기준](save-release.md#current-preview)과 같은 [공개 53](release-history.md#notice53) · 7298f15 / 1.13.81-491ec203-public.53으로 고쳤다. 첫 안내 아래의 검증 링크도 5-12 공개 통합 검증에서 [공개 53 재검증](sources.md#notice53)으로 바꿨다. 게임 코드와 배포 변경 없음.

<a id="structure-20261218"></a>

## 2026-12-18 · 전체 목차와 변경 기록 구조 정리

프로젝트 담당자의 문서 구조 정리 요청. [전체 목차](index.md) 위쪽에 문서 목록을 게임 기획·디자인 가이드·운영과 기록으로 나눠 두고, 목록에 없던 은하계 성장 이야기·작은 쉼터의 기억·전수 검토·디자인 하위 문서·주간 UX 로드맵을 추가했다. 날짜별 소식은 [최근 업데이트](index.md#recent-updates)로, 작성 당시의 요약과 11-24 확인 범위는 이전 기준 기록으로 옮겼다. 이 문서 끝에 있던 12-13 기록 4건을 12-13 위치로 옮기고, 끝에 따로 남아 있던 12-09 마지막 관측 보완 항목에 제목을 붙여 12-09 위치로 옮겼다. 문구와 승인·확인 범위 표기는 바꾸지 않았다. 게임 코드 변경 없음.

<a id="weight-tokens"></a>

## 2026-12-18 · 글자 굵기 토큰 전환 테스트판 배포

[공개 51](release-history.md#line51)의 줄 높이를 유지하고 [공개 52](release-history.md#weight52)의 글자 굵기 세 단계에 세 단계를 더했다. [전환 기준](design/type-spacing.md#weight-tokens) · [결정 기록](open-questions.md#design-type-weight-tokens) · [테스트와 화면 검증](sources.md#weight-tokens). 공개판은 53을 유지한다.

<a id="notice53"></a>

## 2026-12-18 · 공개 53 첫 안내 개선

프로젝트 담당자 승인으로 [Lv.6 첫 안내 개선](design/screens.md#notice53)을 공개했다. [배포 이력](release-history.md#notice53) · [한영 10개 환경 검증](sources.md#notice53)

<a id="mature-note"></a>

## 2026-12-18 · Lv.6 첫 안내 가림 개선 테스트

[공개 50에서 확인한 문제](sources.md#bond50)에 대응해 [첫 안내의 위치와 문구](design/screens.md#mature-note)를 변경했다. [한영 열 가지 화면 검증](sources.md#mature-note). 이번 수정은 테스트판에만 배포했다.

<a id="bond50"></a>

## 2026-12-18 · 11단계 공개 50 배포

프로젝트 담당자가 [11단계 교감 개선](dust-growth.md#bond50) 공개를 승인했다. [배포 이력](release-history.md#bond50) · [한영 60장면 및 영어 320px 첫 안내 확인](sources.md#bond50)

<a id="line-height-tokens-20261218"></a>

## 2026-12-18 · 줄 높이 토큰 테스트판 배포

프로젝트 담당자의 결정에 따라 [줄 높이 토큰](design/type-spacing.md#line-height-tokens)을 테스트판 `codex/vercel-preview` [089a707](https://github.com/crazyjamy/dustgame/commit/089a707)에 반영했다. 글자 굵기 토큰은 제외했다. 공개 게임은 변경하지 않았다. [검증 근거](sources.md#line-height-tokens-20261218)

<a id="design-check-20261218"></a>

## 2026-12-18 · 디자인 자동 검사 기준 위키 반영

프로젝트 담당자의 개선 요청에 따라 테스트판 `COMPONENT-GUIDE.md`의 디자인 자동 검사 절을 [컴포넌트와 패턴](design/components.md#design-auto-check)에 반영했다. 공개판 7fb3172, 테스트판 9f613df의 검사 결과를 함께 기록했다. [글자 굵기·줄 높이 토큰 도입 여부](open-questions.md#design-type-weight-tokens)는 확인 필요 사항으로 남겼다. 게임 저장소와 배포는 변경하지 않았다. [근거](sources.md#design-check-20261218)

<a id="bond11"></a>

## 2026-12-18 · 11단계 교감 표현 테스트판 배포

[별 50종의 일상과 친구 대화](dust-growth.md#bond11)를 늘리고 말풍선이 새 별 만나기 버튼에 겹칠 때 위치를 조정했다. [검증 기록](sources.md#bond11) · [로드맵](ux-roadmap.md#bond11). 공개판은 49를 유지한다.

<a id="economy1010"></a>

## 2026-12-18 · 10-10 마지막 재료 선택 공개

프로젝트 담당자가 10-10 공개를 승인했다. 320×568에서 장식 제작을 누르면 선물과 제작 중 한쪽만 보이던 문제를 수정했다. [공개 49 이력](release-history.md#economy1010) · [검사 결과](sources.md#economy1010)

<a id="economy109"></a>

## 2026-12-18 · 10-9 선물과 장식 선택 검증

프로젝트 담당자의 다음 단계 요청에 따라 [마지막 재료 선택·취소·탐험 연결](room-furniture.md#economy109)과 [공개판 사본의 충돌·회귀 검증](ux-roadmap.md#economy109)을 기록했다. 테스트판 771b401, 공개 47 유지. 정책 변경과 게임 배포는 없었다.

<a id="economy108"></a>

## 2026-12-18 · 10-8 먼 하늘 시간과 경제 검증

프로젝트 담당자 요청으로 테스트판의 먼 하늘 시간 표시를 수정했다. [모바일·Vercel·저장 검증과 1,096개 회귀 테스트](sources.md#economy108), [모아 영입 여부별 경제 결과](currency-adventure.md#economy108), [후속 판단](ux-roadmap.md#economy108)을 기록했다. 공개 게임은 변경하지 않았다.

<a id="economy107"></a>

## 2026-12-18 · 10-7 경제 개선 최종 제안

프로젝트 담당자 요청으로 공개 47 기준 10-2~10-6을 종합했다. [여섯 영역 제안](currency-adventure.md#economy107)에 모아 영입 전후, 선호 재료와 장식 경쟁, 귀환 대기, 먼 하늘 시간을 비교해 기록했다. [4,636행 재현 자료](sources.md#economy107) · [로드맵](ux-roadmap.md#economy107). 제안은 검토 중이며 게임 정책·코드·배포 변경은 없다.

<a id="economy106"></a>

## 2026-12-18 · 10-6 별자리 지정 원정과 반복 탐험 보상 점검

프로젝트 담당자 요청으로 공개 47의 [4개 방식별 귀환·시간 효율](currency-adventure.md#economy106)과 [88종 완성 후 보상 상한](monthly-constellations.md#economy106)을 확인했다. [1,185행 재현 자료](sources.md#economy106)와 [10-7 검토 범위](ux-roadmap.md#economy106)를 기록했다. 게임 정책·코드·배포 변경은 없다.

<a id="economy105"></a>

## 2026-12-18 · 10-5 설치물 비용과 선물 재료 경쟁

프로젝트 담당자 요청으로 [공개 47 비용과 지출 순서](currency-adventure.md#economy105)를 비교했다. [가격 전수 검사와 장기 모의 저장 360개](sources.md#economy105)에서 강화 범위와 장식 제작 전후 선호 선물 부족을 구분했다. [선물 우선 안내](room-furniture.md#economy105)는 검토 중이다. 게임 코드·가격·보상·배포 변경은 없다. [로드맵](ux-roadmap.md#economy105)

<a id="economy104"></a>

## 2026-12-18 · 10-4 탐험 효율과 선물 부족 원인

프로젝트 담당자의 요청으로 공개 47의 [장소별 효율과 귀환 수령 시점](currency-adventure.md#economy104)을 비교했다. [파견 1,296조건과 선물 540개 저장](sources.md#economy104)에서 10-3 후보의 선호 선물 감소 131건을 대상 부재 38건과 선호 재료 부족 93건으로 구분했다. [후속 점검](ux-roadmap.md#economy104)만 기록했으며 정책·게임 코드·배포 변경은 없다.

<a id="economy103"></a>

## 2026-12-18 · 10-3 골드와 반짝이 조정안 비교

프로젝트 담당자의 후속 점검 요청에 따라 [첫 수령·관측 비용·최고 레벨 지출](currency-adventure.md#economy103)을 [810개 가상 저장](sources.md#economy103)으로 비교했다. 첫 생산 골드 25% 추가와 하루 첫 지정 관측 재료 구매 최대 20개 할인을 후속 테스트 후보로 기록했다. 정책 미확정, 게임 코드·배포 변경 없음. [다음 점검](ux-roadmap.md#economy103)

<a id="economy102"></a>

## 2026-12-18 · 10-2 공개 47 장기 재화 수급 비교

프로젝트 담당자 요청으로 [접속과 성장에 따른 수급](currency-adventure.md#economy102)을 시뮬레이션했다. [225개 저장과 675행 원자료](sources.md#economy102)에서 골드 확장 대기, 지정 관측 대체, 재료별 선물 부족과 구매 효과를 비교했다. [10-3 검토 후보](ux-roadmap.md#economy102)를 기록했다. 게임 정책·코드·배포는 변경하지 않았다.

<a id="economy101"></a>

## 2026-12-18 · 10-1 공개 47 재화 경로 점검

[획득·소비표](currency-adventure.md#economy101) · [코드와 실행 결과](sources.md#economy101) · [후속 검토](ux-roadmap.md#economy101)

프로젝트 담당자의 요청으로 새 게임 지급량, 반복 생산, 수령 방식, 조건부 보너스, 15종 재료의 상점 단가와 사용처를 대조했다. 구 저장 귀환과 모아·포집기의 중복 집계를 방지하도록 구분했다. 공개 코드에서 구매 후 복원, 조합, 확장과 탐험 정산을 실행했다. 이번에는 실서비스 화면과 실기기를 조작하지 않았다. 게임 코드·경제 정책·저장 형식 변경이나 게임 배포는 없다.

<a id="growth98"></a>

## 2026-12-18 · 9-8 나리 추천과 보관함 합치기 공개 검증

[공개 47 배포 근거](release-history.md#growth98) · [나리 추천 조건](nari-missions.md#growth98) · [화면 기준](design/screens.md#growth98) · [로드맵](ux-roadmap.md#growth98)

- **게임 시스템** — 기존에 보관한 별을 한 마리씩 꺼내던 경로에 추천된 두 마리를 함께 꺼내는 선택지를 추가했다. 합치기는 별도 확정하며 취소 시 두 별을 다시 보관할 수 있다. 기존 성장·보상 규칙은 유지했다.
- **UI/UX** — 나리 별 단서에서 보관함의 추천 한 쌍으로 이어진다. 첫 화를 읽고 목록을 누르면 재보관 또는 은하계에 두기를 고를 수 있다.
- **신규 콘텐츠** — 추가 원고와 보상은 없다. 기존 성장 이야기의 첫 화를 찾는 경로가 늘었다.
- **버그 수정** — 보관함과 상세창에서 같은 별의 번호가 달라 보이던 문제, 개별 꺼내기 후 보관함 맨 위로 이동하던 문제와 복귀 모션의 3px 밀림을 수정했다.

### 공개 사이트에서 확인한 경로

[공개 게임](https://crazyjamy.github.io/dustgame/)의 일반 화면에서 직접 실행했다. 별도 Chromium 모바일 터치 환경에 [9-7 모의 기록](nari-missions.md#growth97)을 넣고, 첫 단계 완료 상태와 합쳐질 별의 선물 이력을 준비했다. 게임 시각은 모의 기록에 맞춰 2027-03-12 정오로 고정했다. 실제 사용자 저장은 변경하지 않았다.

| 단계 | 확인 결과 |
|---|---|
| 나리 → 별 단서 → 보관함에서 보기 | 셀레네 #19·#34를 추천했다. 진입만으로 배치 12·보관 67은 변하지 않았다. |
| 두 별 꺼내기 → 합치기 취소 → 두 별 다시 보관 | 배치 12·보관 67로 복구되고 같은 두 별을 다시 추천했다. |
| 합치기 → 첫 이야기 읽기 → 이야기 목록 → 다시 보관 | 「물방울 너머」, 「빛을 통과시켰어요」, 「긴 곡선」을 차례로 읽었다. 매번 배치 12로 돌아오고 보관은 66 → 65 → 64로 줄었다. |
| 새로고침 → 보관함 | 세 별의 첫 화 읽음과 보관 상태, #34에서 #19로 이어진 검증용 선물 이력, 다음 추천 #20·#46이 유지됐다. |
| 35번째 별 #63 상세 열기 → 닫기 → 한 마리 꺼내기 → 하단 보관함 | ‘쉬고 있는 별’ 탭에서 다음 별 #64가 같은 위치에 보였다. 이 별을 꺼낸 뒤 최종 수량은 배치 13·보관 63이다. |

| 공개 모바일 화면 | 전체 경로 | 개별 꺼내기 전 → 복귀 스크롤 | 버튼 위치 차이 |
|---|---|---|---|
| 360×740 한국어 | 통과 | 4,926 → 4,926px | 0px |
| 390×740 한국어 | 통과 | 4,926 → 4,926px | 0px |
| 390×740 영어 | 통과 | 4,948 → 4,948px | 0px |

공개 전 로컬 통합 검증은 360px 한국어·390px 영어에서 통과했다. 테스트판 DEV의 별 67마리 장면과 23쌍 반복 결과는 [9-7](nari-missions.md#growth97)에 구분해 두었다. 공개판에서는 위 세 쌍을 확인했다. 실제 iOS·Android 기기의 터치, 브라우저별 안전 영역과 장기 이용자의 자연 진행은 미확인이다.

<a id="growth97"></a>

## 2026-12-18 · 9-7 보관함 위치 복원과 추천 검증

별을 꺼낸 다음 하단 보관함으로 바로 돌아오면 맨 위로 이동하던 문제를 테스트판에서 수정했다. [67마리 보관 상태의 반복 합치기와 저장 검증](nari-missions.md#growth97) 및 [화면별 기준](design/screens.md#growth97)을 기록했다. 공개판은 그대로 유지했다.

<a id="growth96"></a>

## 2026-12-18 · 9-6 나리와 보관함 연결 테스트 배포

[나리 추천 조건과 모바일 검증](nari-missions.md#growth96) 및 [개체 번호 기준](design/screens.md#growth96)을 기록했다. 합치기 취소, 첫 이야기 읽기, 재보관과 새로고침을 확인했다. 공개 배포는 보류했다.

<a id="growth95"></a>

## 2026-12-18 · 9-5 나리와 보관함 연결 검토

[장기 성장 비교](dust-growth.md#growth95)와 [나리 별 단서 설계](nari-missions.md#growth95)를 기록했다. 50종 발견 전에 보관된 같은 종 두 별을 찾아 첫 화로 연결하는 선택형 안내를 제안한다. [모의 저장 160개와 모바일 동선](sources.md#growth95)을 확인했다. 게임 변경·배포 없음.

<a id="growth9"></a>

## 2026-12-18 · 9단계 장기 성장 점검

[공개 46](https://github.com/crazyjamy/dustgame/commit/31789a7c623a44fee90b96863ab39286d0dbc5a3) 기준으로 네 가지 배치 상한과 추가 관측 여부를 조합해 80개 모의 저장을 180일까지 실행했다. 12·24마리에서 추가 관측을 멈추면 30일 이후 개별 이야기 공백이 계속됐다. 추가 관측 시 보관한 별로 첫 화를 여는 경로도 검증했다. 분석과 개선 제안만 기록했으며 정책·원고·게임 코드 변경 및 배포는 없었다.

[결과](dust-growth.md#growth9) · [검증 근거](sources.md#growth9) · [로드맵](ux-roadmap.md#growth9)

<a id="sky-goal-public46"></a>

## 2026-12-18 · 별자리 첫 목표와 귀환 결과 복귀 (공개 46)

프로젝트 담당자의 공개 배포 승인으로 [8-8 검증분](ux-roadmap.md#ux-8-8)을 선별 반영했다. [첫 목표·일정·완성 안내 7c2b98d](https://github.com/crazyjamy/dustgame/commit/7c2b98d5a54cabcb1679aff558444d62b89c017d) · [진행 버튼 통합 b40cbf6](https://github.com/crazyjamy/dustgame/commit/b40cbf616806ed3d6a19db79907abf0f9cb98c69) · [귀환 문구 갱신 2ed1638](https://github.com/crazyjamy/dustgame/commit/2ed163891d2b9c06592a7361d4ff2600670c8af8) · [공개 46 배포 값 31789a7](https://github.com/crazyjamy/dustgame/commit/31789a7c623a44fee90b96863ab39286d0dbc5a3).

- 공개 빌드 `1.13.81-29963e58-public.46` · GitHub Pages 실행 50199429005의 build와 deploy 모두 성공. [공개 게임](https://crazyjamy.github.io/dustgame/)에서 받은 HTML·[버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json)과 실행 파일 `game-1cfa19bc0233ea81.mjs`가 검증한 빌드와 바이트 단위로 일치했다.
- 첫 검사에서 모듈별 캐시 버전 불일치 1건을 발견해 공통 버전을 유지하고 진입 파일의 캐시 값만 갱신했다. 최종 `npm run build:web` 성공, `npm test` 공개판 1,064개 통과, 실패·건너뜀 0. 공개판을 테스트 브랜치에 병합한 [f38de08](https://github.com/crazyjamy/dustgame/commit/f38de08942f951b8607e11ffe0df44e3fceba085)은 테스트 전용 값을 보존했다. 해당 트리 1,085개 통과, 실패·건너뜀 0.
- 공개 주소에서 Chromium 모바일 터치 에뮬레이션 360×740과 390×740으로 각각 확인했다. 별도 브라우저에 은하계 Lv.10, 용자리 별점 14/15·이야기 4/5인 기록을 준비했다. 일반 사용자의 저장은 건드리지 않았다.
- 두 화면 모두 루미 → 별자리 → ‘한 종 먼저 완성하기 · 용자리’ → 새로고침 후 목표 유지 → 서울 관측 원정 출발 → 실제 귀환 대기 → ‘귀환 보상 보기’ 한 개 → 수령을 확인했다. 골드 60→65, 소행성 암석 조각 0→1, 별점 15/15, 이야기 5/5가 됐다.
- 5화 「두 시대의 나침표」에서 ‘이야기 목록’을 누르면 같은 용자리 귀환 결과가 다시 열렸다. 새로고침 후에도 보상과 읽음 기록이 유지되고 목표와 수령 버튼은 사라졌다. 실제 iOS·Android 기기에서는 확인하지 않았다.

[별자리 정책](monthly-constellations.md#sky-goal-public46) · [화면 기준](design/screens.md#sky-goal-public46) · [로드맵](ux-roadmap.md#ux-8-9)

<a id="theme-members-en-public45"></a>

## 2026-12-17 · 영어 테마 수집 멤버 4열·3열 공개 반영

프로젝트 담당자 승인으로 [테스트판 4열](#theme-members-en4-preview)에 3열을 더해 공개했다. 영어이고 460px 이하에서는 4열, 359px 이하에서는 3열로 표시한다. 한국어와 넓은 화면은 기존 5열·8열·4열을 유지한다. 테스트 [e0b4033](https://github.com/crazyjamy/dustgame/commit/e0b4033)(3열)·[1ccb1f3](https://github.com/crazyjamy/dustgame/commit/1ccb1f3)(캐시) · Vercel success. 공개판에는 [개발 절차 8항](save-release.md#development-workflow)대로 e22cf53·e0b4033을 cherry-pick했다([948e0fc](https://github.com/crazyjamy/dustgame/commit/948e0fc)·[acaacd3](https://github.com/crazyjamy/dustgame/commit/acaacd3)). 배포 값은 [3285095](https://github.com/crazyjamy/dustgame/commit/3285095) · `1.13.81-e0b4033a-public.45` · Pages 배포 성공.

테스트판 npm test 1,080건, 공개 후보 1,059건 통과, 실패·건너뜀 0건. test:design 23건과 브라우저 검사 10/10 통과, build:web 성공. 로컬에서 별 50종 영어 이름을 320~600px 11개 너비에 넣어 측정한 결과 단어 중간 끊김은 0건. 새 Chrome 프로필로 공개 주소에서도 확인했다. 영어 320·340px은 3열(칸 80·87px), 375·430px은 4열, 한국어 320·390px은 5열이었다. 모든 경우 50종 이름 끊김과 가로 넘침이 없었다. 공개판을 테스트판에 병합했고([72be6a7](https://github.com/crazyjamy/dustgame/commit/72be6a7)), 배포 값 2개 파일은 테스트판 값을 유지해 파일 변화 없음. 실기기 터치는 미확인.

<a id="theme-members-en4-preview"></a>

## 2026-12-17 · 영어 좁은 화면 테마 멤버 4열 (테스트판)

프로젝트 담당자가 [테마 수집 이름 끊김](#theme-next-public44)의 해결 방식으로 영어 좁은 화면 4열을 골랐다. 영어이고 460px 이하일 때만 멤버 격자를 5열에서 4열로 바꾼다. 한국어와 넓은 화면은 그대로이며 다섯 번째 별은 둘째 줄로 내려간다. 테스트 [e22cf53](https://github.com/crazyjamy/dustgame/commit/e22cf53)·[67e761a](https://github.com/crazyjamy/dustgame/commit/67e761a)(캐시 버전) · Vercel success.

npm test 1,079건 통과, 실패·건너뜀 0건. test:design 23건, 브라우저 검사 10/10 통과. 로컬 Chrome에서 별 50종 영어 이름을 멤버 칸에 넣어 측정했다. 360·375·390·414·421·430·440·460·480·600·768px에서 단어 중간 끊김 0건(이전 320~421px에서 4종). 남은 문제: 320~340px에서는 4열 칸이 60~65px라 Gravitational이 여전히 끊긴다. 공개 반영은 별도 승인 대기.

<a id="theme-next-public44"></a>

## 2026-12-17 · 테마 수집 추천 라벨 영어 줄바꿈 공개 수정

공개판 320px 영어 화면의 모은 별 → 수집 → 작은 이웃들 카드에서 추천 라벨 'Recommended'가 Recom/mende/d로 끊겼다(12-12 public.1부터 있던 문제). 테스트판 [1cbcdb2](https://github.com/crazyjamy/dustgame/commit/1cbcdb2c5c6166cffd4ca60386dc68f9ccc197a9)에서 이미 영어 라벨을 'Next'로 줄여 두었다. 프로젝트 담당자 승인으로 이 라벨 한 줄만 [개발 절차 8항](save-release.md#development-workflow)대로 공개판에 옮기고 회귀 테스트를 추가했다. 공개 [2fcf923](https://github.com/crazyjamy/dustgame/commit/2fcf923)(변경)·[e259e8c](https://github.com/crazyjamy/dustgame/commit/e259e8c)(배포 값) · `1.13.81-1cbcdb2c-public.44` · Pages 배포 성공.

공개 후보에서 npm test 1,057건 통과, 실패·건너뜀 0건. test:design 23건과 브라우저 검사 10/10 통과, build:web 성공. 처음 시도한 코드가 작은따옴표 문자열 안에 들어가 빌드 테스트에서 실패했고, 테스트판과 같은 템플릿 문자열로 고친 뒤 통과했다. 새 Chrome 프로필로 공개 주소의 320·375px 영어는 'Next', 320px 한국어는 '추천'이 한 줄로 표시되는 것을 확인했다. 공개판을 테스트판에 병합했고([2abe5c3](https://github.com/crazyjamy/dustgame/commit/2abe5c3)), 배포 값 2개 파일은 테스트판 값을 유지했다. 테스트판 npm test 1,078건 통과.

남은 문제(미수정): 테마 멤버 이름 칸이 46~60px라 320~390px 영어에서 Snowfield·Gravitational·Supernova·Interstellar가 글자 단위로 끊긴다. `hyphens: auto`는 Chrome에서 효과가 없어 적용하지 않았다. 영어 좁은 화면 4열, 이름 칸 수동 하이픈, 말줄임표 중 결정이 필요하다.

<a id="seoul-expedition-public43"></a>

## 2026-12-17 · 서울 별자리 지정 원정 (공개 43)

프로젝트 담당자가 지정 원정 공개와 진행 중 안내 수정을 승인했다. 공개 42를 기준으로 서울 지정 원정과 관련 일정·수집 화면을 반영했다. 테스트판 전체 검사 1,077건, 공개 후보 1,056건 통과(실패·건너뜀 0). [공개 커밋 9666570](https://github.com/crazyjamy/dustgame/commit/9666570e91d1427558077be64d76218cb58531a5) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/50040562830) · [서울 지정 원정](monthly-constellations.md#seoul-expedition-public43).

공개 주소의 일반 모드에서 격리한 기존 진행 저장과 모의 시계를 사용했다. Chromium 모바일 터치 360px 한국어·390px 영어에서 루미 → 별자리 → 용자리 지정 → 출발 → 새로고침 → 원정 중 안내 → 자정 이후 보상 수령 → 5화 → 목록 버튼 → 귀환 결과 복귀를 확인했다. 이야기 4/5 → 5/5, 관측 별점 14/15 → 15/15. 재접속 후 5화 읽음, 완료 원정 1건, 출발일 12월 17일·수령일 18일을 유지했고 수령 버튼은 다시 나타나지 않았다. 실물 iOS·Android 기기는 미검증.

<a id="album-studio-public42"></a>

## 2026-12-17 · 별빛 공방 입구·추억 앨범·조합 수첩 공개 반영

프로젝트 담당자 승인으로 테스트판 공방 입구(62dcbe9), 앨범·조합 통합(5a608d6), 좁은 화면에서 탭과 중복 문구 정리(c589fd6), efc9ff2의 Lv.80 NASA 자료 주소를 공개했다. 버전 1.13.81-c589fd6c-public.42. [공개 커밋 fedeee0](https://github.com/crazyjamy/dustgame/commit/fedeee0ffa3a21828f140378cb0f7e9381667651) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/50031850397) · [테스트판 병합 9007cf5](https://github.com/crazyjamy/dustgame/commit/9007cf58845ccc16107ff9cb52d85c2f405120fb)(파일 트리 동일, npm test 1,077건 통과, Vercel 성공). 서울 지정 관측·기타 네 탭 전체 재배치는 이번 범위에서 제외했다.

공개 후보 npm test 1,049건 통과(실패·건너뜀 0), 디자인 검사 23건 통과, 웹 빌드 성공. 최초 검사에서 배포용 캐시 문자열과 기존 검사 3건이 맞지 않아 기존 공개 모듈 키를 유지하고 루트 UI 캐시를 분리한 뒤 전체 재검증했다.

공개 URL에서 격리 저장(8종·성장 기록 40편)으로 Chromium 모바일 터치 360×844·390×844를 확인했다. 작은 상점 → 공방 입구에 장착한 청록빛 물결이 표시되고 큰 행성 오버레이와 가로 넘침은 없었다. 모은 별 → 추억 앨범 → 성장 → 3페이지 → 25번째 기록 → 하단 이야기 목록을 눌러 두 폭에서 21–30/40, 25번째 행의 상단 344.5→344.5px, 페이지 스크롤 121→121px, 원래 행 초점 복귀를 확인했다. 새 별 만나기 → 조합 수첩에서도 8종과 조합 선택 시 재료 세 칸 자동 입력을 확인했다. 공개 서버의 Lv.80 자료 모듈에서 갱신된 NASA DSN 주소도 확인했다. iOS·Android 실기기 터치는 미검증. [화면](design/screens.md#album-studio-public42) · [성장·수집](dust-growth.md#album-studio-public42).

<a id="story-target-public41"></a>

## 2026-12-17 · 이야기 이동 버튼 누름 영역 토큰 공개 반영

프로젝트 담당자 승인으로 테스트판 [9511d75](https://github.com/crazyjamy/dustgame/commit/9511d753dbec1b1164bdf33e0c6c5b0dba715e5e)를 [개발 절차 8항](save-release.md#development-workflow)대로 공개판에 cherry-pick했다. 이야기 이전·목차·다음 버튼의 44px 고정값 5곳이 `--size-reading-target`을 사용한다. 기본값이 44px라 화면 크기는 같다. 공개 [d599993](https://github.com/crazyjamy/dustgame/commit/d599993)(변경)·[af7247f](https://github.com/crazyjamy/dustgame/commit/af7247f)(배포 값) · `1.13.81-9511d753-public.41` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/50021194834).

공개 후보에서 npm test 1,047건 통과, 실패·건너뜀 0건. test:design 23건, 한·영 320·375·390·430·1280px 브라우저 검사 통과, 이야기 버튼 52px 미반영 기존 경고 해소. 공개 주소에서 빌드 번호와 action-surfaces 캐시 버전을 확인했다. 새 Chrome 프로필로 390px 한·영, 1280px 한국어에서 이야기 버튼 44×44px, 토큰 52px 변경 시 52×52px로 따라가는 것을 실측했다. 이후 공개판을 테스트판에 병합했고([36c7b55](https://github.com/crazyjamy/dustgame/commit/36c7b55)), 충돌한 공개판 전용 값 3개 파일은 테스트판 값을 유지해 파일 변화 없음. 실제 이야기 화면 플레이와 실기기 터치는 미확인.

<a id="branch-sync-20261217"></a>

## 2026-12-17 · 공개판·테스트판 기준점 정리와 공개 반영 절차 8항

12-08(aead3c6) 이후 공개판이 테스트판 기능을 별도 커밋으로 다시 적용해 와서 두 브랜치를 병합하면 85개 파일이 충돌했다. 공개판 고유 커밋 84개를 최종 내용과 blame으로 대조했다. 테스트판에 없던 공개판 전용 내용은 DEPLOY.md의 Vercel 안내뿐이어서 테스트판에 반영했다. 나머지는 테스트판에 같은 내용이나 더 새로운 구현이 있었다(예: 추억 앨범의 수집 화면 통합). 공개 배포용 VERSION.json, 캐시 버전 문자열, monthly-story-views.mjs, desktop-layout.css는 테스트판에 들이지 않았다.

이후 `-s ours` 병합으로 테스트판 내용은 그대로 두고 공통 기준점만 공개판 e113081로 옮겼다(병합 전후 파일 동일, npm test 1,077건 통과, Vercel success). 프로젝트 담당자 요청으로 [개발 절차 8항](save-release.md#development-workflow)을 추가했다. 게임 저장소 AGENTS.md에도 테스트판 커밋 → 공개판 cherry-pick → 공개판→테스트판 일반 병합 순서로 처음 적용했고 충돌은 0건이었다. 테스트판 [380ccdc](https://github.com/crazyjamy/dustgame/commit/380ccdc), 공개판 [1cf9321](https://github.com/crazyjamy/dustgame/commit/1cf9321). 게임 화면 변경은 없다.

<a id="design-qa-20261217"></a>

## 2026-12-17 · 디자인 가이드·공통 컴포넌트 자동 검사

공개판 [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2db02455d4160fe7bc8c96911c124f716a6)와 테스트판 [dd79f0e](https://github.com/crazyjamy/dustgame/commit/dd79f0e)를 기존 디자인 검사 도구로 검사했다. npm test 공개판 1,045건, 테스트판 1,077건 통과, 실패·건너뜀 0건. 테스트판 test:design 23건 통과, 한·영 320·375·390·430·1280px 브라우저 검사 양쪽 모두 통과. 신규 오류 0건. 기존 경고는 이야기 이동 버튼 3개의 `--size-reading-target` 미반영과 `collectionProgress` 문서 미등록이다. 이에 따라 [컴포넌트와 패턴](design/components.md#journal-components)에 `collectionProgress`를 등록했다. 게임 쪽 수정은 별도 작업 브랜치에만 커밋했고 공개·테스트판 배포는 하지 않았다. 다른 화면의 실제 플레이와 실기기는 미검증.

<a id="sky-public40"></a>

## 2026-12-17 · 별자리 수집 목록 공개 배포

프로젝트 담당자 승인으로 [수집 목록과 관측 기록의 공통 여백](design/screens.md#sky-public40)을 공개했다. [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2db02455d4160fe7bc8c96911c124f716a6) · `1.13.81-686d70fd-public.40` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49978750943). 공개판의 수집 완료 조건과 보상·저장은 유지했다.

공개 변경분에서 npm test 1,045건 통과, 실패·건너뜀 0건. npm run build:web 성공. 공개 주소에서 game-f83755ca34dd96c3.mjs와 sky-archive-fit-1 스타일을 확인했다. 별도 테스트 저장본으로 Chromium 360·390·1280px에서 모은 별 → 별자리 → 수집 중 쌍둥이자리(1/5) → 닫기 → 수집 완료 삼각형자리(5/5)를 열었다. 네 목록 모두 강조 여백 사방 8px, 가로 넘침 0px. 실기기 터치는 미확인.

<a id="sky-archive-fit"></a>

## 2026-12-17 · 별자리 수집 목록의 공통 행 (테스트판)

담당자 요청에 따라 수집 중과 수집 완료의 [행 강조 여백](design/screens.md#sky-archive-fit)을 통일했다. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/686d70fdeeb81ac272ab1beb4577072981703209) · npm test 1,075건 통과, 실패·건너뜀 0건. npm run build:web 및 Vercel 성공. 로컬 Chromium 360·390·1280px에서 모은 별 → 별자리 → 수집 중 3행의 사방 8px 여백과 쌍둥이자리 상세 진입을 확인했다. 테스트 사이트에서는 관측 0/88로 빈 화면만 확인했다. 수집 완료는 동일한 렌더링 경로를 쓰며 별도 실화면은 미확인. 공개판과 저장·보상 정책은 유지한다.

<a id="sky-row-fit"></a>

## 2026-12-17 · 별자리 목록의 강조 여백 통일 (테스트판)

프로젝트 담당자의 화면 비교 요청에 따라 [두 목록의 카드 역할과 간격](design/screens.md#sky-row-fit)을 통일했다. [게임 변경](https://github.com/crazyjamy/dustgame/commit/65ae1e3b5f88e804df0246836c4cbb7c58c80e09) `65ae1e3b5f88e804df0246836c4cbb7c58c80e09`에서 `npm test` 1,074건 통과, 실패·건너뜀 0건. `npm run build:web` 성공. 공개 게임과 저장·보상 정책은 그대로 유지했다.

로컬 Chromium에서 모은 별 → 별자리 → 남쪽왕관자리 열기·닫기 → 서울 밤 9시 → 나머지 보기 → 다른 하늘로 전환을 검증했다. 한국어 360·386px, 영어 390·1280px에서 양쪽 목록의 구분선이 없고 행 가장자리 입력이 작동했다. 386px에서 강조 영역 폭은 두 목록 모두 338px였다. Vercel 배포 성공 후 테스트판에서 모은 별 → 별자리 → 서울 밤 9시 → 다른 하늘 전환과 기존 행 접힘, 위아래 여백 8px, 구분선 0px을 확인했다. 테스트 브라우저의 관측 기록은 0건이라 남쪽왕관자리는 로컬 재현 데이터로 확인했다. iOS·Android 실기기는 미확인.

<a id="collection-spacing"></a>

## 2026-12-17 · 도감·별자리·추억 앨범·수집 글자와 여백 (테스트판)

프로젝트 담당자가 승인한 순서대로 [화면 기준](design/screens.md#collection-spacing)을 적용했다. [게임 변경](https://github.com/crazyjamy/dustgame/commit/1cbcdb2c5c6166cffd4ca60386dc68f9ccc197a9)의 Vercel 상태는 success다. npm test 1,073개 통과, 실패·건너뜀 0개. npm run build:web 성공. 공개 배포는 별도 승인 대상이다.

로컬 Chromium 한국어·영어로 320·360·390·430·768·1280px에서 네 탭을 확인했다. 도감 필터 전환 후 전체 50종, 별자리 미완성 목록 펼침, 앨범 분류 전환과 미수집 단서 50개, 수집 카드의 제목·보상과 목표 버튼을 점검했다. 360px에서 솔라와 움브라가 있는 첫 줄은 약 285px에서 194px로 줄었고 엽서 구역 제목과 첫 카드 사이는 24px에서 8px가 됐다. 배포된 테스트판의 기존 저장에서 모은 별 → 별 도감 → 별자리 → 추억 앨범 → 수집으로 이동했다. 상위 탭 14px, 모험 엽서 13px, 별자리 관측 기록과 테마 수집 18px, 작은 이웃들 16px와 굵기 650을 확인했다. 모바일 실기기는 미확인이다.

<a id="album-fit"></a>

## 2026-12-17 · 도감과 앨범의 글자 넘침 및 중복 안내 정리 (테스트판)

프로젝트 담당자의 모바일 가독성 개선 요청에 따라 [화면 기준](design/screens.md#album-fit)을 갱신했다. [테스트 변경 c589fd6](https://github.com/crazyjamy/dustgame/commit/c589fd6c740b78af8f9bbd2667fbc75bf20031a0) Vercel success. npm test 1,072개 통과, 실패·건너뜀 0개. npm run build:web 성공. 공개 배포는 별도 승인 대상이다.

배포된 테스트판에서 모은 별 → 추억 앨범 → 모든 장소 0/150 및 미수집 포함 → 이야기 엽서의 빈 안내 한 줄을 확인했다. 로컬 Chromium 한국어 320·360·390px와 영어 320·1280px에서 탭 넘침을 점검하고 장소 선택과 미수집 표시를 전환했다. 360·390px에서 성장 25번째 기록을 읽고 돌아왔을 때 행 상단은 292.5px로 같고 초점도 복원됐다. iOS·Android 실기기 미확인.

<a id="album-1217"></a>

## 2026-12-17 · 별 도감·추억 앨범·조합 수첩 통합 (테스트판)

프로젝트 담당자의 최종안 적용 요청으로 [기획](dust-growth.md#album-1217)과 [화면 가이드](design/screens.md#album-1217)를 갱신했다. [테스트 커밋 5a608d6](https://github.com/crazyjamy/dustgame/commit/5a608d69eb9a1990d67194badaf415dd0372b022)의 Vercel 상태는 success다. 공개판은 별도 승인 대상이다.

- 최초 검사에서 기존 카드·완료 안내, 조합 화면 테스트 의존성, 모서리 토큰과 빌드 도구 경로 문제 5건을 확인했다. 수정 후 npm test 1,071개 통과, 실패·건너뜀 0개. npm run build:web 성공(game-cd92fd375e1c5f8d.mjs).
- 배포된 테스트판의 기존 저장에서 새 별 만나기 → 조합 수첩 1종, 모은 별 → 별 도감의 보유 수와 필터, 추억 앨범 → 모험 엽서 0/150 → 첫 만남 → 성장 이야기의 빈 목록 안내를 확인했다.
- 로컬 Chromium 격리 저장으로 360·390px에서 성장 이야기 250편 중 3페이지 25번째를 열고 목록으로 돌아왔다. 두 폭 모두 21–30/250, 행 상단 292.5→292.5px, 25번째 행 초점 유지. 한국어 1280px·영어 1200px에서도 284.5→284.5px였다. 50종 완료 시 전체 조합 50개 열람, 별 조합 재료 3개 자동 선택, 손님 인사 → 손님 추억 1건을 확인했다. 모바일 실기기와 배포 서버의 50종 완료 저장은 미확인이다.

<a id="nari-expansion-receipt-public39"></a>

## 2026-12-17 · 나리 은하계 확장 완료 문구 정렬 공개 반영

나리 → 은하계 성장에서 확장 직후 보이는 제목과 보상 문구에 카드 본문의 공통 좌우 여백을 적용했다. 공개 [63ca3d8](https://github.com/crazyjamy/dustgame/commit/63ca3d82f0f4e56038a7f4074bbbe13d2714b92a) · `1.13.81-45e498ee-public.39` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49827343669). 공개 후보 `npm test` 1,043개 통과(실패·건너뜀 0), `npm run build:web` 성공.

공개 URL의 모바일 Chromium에서 격리된 Lv.6 저장으로 골드 확장 후 Lv.7을 확인했다. 배포 전 360px에서 진행도·완료 제목·보상·이야기 제목의 왼쪽 좌표는 각각 32·16·16·32px였다. 배포 후 360·390·402px에서 모두 32·32·32·32px였고 결과 영역에 가로 넘침이 없었다. 각 화면에서 ‘친구를 기다리는 불빛’ 행을 눌러 이야기를 열었다. iPhone Safari 실기기는 미검증.

<a id="bond-public38"></a>

## 2026-12-16 · 별 50종 교감 7단계 장시간 안정성 공개 배포

- 담당자 명시적 공개 승인에 따라 공개 main `6c51d30`과 테스트 `7fb51b0`→`cf011fb`의 차이만 3방향 통합. 공개 [1b7317e](https://github.com/crazyjamy/dustgame/commit/1b7317e570d82d47a33cd0069610dd4639b0d461) · `1.13.81-cf011fb6-public.38` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49802360570). 변경 7개 경로: 7단계의 `web/dust-life.mjs`, `web/dust.mjs`, `tests/life-refresh.test.mjs`, `tests/scroll-performance.test.mjs`, `tests/qa/bond-long-play.mjs`, 공개 VERSION 및 HTML 진입 UI 키. 공개 전용 모듈 키·GTM·Pages·DEV 접근 제한 및 기존 저장 방식 유지. 공개 후보 원격 트리 351개 파일 중 정확히 7개 변경, 변경 해시 일치. 로컬 258개 대상 중 257개 원본 SHA 일치, 바이너리 공유 커버는 로컬 미다운로드·원격 기존 해시 그대로 보존. 테스트 브랜치 불변.
- 정확한 공개 후보 `npm test` 1043/1043, 실패·건너뜀 0; `npm run build:web` 성공(`game-c1b1b86a21124fd7.mjs`, 1,686,377 bytes). 공개형 7초 390px 50마리 기존/후보 실제 Nari UI 비교: 동일값 재기록 172→0회, 실제 갱신 6회. 보상 가능 18→17, 배지 24→23, UID1 반짝이 3개·재접속 중복 수령 차단 동일, 오류 0. 공개 후보 별도 격리 390px 50마리 30.1초·15초마다 2회 별 목록→상세→도감→홈, 모달 내부 0 및 입력 잠금 해제, 50마리·각 별 재화 표식 유지, 재접속 UID/종/XP/보관/이야기·재화·선물·재료 일치, 오류 0. 방 DOM 2905→2976(교감 도크 포함)→2905, 리스너 131→132→131, GC 후 JS 힙 5.71→6.54→5.76 MiB. 5초 프레임 샘플 p95 33.4/50ms, 해당 환경의 짧은 표본이며 일반 실기기 성능으로 해석하지 않음.
- [7단계 테스트판 검증](#bond-long-stage7)은 9/24마리 각각 3분, 50마리 600.2초(10회) 및 재접속, 360px/390px 교감 접근성 검증의 근거로 보존. 기존판 10분 전체 비교 미완료, 프레임 지연과 힙 소폭 증가 관찰. 30분 및 저사양 iOS/Android 실기기·발열/배터리는 여전히 미검증. 보상 변화·저장 형식·성장이나 교감 정책 변경 없음.
- 실제 공개 Chromium: 배포 전 기존 번들 `game-a739e24245dad0c6.mjs`·UID2 솔라 빛방울·골드 275·반짝이 24 표시를 읽고 배포 성공 후 새로고침. 신규 번들 `game-c1b1b86a21124fd7.mjs` 일치, UID2 및 재화 유지, 솔라 일일 반짝이 표식 2개 확인. 나리 홈 배지 1→오늘 탭의 솔라 “행성 고리 곁에 있고 싶어.” 고마움 받기 3반짝이 버튼 표시→닫기 후 모달 자식 0, 배지 및 재화 유지. 실제 공개 저장에서 보상 수령/소비/초기화하지 않음. 게임 오류 미관찰(브라우저 확장 메타데이터 제외). 실제 공개판은 1마리 저장으로 확인했으므로 50마리 수치는 로컬 격리 공개 후보 및 앞선 테스트판 검증과 구분한다.
- [성장 정책](dust-growth.md#bond-public38) · [모션 가이드](design/motion.md#bond-public38) · [현행 배포 기준](save-release.md#current-preview). 비공개 테스트 주소/관리 링크는 공개 위키에 기재하지 않음.

<a id="bond-long-stage7"></a>

## 2026-12-16 · 7단계 교감 장시간 안정성 개선 (테스트판)

- 6단계 테스트 `7fb51b0`을 기준으로 [테스트 커밋 `cf011fb`](https://github.com/crazyjamy/dustgame/commit/cf011fb6d9f9b8b20662e4a85173239905efd34b); 변경 5개 경로(`web/dust-life.mjs`, `web/dust.mjs`, `tests/life-refresh.test.mjs`, `tests/scroll-performance.test.mjs`, `tests/qa/bond-long-play.mjs`), 원격 변경 경로와 로컬 해시 일치. 테스트 배포 성공. 공개 6단계 `6c51d30`은 유지(이번 7단계 미승인/미배포). 성장·취향·기억·보상·저장·모션 정책 변경 없음.
- `npm test` 1064/1064, 실패·건너뜀 0. 최초 DOM 테스트 도구의 `getAttribute` 모사가 없어 1063/1064였으며 모의 DOM을 실제와 일치시키고 전수 재실행했다. `npm run build:web` 성공: `game-c4753288662001c7.mjs` (1,696,193 bytes). 0/1/9/24/50마리 및 날짜·공간·보관·탐험·위치 변경에 대한 기존 판정과 보상, 후일담 및 중복 수령 차단 회귀 검증.
- 생활 배치/부탁 전체 계산(동일 상태, Node.js 30회 중앙값, ms): 9마리 0.194→0.073, 24마리 1.039→0.130, 50마리 13.948→0.359(약 97.4% 감소). 전체 렌더링 속도가 아닌 해당 연산만 비교. 격리 Chromium 390px, 50마리 및 모아 보유 7초 대표 장면에서 동일 값 재작성 대상 171→0회, 변경 값은 갱신(후보 9회). 실제 수령 비교: 보상 가능 18→17, 나리 총 배지 24→23, UID1 고마움 3반짝이, 재접속 시 중복 수령 불가; 오류 없음.
- 실제 테스트판 DEV 격리: 신규 번들명 확인, 50마리 장면, 나리 오늘 솔라 고마움 수령(18→17, 배지 24→23, 반짝이 6→9), 새로고침 후 보상과 50마리 유지. 별·보상 검색→프리즘성 Lv.5→상세→감람석 결정 선물, 대사 “함께라서 색이 하나 더 늘었어.”, 오늘 선물 완료·첫 선물 기억, 본체 모션 없음/표현 1개→0개, 본체 soft-wobble 복귀, 닫기 후 UID50 선택 및 모달 자식 0. 최초 목록 클릭 후 검색 요소 로딩 지연으로 재확인했으며 이후 경로 정상. 게임 오류 미관찰(브라우저 확장 메타데이터 로그 제외).
- 장시간 검증은 격리 localhost, 실제 경과 시간(가속 아님), 390×844 모바일 에뮬레이션·Chromium 158.0.8127.0. 각 60초마다 별·보상 목록→별 선택→상세 닫기→모은 별→홈→UID1 복귀, 25초 rAF 샘플, CDP GC 후 힙과 DOM/리스너/문서·애니메이션 측정. 최초 기존판 50마리는 361.1초(6회)까지 확인 후 고정 1.5초 대기로 모달 자식 366개가 남은 순간을 측정하여 실패; 후보 초기 60.3초 후에도 동일. 실제 종료 상태 및 자식 제거, 입력 잠금 해제 조건을 기다리도록 자동 테스트 교정. 이 실패만으로 누수나 기존/후보 버그로 단정하지 않음.
- 후보 9/24마리는 각 180.1초·3회 및 재접속 모두 완료(초기 고정 대기 방식에서도 실제 모달 0·입력 잠금 해제 확인). 9마리: 방 DOM 708→779/792(일시 표정 13)→779, 힙 5.57→6.67 MiB→재접속 5.73, 리스너 131→132→131. 24마리: 방 DOM 1510→1594(도크 70+1, 일시 표정 13), 동일 3회 유지, 힙 5.63→6.75→재접속 5.71 MiB, 리스너 131→132→131. 각 재접속 별 수·UID·XP·읽은 이야기·재화·선물·재료 일치, 문서 4 유지, 스크립트 오류 0.
- 50마리 모바일 에뮬레이션 추가 교감 경로: 360px 일반/390px 동작 줄이기에서 프리즘성 검색·선택, 미선택 그림자 정지, 선물 1회·재료 5→4·본체 모션 충돌 없음 및 표현 정리, 실제 CDP 쓰다듬기 입력→반짝이 6→10/6→9, UID50·선물 기록·재료 재접속 유지, 오류 0. 360px 최초 시도는 저장 완료를 확인하기 전 300ms 고정 대기 후 보상 비교가 실패했으며 저장 결과를 기다리도록 보강한 재검증에서 양쪽 통과. 이 상세 장면은 스크롤할 콘텐츠가 없어 별도 스크롤 검증은 하지 않았음.
- 재실행 명령: `npm run build:web` 후 localhost에서 `web/dist` 서비스, Playwright Chromium 준비 후 `COUNTS=9,24,50 SECONDS_PER=600 CHECKPOINT_SECONDS=60 node tests/qa/bond-long-play.mjs` (기본값 동일, 각각 10분). 실행 환경에 따라 CHROMIUM_PATH/CHROMIUM_ARGS/QA_URL/WIDTH 선택 가능. 본 작업은 9/24마리 180초씩 및 50마리 600초를 선택해 별도 격리 저장으로 실행했다. 네트워크 외부 요청 차단, 일반 사용자 저장 미수정.
- 후보 50마리 600.2초·10회 후 재접속까지 완료(`bond-long-play.mjs` 종료 0). 첫/마지막/재접속 방 DOM 2905→2976→2905; 중간 2989는 도크 70+1과 단일 감정 13, 480초에는 도크 닫혀 2905. 실제 모달 자식 10회 모두 0, 입력 잠금 해제, 골드·반짝이 표식 각각 50 유지. CDP 노드 초기 4562→반복 일반 4668(일시 최대 4681)→재접속 4562, 리스너 131→132(반복 내 일정)→131, 문서 4 일정. 방 실행 애니메이션 31→36(도크), 일시 감정 39→36, 재접속 31. GC 후 JS 힙 MiB 5.77→1분 6.40→10분 6.99→재접속 5.77; 소폭 증가 기록, 10분 내 반복 DOM/리스너 누적 미관찰이나 힙 누수 없음을 단정하지 않음. 모달 실종료 대기 145~1811ms. 재접속 UID/종/XP/보관/이야기·골드·반짝이·선물·탐험 재료 일치, 오류 0.
- 프레임 간격: 390px 25초씩 측정, 50마리 후보 초반 p95 216.5~550ms, 후반 7~10분 83.3/83.3/50/50ms, 마지막 p50 16.7ms; 기존 50마리 6회 p95 216.7~1583.3ms. 다른 QA 브라우저 병행/공유 워커 부하가 달라 A/B 프레임 속도 우열 또는 최저 FPS 보장으로 사용하지 않는다. 9마리 p95 266.6~350ms, 24마리 166.7~183.3ms도 동시 부하 조건. 30분 이상, 단독 통제 환경 성능, 저사양 iOS/Android 실기기 프레임·발열/배터리 및 7단계 공개판은 미검증. 현 교감·성장 정책 보존 우선, 실기기 및 추가 장시간 검증 이후 공개 여부 판단.
- [성장 정책](dust-growth.md#bond-long-stage7) · [모션 가이드](design/motion.md#bond-long-stage7). 테스트 주소/관리 URL은 공개 위키에 기재하지 않음.

<a id="bond-public37"></a>

## 2026-12-16 · 6단계 교감 최종 통합 및 밀집 그림자 최적화 공개 배포

- 담당자 공개 승인에 따라 1~5단계가 적용된 공개 main `66c0794`에 6단계 변경만 통합했다. 공개 [6c51d30](https://github.com/crazyjamy/dustgame/commit/6c51d300030187b98203f6f8f3b5e6696c0c996b) · `1.13.81-7fb51b00-public.37` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49789128945). 총 7개 경로: 밀집 그림자 CSS, 재초대 UID 관련 주석, 통합·밀집 회귀 테스트 2개, 브라우저 QA 스크립트, HTML 스타일 캐시 키, VERSION. 그 밖의 기존 공개 코드·GTM·Pages 설정·DEV 접근 제한·저장 방식 유지. 실제 재초대는 동일 UID이며 선물 날짜·기억 유지. 규칙이나 저장 필드 변경 없음.
- 정확한 공개 후보에서 `npm test` 1036/1036, 실패·건너뜀 0. `npm run build:web` 성공. JS 번들 `game-a739e24245dad0c6.mjs` 동일(모듈 수정은 주석만); CSS 키 `bond-public37`. 후보와 커밋의 변경 경로 해시 및 전체 트리(349개 파일) 일치 확인.
- 실제 공개 게임 Chromium 재접속: 기존 솔라 빛방울(Lv.2) 선택, 골드 275·반짝이 24·미수령 반짝이 2개 표시 유지. 실제 로드된 `live-star-motion.css?v=bond-public37` CSSOM에서 `.dense-life`의 미선택·비반응 별 그림자를 포함하는 animation:none 규칙 확인; 선택 솔라의 그림자는 `shadow-breathe` 유지. 기존 JS 번들 동일 로드. 실제 보상/소비는 실행하지 않았다.
- 이전 [6단계 검증](#bond-final-stage6)에서는 50종 선물·선호 설치물·친구 후일담·보관·합치기·마지막 관측·배웅·동일 UID 재초대 및 저장 회귀, 390px Chromium 밀집 24/50마리 애니메이션 50→27/80→31개(기존 60초, 수정 30초 조건)를 검증했다. 이번 공개 브라우저는 기존 1마리 저장이므로 50마리 재현과 새 성능 수치 측정은 수행하지 않았다. 저사양 장시간 및 iOS/Android 실기기도 미확인.
- [교감 정책](dust-growth.md#bond-public37) · [모션 가이드](design/motion.md#bond-public37). 교감 1~6단계 공개 완료; 기존 테스트 이력 보존.

<a id="bond-public36"></a>

## 2026-12-16 · 별 50종 교감 확장 1~5단계 공개 배포

- 담당자의 공개 요청에 따라 기존 공개 main `210be98`의 23개 경로에 직전 공개 검증 이후 교감 개선의 변경분(테스트 `5abc81f` → `3e72aff`, 6개 커밋)만 3방향 대조·통합. 공개 [66c0794](https://github.com/crazyjamy/dustgame/commit/66c07944d1602f7b97c8bb0404d430336fd4c3d4), 빌드 `1.13.81-3e72aff1-public.36`, [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49770034302). 공개 전용 GTM·Pages 설정·네이티브·기존 저장 방식과 접근 제한 유지; 테스트 주소를 추가하지 않음. 교감 재현용 3개 장면은 기존 DEV 호스트 제한 내부로만 연결하고 다른 테스트 전용 장면은 빼었다.
- 공개 후보 정확한 소스 `npm test` 985/985, 실패·건너뜀 0; `npm run build:web` 성공 (`game-a739e24245dad0c6.mjs`). 최초 빌드 테스트는 esbuild 미설치로 984/985였고, 잠긴 의존성 설치 후 전수 재실행하여 통과. 후보와 원격 트리 전체 파일 해시 일치, 승인 범위 외 변경 없음. 공개 후보와 테스트 채널은 검증용 파일 구성이 달라 전체 테스트 개수가 서로 다름.
- 실제 공개 게임 Chromium 1363px: 신규 번들 동일 로드 확인. 기존 생활 수첩의 솔라 개인 행동과 과거 기록 유지 → 닫기 → 솔라 빛방울(Lv.2) 선택 → 별 상세보기에서 비언어 표현 ‘작은 온기를 향해 몸을 살짝 포개요.’ 및 `data-bond-stage=2`, 직접 대사 표식 없음 확인 → 함께 쓴 이야기에서 성장 1/5, 행성 고리 읽은 후일담 1편 유지 → 새로고침 후 솔라 Lv.2·골드 275·반짝이 24·미수령 반짝이 2건 그대로. 실제 보상 수령이나 선물 소비는 수행하지 않음. 게임 스크립트 오류는 관찰되지 않음(브라우저 확장 메타데이터 오류는 제외).
- [정책](dust-growth.md#bond-public36) · [모션 가이드](design/motion.md#bond-public36). 50종·다중 밀집 장면은 기존 테스트판 및 공개 후보 자동 검증 근거이며 공개판 실기기 iOS/Android, 50종 모든 시각 장면, 30분 렌더링·저사양 발열/프레임 실측, 모바일 공개판 개별 보상 수령은 미확인. 별 종·성장 원고·획득 조건·보상량·저장 필드 추가 없음.

- 작업 중 별도 6단계 밀집 그림자 최적화가 테스트판에 추가되어 당시 공개 커밋에는 포함하지 않았으며, 후속 [6단계 공개 배포](#bond-public37)로 반영했다. [당시 6단계 검증](#bond-final-stage6).

<a id="bond-final-stage6"></a>

## 2026-12-16 · 6단계 교감 최종 통합 검증 및 그림자 최적화

- [테스트 커밋 `7fb51b0`](https://github.com/crazyjamy/dustgame/commit/7fb51b00f224b8af084d31b9fec5701ee00514b8), 부모 `3e72aff`, Vercel success. 변경 5파일(밀집 그림자 CSS, 재초대 주석 바로잡기, 통합 회귀 테스트, 밀집 테스트 보강, 브라우저 QA 스크립트). 기존 50종 교감 표현 및 실제 재화 규칙·저장 필드 유지. `npm test` 1057/1057, 실패·건너뜀 0; `npm run build:web` 성공, JS 번들 `game-4dcfc7dde25080e8.mjs` 동일. 첫 전체 테스트 1056/1057은 실행 환경 esbuild PATH 누락으로 hosted-build 1개 실패; PATH 정상화 후 전체 통과.
- 신규 50종 통합 회귀: 실제 선물·선호 설치물 Lv.3 기억·친구 후일담 생성/열람 → 보관 → 복원·꺼내기 → 동일 종 합치기 → 성장 이야기 5편 읽기 → 마지막 관측 → 개별 배웅 → 복원 → 동일 UID 재초대. 선호 선물 날짜, 친구 UID, 추억, 읽은 이야기, 당일 제한, 재료 1회 차감과 재초대 중복 방지. 신규 그림자 범위 테스트 1개. 작업 시작 공개판 `210be98`의 실제 111개 웹 모듈 SHA를 로컬 원본과 대조. 해당 코드에서 생성한 50종×은하계/보관/배웅(150개) 저장을 테스트판→공개판 복원해 핵심 상태·재화·선물·기억 일치 확인. 실제 유저 개인 저장을 가져오지 않은 격리 데이터.
- **브라우저 성능**: Chromium 158 headless, 모바일 390×844, Lv.100 단일 공간, 전 별 Lv.5/골드·반짝이 준비. 기존 후보 9/24/50마리 각각 60초, 최적화 후보 24/50마리 각각 30초. 매 10초 DOM·애니메이션 및 rAF 프레임, CDP 강제 GC 후 JS 힙 측정. 디렉터리 → 별 상세 열고 닫기 → 모은 별 → 은하계 5회씩. 본 기기/측정 시간 차이와 공유 실행 환경 영향으로 절대 FPS 판단·정식 성능 통과 아님.
  
| 마릿수/버전 | 공간 DOM(시작→대기→5회 전환) | 대기 애니메이션 | 프레임 간격 p50/p95 ms | GC 후 JS 힙 MB(시작→대기→5회) |
|---|---|---:|---:|---|
| 9 기존 60s | 708→708→708 | 78→78 | 16.7/150 | 5.57→5.80→6.64 |
| 24 기존 60s | 1510→1510→1510 | 50→50 | 83.3/233.3 | 5.66→5.88→6.72 |
| 50 기존 60s | 2905→2905→2905 | 80→80 | 100/366.6 | 5.75→5.98→6.76 |
| 24 수정 30s | 1510→1510→1510 | 27→27 | 50/233.3 | 5.63→5.91→6.77 |
| 50 수정 30s | 2905→2905→2905 | 31→31 | 66.7/266.7 | 5.71→6.05→6.85 |

- 모든 25회 화면 왕복에서 상세 모달 내부 DOM 0(닫힘 후), 별 수 유지·페이지 오류 0. 문서 4 유지, CDP 리스너 131→132 이후 유지; 회차별 힙의 약 1MB 상승은 관찰되나 이번 짧은 반복만으로 누수 여부 확정 불가. 50 수정 후보의 선택 후 31~36개(선택 별 상태에 따라 변동), 골드·반짝이 표식 각각 50개 및 선택 그림자 1개. 기존 대비 비선택 그림자 49개 정지. 수정 후 p95 지연 여전.
- 로컬 동일 결과물 모바일 360px 일반/390px 동작 줄이기: 실제 별 목록 검색→프리즘성 선택→별 상세→선호 재료 선물→재료 5→4, 선물 중 몸 애니메이션 none, 감정 레이어 1→0, 선물 중 터치 차단, 실제 쓰다듬기 반짝이 6→9 및 손길 응답, 새로고침 후 선물/재료/UID/50마리 유지, 페이지 오류 0. 해당 상세는 측정 viewport에서 별도 스크롤 컨테이너가 없어 스크롤 재검증 대상 아님.
- 실제 Vercel 수정 배포판 DEV 50마리에서 그림자 1개, 선택 변경 1→50·이전 그림자 none·프리즘성 shadow-breathe, 상세/선물/모션 중 몸 애니메이션 none·표정 레이어 1→0·당일 선물 완료/다시 교감 가능 확인. 일반 유저 데이터 불변(DEV 격리).
- **공개 상태:** 작업 중 공개 main이 별도 변경 `66c0794`(이전 1~5단계 교감 배포 커밋)으로 진행됨을 확인. 해당 공개 CSS는 이번 그림자 변경을 포함하지 않는다. 이번 작업은 테스트 브랜치만 수정했으며 공개 배포 요청은 별도 승인 필요.
- 재현용 [자동 통합 테스트](https://github.com/crazyjamy/dustgame/blob/7fb51b00f224b8af084d31b9fec5701ee00514b8/tests/bond-final-integration.test.mjs), [브라우저 성능 QA 스크립트](https://github.com/crazyjamy/dustgame/blob/7fb51b00f224b8af084d31b9fec5701ee00514b8/tests/qa/bond-final-soak.mjs) (별도 Playwright Chromium 환경). 미검증: 실제 iOS/Android 저사양 기기, 10~30분 이상 연속/반복, 실기기 프레임, 물리 메모리/전력. 공개 이번 수정 미반영. [성장·교감 정책](dust-growth.md#bond-final-stage6) · [모션 가이드](design/motion.md#bond-final-stage6).

<a id="daily-bond-stage5"></a>

## 2026-12-16 · 5단계 일상 교감·기억 테스트 적용 및 검증

- 테스트 커밋 `3e72aff` (이전 `37745de`), Vercel success. 실제 1363×936 테스트 모듈 `game-4dcfc7dde25080e8.mjs`이 로컬 빌드와 일치. 공개 main `210be98` 유지(공개 미배포). 정확한 후보의 4개 파일만 변경. 로컬 기준 원격 웹/테스트 기준 파일 일치 확인(로컬에 없는 기존 README·Vercel 설정·공유 커버는 원격 보존).
- `npm test` 1006/1006 통과, 실패·건너뜀 0. `npm run build:web` 성공. 신규 52개 테스트: 50종×Lv.1~6×31일 모의 날짜(9300조합), 다음 날 변화·동일일/복원 안정성, 50종×9가지 격리 교감 상황(Lv.6 450조합), 실제 선물/개체·날짜 검증, 종류 기호만으로 추억 노출 금지, 읽은 친구 대사 우선·자정 경계·건너뛴 날짜·무변경 저장 확인.
- 동일 로컬 빌드 12개 대표 DEV 장면: 360px Lv.1~5 일상/기억 없음/첫 선물/선호 선물, 390px Lv.6 설치물·읽은 설치물/항로 후일담·5편 완료·영어 선물/항로, PC 1280px 기본. 별 상세·초기 두 번째 손길·서체/가로 넘침/브라우저 오류 0 확인. 최초 DEV 영어 테스트 설정이 일반 저장소에만 입력되어 실패해 연습 설정에도 입력 후 정상 확인(게임 코드 번역 문제가 아니었음). 일부 초기 키보드 선택은 재시도에서 실제 포인터 클릭으로 확인. 일반 플레이 격리 390px 브라우저 날짜 변경과 새로고침 5회: 기본→일상→기본→실제 선물→당일 동일 회상. XP·읽은 이야기·선물 기록·재료·골드·반짝이 수량 유지. 실제 31일 연속 플레이는 아님.
- 실제 테스트판 DEV에서 솔라 일상/기억 없음/선호 선물, 움브라 설치물, 로제타 항로, 리라 설치물 후일담, 네뷸라 5편 완료 대사 및 모션 확인. 솔라 별 상세 → 함께 쓴 이야기 → 좋아하는 재료를 발견한 날에서 소행성 암석 조각 실제 연습 기록과 회상 문구 대조. 5편 완료 장면의 첫 빠른 연속 버튼 시도에서 모달이 열린 상태여서 동일 버튼 재실행 후 일치 확인. iOS·Android 실기기 및 장기간 저사양 성능, 모든 300개 장면 육안 확인은 미실시.
- [정책](dust-growth.md#daily-bond-stage5) · [모션 가이드](design/motion.md#daily-bond-stage5). 새로운 영속 키/보상/출석 정책 없음. 공개 반영 별도 승인.

<a id="growth-bond-stage4"></a>

## 2026-12-16 · 4단계 성장별 교감 테스트 적용 및 검증

- 테스트 커밋 `37745de` (이전 `7b6cad0`), Vercel success. 실제 1363×936 테스트판 모듈 `game-02616ba6b57c7e2a.mjs`이 로컬 웹 빌드와 일치. 공개 main `210be98` 유지(공개 배포 없음).
- `npm test` 954/954, 실패·건너뜀 0, `npm run build:web` 성공. 50종 × Lv.1~6 전체 300조합 데이터 확인(고유 모션 보존, 단계별 한·영 문구, DEV 장면·저장 복원, 원본 이야기 및 보상 정책 비변경, 친구·후일담 우선 조건). 기존 서체 회귀 테스트는 대사 조건부 속성 검증으로 확장.
- 동일 로컬 웹 빌드 대표 16장면: 모바일 360px·390px 각각 Lv.1~6, PC 1280px, 영어 Lv.2/6, 동작 줄이기 Lv.1. 11장면 실제 별 클릭, 나머지 5장면 키보드 선택으로 상세 이동. 초기 단계 드래그 쓰다듬기→두 번째 탭, 중앙 모션/기본 호흡 비중복, 명조/고딕, 모바일 가로 넘침 없음, 브라우저 오류 없음 확인. Lv.6 안내가 나타나는 한 390px 초기 포인터 시도는 상세 이동 기한 초과로 이후 키보드 경로에서 확인함(모든 포인터/실기기 검증으로 과대 해석하지 않음).
- 실제 테스트판 DEV 선택 경로에서 솔라 Lv.1, 움브라 Lv.2, 로제타 Lv.3, 네뷸라 Lv.4, 리라 Lv.5, 솔라 Lv.6 표시·5가지 고유 모션·서체·단계 확인. Lv.6 축소 안내 확인 이후 별 상세 진입, 솔라 대사 명조 확인. 기기 네이티브 Safari/iOS·Android 실기기, 300개 장면 전수 시각 확인, 실제 저사양 장기 프레임 측정은 미실시.
- [성장 및 교감 정책](dust-growth.md#growth-bond-stage4) · [모션 가이드](design/motion.md#growth-bond-stage4). 기존 설치물·친구·교감 보상·저장 구조 유지. 공개 반영 별도 승인.

<a id="relationship-care-followup-test"></a>

## 2026-12-16 · 교감 배치 후속 1~3순위 테스트 배포 및 실제 확인

- 담당자의 테스트 브랜치 반영 승인 후 로컬 검증 7개 파일만 반영. 테스트 커밋 `7b6cad0`, Vercel success, 실제 로딩 모듈 `game-d0d2448bd37a16ae.mjs`가 로컬 웹 빌드와 일치. 공개 main `210be98` 유지, 공개 배포 없음. `npm test` 903/903 통과, 실패·건너뜀 0, `npm run build:web` 성공(기존 바이너리 공유 커버는 로컬 비교에서 제외, 원격 기존 파일 유지).
- [정책](dust-growth.md#relationship-care-followup-review) · [모션 가이드](design/motion.md#relationship-care-followup-test): 50종 좌표 중복 해소, 2마리 이상 별·보상 목록, 실제 개체 UID 친구 확인, 친구/취향 우선 배치 및 실제 거리 표시, 선택 Lv.5+ 개인/친구 모션 교대. 두 방식의 장단점은 그대로 표시하며 보상·기존 수동 위치·기록 정책 변경 없음.
- 실제 테스트 서비스 Chromium 1363×936, DEV '교감 성능 · 별 50마리' → 공간 → 친구·취향을 고려해 나누기. 친구 우선 기존 49쌍 중 같은 공간 40·실제 근처 34(취향 근처 14/50), 취향 우선 50/50 선호 가구 근처(기존 친구 실제 근처 2/49). 취향 전환→취소 후 50마리 유지, 친구 우선 적용 후 총 50마리·가구 10개 보존, 공간별 9/9/9/7/6/5/5 및 빈 공간 4개. 첫 공간 중심 선택 9/9, 목록 검색 9개 행·44px(전환 완료 후 확인), 트리톤 검색 1건→선택 UID 33→고유 말풍선/모션→친구 놀이 모션(동시 클래스 없음)→새로고침 후 공간 1·트리톤 선택 유지. 실제 보상 지급 조작은 이번 서비스 검증에서 미실시. 직전 동일 빌드 로컬 모바일 360·390px 취향 우선 적용/중심 선택 9/9 및 재접속, 프리즘성 고유→친구 낮잠 확인.
- 남은 QA: 실제 iOS·Android 기기 성능/터치, 모바일 친구 우선·전체 공간 실제 보상 수령 및 장시간 플레이. 성장 단계별 개별 모션과 장기 기억 확장은 별도 후속 단계. 공개 배포는 별도 승인 전 하지 않는다.

<a id="relationship-care-followup-review"></a>

## 2026-12-16 · 배치 후 교감 1~3순위 로컬 개선 검증 (테스트 배포 대기)

- [후속 개선안](dust-growth.md#relationship-care-followup-review)에 정책 제안과 수치 기록. 자동 좌표 중복 개선, 2마리 이상 선택·개별 보상 목록, 실제 UID 일치 친구 대사, 친구/취향 우선 배치 및 실제 거리 비교, 선택된 성숙 별의 개인·친구 모션 교대.
- 동일 소스에서 `npm test` 903/903 통과, 실패·건너뜀 0; `npm run build:web` 성공. 격리된 로컬 Chromium 360·390px에서 두 방식 미리보기 전환 → 취소(50종 그대로) → 취향 우선 적용 → 첫 공간 9/9 직접 탐색 및 중심 선택 → 목록 44px 이상·검색·프리즘성 선택 → 재접속 시 공간과 선택 유지. 390px에서 프리즘성 개인 모션 → 약 9초 후 친구 낮잠 모션(동시 적용 없음), 스크립트 오류 없음. 기존 수동 좌표·재화·관계 기록 보존 및 두 배치 모두 50종 좌표 분리 회귀 테스트 포함.
- PC 친구 우선 실제 적용 경로는 추가 확인 필요. 원격 저장소 전송 권한 검토로 테스트 서비스 배포 전 단계에서 중단; 공개판은 변경하지 않았다. 배포 후 같은 경로 및 실제 iOS/Android 기기 성능·터치 검증 필요. 성장 단계별 표현·지속 기억 정책은 후속 검토.

<a id="dense-care-improvement"></a>

## 2026-12-16 · 50종 교감 밀집 선택·보상·배치 개선 (테스트판)

- 사용자 승인에 따라 후속 검토의 1~4순위 구현: 밀집 보상 표식/선택 분리, 별·보상 목록과 이름 검색, 친구·선호 설치물 고려 선택적 공간 미리보기, 정적 표식 및 밀집 자동 격자 표시 개선. 생산/수령/저장 데이터·모아·9마리 이하 방식 유지. 다른 공간·수동 좌표는 변경하지 않으며 확인 전 자동 이동하지 않는다.
- 테스트 브랜치 변경 `3c6cf9f` (공개판 배포 없음), 자동 테스트 899/899, 웹 빌드 완료. 로컬 격리 360·390px에서 골드·반짝이 100개가 떠 있어도 중심 선택 50/50. 390px 이전 8/50, 직접 선택 14→50, DOM 3604→2905, 실행 애니메이션 132→80. 목록 150개 선택/보상 버튼 높이 44px 이상, 이름 검색/프리즘성 골드 28 및 반짝이 1 수령·버튼 비활성화·교감 도크 연결 확인. 배치 취소 및 적용 뒤 재접속 확인(50마리 유지, 8공간, 모든 선호 설치물과 같은 공간 유지, 기존 친구 49쌍 중 9쌍 같은 공간 유지; 거리는 달라질 수 있음).
- 상세: [별 수집과 성장](dust-growth.md#dense-care-rewards), [모션과 접근성](design/motion.md#dense-reward-targets). 실기기 장시간 성능 및 직접 배치 중첩에 대한 추가 검증은 미완료이며 공개 반영은 별도 승인 후 진행.

<a id="bond-density-followup"></a>

## 2026-12-16 · 50마리 밀집 선택 영역·보상 표시·장시간 관찰 후속 검토 (검토 중)

기준: 테스트 `a0699af`와 동일 빌드 `game-6f8411a492f27f52.mjs` (Vercel success). 로컬 격리 Chromium 360×844·390×844·1280×900, Lv.100 / 50종 각 1마리 / Lv.5 / 한 공간 / 선호 설치물 10개, 일반 플레이 저장과 분리. 이번 작업은 재현·검토이며 운영 정책이나 코드는 변경하지 않았다.

- 화면 내 5 CSS px 간격으로 실제 최상단 포인터 대상(`elementFromPoint`)을 표본 검사했다. 360px·390px 모두 50마리의 선택 지점이 검출됐지만 버튼 중심을 자기 별로 인식하는 것은 40/50, 유효 연속 정사각 표본 24px 미만 17마리(최소 15px/10px). PC 1280px도 중심 40/50, 24px 미만 11마리. 390px에서 보상 표시가 없을 때 중심 10개는 다른 별로 판정.
- 보상 준비 조건(골드 50개·반짝이 50개 표시)의 390px 표본에서 별 선택 가능 지점 검출 14/50, 중심 자기 별 8/50, 표본 24px 이상 0/50. 중심 41개는 골드, 1개는 반짝이 버튼이 가로챔. 36마리는 표본상 선택 지점 없음(격자 표본이므로 아주 작은 미검출 영역의 존재까지 배제하지 않음). 방 하위 DOM 3,604개/실행 애니메이션 132개. 보상 수령 기능은 막지 않고 별 선택과 수령 터치 영역을 분리하는 개선이 최우선.
- 실제 390px 공간 메뉴 → 고르게 나누기 → 확인. UI에서 40마리가 선호 설치물과 다른 공간으로 나뉠 수 있다고 안내, 11개 공간 5/5/5/5/5/5/4/4/4/4/4마리 배치 및 보유 50 유지 확인. 첫 공간 5마리 중심 5/5, 24px 이상 5/5. 동일 데이터의 판정 비교: 기존 가까운 친구 대상이 바뀐 별 50마리, 그중 친구 관계 없음으로 바뀐 별 44마리, 선호 설치물과 다른 공간 40마리. 관계를 고려한 선택형 배치가 검토 필요하며 기존 고르게 나누기와 강제 이동을 혼동하지 않는다.
- 390px 현 상태 60초 실제 브라우저 관찰(별도 QA 동시 실행 부하 포함): 별 50마리, JS 오류 0, 직접 표정 레이어 동시 최대 1개. 10초→60초 전체 DOM 2,935→3,548개, 방 하위 DOM 2,804→3,417개, 실행 애니메이션 82→135개. 10초 구간 프레임 간격 p95 350~483ms, 헤드리스 값으로 실기기 FPS/발열 판단 불가. 30분 분량 2초 간격 생활 관찰 함수 900회 가속 계산은 신규 중복 이벤트 0, 생활 기록 55/친구 기록 49/설치물 기억 6 유지. 실제 30분 렌더링·실기기 발열은 미검증.
- 별도 390px 실사용 진입: 루미 탐험 수첩에서 솔라 귀환 보상 수령 → 선호 행성 고리 근접(생활 캐릭터 활성) → 별 상세 → 첫 성장 이야기 개봉(표정 레이어 1/기본 몸 모션 none) → 닫기(레이어 0) → 입력 보호 뒤 귀환 감정(레이어 1/기본 몸 none) → 복원 0. 탐험 종료/재료 1개/읽은 이야기 0번 유지, 오류 0. 여러 귀환 연속/모든 종별 실화면 및 실제 휴대전화 모션·터치 미검증.
- 검토 제안(미확정): (1) 밀집 시 보상 수령 타깃과 별 선택 타깃 분리, 선택 별의 보상·상세로 명확히 접근, 모아/보상 수치/수령 제한 유지. (2) 자동 강제 분산 대신 한 공간 6~9마리를 권장하고 다른 공간 이동 시 친구·선호 설치물 동반 배치 제안 및 사전 미리보기. (3) 준비된 보상 표시의 정적화 및 30분 이상 실기기 성능·발열 검증. 별 종 수·자리 수·골드·반짝이·친구·선호 및 공개 게임에는 변경 없음.

<a id="bond-density-qa"></a>

## 2026-12-16 · 교감 성능과 모션 충돌 점검 및 테스트판 적용

[a0699af](https://github.com/crazyjamy/dustgame/commit/a0699af6576cde34c92907437d285eec39d71f5a) · Vercel success · `npm test` 896개 통과/실패 0/건너뜀 0, `npm run build:web` 성공 (`game-6f8411a492f27f52.mjs`). 기존 50종 개별 프로필/선물 문구/기억/획득 조건 유지. 공개판에는 반영하지 않음.

- 동일 장면에서 50종 각 1마리, Lv.5, Lv.100 한 공간, 선호 설치물 Lv.3. 기존 생활 판정을 따르는 장면 일회성 계산·DOM 변경 조건부 적용. 0/1/2/9/10/25/50마리, 공간 분리·보관·탐험·위치 변경·동종/다른 종 상대 순서를 기존 판정과 대조. 반복 관찰의 중복 기록 금지와 DEV 재현 저장 복원 검증.
- 로컬 동일 Chromium 모바일 360/390px 8.5초 관찰: 실행 중 반복 애니메이션 각각 346→82개, 별 DOM 변경 200→0회(안정 구간), 전체 방 DOM 변경 256/258→56회. 별 50마리 관찰 함수 100회 샘플 중간값 2.797→0.129ms(p95 6.865→0.335ms). 이는 로컬 개발 환경 비교이며 실제 기기의 프레임 성능이 아니다. 프레임 간격 p95 360px 267→333ms, 390px 217→200ms로 혼재; 헤드리스 샘플에서 안정된 FPS 또는 개선된 부드러움은 입증하지 못함.
- 360px 기본/390px 동작 줄이기 로컬 터치 Chromium: 밀집 은하→움브라 선택(친구 낮잠/놀이 클래스)→별 상세→선호재료 선물(5→4, 표정 레이어 1→0, 몸 루프 없음)→쓰다듬기(반짝이 6→10/6→9, 손길 초대)→재접속(50마리/선택/선물 재료·기억 보존, JS 오류 0). 390px DEV 장면→50종 도감 터치 스크롤 0→251px→은하계→새로고침, 별 50마리 유지 및 일반 저장 미변경. 별 상세는 이 장면에서 스크롤할 내용이 없어서 도감 장문 스크롤로 확인.
- 배포된 비공개 테스트판 실화면: 동일 번들 로드, DEV 모드에서 ‘교감 성능 · 별 50마리’ 실행, DOM에 50마리/밀집 모션 클래스 표시 확인. 움브라 선택→친구 낮잠 클래스→상세(달 착륙 포드)→소행성 암석 조각 선물→‘오늘 선물했어요’와 고유 대사, 모션 중 표정 레이어 1개→종료 시 0개/초상 활성 복원. DEV의 별도 탭 기록만 사용. 원격 50마리 실기기 터치·장시간 프레임/발열·전 개체의 겹친 자리 접근성·장시간 스크롤 및 이야기/귀환/설치물 동시 현상은 후속 확인 필요.
- 정책 문서: [별 수집과 성장](dust-growth.md#bond-density-qa), [모션과 접근성](design/motion.md#bond-density-qa). 공개 배포는 별도 승인 후 진행한다.

<a id="bond-profile-50-test"></a>

## 2026-12-16 · 별 50종 개별 교감 프로필 테스트판 반영

[b8c8acb](https://github.com/crazyjamy/dustgame/commit/b8c8acbad631af09200a797382fb46559a714e56) · Vercel success · `npm test` 891개 통과, 실패·건너뜀 0. 웹 빌드 `game-bc13dad4ef3c293d.mjs` 성공 및 배포된 테스트 주소에서 동일 파일 로드 확인. 기존 5종과 추가 45종의 개별 취향 행동·대사·동작·일상·회상을 한영 연결했다. 설치물/재료 매핑, 기존 저장·성장·보상·선물 동작 유지. 기존 손길 기록 3종 유지. 50종 저장 왕복 및 200가지 선물 모션 기존 코드 일치. 로컬 360px 한국어 4종·390px 영어 4종 실제 상세→선호→추억→재접속 기록 유지, PC 선택 말풍선 1개 확인. 배포판에서 기존 솔라 생활 수첩의 새 기록/과거 기록 및 솔라 상세→행성 고리 확인. 원격 모바일 전 종·iOS/Android 실기기 및 50마리 장시간 성능은 미검증. 공개 게임 변경 없음. [교감 정책](dust-growth.md#bond-profile-50-test).

<a id="mobile-75-78-public"></a>

## 2026-12-16 · 7-5~7-8 추억 앨범과 나리 성장 이야기 공개 배포

공개 커밋 [210be98](https://github.com/crazyjamy/dustgame/commit/210be986a7fe0865145142c105f224ae32d0e622), 빌드 `1.13.81-5abc81f3-public.35`. [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49702597512). 공개 후보에서 `npm test` 815개 통과, 실패·건너뜀 0개. 공개 주소에서 신규 게임 번들 `game-3b22e878e2069b0d.mjs`을 불러와 독립 QA 저장과 모바일 Chrome 360×844·390×844로 재검증했다.

- 나리 → 은하계 성장 → 전체 성장 이야기. Lv.25에서 첫 미열람 Lv.11 구간을 접고 펼칠 때마다 같은 편을 여는 버튼이 하나였다. 읽기 화면의 하단 목록으로 복귀하면 Lv.11 행에 초점이 돌아왔고, 별빛 임무로 돌아가기를 누르면 은하계 성장 탭이 선택됐다.
- 모은 별 → 추억 앨범 → 성장 이야기 → 3페이지 → 25번째 ‘병 옆 종이’(코마 5화) → 하단 목록. 두 폭 모두 선택 탭, 21–30 / 245 페이지, 25번째 행 초점이 복원됐다. 전후 스크롤은 93→93px, 행 상단은 392.09→392.09px였다. iOS·안드로이드 실기기 확인은 요청에 따라 보류했다.

<a id="album-scroll-78"></a>

## 2026-12-16 · 7-8 추억 앨범 목록 위치 복원 수정 (테스트판)

기록을 누를 때 선택 행과 앨범 패널의 스크롤을 보존한다. 배포된 테스트판 Chrome의 360px·390px 격리 화면에서 모은 별 → 추억 앨범 → 성장 이야기 → 세 번째 페이지 → 25번째 ‘병 옆 종이’(코마 5화) → 하단 이야기 목록으로 복귀했다. 두 폭 모두 보이는 행을 화면 좌표로 직접 눌렀다. 전후 스크롤 93→93px, 행 상단 449.09→449.09px, 성장 이야기 탭과 21–30/245 페이지 및 행 초점 유지. 앞선 40px 차이는 이 방식에서 재현되지 않았다. `npm test` 837개 통과, 실패·건너뜀 0개. 테스트 커밋 `5abc81f`, Vercel 성공. iOS·Android 실기기 대기.

<a id="mobile-78"></a>

## 2026-12-16 · 7-8 배포 테스트판 통합 검증 (실기기 대기)

배포판 Chrome에서 나리 → 은하계 성장 → 전체 성장 이야기의 Lv.25 미열람 장면에서 Lv.1 버튼 한 개를 확인했다. Lv.1 열람 장면에서 목록 복귀 시 원래 행 초점, 별빛 임무 복귀 시 은하계 성장 탭 선택을 확인했다.

격리된 245편 앨범에서 모은 별 → 추억 앨범 → 성장 이야기 → 3페이지 → 25번째 ‘병 옆 종이’ → 하단 목록으로 돌아왔다. 360px·390px 양쪽에서 탭, 21–30 범위, 25번째 행 초점은 유지됐다. 실제 스크롤 컨테이너 위치는 93px에서 53px로, 해당 행 상단은 449px에서 489px로 바뀌었다. 정확한 스크롤 복원은 미통과. iOS·Android 실기기 미연결. 게임 코드 변경 및 공개 배포 없음.

<a id="mobile-77"></a>

## 2026-12-16 · 7-7 성장 지도 첫 미열람 이야기 버튼 중복 (테스트판)

나리 → 은하계 성장 → 전체 성장 이야기에서 한국어 360×640 기준 Lv.1을 여는 두 버튼이 같은 화면에 나타났다. 첫 미열람 구간을 펼친 동안에는 공통 목록 행만 표시한다. 로컬 모바일 터치 검증에서 한국어 Lv.4의 첫 편과 영어 390×844 Lv.25의 11편 모두 접기·다시 펼치기 시 같은 편의 버튼이 하나였고, 리더의 목록 버튼으로 선택한 행에 복귀한 뒤 나리의 성장 탭으로 돌아왔다. `npm test` 837개 통과, 실패·건너뜀 0개. 테스트 커밋 `f4b98cb`, Vercel 성공. 배포 주소는 인증 화면으로 연결되어 원격 플레이와 실기기 확인은 미완료.

<a id="mobile-76"></a>

## 2026-12-16 · 7-6 나리 전체 성장 이야기 진입과 복귀 (테스트판)

나리 → 은하계 성장 → 전체 성장 이야기에서 접힌 목록이 화면 아래에 남던 문제를 수정했다. 로컬 테스트 빌드의 모바일 터치 에뮬레이션에서 360×640 한국어 Lv.4와 Lv.100 전체 열람, 390×844 영어 Lv.25에서 Lv.1·100·11 행 이동을 각각 확인했다. 이야기의 목록·뒤로가기, 원래 나리 탭 복귀, 설정에서 성장 지도 열기, 새로고침 후 열람 기록 유지까지 확인했다. 자동 테스트 837개 통과. 테스트 커밋 `4a886e3`의 Vercel 배포 성공. 실기기 검증은 미확인.

<a id="nari-growth-story-inset"></a>

## 2026-12-16 · 나리 은하계 성장 탭의 이야기 카드 정렬

사용자 공개판 모바일 캡처와 같은 Lv.4·604골드·반짝이 12개로 재현했다. 기존 360px 화면에서 카드 왼쪽과 제목·읽음 현황은 x=16px, 미열람 이야기 행의 글자는 x=32px였다. 축약형 제목과 현황에 패널 여백을 적용하고 전체 성장 이야기 버튼을 공통 카드 하단 버튼에 연결했다. [화면 기준](design/screens.md#nari-growth-story-inset) · [테스트 커밋 bd6fa37](https://github.com/crazyjamy/dustgame/commit/bd6fa372d33d415087cac1145548c39db7eeb23e).

로컬 터치 Chromium 한국어 360×640 및 영어 390×844에서 세 글자 시작선 x=32px, 카드 하단 버튼 높이 44px와 가운데 정렬, 가로 넘침 0px 확인. 첫 미열람 이야기 열기 → 나리 복귀, 전체 성장 이야기 → 은하계 성장 지도 진입을 확인했다. 두 결제 버튼은 각각 2,996골드와 반짝이 888개 부족 상태에서 비활성으로 표시됐다. npm test 837개 통과, 실패·건너뜀 0. 웹 빌드 성공, Vercel success. 배포 주소에서의 인증 후 조작과 휴대전화 실기기는 미확인. 공개 배포 없음.

<a id="mobile-75"></a>

## 2026-12-16 · 7-5 추억 앨범 페이지 유지와 목록 복귀

[테스트 커밋 c3d569f](https://github.com/crazyjamy/dustgame/commit/c3d569f2c2e062ff0be5e226b822d4d414bf80cb) · Vercel success · npm test 837개 통과, 실패·건너뜀 0 · 웹 빌드 성공 · [디자인 기준](design/components.md#album-navigation-75).

은하계 Lv.30, 성장 이야기 25편의 독립 QA 저장으로 별 도감 → 추억 앨범 → 성장 이야기에서 확인했다. 360×640에서 선택된 탭을 다시 누르면 21–25번째 목록이 1–10번째로 초기화됐다. 앨범에서 연 상세의 상단 뒤로가기와 하단 목록은 동일한 부모 목록을 복원했다. 선택 탭에 재진입 동작을 연결하지 않고, 부모가 앨범인 상세에서는 목록 복귀를 공통 하단 버튼으로 통일했다.

수정 빌드의 터치 Chromium 한국어 360×640 및 영어 390×844(위 47px·아래 34px 안전 영역 모사)에서 4개 탭 높이 48px, 선택 탭 한 개만 키보드 탭 순서에 포함, 성장 목록 가로 넘침 없음. 세 페이지를 거쳐 25번째 기록까지 열었다. 같은 탭 재선택 시 페이지와 스크롤 유지, 마지막 편의 다음 버튼 비활성, 이전 편과 다음 편 사이 이동, 하단 목록과 브라우저 뒤로가기로 목록 페이지 복귀를 확인했다. 하단 목록으로 돌아온 뒤 25번째 행에 초점이 복원됐다. 기록 획득·저장 규칙 변경 없음. 배포 주소는 Vercel 로그인 화면이므로 배포 후 원격 조작과 휴대전화 실기기는 미검증이다. 공개 게임 배포 없음.

<a id="mobile-74-public"></a>

## 2026-12-16 · 7-4 나리 설치물 조건 목록과 복귀 공개 검증

[공개 커밋 d7064c9](https://github.com/crazyjamy/dustgame/commit/d7064c9ab4d113d0d8ba969e57710fee644b8de0) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49677406294) · [공개 게임](https://crazyjamy.github.io/dustgame/) · [컴포넌트 기준](design/components.md#nari-requirements-74). 공개 빌드 `1.13.81-4d961c86-public.34`. npm test 814개 통과, 실패·건너뜀 0. 웹 빌드 성공. 공개 주소에서 받은 게임 번들의 SHA-256 앞 16자 `45c0debb6aa417b9`를 배포 후보와 대조했다.

- 일반 모드 독립 QA 저장으로 터치 Chromium 360×640·390×844에서 은하계 → 나리 → 오늘 → 설치물 획득 조건에 진입했다. 두 화면 모두 목록 20개를 확인했다. 손가락 스와이프로 본문이 각각 1,295px·1,023px 이동했고 배경 스크롤은 0이었다. 마지막 ‘혜성 얼음 시료’ 카드의 이름과 획득 조건 전체가 화면 안에 들어왔다.
- 목록을 위로 되돌린 뒤 ‘나리의 오늘로 돌아가기’를 탭해 **오늘** 탭 선택을 확인했다. **은하계 성장** 탭 → 전체 성장 이야기 → ‘별빛 임무로 돌아가기’에서는 **은하계 성장** 탭이 다시 선택됐다. 두 버튼 높이는 모두 44px였다.
- 오늘 → 획득 퀘스트 보기 → 달 착륙 포드 → 상단 뒤로가기에서도 오늘 탭과 그 본문이 복원됐다. 모바일 크기의 터치 브라우저에서 확인했으며 iOS·Android 휴대전화 실기기는 미검증이다.

<a id="mobile-74"></a>

## 2026-12-16 · 7-4 나리의 설치물 획득 조건 스크롤

[테스트 커밋 4d961c8](https://github.com/crazyjamy/dustgame/commit/4d961c865cacbdb49b89200a1b3f1a4e9dfe8b69) · Vercel success · npm test 836개 통과, 실패·건너뜀 0 · 웹 빌드 성공 · [컴포넌트 기준](design/components.md#nari-requirements-74).

360×640 로컬 터치 Chromium에서 은하계 → 나리 → 오늘 → 설치물 획득 조건으로 진입했다. 수정 전 20개 행의 모달 본문이 overflow:hidden이어서 반복 스와이프 후에도 스크롤 위치는 0이고 마지막 행의 상단은 화면 밖 1801px에 있었다. 탭 없는 목록·개별 조건에서 본문을 스크롤하도록 수정하고, 목록과 성장 지도의 복귀 버튼을 하나의 컴포넌트로 통일했다.

수정 빌드의 360×640과 390×844(상단 47px·하단 34px 안전 영역 모사)에서 실제 터치 입력으로 최하단 ‘혜성 얼음 시료’의 전체 조건까지 확인했다. 배경 스크롤은 0이었다. 목록에서 ‘나리의 오늘로 돌아가기’, ‘은하계 성장 → 전체 성장 이야기 → 별빛 임무로 돌아가기’에서 해당 탭 선택, ‘획득 퀘스트 보기 → 달 착륙 포드 → 뒤로가기’에서 나리 화면 복귀를 확인했다. 360px에서 세 탭의 높이는 48px였고 선택 탭만 키보드 탭 순서에 포함됐다. 보호된 배포 주소는 Vercel 로그인 화면이어서 배포 후 원격 조작 및 휴대전화 실기기는 미검증이다. 공개 게임 배포 없음.

<a id="mobile-73-public"></a>

## 2026-12-16 · 7-3 후일담 목록 및 친구 상세보기 공개 검증

[공개 커밋 fa440ca](https://github.com/crazyjamy/dustgame/commit/fa440ca7b59d6e2710d6957975639f771076080b) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49675476353) · [공개 게임](https://crazyjamy.github.io/dustgame/). 공개판에 7-3의 후일담 중복 버튼 제거와 회귀 검사를 반영했다. 빌드 `1.13.81-13449f38-public.33`. npm test 813개 통과, 실패·건너뜀 0. 웹 빌드 성공. 공개 주소에서 받은 게임 모듈의 SHA-256 앞 16자 `ec116f85a12fedff`가 배포 후보와 일치했다.

- 공개판 일반 모드, 독립 QA 저장, 터치 Chromium 360×640. 솔라 합치기 → 새 이야기 → 후일담 ‘행성 고리 곁에서’에서 하단 ‘이야기 목록’ 1개와 본문 ‘은하계에서 만나기’를 확인했다. 본문의 중복 목록 버튼은 0개였고 하단 목록을 탭해 ‘함께 쓴 이야기’로 복귀했다.
- 솔라 상세 → 함께 쓴 이야기 → ‘움브라와 함께한 첫 순간’. 본문 끝에서 ‘움브라 상세보기’ 아래와 하단 탐색 바 사이의 간격은 세로 360×640에서 약 239px, 가로 740×360에서 약 16px였다. 두 화면에서 버튼 중앙을 탭해 제목이 ‘움브라’인 상세 화면이 열렸다. 친구 기록은 세로 화면에서 진입한 후 각 검증 크기로 전환했다.
- 모바일 크기의 브라우저 검증이며 iOS·Android 휴대전화 실기기는 미검증. [버튼 표시 기준](design/components.md#reader-actions-73).

<a id="mobile-73"></a>

## 2026-12-16 · 7-3 이야기 하단 조작과 중복 버튼

[테스트 커밋 13449f3](https://github.com/crazyjamy/dustgame/commit/13449f38aaff4892ae042c50aba10f1581337847) · Vercel success · npm test 835개 통과, 실패·건너뜀 0 · 웹 빌드 성공. [버튼 기준](design/components.md#reader-actions-73).

터치 Chromium의 독립 QA 저장에서 은하계 성장 지도 → Lv.1~3 이야기 → 이전·다음·목록과 솔라 상세 → 함께 쓴 이야기 → 움브라와 함께한 첫 순간 → 움브라 상세를 확인했다. 360×640, 390×844, 740×360에서 본문을 끝까지 내렸을 때 하단 바와 마지막 문장이 겹치지 않았다. 가로 친구 기록은 읽기 화면에서 가로 크기로 전환했고 상세보기와 바 사이에 16px가 남았다. 상세보기 중앙을 누르면 움브라 상세가 열렸다. 첫 편의 이전과 마지막 편의 다음은 비활성, 중간 편은 양쪽 모두 활성. 위쪽 뒤로가기는 진입 경로 복원, 가운데 목록은 해당 목록으로 이동한다. 목록에서 들어왔을 때 두 경로의 도착 화면은 같을 수 있다.

후일담 본문의 ‘함께 쓴 이야기’와 하단 ‘이야기 목록’이 같은 목록으로 연결되어 본문 버튼을 제거했다. 360×640 로컬 수정 빌드에서 별 합치기 → 새 이야기 → 후일담 ‘행성 고리 곁에서’ → 하단 목록으로 ‘함께 쓴 이야기’ 복귀를 확인했다. 공개판은 기존 버전이며, 보호된 테스트 주소의 인증 세션 및 휴대전화 실기기에서의 조작은 미확인이다.

<a id="mobile-72"></a>

## 2026-12-16 · 7-2 탐험 기록의 안전 영역과 터치 스크롤

[공개 소스 9e54171](https://github.com/crazyjamy/dustgame/commit/9e54171769ef1829dad93db453987a203c7be9d9)의 로컬 빌드에서 독립 QA 저장(탐험 기록 12건)을 사용했다. 터치 Chromium에 전달하는 CSS에서 안전 영역 환경값을 아래 수치로 치환했다. 실제 시스템이 전달하는 값과 기기별 관성은 미검증이다.

| 화면 크기 | 가정한 안전 영역(px) | 닫기 버튼 상단 | 본문 하단과 화면 끝 사이 |
| --- | --- | --- | --- |
| 360×740 | 위·아래 24 | 36px | 48px |
| 390×844 | 위 47 · 아래 34 | 59px | 58px |
| 740×360 | 좌우 44 · 아래 21 | 12px | 45px |
| 844×390 | 좌우 47 · 아래 21 | 25px | 46px |

은하계 → 루미 → 기록 → 더 보기 두 번으로 12건을 펼쳤다. 네 조건 모두 터치 스와이프로 기록 본문이 움직였고 배경 문서의 스크롤 위치는 0이었다. 본문 끝에서 12번째 행 전체가 보였으며 닫기 버튼을 탭한 뒤 모달이 닫혔다. 세로 두 조건에서는 손을 뗀 뒤에도 본문 스크롤이 이어졌다. 가로 740px의 짧은 제스처에서는 추가 이동이 관측되지 않았다. 844px에서는 가운데 정렬 대화상자가 적용됐다.

실기기 연결이 없어 iOS Safari·Android Chrome에서 주소창 높이 변화, 회전 중 레이아웃, 시스템 제스처와의 간섭은 대기 상태다. 게임 코드와 배포 변경 없음. 다음 브라우저 점검 후보는 이야기 하단 탐색과 마지막 문장·상세보기 버튼이다.

<a id="mobile-71"></a>

## 2026-12-16 · 7-1 루미의 탐험 수첩 모바일 점검

[공개 소스 9e54171](https://github.com/crazyjamy/dustgame/commit/9e54171769ef1829dad93db453987a203c7be9d9)의 로컬 빌드와 공개 페이지가 같은 게임 번들 `game-0f5b2719c7cb1f64.mjs`을 사용함을 확인했다. npm test 812개 통과, 실패·건너뜀 0. 일반 모드의 독립 QA 저장과 터치 Chromium을 사용했다.

- 360×740·390×844에서 첫날 안내 → 은하계 → 루미 → 별자리·기록·탐험 → 닫기 → 재진입. 별자리 본문을 내리면 탭이 숨고 반대 방향으로 밀면 다시 나타났다. 탭 높이 48px, 닫기 44×44px, 세 탭 모두 문서 가로 넘침 0px. 닫기 위치는 본문 스크롤 중 유지됐다.
- 360×740에서 탐험 내역 12건을 넣은 별도 저장으로 기록 탭에서 본문을 끝까지 밀고 ‘더 보기’를 두 번 눌렀다. 5 → 10 → 12건, 새로 추가된 6·11번째 항목으로 초점 이동, 마지막 버튼 숨김을 확인했다. 새로고침 뒤 첫 5건과 전체 12건 표시를 확인했다.
- 이번 범위에서 수정할 재현 오류는 없었다. 다음 검증 대상은 iOS Safari·Android Chrome 실기기의 관성 스크롤과 시스템 안전 영역이다. 게임 코드·배포·보상 정책 변경 없음.

<a id="economy-65"></a>

## 2026-12-15 · 6-5 장기 성장·경제 공개 배포

[공개 커밋 9e54171](https://github.com/crazyjamy/dustgame/commit/9e54171769ef1829dad93db453987a203c7be9d9) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49564070081) · [공개 게임](https://crazyjamy.github.io/dustgame/) · [표시 기준](design/screens.md#economy-63).

별 대사 서체를 반영한 공개 커밋 8de5d72에서 시작해 Lv.100 성장 지도와 기존 보유 설치물 탭을 연결했다. 배포 대상 npm test 812개 통과, 실패·건너뜀 0. npm run build:web 성공. 공개 주소가 동일한 게임 파일 game-0f5b2719c7cb1f64.mjs를 제공하는지 확인했다.

실제 공개 주소의 360×740 터치 Chromium에서 별 12마리의 독립 QA 저장을 사용했다. 한국어 경로에서는 반짝이 22,650개로 Lv.99 → 100 확장 후 행성 고리와 작은 돌의자를 차례로 Lv.10까지 강화했다. 첫 강화 후 버튼이 남았고 두 번째 강화 후 사라졌다. 라일락 성운 구매 뒤 새 탭에서도 소유와 적용, 91,669골드·반짝이 0개가 유지됐다.

영어 경로에서는 122,850골드 전액으로 확장해 반짝이 22,650개가 유지됐다. 설치물 탭은 열렸고, 행성 고리의 강화 버튼은 16,000골드 부족으로 비활성화됐다. 새 탭에서도 잔액과 Lv.9 두 가구를 확인했다. 양쪽 모두 별 개체 12개, 재료 4·2·1개, 작은 돌의자의 설치 상태 및 기존 Lv.10 이야기 보상 수령 기록을 확인했다. 휴대전화 실기기는 미검증이다.

<a id="public-star-speech"></a>

## 2026-12-15 · 별 직접 대사 명조 공개 배포

[공개 커밋 8de5d72](https://github.com/crazyjamy/dustgame/commit/8de5d72e2ab03a89290b715026fab3df2286ffd4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49562220726) · [서체 기준](design/type-spacing.md#star-speech). 공개판 기존 대사 요소에 Noto Serif KR 500을 연결했다. 변경 파일은 web/dust.css 한 개. 웹 빌드 성공, npm test 811개 통과(실패·건너뜀 0).

[공개 게임](https://crazyjamy.github.io/dustgame/) 360×740 한국어 모바일 Chromium에서 독립 QA 저장에 조합 재료를 준비하고, 새 별 만나기 → 아이손 재료 조합 → 첫인사 → 닫기 → 모은 별 → 아이손 상세로 진행했다. 첫인사는 “안녕! 지도 끝이 좀 구겨졌지?” 다음에 줄이 바뀌고 “여기까지 다녀왔어.”의 닫는 따옴표가 둘째 줄에 붙었다. 상세의 “뒤따라온 것도 빛이야.”는 한 줄, 쓰다듬기 안내는 고딕으로 약 13px 아래에 표시됐다. 두 장면 모두 명조 로드와 굵기 500, 가로 넘침 0px 확인. iOS·Android 실기기는 미확인.

<a id="economy-64"></a>

## 2026-12-15 · 6-4 장기 성장·경제 통합 검증

[테스트 0e3cd42](https://github.com/crazyjamy/dustgame/commit/0e3cd42972fa0a5062b66aa7e07dc22fbc109c87) 기준. 로컬 Chromium 360×740 터치 환경에서 설정 → 성장 지도 → 마지막 확장 → 보유 설치물 → 강화 관리, 전체 강화 후 지도 → 별빛 공방 → 소장품 구매를 검증했다. 반짝이 결제와 골드 결제에 각각 하나의 일반 모드 모의 저장을 사용하고 같은 브라우저에서 탭을 닫은 뒤 새 탭으로 복원했다. [잔액 및 저장 확인표](currency-adventure.md#economy-64) · [로드맵](ux-roadmap.md).

npm test 834개 통과, 실패·건너뜀 0. npm run build:web 성공. 점검 범위에서 수정할 결함 없음. 이번 단계는 문서 갱신이며 게임 배포는 수행하지 않았다. 휴대전화 실기기 검증 및 공개 반영은 별도다.

<a id="economy-63"></a>

## 2026-12-15 · 6-3 최고 레벨 지도에서 보유 설치물로 이동 (테스트판)

[테스트 커밋 0e3cd42](https://github.com/crazyjamy/dustgame/commit/0e3cd42972fa0a5062b66aa7e07dc22fbc109c87) · Vercel success · [화면 기준](design/screens.md#economy-63) · [6-2에서 확인한 경로](currency-adventure.md#economy-62).

- 배포판 DEV 마지막 성장 지도에서 버튼이 없는 상태를 확인했다. 나리에게 미세중력 온실을 받아 놓고 설정 → 은하계 성장 지도 → 보유 설치물 보기로 이동했다. 보유 설치물 탭이 선택되었고, 강화 관리에서 100골드로 Lv.2 강화 후 잔액 200,000 → 199,900을 확인했다.
- 같은 코드의 로컬 빌드 360×740 터치 화면에서 Lv.99, Lv.100 미보유, 전체 강화 완료 상태의 버튼 숨김을 확인했다. 보관한 행성 고리(한국어)와 작은 돌의자(영어) 각각 Lv.9 → 10 강화로 잔액이 각각 106,849골드·122,669골드가 되었고, 재접속해 지도를 열었을 때 두 경우 모두 버튼이 사라졌다.
- 전체 npm test 834개 통과, 실패·건너뜀 0. npm run build:web 성공. 최초 검사에서 의존성 설치 전 빌드 검사와 이전 지도 순서를 고정한 검사 2건이 실패해 설치 완료 및 새 순서 반영 후 전체 재실행했다. 실기기 미검증.

<a id="economy-62"></a>

## 2026-12-15 · 6-2 마지막 확장과 최고 레벨 소비 경로 점검

공개 32 로컬 빌드의 360×740 터치 화면에서 별 12마리의 Lv.99 저장으로 반짝이 확장, Lv.100 공방 구매와 보관 가구 강화를 실행했다. 새로고침 후 잔액·소유·강화 유지 확인. [조건과 관측 결과](currency-adventure.md#economy-62) · [로드맵](ux-roadmap.md). 게임 코드 변경 없이 최고 레벨의 보유 설치물 진입을 후속 검토로 기록했다.

<a id="economy-61"></a>

## 2026-12-15 · 6-1 성장 구간별 경제 점검

[공개 32 코드](https://github.com/crazyjamy/dustgame/tree/fbba7c1816a1db2fb17d6809612b4bd6421efb21/web)로 8개 은하계 레벨과 3개 배치 조건에서 수령액과 다음 확장 비용을 비교했다. 확장 성공·부족·상한 및 일반 가구 첫 강화 차감을 확인했다. [조건과 결과표](currency-adventure.md#economy-61) · [로드맵](ux-roadmap.md). 다음 점검은 후반 소수 배치 및 최고 레벨의 소비 선택 경로다.

<a id="public-stage5"></a>

## 2026-12-15 · 공개 32 · 설치물과 은하계 성장 5단계

[공개판](https://crazyjamy.github.io/dustgame/) · [fbba7c1](https://github.com/crazyjamy/dustgame/commit/fbba7c1816a1db2fb17d6809612b4bd6421efb21) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49543993138) · 빌드 `1.13.81-5ff4deed-public.32`. [로드맵](ux-roadmap.md) · [테스트 통합 검증](#integration-56)

- 공개 31에서 출발해 [보관·재설치](room-furniture.md#shelf-51), [강화 비교](room-furniture.md#upgrade-52), [장식](room-furniture.md#ornaments-53), [공간 이동](room-furniture.md#zones-54), [확장 결과](design/screens.md#growth-55)와 [성장 이야기 100편](galaxy-stories.md#growth-55)을 반영했다. 89편은 읽음만 저장한다. 기존 보상 수령 조건·금액은 유지했다. 별 대사 서체 변경과 테스트 도구는 제외했다.
- npm test 최초 809개 통과, 3개 실패. 장식 번역 누락 관련 2건은 영어 명칭 5개를 보완했다. 별도 튜토리얼의 첫 무료 관측 순서 검사 1건은 해당 변경이 이번 배포에 포함되지 않아 테스트판에 남겼다. 공개 후보 최종 811개 통과, 실패·건너뜀 0. npm run build:web 성공.
- 로컬 공개 빌드 360×740 터치 브라우저에서 신규 읽음 필드가 없는 모의 저장으로 작은 돌의자 제작·강화·보관·재접속·설치, 납작돌 발판 제작·무료 재장착, 솔라와 가구 공간 2 이동, Lv.20 확장 후 이야기 보상 수령을 확인했다. 재접속 후 176,670골드, 장식과 위치 유지, 재수령 불가 확인. 영문 Lv.11 새 이야기와 읽음 저장도 확인했다.
- 실제 공개판에서 보관함 → 보유 설치물의 ‘적용 중 · 합치기 반짝이 +1’, 작은 상점 → 나리 → 전체 성장 이야기에서 읽음 0/1, Lv.2 별 자리 2→4·가구 자리 2→3·보관함 20→40과 ‘나란히 앉을 자리’ 예고를 확인했다. 공개 기록의 재화는 사용하지 않았다. 휴대전화 실기기와 공개 주소에서의 유료 강화·확장은 미확인이다.

<a id="integration-56"></a>

## 2026-12-15 · 5-6 설치물과 은하계 성장 통합 검증

[테스트판 5ff4dee](https://github.com/crazyjamy/dustgame/commit/5ff4deedb4ec407ad3b15fd05041f4e81d1303c0) · Vercel success 확인 · npm test 833개 통과, 실패·건너뜀 0. [로드맵](ux-roadmap.md) · [설치물 기준](room-furniture.md#shelf-51)

테스트판과 동일한 커밋으로 로컬 Chromium 360×740 터치 화면에서 도안과 재료를 준비한 Lv.19 모의 저장 하나를 사용했다. 단계 사이에는 새로고침만 했다.

- 작은 상점 → 탐험 재료에서 작은 돌의자 제작(암석 조각 16→13). 보유 설치물에서 20골드로 Lv.2 강화 후 보관·재접속·재설치. ‘설치 시’와 ‘적용 중’ 표시 확인.
- 가구 상세에서 납작돌 발판 제작(암석 조각 13→11, 120골드). 기본 모습으로 바꾼 뒤 무료 재장착. 솔라·행성 고리·돌의자를 공간 2로 이동.
- 23,190골드로 Lv.20 확장 후 ‘태양풍이 가리킨 길’ 보상 수령. 재접속 후 공간 2/3과 수령 기록, 176,670골드 유지. 돌의자를 보관하고 공간 3에서 꺼낸 뒤 고르게 나누기 실행.
- 루미 → 목적지 변경 → 작은 소행성 → 귀환 보상 보기. 배치 시 6골드(176,670→176,676), 보관 시 5골드(176,676→176,681)로 출발 안내와 수령액 일치. 암석 조각은 각각 1개씩 11→12→13. 재접속 후 중복 지급 없음. 재설치 후 납작돌 발판 장착과 6골드 안내 복원 확인.

검증 범위에서 수정할 결함 없음. 게임 코드·정책 변경과 신규 배포 없음. 배포판 DEV의 개별 검증은 5-1~5-5 참조. 실기기와 배포판에서의 단일 저장 연속 플레이는 미확인. 공개판은 기존 상태 유지.

<a id="growth-55"></a>

## 2026-12-15 · 5-5 은하계 확장과 성장 이야기 (테스트판)

[5ff4dee](https://github.com/crazyjamy/dustgame/commit/5ff4deedb4ec407ad3b15fd05041f4e81d1303c0) · Vercel success · npm test 833개 통과, 실패·건너뜀 0. [화면 기준](design/screens.md#growth-55) · [테스트판 100편과 공개판 11편](galaxy-stories.md#growth-55)

- 배포판 DEV 은하계 레벨 비교 Lv.9 → 작은 상점 → 9,720골드로 확장. 200,000 → 190,280골드. Lv.10 공간 2, 별빛 공방, 데이터 회수 캡슐 획득 임무, 가구 강화 Lv.4, 먼 하늘 원정 안내와 별 자리 +2, 가구 자리 +1, 보관함 +10 확인. 태양 둘레의 왕관 → 이야기 보상 받고 장식 놓기 → 보상 받음 비활성 확인.
- 로컬 격리 저장 360px에서 Lv.9 → 10 후 새로고침. 홈 배경색 변경·공간 1/2, 잔액, 읽음과 수령 기록 유지 및 성장 지도에서 재수령 불가 확인. 지도 Lv.1 → 2, 상점 영문 Lv.99 → 100, 320px 나리 Lv.10 → 11, 1280px 영문 상점 Lv.9 → 10에서 해당 이야기 열기 확인.
- 확장 비용·해금·보상·별 행동 규칙은 유지했다. 로컬 360px에서 행성 고리 곁에 둔 솔라의 선호 반응(cozy·character-active)이 Lv.9와 확장 후 재접속한 Lv.10 모두 유지됐다. 휴대전화 실기기 미확인. 공개 배포 대기.

<a id="zones-54"></a>

## 2026-12-15 · 5-4 은하계 공간 이동·분산 (테스트판)

[498e5fe](https://github.com/crazyjamy/dustgame/commit/498e5fec964a8cc1d1342ff0bf7bfb24fff0bb44) · Vercel success · npm test 833개 통과, 실패·건너뜀 0. [공간 이동](room-furniture.md#zones-54) · [화면 기준](design/screens.md#zones-54) · [로드맵](ux-roadmap.md).

- 배포판 DEV 은하계 공간 Lv.20 → 솔라와 행성 고리 선택 → 공간 3으로 이동 → 고르게 나누기. 선호 가구와 떨어질 별 2마리 안내 후 공간 3곳에 별 2마리와 가구 1개씩 배치. 공간 2 솔라 상세 → 공간 1로 이동해 곁에 놓기 → 새로고침 후 공간 1의 솔라 선택과 행성 고리, 200,000골드 확인.
- 로컬 격리 저장 360×740에서 이동·취소, 별과 행성 고리 드래그, 분산 후 좌표 보존, 다시 곁에 놓은 솔라의 거리 판정과 저장 확인. 320×568 영어 화면에서 마지막 항목 선택과 하단 버튼 겹침 해소, 1280×800 영어 화면에서 동반 이동과 분산 확인.
- 휴대전화 실기기와 실제 교감 보상 수령은 미확인. 공개 배포 승인 대기.

<a id="ornaments-53"></a>

## 2026-12-15 · 5-3 설치물 장식 비교와 무료 교체 (테스트판)

[게임 d052230](https://github.com/crazyjamy/dustgame/commit/d052230cab08db7280690031726374e24a6930c4) · Vercel success · [장식 관리](room-furniture.md#ornaments-53) · [화면 기준](design/screens.md#ornaments-53) · [로드맵](ux-roadmap.md). npm test 최초 재료 잔량 경고 검사 1건 실패. 재료가 충분하고 골드가 부족한 경우에도 제작 영향 안내를 표시하도록 보완 후 833개 통과, 실패·건너뜀 0.

- 배포판 DEV 가구 장식 제작 → 미세중력 온실 → 새싹 지지대 → 암석 표본 받침 → 기본 모습 → 새싹 지지대 → 새로고침. 1,000 → 880 → 640골드, 무료 교체와 재접속 후 640골드 유지. 홈에서 첫 교감 반짝이 +1, 장착 이름, 장식 변경 버튼과 두 장식 소유 확인.
- 로컬 격리 저장 360×740에서 행성 고리 두 장식의 비용과 잔량, 부족 안내, 작은 돌의자 제작 경고, 가구 상세 복귀, 영어에서 골드·암석 소진 후 무료 재장착과 재접속 확인. 암석 입자 고리 장착 후 솔라 상세 → 좋아하는 설치물 곁에 놓기로 배치와 장식 표시 확인.
- 휴대전화 실기기와 23종 개별 화면 전수 검증, 실제 교감 보상 수령은 미확인. 공개 배포 승인 대기.

<a id="star-speech-preview"></a>

## 2026-12-15 · 별의 직접 대사 서체 (테스트판)

[게임 변경](https://github.com/crazyjamy/dustgame/commit/3c965cee67c5522c3c844c14579781de346d1521) · [서체 기준](design/type-spacing.md#star-speech). 별의 대사에 명조 500을 적용했다. 웹 빌드 성공, npm test 833개 통과(실패·건너뜀 0), Vercel success.

테스트 배포에서 장면 선택 → 아이손 Lv.1 별 상세, 이야기 미리보기 → 아이손 첫인사를 열어 명조 500을 확인했다. 동일 커밋의 빌드를 360×740 모바일 Chromium으로 검증했다. “뒤따라온 것도 빛이야.”는 한 줄이고 아래 고딕 조작 안내와 약 13px 떨어졌다. 첫인사는 “안녕! 지도 끝이 좀 구겨졌지?” 다음에 줄이 바뀌며 “여기까지 다녀왔어.”의 닫는 따옴표가 둘째 줄에 붙었다. 두 장면 모두 명조 로드 확인, 가로 넘침 0px. iOS·Android 실기기는 미확인.

<a id="upgrade-52"></a>

## 2026-12-15 · 5-2 설치물 강화 전후 비교 (테스트판)

[4cd4094](https://github.com/crazyjamy/dustgame/commit/4cd40941d99da33624cf24d088a668c567fe456c) · Vercel success · [표시 기준](room-furniture.md#upgrade-52) · [로드맵](ux-roadmap.md). npm test 최초 831개 통과, 강화 버튼을 같은 줄에서 찾는 검사 1건 실패. 템플릿 줄바꿈 정리 후 832개 통과, 실패·건너뜀 0.

- 배포판 DEV 은하계 공간 Lv.20 → 홈 행성 고리 Lv.1에서 ‘효과 동일’과 〈남겨둔 온기〉 안내 확인 → 100골드 강화 → 보관함 → 보유 설치물 → 강화 관리에서 합치기 반짝이 +2와 〈작은 발자국〉 미리보기 확인 → 250골드 강화. 새로고침 후 Lv.3, 적용 중 +2, 199,650골드 유지.
- 로컬 격리 저장 360×740에서 달 착륙 포드의 솔라 1회 생산량 3.09 → 3.18, 작은 돌의자 강화 및 재접속, 다른 카드 부족액 50 → 70골드, 해금 조건, 최고 레벨 버튼 숨김, 영어 보관 중 항법 비콘 강화 확인. 23종 강화 영역 렌더링 및 1280px 행성 고리 확인.
- 실제 휴대전화와 23종 전 레벨의 개별 실플레이는 미확인. 공개 배포 승인 대기.

<a id="shelf-51"></a>

## 2026-12-15 · 5-1 설치물 보관과 효과 안내 (테스트판)

[7514bde](https://github.com/crazyjamy/dustgame/commit/7514bded890c692ccad12e46b5bb20ce9c05c1fc) · Vercel success · [보관함 기준](room-furniture.md#shelf-51) · [로드맵](ux-roadmap.md). npm test 최초 빌드 검사 1건 실패(esbuild 미설치), 의존성 설치 후 832개 통과, 실패·건너뜀 0.

- 배포판 DEV에서 제작 재료 1개 부족 장면 → 작은 상점 → 탐험 재료 → 소행성 암석 조각 1개 구매(60→54골드) → 작은 돌의자 제작(3→0개) → 보관함 → 보유 설치물 → 보관 → 새로고침 → 재설치. 가구 자리 1/2 → 0/2 → 1/2 확인.
- 로컬 테스트 브랜치 360×740 터치 브라우저의 격리 저장에서 20골드로 Lv.2 강화 후 보관·복원. 재접속 후에도 Lv.2와 180골드 유지. 한영 카드 상태와 작은 소행성 tripGold 추가분을 대조해 보관 0, 재설치 +1 확인. 2/2에서 제작 후 자동 보관, 행성 고리 보관 후 돌의자 설치와 재접속도 확인.
- 휴대전화 실기기와 실제 귀환 보상 수령은 미확인.

<a id="reading-public31"></a>

## 2026-12-15 · 추억·이야기와 선물·보관 상세 공개 배포

[18a3cc4](https://github.com/crazyjamy/dustgame/commit/18a3cc4fb97f3f2badf5a85e156ab183f34ec1bf) · 1.13.81-3fe9fe04-public.31 · Pages success. [컴포넌트](design/components.md#memory-reading-15) · [화면별 기준](design/screens.md#star-gift-public31)

공개 게임에서 기존 Lv.2 솔라 선택 → 아이콘으로 별 상세보기 → 함께 쓴 이야기 → 좋아하는 자리의 추억 → 행성 고리 곁에서 → 이야기 목록 복귀를 확인했다. 카드 반경 16px, 본문 문단 구분, 1/1 양쪽 화살표 비활성을 확인했다. 홈 조작은 기존 공개판 아이콘 형태를 유지했다.

공개 후보 npm run build:web 성공, npm test 803개 통과, 실패·건너뜀 0. 격리 저장으로 360·390px 한국어와 1024px 영어의 친구 상세와 회차 바 분리, 360px 보관 솔라의 선호 재료명과 설치물 카드 네 모서리 16px, 한영 선물 재고 5→4 및 재접속 후 당일 완료 유지를 확인했다. 공개 브라우저 저장은 친구 기록과 보관 별이 없어 이 경로와 선물은 후보에서 검증했다. iPhone 실기기 미확인.

## 2026-12-15 · 홈 별 선택 원복 및 선물·보관 상세 재점검 (테스트판)

[3fe9fe0](https://github.com/crazyjamy/dustgame/commit/3fe9fe04ca02eeaf8eb2e3ada966ee983a672fda) Vercel success. 기존 dff8c5a의 홈 조작 변경을 원복하고 배포 화면에서 솔라 선택 → 상세·보관·합치기 아이콘을 확인했다. 공개판 0009bd2로 보관 중인 Lv.3 솔라를 360px에서 재현해 선호 재료명과 설치물 행 하단 반경 0을 확인했다. 수정판에서는 네 모서리 16px. 공개 사이트의 현재 브라우저 저장은 보관 별 0마리. 격리된 로컬 저장에서 한영 재료 선택, 0개 비활성, 제작 경고, 5→4개 소비, 오늘 선물 완료를 검증했다. npm test 831개 통과, 실패·건너뜀 0. 원복 대상 전용 테스트 3개 제거. iPhone 실기기 미검증. [화면 가이드](design/screens.md).

## 2026-12-15 · 추억 카드와 이야기 읽기 영역 (테스트판)

[da0a451](https://github.com/crazyjamy/dustgame/commit/da0a451960a2ccd341f1d18d35485c076650e89d) Vercel success. `npm test` 834개 통과, 실패·건너뜀 0. 로컬 Chromium에서 솔라 상세 → 함께 쓴 이야기 → 암흑성운과 함께한 첫 순간 → 목록 복귀 확인. 360·390px 한국어 및 1024px 영어에서 상세보기와 하단 이동 버튼 영역을 분리했다. 인증된 테스트판에서 솔라 선택 → 별 상세보기 → 함께 쓴 이야기로 진입해 추억·친구 0편 안내를 확인했다. 이 저장에는 암흑성운과의 기록이 없어 해당 상세 화면은 로컬 빌드에서 검증했다. iPhone 실기기 미확인. [컴포넌트 기준](design/components.md#memory-reading-15)

## 2026-12-15 · 4-2·4-3 선호 선물 UX 공개 배포

[13559fd](https://github.com/crazyjamy/dustgame/commit/13559fd8f42383d88aa4e9f9a8d071547b3238c3) · `1.13.81-501f2349-public.28` · 공개 후보 회귀 800개 통과. Pages 배포 후 공개판 360px 화면에서 솔라의 기존 기억과 움브라의 첫 선물을 확인했다. 두 별의 상세에 발견한 재료명이 보이고, 기억에는 각자의 대사가 표시됐다. [공개 검증](dust-growth.md#bond-ux-45-public)

## 2026-12-15 · 4-5 선호 선물 공개 후보 통합 검증

[후보 검증 결과](dust-growth.md#bond-ux-45). 빌드 성공, 자동 테스트 800개 통과. 공개 배포 승인 대기.

## 2026-12-15 · 4-4 영어 상세에서 선호 재료 다시 선물하기

[영어 360px 테스트판에서 솔라 재선물과 움브라의 미발견 상태 확인](dust-growth.md#bond-ux-44). 게임 변경 및 공개 배포 없음.

<a id="wiki-home-ux-20261215"></a>

## 2026-12-15 · 웹 위키 첫 화면과 목차 사용성 정리

프로젝트 담당자의 요청으로 웹 위키 화면 구성을 정리했다. `wiki/index.md`의 내용과 작성 순서는 그대로 두고, `scripts/build-wiki.py`가 첫 화면을 주제별 문서 → 최근 소식 6건과 전체 변경 기록 링크 → 디자인 시스템·관리 문서·한눈에 보기 → 접힌 ‘지난 소식’ 순서로 배치한다. 지난 소식의 날짜 제목은 h3로 낮춰 오른쪽 목차에서 빼고 기존 앵커는 유지했다. ‘YYYY-MM-DD 제목’ 형식의 제목도 ‘YYYY-MM-DD · 제목’과 같은 날짜 줄로 표시한다. [주간 UX 개선 로드맵](ux-roadmap.md)에 정보 블록을 추가해 왼쪽 목차의 운영과 기록에 넣었다. 좁은 화면에서 목차를 열 때 첫 항목이 고정 머리글에 가려지던 문제를 `docs/wiki.css`에서 고쳤다. 빌드 링크 검사 0건. 로컬 미리보기 약 600px 폭에서 첫 화면 순서, 지난 소식 펼침, 목차 열기를 확인했다. 첫 화면 높이는 약 17,800px에서 접힌 상태 약 2,700px로 줄었다. 넓은 데스크톱 폭과 GitHub Pages 공개 주소는 미확인.

<a id="units-public27"></a>

## 2026-12-15 · 개별 별 카드 영어 마릿수 공개 배포

[테스트판에서 확인한 단복수 변경](#catalog-star-units)을 [공개 커밋 fbe62ad](https://github.com/crazyjamy/dustgame/commit/fbe62ad00374d113efeb42f939094ecfcc22c36c)에 반영했다. npm run build:web 성공, npm test 795 통과·실패 0·건너뜀 0. [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49504113938) 및 [공개 버전](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-ed64b4f3-public.27 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 독립 Chrome 모바일 영어 세션(386×667)에 솔라 1마리·움브라 2마리 샘플 저장을 사용했다. 모은 별 → 별 도감에서 같은 화면의 Sola 카드에 1 star, Umbra 카드에 2 stars가 표시되는 것을 카드 본문과 화면 캡처로 확인했다. 휴대폰 실기기는 미확인.

<a id="star-quick15"></a>

## 2026-12-15 · 홈에서 별을 누른 뒤 빠른 조작

별 이름과 레벨, 성장 단계와 희귀도를 두 줄로 묶고 골드 타이머를 오른쪽에 두었다. 모바일은 아래에 별 상세보기·보관하기·별 합치기 버튼을 같은 폭으로 배치하고 아이콘에 한영 이름을 추가했다. PC에서는 한 줄 배치를 유지한다. 합치기 조건·저장·보상과 설치물 팝업은 변경하지 않았다.

[테스트 dff8c5a](https://github.com/crazyjamy/dustgame/commit/dff8c5aa26a2aa3cde8d0ad5fa140e01bab2a358) · Vercel success. npm run build:web 성공, npm test 831 통과, 실패 0, 건너뜀 0. 일반 테스트판 한국어 생활 수첩 닫기 → 솔라 → 별 상세보기에서 솔라 상세와 성장 1/5를 확인했다. 360px에서 버튼 95×49px, 1024px에서 104×44px, 골드 안내 44×44px. 로컬 한영 320·360·390·430·768·1024px 확인. 격리 저장에서 골드 안내, 상세보기, 보관 실행과 합치기 진입을 확인했다. 실제 합치기, 네이티브 실기기는 미확인. 공개판 미반영.

<a id="catalog-star-units"></a>

## 2026-12-15 · 별 도감 카드 영어 마릿수

별 도감 카드의 한 마리는 1 star, 그 밖의 마릿수는 숫자와 stars로 표시한다. [테스트 커밋 ed64b4f](https://github.com/crazyjamy/dustgame/commit/ed64b4f3bf475c2b2fee85689a4591b26afbefc1) · Vercel success. npm run build:web 성공, npm test 828 통과·실패 0·건너뜀 0.

테스트판 386×667 영어 화면에서 DEV 은하계 공간 Lv.20 → 모은 별 → 별 도감으로 들어가 솔라와 움브라 카드에 각각 1 star가 표시됨을 확인했다. DEV 종료 후 기존 일반 저장의 솔라 두 마리를 확인하고, 같은 영어 도감에서 솔라 카드의 2 stars를 확인했다. 언어는 한국어로 복원했다. 네이티브 실기기는 미확인.

<a id="home-public26"></a>

## 2026-12-15 · 은하계 홈 상단과 설치물 터치 영역 공개 반영

[테스트판 cc91aa7](#home-targets15)의 상단 터치 영역, 모바일 미열람 점, 골드 단위 중복 제거와 접근성 설명, 설치물 터치 범위를 [공개 커밋 691fd4d](https://github.com/crazyjamy/dustgame/commit/691fd4da6a477034a322ae367906bc1babe21bc1)에 반영했다. npm run build:web 성공, npm test 794 통과, 실패 0, 건너뜀 0. [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49498127491) 및 [공개 빌드 1.13.81-cc91aa70-public.26](https://crazyjamy.github.io/dustgame/VERSION.json) 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/) 별도 Chrome 세션에서 은하계로 가기 → 90초 뒤 복귀 재현 → 자동 생활 수첩 닫기 → 홈. 360px 상단 버튼 48×48px, 701px 골드 단위 한 번 표시, 1024px 영어 상단 높이 44px와 설정 44×44px 확인. Journal에서 이전 기록을 열었다. 320px에서는 임시 화면 요소로 미열람 점 8px와 폭 32px 설치물의 터치 폭 44px 및 그림 바깥 입력 대상 확인. 공개 저장에서 실제 소형 설치물 조작과 네이티브 실기기는 미확인. 저장과 보상 정책 변경 없음.

<a id="catalog-public25"></a>

## 2026-12-15 · 별 도감 상단·조합 수첩 공개 반영

[테스트판에서 검증한 도감 상단과 조합 수첩 및 영어 필터](#catalog-count15)를 [공개 커밋 5b63e50](https://github.com/crazyjamy/dustgame/commit/5b63e5071d789e56450aa7b5130abaa5783f97fa)에 반영했다. npm run build:web 성공, npm test 791 통과·실패 0·건너뜀 0. [GitHub Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49497996721) 및 [공개 버전](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-f25fe8e8-public.25 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/) 386×667 브라우저에서 생활 수첩 닫기 → 모은 별 → 별 도감. 솔라와 아리아 각 1마리인 같은 저장에서 한국어 상단은 ‘보유 중인 별 2마리’, 영어는 ‘2 stars owned’였다. 발견 필터 2/50, 성장 완료 0을 확인했다. ‘조합 수첩’과 ‘Recipe journal’ 옆 화살표는 각각 하나였고 양쪽에서 두 별의 조합 목록이 열렸다. 영어 ‘Fully grown 0’과 ‘Farewells 0’의 빈 결과 안내도 영어로 표시됐다. 언어는 한국어로 복원했다. 기존 개별 별 카드에는 영어 단수 ‘1 stars’가 남아 있다. 휴대폰 실기기는 미확인.

<a id="catalog-count15"></a>

## 2026-12-15 · 별 도감 상단과 조합 수첩

테스트판에서 생활 수첩 닫기 → 모은 별 → 별 도감으로 진입했다. 386×667 한국어와 영어의 같은 저장은 솔라 두 마리·발견 한 종류였다. 상단 ‘보유 중인 별 2마리’와 ‘2 stars owned’, 필터 ‘발견 1/50’과 ‘Found 1/50’을 확인했다. 조합 수첩과 Recipe journal 옆에는 화살표가 하나였고, 두 버튼 모두 조합 목록을 열었다. 영어 성장 완료 필터는 ‘Fully grown 0’, 빈 안내는 ‘No fully grown stars yet.’였다. 1024px 영어 상단 확인 후 한국어 복원. 네이티브 실기기는 미확인.

[도감 수정](https://github.com/crazyjamy/dustgame/commit/78833308781a679168de9ee3ef7b4b131360db40) · [영어 필터 수정](https://github.com/crazyjamy/dustgame/commit/f25fe8e853925406638051269a0fb11baaf4b926) · Vercel success. 두 커밋 각각 npm run build:web 성공, npm test 827 통과, 실패 0, 건너뜀 0.

## 2026-12-15 · 4-2 재접속 및 4-3 선호 재료 표시

[4-2 일반 저장 재접속](dust-growth.md#bond-ux-42) 및 [4-3 개체별 선물 안내](dust-growth.md#bond-ux-43)를 확인했다. 테스트판 `501f234`, 회귀 테스트 823개 통과. 공개 배포 대기.

<a id="home-targets15"></a>

## 2026-12-15 · 은하계 홈 상단과 설치물 터치 영역

[테스트 커밋 cc91aa7](https://github.com/crazyjamy/dustgame/commit/cc91aa7070d29bd83e79b686060afb858778f453) · Vercel success. 모바일의 숨겨진 생활 수첩 미열람 표시를 8px 점으로 표시하고, 701px 이상에서 골드 단위 중복을 제거했다. 상단 설정의 접근성 이름과 반짝이·수첩 설명을 보완했다. 설치물 그림과 저장 좌표는 유지한다. npm run build:web 성공, npm test 최초 825 통과, 선호 선물 변경 통합 후 최종 826 통과, 실패 0, 건너뜀 0.

일반 테스트판 360px 자동 생활 수첩 → 닫기 → 홈. 상단 48px, 하단 탭 높이 46px 확인. 태양풍 감지기 폭 39px, 터치 폭 44px로 그림 왼쪽 바깥을 눌러 해당 설치물 패널을 열었다. 701px 한국어와 1024px 영어에서 상단 높이 44px, 설정 44×44px 확인. 한국어 복원 후 수첩 재열람 성공. 미열람 12건과 긴 잔액은 로컬 표시 시험으로 확인했다. 네이티브 실기기 미확인. 공개판 미반영.

<a id="journal-public30"></a>

## 2026-12-15 · 공개 생활 수첩 중복 표시와 기존 저장 검증

공개 29에서 격리 저장은 통과했으나 기존 공개 저장에 솔라의 같은 일상이 복귀와 이전 기록에 중복 표시됐다. 공개 30은 화면에 표시되는 일상 문장을 비교하며, 보상·새 장식·후일담 기록은 별도로 보존한다. 같은 공개 저장에서 “솔라는 몸을 좌우로 기울이며 폭신하게 납작해져요.”가 2회에서 1회로 줄고, 보상 버튼과 다른 기록·후일담이 표시되는 것을 확인했다. 공개 웹 360px 격리 저장에서는 원본 5건(동일 일상 2건 포함)이 4행으로 표시되고, 새로고침 뒤에도 원본 5건과 묶인 기록의 2회 표시가 유지됐다. 웹 빌드 성공, 공개판 npm test 803개 통과, 실패·건너뜀 0개. 휴대폰 실기기 미확인. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/0009bd2320cd60e05aed649dccbd780b677600c0) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/49513511447).

## 2026-12-15 · 생활 수첩 중복 표시 개선 · 테스트판

프로젝트 담당자가 중복 정보 제거를 요청해 이전 이어 읽기 버튼을 제거했다. 복귀 일상과 이전 기록의 같은 문장을 한 번만 표시하며 새 소식은 목록에 함께 표시한다. 로컬 360px 한국어·1024px 영어의 격리 저장에서 기존 5건이 화면 4건으로 표시됐고 새로고침 후 원본 5건이 보존됐다. [테스트 커밋 061104b](https://github.com/crazyjamy/dustgame/commit/061104b93cdea89ec2b1b3b931a8a8df0106fe8c). 웹 빌드 성공, npm test 833개 통과, 실패·건너뜀 0개. 휴대폰 실기기 미확인. 공개판 반영 전.

## 2026-12-15 · 생활 수첩 새 소식 이어 읽기 · 테스트판

수첩을 다시 열어야 했던 새 소식을 같은 화면에서 이어 읽도록 개선했다. 복귀 보상이 먼저 나오고 화면에 표시한 기록만 읽음 처리한다. [화면 가이드](design/screens.md#가구-성장별자리생활-수첩) · [테스트 커밋 229f2f4](https://github.com/crazyjamy/dustgame/commit/229f2f45e4d3240ddcd4f111c7da5eaf37772fc0). Vercel success, 웹 빌드 성공, npm test 832개 통과, 실패·건너뜀 0개. 일반 테스트판 복귀 수첩에서 반짝이 1개 받기, 솔라의 하루와 이전 기록을 확인했다. 로컬 360px 한국어와 1024px 영어 격리 저장으로 홈 → 생활 수첩 → 새 소식 3건 이어 읽기 → 새로고침 → 이전 기록을 확인했다. 일반 테스트판 다건 이어 읽기와 휴대폰 실기기는 미확인. 공개판 반영 전.

<a id="journal-public24"></a>

## 2026-12-15 · 은하계 생활 수첩 공개 반영

[테스트판 d554091](log.md#life-return15)의 복귀 보상 우선 배치, 48px 보상 버튼, 16px 기록 본문과 날짜 간격, 이전 기록 구분을 [공개 커밋 10c1af8](https://github.com/crazyjamy/dustgame/commit/10c1af8a7cee4278449b76e9b5443a976ad3eac3)에 반영했다. npm run build:web 성공, npm test 790 통과, 실패 0, 건너뜀 0. [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49484340494) 및 [공개 빌드 1.13.81-d5540918-public.24](https://crazyjamy.github.io/dustgame/VERSION.json) 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/)의 독립 Chrome 세션에서 은하계로 가기 → 하루 뒤 복귀 재현 → 생활 수첩 자동 열림 → 반짝이 1개 받기 → 새로고침 → 생활 수첩으로 확인했다. 한국어 320px와 영어 1024px 모두 반짝이가 6개에서 7개로 늘고 재접속 후 7개가 유지됐다. 기록은 이전 기록에 표시되고 수령 버튼은 다시 나타나지 않았다. 기존 사용자 저장과 지급 정책은 변경하지 않았다. 네이티브 실기기 미확인.

<a id="scope-public23"></a>

## 2026-12-15 · 이야기와 엽서 명조 적용 범위 공개 배포

[테스트판의 서체 범위](#story-scope15)를 반영했다. [공개 커밋 54ade12](https://github.com/crazyjamy/dustgame/commit/54ade1229cfaf6cd079657dd886bb0032e6bbc6f) · npm run build:web 성공 · npm test 788 통과, 실패 0, 건너뜀 0 · [GitHub Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49483852220) · [공개 버전](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-98f2f6ce-public.23 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/) 360×740에서 한국어·영어로 같은 기록을 열었다. 생활 수첩의 솔라와 아리아 그림자 놀이 기록은 Noto Sans KR, 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요(A letter sent)와 모은 별 → 엽서 → 이야기 엽서 → 어제의 별빛(Yesterday’s Starlight) 본문은 Noto Serif KR이었다. 여섯 본문 모두 서체 로드 확인, 가로 넘침 0px. 기존 공개 저장에서 다른 탭 변경 안내가 떠 최신 기록 불러오기로 진행했다. 확인 후 언어를 한국어로 복원했다. iOS·Android 실기기는 미확인.

<a id="life-return15"></a>

## 2026-12-15 · 은하계 생활 수첩 복귀 화면

받을 반짝이를 복귀 기록 위에 표시하고 48px 보상 버튼을 적용했다. 날짜와 첫 기록 사이 8px, 생활 기록 고딕 본문 16px, 보관 안내 12px로 정리했다. 분류 중복을 줄이고 지난 기록은 ‘이전 기록’으로 표시한다. 지급량과 읽음 저장 정책은 유지한다.

[테스트 d554091](https://github.com/crazyjamy/dustgame/commit/d5540918df5807a09c27d731b1fa1a2abe68d884) · Vercel success · npm run build:web 성공, npm test 822 통과, 실패 0, 건너뜀 0. 일반 테스트판 360px에서 로딩 후 자동 수첩 → 자리를 비운 동안 → 닫기 → 새로고침 → 생활 수첩. 첫 기록 간격 20→8px, 본문 14→16px 확인. 재열람 때 부재 구역이 사라지고 이전 기록을 확인했다. PC 1024px 가로 넘침 없음. 격리된 로컬 Chrome 한국어 320px·영어 1024px에서 하루 뒤 복귀를 재현해 반짝이 수령 6→7, 새로고침 후 7 유지 및 수령 버튼 미노출 확인. 일반 테스트판에서는 미수령 반짝이가 없어 수령 자체는 미확인. 네이티브 실기기 미확인. 공개판 미반영.

<a id="story-scope15"></a>

## 2026-12-15 · 이야기와 엽서 명조 적용 범위

생활 수첩·탐험 기록과 보관된 관측 설명을 기본 고딕으로 조정했다. npm run build:web 성공, npm test 820 통과, 실패 0, 건너뜀 0. [테스트 커밋 98f2f6c](https://github.com/crazyjamy/dustgame/commit/98f2f6ce32fd5f356a01a28cb9a01812a75ec038) · Vercel success. 일반 테스트판 모바일 360×740에서 생활 수첩의 솔라 기록은 Noto Sans KR, 솔라 → 별 상세보기 → 함께 쓴 이야기의 「편지를 보냈어요」와 엽서 「잎에 남긴 동그라미」 본문은 Noto Serif KR로 표시되었다. 이번 조정의 영어 화면·휴대폰 실기기·탐험 기록과 보관된 관측 설명은 직접 확인하지 않았다. 공개판은 이전 배포 기준이다.

<a id="public-fonts21"></a>

## 2026-12-15 · 한영 이야기 서체 공개 배포

[테스트판 서체 변경](#story-fonts-15)만 공개판에 반영했다. 한영 UI는 Noto Sans KR, 이야기 본문은 Noto Serif KR을 쓴다. npm run build:web 성공, npm test 787 통과, 실패 0, 건너뜀 0. [공개 커밋 1d82504](https://github.com/crazyjamy/dustgame/commit/1d8250478c2d70916a2643e881ef83042533e2f9) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49482254203) · [공개 버전](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-4e905363-public.21 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 생활 수첩 닫기 → 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요로 진입하고 영어로 전환해 A letter sent를 열었다. 360×740에서 제목은 고딕, 본문은 명조 16px, 줄 높이는 30.4px였다. 한글 7줄, 영어 9줄로 테스트판과 같았고 가로 넘침은 0px였다. 1024px 영어는 5줄이었다. 설정은 한국어로 복원했다. 휴대폰 실기기는 미확인.

<a id="startup-public22"></a>

## 2026-12-15 · 로딩 화면과 재시도 공개 반영

[테스트판 f11fb24](#startupux15)의 로딩 안내, 저장 언어 우선 표시, 키보드 초점과 48px 공통 주 버튼을 [공개 커밋 e930603](https://github.com/crazyjamy/dustgame/commit/e930603aab92a0cc9a5cbb015e84f2dba04f0906)에 반영했다. npm run build:web 성공, npm test 788 통과, 실패 0, 건너뜀 0. [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49482357939), [빌드 1.13.81-f11fb249-public.22](https://crazyjamy.github.io/dustgame/VERSION.json) 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/)의 격리된 Chrome 세션에서 한국어 320px와 영어 1024px로 모듈 요청을 차단했다. 브라우저 언어보다 게임 설정을 우선했고 10초 뒤 Tab 키로 재시도를 선택할 수 있었다. 차단 해제 → 다시 시도 → 홈 표시 및 로딩 화면 종료 확인. 별도 정상 세션에서 은하계로 가기 → 홈 → 새로고침도 정상. 저장·보상 변경 없음. 네이티브 실기기 미확인.

<a id="bond-ux-42-log"></a>

## 2026-12-15 · 4-1 전수 검토 및 4-2 선호 선물 기억

프로젝트 담당자 승인. 공개 코드에서 50종 개성·반응·설치물·선물·친구 연결을 대조했고 4-2는 선호 선물 기억에 재료 이름과 각 별의 선호 대사를 표시하도록 수정했다. 첫 선물 원고, 기존 기록 날짜·키, 저장 형식과 경제 정책은 유지한다. [구현·검증 상세](dust-growth.md#bond-ux-42) · [4-1 공개 코드 전수 대조](dust-growth.md#bond-ux-41-audit).

테스트 커밋 [2dd8868](https://github.com/crazyjamy/dustgame/commit/2dd88685db769df8155c5247b3acbedf78f3271e), Vercel success(주소 미기록), 빌드 성공 및 820개 자동 검증 통과. PC 웹 격리 DEV에서 두 별 각각 실제 선물과 기억 본문·목록 복귀 확인, 움브라 한영 전환·새로고침 후 기억 유지 확인. 모바일 폭·실기기 및 일반 저장 플레이 미검증. 공개판 미반영.

<a id="startupux15"></a>

## 2026-12-15 · 로딩 화면과 재시도

[테스트 커밋 f11fb24](https://github.com/crazyjamy/dustgame/commit/f11fb249bf5724bc8d417182ae30bf767968065f) · Vercel success. 기존 별 아이콘, 공통 배경과 UI 서체, 18px 상태 제목, 14px 지연 안내와 48px 주 버튼을 적용했다. 게임에 저장된 언어를 우선하며 상태 안내와 재시도 버튼을 분리했다. 게임 준비 전 뒤쪽 버튼에 초점이 가지 않게 했다.

npm run build:web 성공, npm test 816 통과, 실패 0, 건너뜀 0. 로컬 Chrome에서 한국어 320px와 영어 1024px로 모듈을 차단해 10초 전 버튼 숨김, 이후 Tab 초점 및 연결 복구 후 재시도 성공을 확인했다. 일반 테스트 360px에서 생활 수첩 → 솔라 → 별 상세보기 → 함께 쓴 이야기로 진입해 성장 1/5와 엽서 1편을 확인했다. PC 재접속 후 홈 표시 정상. Vercel에서 10초 지연 재현 및 네이티브 실기기 미확인. 공개판 미반영.

<a id="story-fonts-15"></a>

## 2026-12-15 · 한영 이야기 서체 테스트판

DM Sans를 제거하고 기본 UI에는 Noto Sans KR, 이야기·편지 본문에는 Noto Serif KR을 적용했다. npm test 815개 통과, 실패 0, 건너뜀 0. [게임 변경 4e90536](https://github.com/crazyjamy/dustgame/commit/4e9053638b09023dcaf04d3bed57532777b82fc0) · Vercel success

일반 테스트판 기존 저장으로 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요를 열었다. 설정에서 English를 선택하고 같은 경로로 A letter sent를 열었다. 360×740에서 두 본문은 16px, 줄 높이 30.4px로 각각 7줄과 9줄이었다. 본문 가로 넘침 0px, 제목은 고딕, 본문은 명조로 확인했다. 1024px 영어 본문은 5줄이었고 확인 후 언어를 한국어로 복원했다. 휴대폰 실기기는 미확인.

<a id="webboot20"></a>

## 2026-12-15 · 웹 첫 접속 지연 개선

공개판은 처음에 자바스크립트 모듈 103개를 여러 단계로 요청했다. 4초가 지나면 초기화가 끝나지 않아도 빈 화면이 노출됐다. 웹 배포 시 esbuild로 진입 모듈을 하나로 묶고 파일명에 내용 해시를 붙였다. 준비가 끝날 때까지 진행 안내를 표시하고 10초부터 직접 다시 시도할 수 있다. 데이터와 보상 정책은 그대로다.

- [테스트 317dd4d](https://github.com/crazyjamy/dustgame/commit/317dd4df5acee72629a26a4ff90d5448d17c21e2) · Vercel success · npm run build:web 성공, npm test 814 통과, 실패 0, 건너뜀 0. 일반 테스트에서 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요. 모바일 진입 후 PC에서 새로고침해 성장 1/5, 엽서 1편 유지 확인.
- [공개 18e15ca](https://github.com/crazyjamy/dustgame/commit/18e15ca090b29a7676512296d0b06862ee5feb41) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49477413287) · npm run build:web 성공, npm test 786 통과, 실패 0, 건너뜀 0. [공개 게임](https://crazyjamy.github.io/dustgame/) 빌드 1.13.81-317dd4df-public.20과 game-1e03541f44f48061.mjs 확인. 모바일 생활 수첩 → 닫기 → 솔라 → 별 상세보기 → 함께 쓴 이야기에서 읽은 2편 확인. 새로고침 후 솔라와 아리아 유지.
- 360×720 Chrome 신규 세션에서 홈 버튼 표시까지 배포 전 1.628초(1회), 배포 후 1.187·0.997·0.975초, 재방문 0.096~0.111초. 네트워크에 따라 달라진다. 공개 코드 로컬 비교에서 모듈별 150ms 지연 시 823~866ms → 259~265ms. 요청 차단 후 복구 시 다시 시도로 진입 확인. 최초 장시간 지연 자체의 원인은 단정할 수 없다. 네이티브 실기기와 영어 지연 화면은 미확인.

## 2026-12-15 · 4-1 솔라와 움브라의 선물 경험 점검

두 별의 첫 선호 선물 대사, 개별 기록, 목록에서 다음 단서로 이동하는 경로를 테스트판 360px에서 확인했다. 4-2 후보는 발견한 재료와 고유 반응이 다시 보이도록 선물 기억 본문을 보완하는 것이다. [실화면 비교 및 검증 범위](dust-growth.md#bond-ux-41).

<a id="public-story19"></a>

## 2026-12-15 · 이야기 읽기·목록 공개 반영

[읽기](#reader-spacing15)와 [목록](#storylist15)의 승인된 변경을 [공개 커밋 26d38f2](https://github.com/crazyjamy/dustgame/commit/26d38f24c23d10582fee34280c197375ff0fe342)에 반영했다. npm test 784 통과, 실패 0, 건너뜀 0. [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49475563980) 및 [공개 빌드](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-0e9bf416-public.19 확인.

[공개 게임](https://crazyjamy.github.io/dustgame/) 최초 로딩에서 배경만 보여 새로고침 후 진입했고 재확인 때 정상 표시됐다. 모바일 360px 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요 → 다음 편 → 목록 복귀. 네 구역 제목 18px, 첫 행 간격 8px, 화살표 44px, 버튼 사이 8px, 1/2와 2/2 경계 비활성화가 기대와 일치했다. PC 1024px 영어 0 chapters, 1 chapter, 2 chapters와 Story list 확인 후 한국어 복원. 설정 → 은하계 성장 지도 → 첫 은하계의 이야기 읽기에서 본문과 복원 버튼 간격 12px 및 1/1 양쪽 비활성 확인. 저장·보상 정책 변경 없음. 네이티브 실기기 미확인.

<a id="storylist15"></a>

## 2026-12-15 · 함께 쓴 이야기 목록

첫 만남과 기록 구역 제목은 18px, 회차는 16px, 제목 아래 첫 행과 빈 안내까지는 8px로 통일했다. [간격 수정 ae8f3b9](https://github.com/crazyjamy/dustgame/commit/ae8f3b90bd728b00a9561d702d1bfc8706947d38) · Vercel success · [영어 단수 수정 0e9bf41](https://github.com/crazyjamy/dustgame/commit/0e9bf416fa4688046dce6e1fc687009e56bd59b2) · Vercel success. npm test 통과/실패/건너뜀은 812/0/0 → 811/1/0(추가한 검사의 따옴표 오류) → 수정 후 812/0/0.

일반 테스트판에서 솔라 → 별 상세보기 → 함께 쓴 이야기 → 편지를 보냈어요 → 이야기 목록으로 돌아왔다. 한국어 360px·PC 1024px에서 네 구역의 제목과 간격이 기준과 일치했고 열린 1편, 잠긴 4편과 조건을 확인했다. 영어 320px에서 1 chapter와 0 chapters를 확인하고 한국어로 복원했다. 네이티브 실기기 미확인. 저장·해금·보상 변경 및 공개 배포 없음.

## 2026-12-15 · 3-5 보관 중인 별의 성장 안내 공개 배포

공개 커밋 `21d1a05`, 빌드 `1.13.81-67fb6dd5-public.18`. 공개판 자동 테스트 782개 통과 및 GitHub Pages 배포 성공. 공개 주소의 버전 파일·진입 HTML·성장 추천 모듈·화면 모듈이 검증한 파일과 일치했다. 기존 공개 저장으로 나리 → 별 단서에서 ‘다음에 만날 별’과 ‘단서 살펴보기’를 확인했다. 이 저장은 보관 중인 짝을 추천하는 조건에 해당하지 않았다. 솔라를 보관함에서 꺼낸 뒤 합치기 버튼까지 이어지는 경로는 테스트판 360px에서 확인했다. iOS·Android 실기기 검증은 대기한다. [성장 안내 기준](dust-growth.md#collection-growth-35)

<a id="reader-spacing15"></a>

## 2026-12-15 · 이야기 읽기 간격

공통 이전·목록·다음 버튼을 중앙에 8px 간격으로 모으고 본문 직후 버튼의 중복 여백을 제거해 12px로 맞췄다. 저장·보상과 공개판 변경 없음. [커밋 4d84ecb](https://github.com/crazyjamy/dustgame/commit/4d84ecbe254cb5e1bc71dfeac554142b3a12b065) · npm test 811 통과, 실패 0, 건너뜀 0 · Vercel success. 일반 테스트판 한국어 360×640에서 설정 → 은하계 성장 지도 → 성장 이야기 모아보기 → Lv.1–2 → 첫 편 → 다음 편으로 이동했다. 예상대로 첫 편 이전과 마지막 편 다음이 비활성화되고 1/2에서 2/2로 바뀌었다. 기본 폭에서 목록 복귀 확인. 로컬 모바일·PC 첫 편 진입 확인. 영어와 네이티브 실기기 미확인.

## 2026-12-15 · 3-5 보관 중인 별의 성장 안내 수정

테스트판에서 합칠 짝이 이미 보관함에 있는데도 다시 조합하도록 안내하는 문제를 수정했다. [솔라 조합·보관·복귀 실화면 검증과 범위](dust-growth.md#collection-growth-35). 자동 테스트 810개 통과. 공개 배포 승인 대기.

## 2026-12-15 · 3-4 게임 탭 완전 종료 후 복원 확인

[마지막 관측 및 합치기 이후 새 탭의 기록·추천 검증](dust-growth.md#collection-growth-34). 실기기 검증 대기.

## 2026-12-15 · 3-3 성장 확정 후 재접속 검증

[두 경로의 저장 결과와 다음 목표](dust-growth.md#collection-growth-33). 테스트판 360px에서 확인했다. 게임 변경 없음.

## 2026-12-15 · 3-2 성장 목표 공개 배포

공개 커밋 `410dbb3`, 빌드 `1.13.81-e2df19fb-public.17`. 공개판 회귀 781개 통과, GitHub Pages 배포 성공. 공개 주소의 버전 파일과 은하계 화면에서 나리 진입 버튼을 확인했다. 합치기·마지막 관측 대상의 상세 진입은 테스트판 360px에서 확인했다. 2-8 실기기 검증은 대기다. [적용 기준](dust-growth.md#collection-growth-32)

## 2026-12-15 · 3-2 전 종 발견 후 성장 목표 테스트판 반영

[추천 조건과 검증 결과](dust-growth.md#collection-growth-32). 360px 두 상태에서 별 상세까지 확인, 회귀 809개 통과.

## 2026-12-15 · 3-1 수집·성장 목표 점검

[공개판 경로 대조와 분기 재현](dust-growth.md#collection-growth-31). 2-8 실기기 검증은 대기 상태로 유지한다.

<a id="expedition-physical-28"></a>
## 2026-12-15 · 2-8 공개판 탐험 실기기 점검 현황

대상은 공개 커밋 `8b794b0`, 빌드 `1.13.81-e7df4a09-public.16`이다. 이번 회차는 검증 환경이 오프라인이어서 실기기 실행 기록은 0건이다.

**확인한 근거**

- 공개 코드에서 게임 페이지의 `viewport-fit=cover`를 확인했다. 페이지형 모바일 대화상자의 제목은 상단·좌우 안전 영역, 본문은 좌우·하단 안전 영역 값을 여백 계산에 사용한다. [화면 진입점](https://github.com/crazyjamy/dustgame/blob/8b794b0/web/index.html) · [대화상자 스타일](https://github.com/crazyjamy/dustgame/blob/8b794b0/web/mobile-dialog.css)
- 탐험 수첩의 기록 패널에는 세로 터치 스크롤과 iOS 관성 스크롤 선언이 있다. [수첩 스타일](https://github.com/crazyjamy/dustgame/blob/8b794b0/web/notebook-layout.css)
- 이전 회차에서 공개판 은하계 진입과 빌드 번호, 테스트판 360px에서 출발·귀환·선물 경로를 확인했다. 휴대전화에서 누르거나 밀어 본 결과는 아직 없다.

| 실기기 확인 경로와 통과 기준 | iOS Safari | Android Chrome |
| --- | --- | --- |
| 루미 → 탐험 → 목적지 변경 → 출발 → 귀환 수령. 한 번 누르면 한 번만 실행되고 스크롤 중 버튼이 눌리지 않는지 | 미확인 | 미확인 |
| 탐험 기록을 빠르게 밀고 끝까지 내린 뒤 방향을 바꾼다. 마지막 보상을 읽을 수 있고 뒤쪽 은하계 화면이 함께 움직이지 않는지 | 미확인 | 미확인 |
| 세로·가로 전환 및 브라우저 주소창 접기·펼치기. 상단 닫기와 하단 출발·수령·기록 버튼이 화면 잘림, 홈 표시줄 또는 시스템 내비게이션 영역을 피하는지 | 미확인 | 미확인 |

실기기 확인 시 기종·OS·브라우저 버전, 화면 방향, 가려진 버튼이나 중복 실행 여부를 이 표에 기록한다.

## 2026-12-15 · 2-6·2-7 공개 배포

사용자 승인으로 2-6·2-7의 발견 완료 후 재료 안내를 공개했다. 공개 커밋 `8b794b0`, 빌드 `1.13.81-e7df4a09-public.16`, 공개판 회귀 780개 통과. GitHub Pages 배포 성공 후 공개 주소에서 은하계 화면, 버전 파일, 새 게임 모듈 참조를 확인했다. 상태별 출발·귀환·선물은 테스트판 360px에서 검증했다.

## 2026-12-15 · 2-7 재료 소진 후 귀환 경로 검증

[2-7 재료 소진 검증](currency-adventure.md#repeat-ux-27). 테스트판에서 재료 0개 안내와 선물 전·후 귀환 경로를 확인했다. 테스트판 `e7df4a0`, 자동 회귀 808개 통과. iOS·Android 실기기와 공개 배포는 별도 검증 대상으로 둔다.

## 2026-12-15 · 2-6 발견 완료 후 다음 행동 테스트판 검증

작은 소행성 2/2에서 재료 1개 부족·장식 제작 가능·당일 선물 완료를 각각 360px 화면으로 확인했다. 출발 전에는 설명을 표시하고 귀환 후에는 기존 버튼으로 제작·장식·기록에 연결한다. 테스트판 `398df69`, 회귀 807개 통과. [상태별 검증 결과](currency-adventure.md#repeat-ux-26) · [로드맵](ux-roadmap.md)

## 2026-12-15 · 주간 UX 로드맵 인수인계와 2-5 경제 검토

1단계·2-2·2-3 공개 완료, 세 장소 발견 2/2와 재접속 검증 완료를 [주간 로드맵](ux-roadmap.md)에 반영했다. 공개 코드 기준 150회 반복 수령으로 설치물 배치·보관·강화, 생산 중단과 재료 사용처를 검토했다. [2-5 결과 및 다음 실험 후보](currency-adventure.md#repeat-economy-25). 보상 정책과 게임 배포 변경 없음. 3~7단계는 검토 중이며 매주 월요일 최신 상태·이전 제안을 대조한다.

<a id="expedition-discoveries-public-25"></a>

## 2026-12-15 · 탐험 UX 2-3 공개 배포와 두 장소 발견 완료 검증

테스트판 `e6adc9b`의 390px 한국어 격리 프레임에서 타이탄 Lv.5로 두 장소를 연속 지정 파견했다. 각 귀환에서 보상을 수령했고, 발견 수는 같은 임무가 반복된 동안 1/2에 머물렀다.

| 장소 | 실제 귀환과 임무 | 지급 합계 | 완료 도안 |
| --- | --- | --- | --- |
| 달의 바다 | 분화구의 현무암 모으기 3회, 평원의 검은 돌 찾기 1회 | 달 현무암 4개 · 40골드 | 달빛 선반 |
| 감람석 능선 | 비탈에서 결정 줍기 2회, 바위 틈의 감람석 찾기 1회 | 감람석 결정 3개 · 24골드 | 감람석 등불 |

두 장소 모두 출발 준비에서 2/2 확인. 같은 탭에서 격리 게임을 다시 열고 새로고침한 뒤 지갑 124골드, 수집 탭 재료 3개·4개와 두 도안의 제작 가능 상태, 각 장소 상세의 발견 2/2 및 열린 이야기 2/7을 확인했다. 기록 탭 ‘더 보기’로 전체 7건의 표시 내용을 재접속 전후 비교해 모두 일치했다. 다시 수령할 귀환 보상 없음.

사용자 조건부 승인에 따라 공개 기반 `585f255` 위에 2-3 UI·스타일·검사·버전만 적용. 테스트 전용 장면은 미포함. 전체 회귀 테스트판 806개·공개 후보 779개 통과, 실패·건너뜀 0. 두 고레벨 장소의 실제 파견과 재접속은 테스트판에서 확인했으며 모바일 실기기 터치·안전 영역은 미검증.

[공개 커밋 dd2dc04](https://github.com/crazyjamy/dustgame/commit/dd2dc044cc07fa75e0f405078e965ee61c67c131) · [GitHub Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49420812786). 공개 빌드 `1.13.81-e6adc9b0-public.15`. 기존 솔라 Lv.2로 루미 → 작은 소행성 → 발견 임무 1/2 펼침을 확인했다. 분화구 임무에만 작은 돌의자 도안 단서가 있고 이미 발견한 임무는 완료로 표시됐다. 2-2의 20초·재료 1개·5골드 안내도 함께 확인했다.

<a id="expedition-discoveries-24"></a>

## 2026-12-15 · 탐험 UX 2-4 발견 완료와 재접속 (테스트판)

- 테스트판 `e6adc9b`의 360px 한국어 격리 화면에서 솔라 Lv.1로 작은 소행성에 두 차례 지정 파견했다. 분화구의 암석 조각 모으기 수령 후 1/2와 작은 돌의자 도안, 바위 틈의 암석 조각 찾기 수령 후 2/2를 확인했다. 각 귀환에서 5골드·암석 1개를 받았다. 완료된 출발 준비 화면에는 펼침 버튼 없이 2/2만 표시됐다.
- 같은 탭의 격리 게임을 다시 열고 새로고침했다. 지갑 70골드와 기록 탭의 두 귀환이 유지됐고 다시 받을 보상은 없었다. 모은 별 → 수집에서 작은 돌의자 도안 획득과 암석 보유 2/필요 3, 탐험 이야기 보기에서 발견 임무 2/2·열린 이야기 2/7을 확인했다.
- 전체 회귀 `npm test` 806개 통과, 실패·건너뜀 0. 이번 실제 2/2 재접속 검증 범위는 작은 소행성이며 감람석 능선·달의 바다의 2/2 및 휴대전화 실기기는 미검증. 게임 코드·배포 변경 없음. 공개판 `585f255` 유지.

<a id="expedition-discoveries-23"></a>

## 날짜 미정 · 탐험 UX 2-3 · 장소별 발견 임무와 도안 단서 (테스트판)

- 2-2 이후 출발 준비와 장소 상세에서 발견한 임무 수와 도안 획득 임무를 대조할 수 있게 했다. 기존 공통 펼침 컴포넌트와 간격 토큰을 사용한다. 출발·추첨·지급·저장 형식 변경 없음.
- 1차 테스트 `0166bc0`의 360px 한국어 격리 화면에서 작은 소행성 0/2 → 바위 틈의 암석 조각 찾기 → 5골드·암석 1개 수령 → 도안 단서 보기 → 장소 상세 1/2 확인. 완료한 임무와 남은 작은 돌의자 도안 임무가 구분됐다. 390px 영어에서 두 임무 번역을 확인했다. 두 화면 모두 문서 가로 넘침 없음.
- 영어 제작 장면에서 이미 제작한 설치물의 도안이 미발견으로 표시되는 경우를 발견해 장면 데이터와 단서 판정을 함께 보완했다. 세 목적지의 반복 수령·기보유 도안·제작 완료·2/2 완료 표시 자동 검사 포함.
- 최종 테스트 커밋 `e6adc9b` Vercel 성공. `npm test` 806개 통과, 실패·건너뜀 0. 최종 390px 영어 화면에서 제작된 작은 돌의자 도안 안내가 사라지고 미발견 두 임무만 남는 것을 확인했다. 실기기 터치 및 2/2 완료 상태의 실제 브라우저 재현은 미검증.
- [게임 화면 기준](currency-adventure.md#expedition-discoveries-23). 공개판 `585f255` 유지.

<a id="expedition-departure-public-22"></a>

## 2026-12-14 · 탐험 UX 2-2 두 목적지 귀환 검증 및 공개 반영

담당자의 조건부 승인에 따라 테스트판 `0a07933`의 390px 한국어 격리 프레임에서 타이탄 Lv.5를 같은 저장으로 연속 파견했다. 각 목적지의 출발 전 안내, 진행 타이머, 귀환 보상 보기, 수령 버튼, 결과 카드, 지갑을 대조했다.

| 목적지 | 안내 및 실제 파견 시간 | 실제 수령 | 지갑 변화 |
| --- | --- | --- | --- |
| 감람석 능선 | 45초 | 감람석 결정 1개 · 8골드 | 60 → 68 |
| 달의 바다 | 90초 | 달 현무암 1개 · 10골드 | 68 → 78 |

두 재료 모두 결과 화면에서 보유 1개를 확인했다. 이번 추첨에서는 각각 감람석 등불·달빛 선반 도안도 열렸다. 도안은 해당 임무 발견 보상이며 매회 확정 보상에는 포함하지 않는다.

공개 기반 `91f09a2`에 2-2 변경만 적용. [공개 커밋 585f255](https://github.com/crazyjamy/dustgame/commit/585f255ed4bff4b52c12485f53f34b1ea8fe80f0). 공개 후보 `npm test` 778개 통과, 실패·건너뜀 0. 실제 모바일 기기 터치·안전 영역은 미검증.

[GitHub Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/49311222893) 후 공개 빌드 `1.13.81-0a079331-public.14`를 확인했다. 기존 솔라 Lv.2로 홈 → 루미 → 작은 소행성 선택 시 20초·암석 조각 1개·5골드 및 지정 탐험 별빛 안내를 확인했다. 두 고레벨 목적지의 실제 수령은 테스트판에서 검증했다.

<a id="expedition-departure-22"></a>

## 2026-12-14 · 탐험 UX 2-2 출발 전 시간과 보상 (테스트판)

- 담당자 요청으로 지정 탐험 선택 시 파견과 같은 소요 시간, 해당 재료 1개와 현재 배치 기준 골드를 공통 보상 칩으로 표시했다. 랜덤·지정·먼 하늘의 별빛 안내를 구분했다. 제작 후 빈자리 유무에 따라 배치·보관되는 기존 동작을 재화 문서에 정정했다.
- 테스트 커밋 `0a07933`, Vercel 성공. `npm test` 805개 통과, 실패·건너뜀 0. 바람종 적용 감람석 능선 43.65초·감람석 결정 1개·10골드와 실제 출발·수령 결과 대조.
- 테스트 배포 격리 Chromium 프레임에서 360·390px × 한국어·영어 확인. 작은 소행성 선택 시 두 칩은 한 줄, 설명은 두 줄. 칩 간격 4px, 칩 잘림·문서 가로 넘침 없음. 한국어 390px에서 작은 돌의자 배치 상태로 20초·6골드·암석 1개 안내 → 실제 출발 → 귀환 보상 보기 → 수령 결과 6골드·암석 1개 일치.
- 실기기 터치·안전 영역, 감람석 능선 및 달의 바다의 전체 브라우저 파견 경로는 미검증. 공개 게임은 `91f09a2` 유지. [안내 기준](currency-adventure.md#expedition-departure-22)

<a id="expedition-return-public-20261214"></a>

## 2026-12-14 · 탐험 연결 UX 1-8 공개 반영

- 사용자 공개 승인 후 최신 공개 main `4c60304` 위에 탐험 연결 개선만 적용. 공개 커밋 [91f09a2](https://github.com/crazyjamy/dustgame/commit/91f09a2fc8a056092a1ffc7ff5cc1f230355b30c), GitHub Pages [배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49298749102), 빌드 `1.13.81-b6957b38-public.13`. 소스·스타일·테스트 5개 및 버전 메타데이터 1개만 변경. 기존 공개 이야기 내비게이션 및 다른 기능 유지; DEV 장면·별도 미승인 변경 미포함.
- 공개 코드 기준 기존 771개 → 후보 777개 통과(실패·건너뜀 0). 탐험 귀환의 행동 우선순위, 첫 엽서→결과, 마지막 별자리 편, 제작 완료 카드, 선물·다른 별 조건 검증. 보상·비용·저장 구조 변경 없음.
- 실제 공개 브라우저: 새로고침 후 골드 275·반짝이 24·솔라 Lv.2·기존 생활 기록 유지. 모은 별 → 수집 → 도안과 설치물 3종의 임무명·재료 보유/필요량·잠금 조건 노출 확인. 작은 소행성 탐험 준비 → 루미 탐험 수첩의 별·목적지·시작 버튼 확인, 출발하지 않고 종료. 공개 게임에서 귀환 보상 수령·제작·선물·마지막 이야기 전체 흐름은 기존 저레벨 저장을 보존하기 위해 재실행하지 않았으며, 테스트판의 실제 360/390px QA와 공개 자동 검사로 구분한다. iOS·Android 실기기 미검증.
- [공개 게임](https://crazyjamy.github.io/dustgame/) · [재화와 모험](currency-adventure.md#expedition-return-ux-20261214) · [디자인](design/components.md#expedition-return-components-20261214) · [모바일 폭 QA](#expedition-return-mobile-qa-20261214).

<a id="expedition-return-mobile-qa-20261214"></a>

## 2026-12-14 · 탐험 연결 UX 1-7 모바일 폭·통합 검증 (테스트판)

- 실제 테스트 배포의 격리 DEV 프레임 360×844/390×844 CSS px 검증(PC Chromium, 실기기 터치·노치·홈 인디케이터 미확인). 마지막 별자리 5화·뒤로 복귀, 첫 엽서→귀환→제작, 선물의 재료 선택/당일 제한, 타이탄 선택→출발 준비를 확인. 귀환 버튼 높이 44px, 이야기 이전/다음 44px, 목록 45px, 문서 가로 넘침 없음. 마지막 편의 다음 버튼 비활성 확인.
- 제작 완료 카드가 여전히 재료 3개 진행 슬롯과 골드 +0을 표시해 기존 제작 비용을 오인할 수 있었다. 제작 완료 후 보유량·남은 탐험 이야기만 표시하고 실제 활성 보너스가 0이면 강화 안내 또는 보관 중 효과 없음으로 구분. 새 UI 토큰·경제·저장 구조 변경 없음.
- 수정 테스트 커밋 `b6957b38fd12ac9fedd9b9ca24b0f767e8ea8899` 배포 빌드 성공. 자동 회귀 804개 통과, 실패 0. 360px 실제 수정판에서 암석 보유 3→0, 배치 중, 남은 탐험 이야기 1개, 재료 슬롯 제거를 확인. 새로고침 후 배치·제작·재료·골드 65·귀환 일지 1회 유지 및 중복 수령 버튼 없음 확인. Lv.3 효과 +2/보관 비활성은 자동 테스트로 검증.
- 공개판 `4c60304d8cdf351ea4947a4bd601e1337d9b4795` 유지. 두 이력은 테스트 182개 앞/53개 뒤이며 커밋 수는 기능 수가 아니다. 탐험·선물·월간 별빛 모듈은 확인한 차이가 import 캐시 키이며, 공개 전 최신 공개판 위에 범위별 병합·회귀 검증 필요. 전체 테스트 브랜치 그대로 덮어쓰지 않는다. 비공개 접속 주소 및 배포 관리 링크는 기록하지 않는다.

<a id="expedition-return-qa-20261214"></a>

## 2026-12-14 · 탐험 연결 UX 1-6 검증 (테스트판)

- 개선: 실제 도안 임무명 및 무작위 배정 안내, 제작 장식 이름 및 배치/보관·활성 탐험 골드 효과 표시, 세 가지 독립 DEV 예외 장면 추가. 보상·경제·저장 구조 변경 없음.
- 테스트 커밋 `9217505aa4c5d98eb90e25afc1859ea68134c30e`, 빌드 성공. 로컬 자동 회귀 802개 통과, 실패 0. 공개 코드 `4c60304d8cdf351ea4947a4bd601e1337d9b4795` 유지.
- PC 실제 확인: 첫 엽서 → 귀환 결과 → 백조자리 5/5·제작 동시 안내 → 5화 읽기 → 다음 편 비활성 → 뒤로 귀환 결과. 선물 추천 → 암석 1개 선택·확정 → 당일 선물 비활성. 감람석 능선 8골드·재료 1개 → 필요량 2개 표시 → 타이탄 Lv.4 선택 → 탐험 준비(자동 출발 없음). DEV 종료 후 기존 골드 60·반짝이 6 복귀 확인.
- 미확인: 모바일 실제 터치·스크롤·안전 영역, 이번 수정의 도안명·제작 장식 효과 문구는 자동 테스트 확인으로 분류. 공개 배포는 별도 승인 전 보류.
- 관련: [재화와 모험](currency-adventure.md#expedition-return-ux-20261214) · [공통 컴포넌트](design/components.md#expedition-return-components-20261214) · [화면별 기준](design/screens.md#expedition-return-screen-20261214) · [월간 이야기](monthly-constellations.md#expedition-return-story-20261214). 비공개 접속 주소 및 배포 관리 링크는 기록하지 않는다.

<a id="public-reader-capsule"></a>

## 2026-12-14 · 이야기 버튼 공개 배포와 목록 복귀

공개판 npm test 771개 통과, 실패·건너뜀 0. 첫 배포 후 기존 캐시와 새 화면의 모듈 불일치로 본문이 비는 문제를 수정했다. 같은 브라우저에서 일반 새로고침 후 솔라 상세 → 함께 쓴 이야기 → 〈편지를 보냈어요〉와 〈행성 고리 곁에서〉를 각각 열었다. 두 묶음 모두 1/1에서 양쪽 화살표가 비활성이었고, 가운데 버튼을 누르면 목록과 방금 읽은 카드의 포커스가 복원됐다. 공개 브라우저의 이 저장에서는 여러 편 사이 이동과 iPhone 실기기 동작은 미확인. [공개 배포](https://github.com/crazyjamy/dustgame/actions/runs/49272259694).

<a id="story-buttons-guide"></a>

## 2026-12-14 · 이야기 버튼과 목록 복귀 공통화

프로젝트 담당자의 요청으로 [이야기 버튼 사용 기준](design/components.md#story-buttons-guide)을 정리했다. 기존 공통 회차 렌더러에 하단 배치와 목록 클릭 연결을 통합하고 별자리 직접 진입의 가운데 버튼이 해당 별자리 회차 목록을 열도록 수정했다. 앨범 페이지 이동과 회차 이동의 그리드 스타일을 분리하고 키보드 포커스를 명시했다. 테스트판 코드에서 npm test 794개 통과. 모바일 Chromium 에뮬레이션으로 별빛 창가 → 오리온자리 1·2화 → 목록 → 1화 → 목록, 별 상세 → 친구 기록 왕복 및 목록 복귀 확인. iPhone 실기기 미확인.

<a id="reader-capsule"></a>

## 2026-12-14 · 분리형 이야기 목록 캡슐

프로젝트 담당자가 제공한 원형·캡슐 레퍼런스와 목록 복귀 및 경계 비활성 요청을 반영했다. npm test 794개 통과, 실패·건너뜀 0. 393×640, 360×480, 360×320 모바일 Chromium 에뮬레이션에서 별 상세 → 함께 쓴 이야기 → 친구 기록 두 편 왕복 → 가운데 목록 버튼으로 원래 목록 복귀를 확인했다. 실제 iPhone 미확인.

<a id="reader-glass-20261214"></a>

## 2026-12-14 · 이야기 하단 바 배경 블러

프로젝트 담당자가 제공한 두 번째 이미지에 맞춰 [하단 바 표면](design/components.md#reader-glass-20261214)을 반투명으로 바꿨다. npm test 792개 통과. 모바일 Chromium 에뮬레이션에서 393×640, 360×480, 360×320으로 친구 기록 두 편을 왕복하고 아이손 상세보기를 열었다. 360×320에서 끝까지 스크롤하면 상세보기 아래에 약 16px가 남는다. iPhone 실기기 미확인.

<a id="reader-dock-20261214"></a>

## 2026-12-14 · 친구 기록 안내와 읽기 하단 바

프로젝트 담당자의 모바일 캡처와 배치 확정 요청을 반영했다. [테스트판 변경](https://github.com/crazyjamy/dustgame/commit/747cd2e7c7eef78c6cc0e5740e9467468ca655b6). 전체 npm test 792개 통과, 실패·건너뜀 0. 같은 코드의 모바일 Chromium 터치 에뮬레이션에서 친구 기록 2편을 넣은 별도로 준비한 저장으로 솔라 → 별 상세보기 → 함께 쓴 이야기 → 친구 기록 → 다음·이전·다음 → 아이손 상세보기를 확인했다. 393×640, 360×480, 360×320에서 바 위치가 유지됐다. 360×320에서 끝까지 102px 스크롤한 뒤 상세보기 하단과 바 사이 약 16px가 남았다. iPhone 실기기 미확인.

<a id="reader-controls-20261214"></a>

## 2026-12-14 · 이야기 버튼 간소화 (테스트판)

프로젝트 담당자의 친구 기록 화면 검토 요청에 따라 버튼 안의 설명을 독립 회차 표시로 바꾸고 중복된 친구 기록 설명을 생략했다. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/a75510de16e6a4b90f939607ca54bc0ef5b86436). npm test 792개 통과, 실패·건너뜀 0. Vercel 성공. 일반 한국어 웹에서 설정 → 은하계 성장 지도 → Lv.1 바닥의 작은 동그라미를 열어 하단에 읽기 마치기만 표시되는지, 버튼 높이 44px와 지도 복귀를 확인했다. 친구 기록 2/2의 iPhone 실화면은 미확인.

<a id="reader-footer-20261214"></a>

## 2026-12-14 · 읽기 위치를 하단 버튼에 표시 (테스트판)

제목 위의 회차 안내를 하단 ‘다음 편’ 또는 ‘읽기 마치기’ 버튼의 두 번째 줄로 옮겼다. 분모는 열린 편수, 분자는 현재 회차다. 일반 테스트판에서 설정 → 은하계 성장 지도 → 성장 이야기 모아보기 → Lv.1–2 → 첫 편으로 진입했다. ‘다음 편 / 은하계 성장 이야기 · 현재 1/2’를 누르면 ‘읽기 마치기 / 은하계 성장 이야기 · 현재 2/2’가 표시됐고, 마치자 성장 지도로 돌아왔다. 한국어 웹 실플레이 확인. 영어 실화면 및 네이티브 실기기 미확인. `npm test` 792개 통과, 실패 0, 건너뜀 0. [커밋](https://github.com/crazyjamy/dustgame/commit/cc63290a19234e6c2793e41509f0f7498c3b20a7) · Vercel success · 테스트 주소

<a id="reader-public-20261214"></a>

## 2026-12-14 · 이야기 읽기 공개

일반 Vercel 테스트판의 로그인된 세션에서 재검증했다. 솔라 상세 → 함께 쓴 이야기 → 〈잎에 남긴 동그라미〉는 열린 1편 중 1번째였고, 읽기 마치기로 목록에 복귀했다. 설정 → 은하계 성장 지도에서는 열린 두 편을 1→2→1→2 순서로 읽었다. 첫 편에는 다음 편, 마지막 편에는 이전 편과 읽기 마치기가 표시됐고 종료 후 지도에 읽은 이야기 2/2가 표시됐다. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/083e7e678d2b675b1329a944df70d7773a8d0ad0) Vercel success. 이야기 변경 당시 전체 테스트 789개 통과.

공개판의 첫 은하계 이야기와 이후 10레벨 단위 이야기 순서에 맞춰 위치를 계산했다. 프로젝트 담당자의 조건부 승인에 따라 위 검증 후 읽기 변경만 배포했다. 공개 후보 `npm test` 768개 통과, 실패 0, 건너뜀 0. [공개 커밋](https://github.com/crazyjamy/dustgame/commit/b84ac75b5aa1b3c9baac15d587dc506a823522aa) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49228717484).

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 솔라 선택 → 별 상세보기 → 함께 쓴 이야기 → 〈편지를 보냈어요〉를 열었다. 〈검은 점은 그냥 두기로 했어요〉와 왕복하며 ‘열린 2편 중 1번째/2번째’와 각 경계의 버튼을 확인했다. 두 번째 편에서 읽기를 마치자 함께 쓴 이야기 목록이 열렸다. 이번 배포 후 직접 플레이는 한국어 웹에서 확인했다. 영어 공개 화면과 네이티브 실기기는 미확인이다.

<a id="reader-position-20261214"></a>

## 2026-12-14 · 이야기 읽기 위치와 마지막 편 (테스트판)

[읽기 기준](design/components.md#reader-position-20261214)을 공통 읽기 화면에 적용했다. `npm test` 789개 통과, 실패 0, 건너뜀 0. [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/2f457b33a69f8257a905ceb498a726a474903ae1) · Vercel success · 일반 테스트 주소.

동일 커밋의 로컬 Chrome에서 390px 한국어와 1280px 영어로 ‘은하계로 가기 → 설정 → 은하계 성장 지도 → 첫 이야기’를 열었다. 두 화면에서 열린 1편 중 첫 편이라는 표시를 확인했고, 읽기를 마치자 성장 지도로 돌아왔다. 로컬 DEV의 Lv.4 솔라 상세에서 ‘함께 쓴 이야기’를 열어 성장 1→2→1→2→3편을 읽었다. 편마다 제목과 번호가 바뀌었고 3편에서 읽기를 마치자 원래 목록이 열렸다. 일반 테스트 주소는 Vercel 로그인으로 연결되어 배포 환경 플레이는 미확인이다. 공개판 배포와 실제 보상 수령은 이번 검증 범위에서 제외했다.

## 2026-12-13 · 보조 버튼 고정 면과 레이블 호버 (공개판)

[공개 변경](https://github.com/crazyjamy/dustgame/commit/4f1b0dc6175e81f61d11b70530ee011d1191aa5d) · [GitHub Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49102155933). 공개 후보 npm test 767개 통과. 360·440·1280px에서 설치물 행, 하단 행동, 나리 보조 버튼의 배경 크기 고정과 레이블 95%를 확인했다.

담당자의 별 상세 화면 제보에 따라 보조 버튼의 고정 면과 레이블 호버를 정리했다. 360·440·1280px 브라우저에서 좋아하는 설치물·카드 하단·나리 보조 버튼 크기 고정, 레이블 95%, 호버 해제 및 동작 줄이기 확인. 전체 npm test 788개 통과. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/90908fa0055efcb1ed8791a76225a3797180e3fe).

<a id="galaxy-story-copy-20261213"></a>

## 2026-12-13 · 성장 이야기 21편 보완 및 안내 정정

- 프로젝트 담당자의 전수 검토 후 보완 요청. 신규 21편 수정본을 기존 문서 하단에 추가하고 기존 100편·raw 원본 보존. 신규 89편의 게임 런타임 연결은 아직 미구현. [신규 원고 21편 보완본](galaxy-stories.md#revised-stories-20261213) · [전수 대조표](galaxy-story-review-20261213.md).
- [테스트 efc9ff2](https://github.com/crazyjamy/dustgame/commit/efc9ff290ccd463f3a29c38c411e1696bc8e6d44) Vercel success, 공개 main 23fe526 유지. 실제 변경 web 6개 모듈(rooms, progression, dust, en-world, galaxy-looks, field-book), 회귀 테스트 3개, 공통 모듈 캐시 키 동기화 포함 총 63경로. 원격 326개 파일 해시 검증 불일치 0. 전체 npm test 781/781, 실패·건너뜀 0. 처음 실패한 기존 검증의 실제 항로 데이터 주입을 추가하고 재실행. 100레벨 전체 순차 골드 확장·임무·강화·항로·10편 읽기/지급/중복/복원 검증 통과. 기존 본문/장식 ID/정수 지급 불변, Lv.80 출처 링크만 현행 NASA 주소 반영.
- 실제 테스트 PC 한국어 1363×936: 튜토리얼 처음 장면 → 프롤로그 → 오늘에서 무료 관측 버튼 1개, 세 조건 유지 → 튜토리얼 상세에서 무료 관측 → 선택 재료 0개 → 랜덤 관측으로 청휘성 탄생, 골드60/반짝이6 유지. Lv.19 DEV → 나리 성장: Lv.20 태양풍 항로 열림과 이야기 보상 잎사귀 표식 장식 분리 → 23,190골드 결제(200,000→176,810, 반짝이6 유지) → 공간3·Lv.20 → 이야기 읽기 및 장식 실제 수령, 수령 버튼 비활성/장식 표시/재화 불변. Lv.100 DEV에서 Lv.30·50·70·80·100 각 원고 보상 및 Lv.70 단서 별도 표시, Lv.80 NASA 링크 확인. 오늘 받을 보상 5건의 명칭 확인, Lv.100 다음 확장 부재. DEV 종료 일반 기록 솔라 1마리·60골드/6반짝이 표시, 재진입 독립 Lv.100 기록/읽음 보존.
- 모바일/영어 실제 브라우저, 실제 별 성장 이야기 라벨의 실화면, 30·50·70·100 개별 보상 수령, 튜토리얼 세 조건 전체 신규 여정, 원시 일반 저장 바이트 비교는 미검증(한국어/영어 번역 및 보상 수령 회귀 검사 포함). 신규 89편 탑재 및 공개 반영은 별도 단계. 테스트 URL 비공개.
- [공통 화면 기준](design/screens.md#shelter-story-20261213) · [출처](sources.md#galaxy-story-copy-20261213).

<a id="shelter-qa-20261213"></a>

## 2026-12-13 · 튜토리얼 테스트 배포 및 성장 이야기 전수 검토

- 프로젝트 담당자가 테스트 반영·실제 화면 검증·해금 및 이야기 100편 전수 검토를 요청. 기존 공개 main [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad) 유지. 테스트 [58424fc](https://github.com/crazyjamy/dustgame/commit/58424fcdf39e4d958ec98c053b8173bdc1815090) Vercel success, 배포 주소 비공개.
- DEV 전용 시작/마지막 기억 직전 장면 추가. 기존 조건·보상 엔진 재사용. 전체 npm test 779/779 통과, 실패·건너뜀 0. 10개 변경 경로, 원격 파일 해시 일치.
- 실제 데스크톱 한국어 1363×936: 나리 오늘 튜토리얼 1개, 성장 탭 0개, 프롤로그와 다음 행동, 뒤로가기 및 포커스 복귀 확인. DEV 마지막 직전 장면(3/3, 이미 읽은 4편)은 합성 조건 데이터, 최종 편 클릭으로 실제 귀가의 별모빌 1개 지급 및 배치. 완료 후 오늘 카드 제거, 목표 그룹 포커스, 다른 목표 유지. 보유 설치물 카드에서 다시 읽기 5/5, 최종 편 재열람 보상 없음. 보관한 모빌도 읽기 가능, 새로고침 후 보관·재화·읽음 유지. DEV 종료 일반 기록에는 별모빌 없음·기존 별과 재화(골드 60/반짝이 6) 표시, DEV 다시 켜면 독립된 완료 기록 유지.
- 미검증: 모바일 360/390px 및 영어 실화면, 실제 새 시작부터 3조건 달성 전체 시나리오, 일반 저장 원시 바이트 동일성. 기존 저장 스키마와 보상 로직은 변경하지 않음. 일반 플레이의 시간 경과는 기존 동작.
- 공개 엔진 Lv.1~100(99회 골드 및 99회 반짝이 확장, 임무 20개×100, 강화 9개×100, 항로 3개×100, 메인 이야기 10편 읽기·수령·중복 차단·복원) 검증. 기존 11편 본문 보존, 신규 89편 중 68편 유지 가능/21편 편집 권고. 검토 권고는 게임 및 원고에 미반영.
- [Lv.1~100 해금·이야기 전수 검토](galaxy-story-review-20261213.md) · [튜토리얼](shelter-tutorial.md) · [근거](sources.md#shelter-qa-20261213).

<a id="shelter-story-20261213"></a>

## 2026-12-13 · 튜토리얼 분리와 성장 이야기 원고 보존

- 프로젝트 담당자 순서 승인: 튜토리얼 명확한 분류 → 오늘 탭 이동 및 완료 후 숨김 → 보관함 별모빌 다시 읽기 → Lv.1~100 원고 기획 → 공통 디자인 및 저장 호환 검증.
- 공개 코드 23fe526의 기존 소스 4개를 바이트 그대로 raw에 보존했다. 기존 16편(튜토리얼 5, 성장 11)과 실제 사용 본문/관측 노트/대체 원고, 기존 출처를 각 문서에 분리했다.
- 신규 성장 이야기 89편(특별 10, 짧은 기록 79) 검토본 작성. 기존 11편과 합계 Lv.1~100 한 편씩 구성. 신규 원고는 공개 게임에 미반영. 새 저장 필드/경제/보상 구현 없음.
- 로컬 튜토리얼 후보의 전체 자동 테스트 778/778 통과. 표시 위치, 분류, 중복 행동, 최종 보상 단회, 저장 복원, 설치/보관 다시 읽기, 복귀 목적지 점검. 다국어 렌더러 단위 검증은 포함하나 브라우저 실행 파일 부재로 실제 화면 검증은 미완료. 게임 저장소 및 공개/테스트 배포 변경 없음.
- [튜토리얼 원고와 정책](shelter-tutorial.md) · [성장 이야기 원고](galaxy-stories.md) · [화면 기준](design/screens.md#shelter-story-20261213) · [근거](sources.md#shelter-story-20261213).

<a id="growth-map-focus-public-20261213"></a>

## 2026-12-13 · 은하계 성장 지도 정보 우선순위 (테스트 및 공개 반영)

고양이 개발자 제니. 프로젝트 담당자의 공개 모바일 캡처에서 목표와 레벨표의 반복, 과거 비용 노출을 확인하고 전체 지도에 한정해 정보 계층을 개선했다. 가격·해금·보상·공간·테마·기존 저장 및 나리 축약 성장의 정책은 보존했다.

### 테스트 검증
- 승인한 테스트 최종 커밋 [262babc](https://github.com/crazyjamy/dustgame/commit/262babcff5acae1f20073e5d86dda61e404e1093), GitHub Vercel 상태 success, `npm test` 774/774 통과(실패·건너뜀 0). 공통 disclosure 단일 화살표와 좌측 정렬을 보완한 최종 후보 기준.
- 실제 반응형 게임 화면 한국어 390px, 영어 360px, PC 1363×936. DEV Lv.3→4 실제 골드 확장 후 다음 카드 및 미래 비용표 갱신, Lv.9→10 공간·공방 해금, Lv.30, Lv.100 확장 미노출 및 미수령 보상 10개→최종 보상 수령 후 9개, 지난 이야기·장식 접근 확인. 일반 테스트 저장의 골드 60·반짝이 6·솔라 유지. 실기기 iPhone과 별도 구분.

### 공개 반영 및 실화면 검증
- 별도 공개 승인 후 공개 main d0c2b71에 검증된 성장 지도 변경만 이식. DEV 레벨 비교·QA 파일·다른 공방 배너 개선을 제외했다. 변경 6파일(지도 렌더러, 화면 CSS, 회귀 테스트, 캐시·빌드 표기, 컴포넌트 가이드). 정확한 후보 `npm test` 766/766 통과(실패·취소·건너뜀 0). 원격 tree는 검사한 6개 blob과 일치.
- 공개 커밋 [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad), [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49076642997). 빌드 1.13.81-262babc-public.9. 실제 공개 게임에서 CSS/진입 모듈 캐시 접미사 `map-focus-20261213-disclosure-qa` 확인.
- 공개 한국어 PC 1363×936: 생활 수첩 닫기 → 작은 기록 → 설정의 은하계 성장 지도. Lv.1 첫빛 성단, 다음 Lv.2의 별 2→4·가구 2→3·보관함 20→40·골드 0→10%, 항법 비콘 임무, 골드 240(확장 후 35)/반짝이 80(56 부족) 확인. 미래 표 기본 접힘 및 열기(Lv.3~9, 현재/다음 비용 반복 없음), chevron SVG 1개와 pseudo 없음. Lv.50–59 열린 구간에서 공간 6 해금 등 미래 목표 표시 확인. 다시 진입하면 기본 상태 복원. 모달 640×700, 문서 가로 넘침 없음.
- 공개 저장의 골드 275·반짝이 24·솔라 및 행성 고리 유지. 설정에 DEV 메뉴 없음. 공개 저장을 확장·수령·초기화하거나 합성 기록을 주입하지 않았다. 모바일 실기기 및 공개 Lv.100 실결제·보상 재검증은 미실시(테스트판 격리 검증과 구분).

[화면별 기준](design/screens.md#growth-map-focus-20261213) · [디자인 컴포넌트](design/components.md#growth-map-focus-components-20261213) · [근거](sources.md#growth-map-focus-20261213).

<a id="empty-galaxy-nari-20261213"></a>

## 2026-12-13 · 빈 은하계 나리 추천 정합성 (테스트 및 공개 반영 · 실화면 검증)

고양이 개발자 제니. 프로젝트 담당자가 확정 정책과 현재 공개 구현의 불일치를 수정하도록 요청했다. 공개 f2a0953와 최신 테스트 브랜치 e624eea를 비교했다. 나리의 추천 및 빈 홈 버튼, 재초대 탭/필터 초기화, 한영 문구와 9개 회귀 테스트를 각각의 로컬 후보에 적용했다. 캐시 혼용 방지용 모듈 참조 일관 갱신을 포함한다.

- 자동 검증: `npm test` 공개 후보 764/764, 테스트 브랜치 후보 765/765 (실패·건너뜀 0). 승인 후 배포할 정확한 테스트 후보를 다시 실행해 765/765 통과.
- 실제 엔진과 화면 코드 실행: 완료/배웅으로 생성한 1·49·50종 기록의 내보내기·복원, 무료 관측·예약 중복 제한·완료 종 제외·50종 전체 탄생 차단; 홈/나리 버튼 마크업, 기존 관측 팝업의 재료 초기화, 배웅 필터 진입, 보관함/탐험 분기, 동일 UID 재초대 및 기록/재화 유지.
- 실제 브라우저 UI: 담당자 로그인 후 격리 DEV 개별 배웅 직전에서 헬리아 2개체 배웅 → 보유 0, 완료 1종 → 홈·나리 무료 관측 CTA → 재료 3종 미선택 → 탄생 중 버튼 비활성 → 스텔라 탄생(골드 64, 반짝이 6 유지) → 도감 성장 완료 1/50, 보유 1, 발견 2/50 확인. 배웅 필터 → 헬리아 재초대 후 성장 5/5·마지막 관측 유지, 만석 시 추가 재초대 비활성. 모두 보관 중 장면 → 나리 보관함 열기 → 쉬고 있는 별 1/20 확인. 49·50종 엔진 생성 기록은 자동 검증 통과했으나 브라우저 기록 불러오기 중 연결 중단으로 실화면 미확인. 관측 예약의 나리 대기 문구·탐험 분기·모바일/PC 별도 레이아웃은 자동 검증과 구분한다. 인증 보호·일반 플레이 저장은 변경하지 않았다.
- 프로젝트 담당자 승인 후 [테스트 커밋 71c905e](https://github.com/crazyjamy/dustgame/commit/71c905e2bfa6ee1ae76a6965e174483689f96e8c) 반영. 원격 tree가 테스트한 후보와 정확히 일치하며 GitHub Vercel 상태 success. 공개 main f2a0953 유지 및 미배포. 공개 반영은 잔여 실화면 검증 및 별도 승인 절차를 따른다. 테스트 주소·배포 관리 링크는 추가하지 않는다.

### 잔여 검증 및 공개 반영

- 이후 담당자의 공개 승인: 잔여 검증 후 공개한다. 최신 테스트 b2ff60f의 별도 은하계 DEV 비교 기능을 보존하고, 보호된 테스트 전용 검증 도구 [d8a1f4c](https://github.com/crazyjamy/dustgame/commit/d8a1f4ca3ac73c54244b36d9b0042715a4279922)를 추가했다. 전체 772/772 통과, 실패·건너뜀 0. Vercel success. DEV 기록은 sessionStorage에만 생성했다.
- 실제 390px 한국어: 완료 49/50·보유 0 → 나리 무료 관측 → 세 재료 미선택 → 프리즘성(rainbow, 유일한 미완성 종) UID 50 탄생. 골드 60, 반짝이 6, 재료, 완료/배웅 49, nextUid 50→51 확인.
- 실제 360px 한국어: 완료 50/50의 홈과 나리는 재초대 안내, 나리 CTA는 별 도감 배웅 50 필터 직접 진입. 솔라(QA 별 1) 재초대 후 UID 1, xp 10, 이야기 5/5, 완료 50/50, 배웅 49, nextUid 51, 골드·반짝이·재료 유지. 신규 탄생 없음. 50종 완료 상태에서 보관 중인 별은 보관함 쉬고 있는 별 탭(이야기 5/5)으로 진입.
- 실제 390px 관측 예약 상태: 홈 및 나리의 탄생 기다리기 버튼 비활성. 실제 1280px 영어 탐험 상태: Nari의 Open Lumi’s expedition journal → 탐험 수첩 진행 중 별 확인. 360/390px 문서 가로 넘침 없음, 나리 모달 폭 360/390px, 1280px 모달 640×700px. 모바일 웹 폭 검증은 iPhone 실기기와 구분.
- 공개 후보는 사전 승인 패치와 정확히 일치, 764/764 통과(실패·건너뜀 0). 59개 변경 중 동작·문구·테스트 4개, 동일 캐시 토큰만 갱신한 55개. 7개 축소안은 필수 캐시 일관성 테스트 2개 실패로 사용하지 않았다. 별도 DEV 은하계 비교 및 QA 전용 파일은 공개 후보에 포함하지 않았다.
- [공개 커밋 d0c2b71](https://github.com/crazyjamy/dustgame/commit/d0c2b719151e3f05eb8dd1166c2b8a8f377275bd) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49075098871). 실제 공개 게임 새로고침 후 진입 모듈 키 `public-511-1-nari-empty-20261213`, 기존 솔라·저장 표시와 일반 나리 오늘/확장 목표를 확인했다. 공개 저장의 49·50종 합성 기록은 주입하지 않았다. 보호 설정 유지.

[나리 적용 정책](nari-missions.md#empty-galaxy-nari-20261213) · [근거](sources.md#empty-galaxy-nari-20261213).

<a id="farewell-memories-public-20261213"></a>

## 2026-12-13 · 함께한 별의 추억과 성장 완료 별 상세 공개 배포

혜린님의 공개판 반영 요청에 따라 검증된 배웅/추억/재초대 UI만 공개 main에 반영했다. 공개 [f2a0953](https://github.com/crazyjamy/dustgame/commit/f2a095399594e71ba35c7bd67d25835b7668f907) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49064736745) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-e624eea-public.8. 변경 5개 파일: dust.mjs, star-detail.css, final-observation.test.mjs, index.html, VERSION.json. 테스트판 CSS·테스트 Blob 일치, 기존 공개 의존성 캐시 키 보존, HTML 캐시 키 2곳 외 원본 동일. 별빛 공방 배너 변경은 이번 배포에서 제외했다.

- 공개 후보 npm test 755/755(실패·건너뜀 0). 기존 게임/저장·배웅/재초대 정책과 보상 유지. 추가 테스트는 배웅 직후/기록 다시 열기, 공통 읽기 토큰, 초대 가능·불가와 동일 UID 복원 검증.
- 실제 공개 Chrome 440×956 뷰포트에서 새 CSS·JS 캐시 키 로드 성공, 기존 보유 골드·반짝이와 성장 기록 유지. 별 도감 → 솔라 상세에서 기존 재초대 카드 2개 가로 식별 정렬 및 8px 간격, 가로 넘침 0 확인. 모은 별 → 엽서 → 이야기 엽서 → 함께한 별의 추억 → 기존 솔라 기록 → '편지를 보냈어요' 펼치기 정상. 기록 그룹 5% 테두리, 읽기 본문 16px/30.4px, 관측 노트 분리, 모바일 아트 52×52px, 본문 가로 넘침 0, 콘솔 오류 0. 마우스 자동 입력 제한으로 키보드 열람을 확인했다.
- 공개 실사용 저장을 보호하기 위해 실제 배웅/재초대를 실행하지 않았으며, 성장 완료 개별 별의 배웅 동작과 재초대는 격리 테스트판에서 검증했다. iPhone Safari 실기기 및 모든 테마/별 종류는 미검증. 디자인 이외의 정책 및 저장 데이터 변경 없음.

[컴포넌트](design/components.md#farewell-memories-20261213) · [화면별 기준](design/screens.md#farewell-memories-20261213) · [테스트 기록](#farewell-memories-20261213).

<a id="farewell-memories-20261213"></a>

## 2026-12-13 · 함께한 별의 추억과 성장 완료 별 상세 디자인 개선 (테스트판)

혜린님이 공유한 440×956 공개판 캡처에서 이미지·이름·날짜의 분리 배치, 작은 기존 disclosure와 장문 본문, 마지막 관측/배웅 버튼 여백, 재초대 카드의 정보 위계를 확인했다. 공통 프로필·카드·이야기 행·읽기·버튼 컴포넌트 및 디자인 토큰에 연결했다. 테스트 커밋 `e624eea` · Vercel success. 변경 4개 파일(dust.mjs, star-detail.css, index.html 캐시 키, final-observation.test.mjs). HTML의 기타 바이트와 기존 분석 코드는 원본과 동일하다.

- npm test 756/756, 실패·건너뜀 0. 실제 저장에서 배웅 직후와 다시 열기, 한국어/영어 마크업, 초대 가능/불가, 동일 UID 재초대·기록/저장 무변경 테스트 추가.
- 실제 테스트 게임의 새 캐시 키를 확인했다. 격리 DEV 개별 배웅 직전 → 마지막 관측 → 별의 기록 → 이 별 배웅하기 → 추억을 간직하고 배웅하기 → 함께한 별의 추억 → 기록 펼치기 → 모은 별/별 도감 → 성장 완료 별 상세 → 다시 은하계로 초대하기 성공. PC 및 Chrome 모바일 440×956 뷰포트에서 확인. 읽기 본문 16px/30.4px, 카드 테두리 5%, 액션 8px 간격, 모바일 아트 52×52px, 본문·카드·모달 가로 넘침 0, 콘솔 오류 0. 실기기 Safari와 모든 테마/별 종류는 미검증.
- 게임 정책, 실제 플레이 저장 데이터 변경 없음. 테스트 당시 공개판은 이번 변경 이전 버전을 유지했다. 테스트 주소·배포 관리 링크는 공개 위키에 기록하지 않는다.

[컴포넌트](design/components.md#farewell-memories-20261213) · [화면별 기준](design/screens.md#farewell-memories-20261213).

<a id="shared-card-scale-public-20261213"></a>

## 2026-12-13 · 이야기 행 및 공통 카드 눌림 스케일 공개 배포

혜린님의 공개판 반영 요청에 따라 테스트 2804f90의 공통 스케일만 공개 main에 반영했다. 공개 [b10d808](https://github.com/crazyjamy/dustgame/commit/b10d808bddec7bcb842eeb364233e35df43a8428) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49055035502) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-2804f90-public.7. 변경 8개 파일: 공통/분할 CSS 및 모션 토큰 4개, 자동 테스트 2개, index.html·VERSION.json. 원본 테스트 Blob 일치 및 공개 캐시 키 유지 확인. 공방 배너는 이번 공개 범위에 포함하지 않음.

- 공개 후보 npm test 753/753(실패·건너뜀 0). 공방 테스트 1개 제외. 일반 버튼과 공통 행/카드의 95% 토큰, 단일 그룹의 테두리와 면 동시 스케일 및 이중 축소 방지, 다중 행, 잠김·선택·동작 줄이기, 포인터 해제·스크롤 취소, 캐시/분할 CSS 일치 검증.
- 실제 공개 PC 다시 접속 후 motion-tokens.css, galaxy-theme-1.css, card-surfaces.css의 새 캐시 및 CSS 변수 `--motion-button-scale = .95` 로딩 확인. 솔라 Lv.2 → 별 상세 → 함께 쓴 이야기 → 자리 후일담 및 열린 성장 회차 각각 열람·뒤로가기 정상. 단일 자리 후일담 행과 부모 너비 580px, 기본 행 scale 1·그룹 기본 identity, 그룹 scale 160ms ease-out 복귀 설정 확인. 잠긴 회차 영역은 비활성 상태 유지. 골드 275·반짝이 24·성장 1/5·자리 1 유지, 복귀 뒤 눌림 속성 0개.
- 실제 눌림 중 계산된 95% 스케일은 브라우저 입력/관측 동시 실행에서 포착하지 못했으며 iPhone 실기기, 엽서·친구 보유 항목과 다중 행 실제 모션은 미검증(자동 회귀만 검증). 게임 기능·정책·저장 변경 없음. [컴포넌트](design/components.md#shared-card-scale-20261213) · [모션](design/motion.md#shared-card-scale-20261213).

<a id="shared-card-scale-20261213"></a>

## 2026-12-13 · 이야기 목록과 공통 카드 누름 스케일 복원 (테스트판)

혜린님의 공개 iPhone '함께 쓴 이야기' 친구 기록 캡처 및 스케일 누락 제보. 원인은 이전 공통 카드 규칙이 독립 카드만 95%로 축소하고, 묶음 행(친구·엽서·자리 등)은 scale 1로 고정했던 것. 일반 버튼 및 클릭 가능한 공통 카드/행의 동일한 95% pressed 스케일을 단일 `--motion-button-scale`로 연결했다. 단일 행 그룹은 외곽 면과 행이 함께 움직이고, 다중 행은 누른 행만 축소. Hover 100%, 기존 색상·시간·복귀, 입력 취소와 접근성 유지.

- 테스트 [2804f90](https://github.com/crazyjamy/dustgame/commit/2804f9061015ae953dda75c6bde12e1add373d25) · Vercel success · npm test 754/754(실패·건너뜀 0). 공통 역할별 누름 상태, 단일 그룹의 중복 스케일 방지·다중 행, 감소 모션 게이트, 모션 토큰과 분할 CSS 일치·캐시 갱신 검사. 기존 포인터 및 저장 회귀 통과. 변경 7개 파일, Blob SHA 일치.
- 실제 테스트 화면은 Vercel 로그인 제한과 로컬 브라우저 실행 파일 부재로 열지 못함. PC/iPhone 실화면 누름·복귀 검증 잔여. 공개판 main 4922dc6 유지(공방 배너도 테스트판 유지). 게임 기능·읽기·저장 정책 변경 없음. [공통 컴포넌트](design/components.md#shared-card-scale-20261213) · [모션](design/motion.md#shared-card-scale-20261213).

<a id="shared-card-feedback-public-20261213"></a>

## 2026-12-13 · 공통 카드·그룹 행 인터랙션 공개 배포

혜린님의 공개판 반영 요청에 따라 테스트 7a6d32b의 공통 카드 인터랙션만 공개 main에 반영했다. 공개 [4922dc6](https://github.com/crazyjamy/dustgame/commit/4922dc67a0bf067754d0a521559fdc2f7136c313) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49053970823) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 1.13.81-7a6d32b-public.6. 수정은 web/card-surfaces.css, web/card-feedback.mjs, tests/card-surfaces.test.mjs, tests/story-feedback.test.mjs, web/index.html, web/VERSION.json 6개 파일, 검증한 Blob SHA 일치. 기존 공통 캐시 키 public-511-1, 게임 로직·저장·보상과 공개 설정 유지. 별빛 공방 배너는 이번 공개 범위에 포함하지 않아 테스트판 유지.

- 공개 후보 npm test 753/753(실패·건너뜀 0). 별빛 공방 테스트 1개 제외로 테스트판 754개와 차이.
- 실제 공개 PC에서 재접속해 새 CSS와 card-feedback 모듈 로딩 및 모듈의 마우스 입력 상태 확인. 솔라 Lv.2 선택 → 별 상세보기에서 함께 쓴 이야기·성장/조합 보기·좋아하는 설치물에 실제 마우스 hover를 적용해 모두 #2B3138 확인. 독립 카드의 기본 #1F242A 및 그룹 행 투명 기본 면, 포인터 이탈 및 전환 후 기본 면 복귀 확인.
- 성장·조합 진입 및 뒤로가기 → 함께 쓴 이야기 → 열린 성장 회차 hover #2B3138, 잠김 #161A1F 유지 → 스크롤 → 행성 고리 곁에서 hover #2B3138, 행/부모 너비 580px 및 scale 1 유지 → 읽은 후일담 → 돌아가기. 눌림 속성 0개 및 골드 275·반짝이 24·성장 1/5·자리 1 유지 확인.
- 실제 PC에서 누르고 있는 도중의 .95 scale 및 pressed #313840, iPhone 실기기 터치/스크롤과 엽서·친구 보유 목록은 직접 측정하지 못했다. 버튼 클릭·복귀와 hover는 실화면 확인, 나머지 상태는 자동 회귀로 검증. [공통 컴포넌트](design/components.md#shared-card-feedback-20261213) · [모션](design/motion.md#shared-card-feedback-20261213).

<a id="shared-card-feedback-20261213"></a>

## 2026-12-13 · 이야기와 일반 카드의 포인터 인터랙션 통일 (테스트판)

혜린님의 별 상세 iPhone 캡처 및 이야기만 PC/모바일 분리하지 말고 다른 컴포넌트와 같은 색/상태 적용 요청. 이전 이야기 전용 고정 scale과 hover/press 동일 색을 독립 카드/그룹 행의 공통 역할에 따라 변경했다. `card-surfaces.css`의 공통 상태는 hover #2B3138, pressed #313840. 독립 카드 95%, 그룹 행 scale 1 및 전체 면/바깥 반경 유지. 기존 실제 입력 위임을 `card-feedback.mjs`로 일반화하고 새 HTML에만 로드한다. 실제 마우스 hover 구분은 잔류 강조 방지를 위한 입력 조건이며 색상이나 모션의 기기별 예외는 아니다.

- 테스트 [7a6d32b](https://github.com/crazyjamy/dustgame/commit/7a6d32baf9f989e1a84a24150ffd569a40645b6e) · Vercel success · npm test 754/754(실패·건너뜀 0). 공통 카드/그룹 역할, 동일 Hover·Pressed 색 토큰, 독립 카드 spring과 행 geometry, 비활성/잠김/선택 상태, 터치 취소·이탈·스크롤·모드 전환, 캐시 일관성 검증. 초기 테스트에서 별도 모듈 캐시 키 및 이전 그룹 선택자에 실패하여 공통 module 경로/캐시 계약과 검사 갱신 후 전부 통과했다. 수정 5개 파일 및 Blob SHA 일치 확인.
- 비공개 테스트 사이트 로그인 제한과 로컬 실행 브라우저 부재로 실제 모바일·PC 시각/포인터 검증 미완료. 공개 main 902b9f6 유지(별빛 공방 배너 수정도 테스트판에만 유지). 읽기·해금·보상·저장 정책 변경 없음. [컴포넌트](design/components.md#shared-card-feedback-20261213) · [모션](design/motion.md#shared-card-feedback-20261213).

<a id="studio-cover-20261213"></a>

## 2026-12-13 · 별빛 공방 입구 테마 가림 개선 (테스트판)

혜린님의 공개 iPhone 상점 캡처 및 다른 테마 적용 시 가림 제보. `gl-cover::after`의 큰 studio-orbit.svg가 장착 테마의 우측(최대 31%, 124px)에 겹치는 구조를 확인했다. 큰 행성 대신 공통 planet 아이콘을 제목 시작에 두고 텍스트/테마 영역/next 아이콘을 그리드로 분리했다. 왼쪽 어두운 그라데이션에 기존 유리 표면 토큰 사용, 실제 장착된 skyArt 합성, 라일락 기본 표지, 공통 84px 최소 높이 및 기존 게임 정책 유지.

- 테스트 [62dcbe9](https://github.com/crazyjamy/dustgame/commit/62dcbe9079019c40fe0a742dcfb92d8afbd34d25) · Vercel success · npm test 752/752(실패·건너뜀 0). 한국어·영어 기본 및 11종 장착의 배너 생성, 장착 레이어/아이콘/읽기 전용 렌더링, 배너 CSS 오버레이 제거·캐시 키 검증 추가. 4개 변경 파일은 web/dust.mjs, web/galaxy-looks.css, web/index.html, tests/galaxy-looks.test.mjs. 검증한 Blob SHA 일치.
- 실제 테스트 사이트는 비공개 로그인 제한, 로컬 브라우저 실행 파일 부재로 모바일/PC 육안 배치와 여러 테마 합성 화면을 직접 확인하지 못했다. 공개 main은 902b9f6 유지. 해금·구매·저장 데이터 변경 없음. [공통 컴포넌트](design/components.md#studio-cover-20261213) · [화면](design/screens.md#studio-cover-20261213).

<a id="story-touch-public-20261213"></a>

## 2026-12-13 · 모바일 이야기 행 눌림·스크롤 재수정 공개 배포

혜린님의 공개 배포 요청에 따라 테스트 feb7d01의 이야기 입력 피드백 보완만 공개 main에 적용했다. 공개 [902b9f6](https://github.com/crazyjamy/dustgame/commit/902b9f639bac820c7c00f2266bde5bcf4aa87256) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49052575539) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 1.13.81-feb7d01-public.5. 변경은 web/card-surfaces.css, web/story-feedback.mjs, tests/card-surfaces.test.mjs, tests/story-feedback.test.mjs, index.html, VERSION.json 총 6개 파일에 한정했다. 공통 모듈 캐시 public-511-1 유지, CSS 캐시 갱신. 읽음·보상·성장·저장 정책 및 기타 버튼 모션 변경 없음.

- 공개 후보 npm test 751/751(실패·건너뜀 0). 테스트판 수정 Blob 4개 일치 확인.
- 실제 공개 PC 브라우저 1363×936에서 새 CSS 캐시와 story-feedback 모듈 로딩 확인. 솔라 빛방울 선택 → 별 상세보기 → 함께 쓴 이야기 → 스크롤 → 좋아하는 자리의 추억에서 행성 고리 곁에서 열기 → 뒤로가기 확인.
- 그룹 행 너비 580px, hover 전·중·후 scale 1 유지. 마우스 hover의 공통 색 #2B3138, 포인터 이탈 시 투명면 복귀, 읽기 종료 후 눌림 속성 제거 확인. 잠긴 회차 색 유지.
- 재접속 및 읽은 후일담 왕복 후 골드 275·반짝이 24와 성장 1/5·자리 1 기록 유지. 해당 저장의 엽서·친구 기록은 0편이므로 실제 항목 UI는 확인하지 못했다. 실제 iPhone 터치·스크롤은 미검증이며 터치 취소 및 잔류 방지는 자동화 회귀로 확인했다.
- [공통 컴포넌트](design/components.md#story-touch-20261213) · [모션](design/motion.md#story-touch-20261213).

<a id="story-touch-20261213"></a>

## 2026-12-13 · iPhone 이야기 목록 행 눌림 크기/잔류 강조 재점검 (테스트판)

혜린님의 공개 iPhone 캡처 2건(도착한 엽서 1편 및 친구 기록 3편)에서 겹쳐 보이는 강조 면과 내부 텍스트 시작선 변화를 확인. 기존 `galaxy-theme-1.css` 공통 버튼 :active scale .95가 이야기 행에도 적용되고, native :active가 직접 터치 입력의 지속 여부를 확정하지 못하는 구조였다. 이전 공개 PC 호버 확인에서는 이 조건을 재현하지 못했다. 실제 모바일 OS 잔류의 정확한 이벤트 순서는 실기기 미검증이다.

`card-surfaces.css`에서 이야기 카드/행 scale 1, 마우스 전용 hover 및 공통 색·모션 토큰을 적용하고, `story-feedback.mjs`에서 pointerdown/move/up/cancel·lost capture·touchend/cancel·scroll·click·창 비활성화 등의 입력 상태에 따라 눌림 속성을 제거한다. 일반 버튼 모션, 행·그룹 반경/면, 잠김·미열람·선택 상태, 게임 클릭/스크롤/저장/보상 및 공개 설정 유지. CSS 캐시 갱신과 독립 모듈 진입 추가.

테스트 [feb7d01](https://github.com/crazyjamy/dustgame/commit/feb7d01155ba20528c71951cdfad3ea1352fceb3) · Vercel success · npm test 751/751(실패·건너뜀 0). 입력 수명주기 모의 DOM 회귀 5개 추가: 엽서/친구 행, 탭 종료 및 복귀, 스크롤 전환, 취소·창 비활성, 터치→마우스, 비활성/잠김/선택. 공통 CSS/JS 선택자, scale 1 및 캐시 검사 통과. 변경 경로 5개 및 업로드 Blob SHA 일치. 비공개 인증 화면과 로컬 Chromium 바이너리 부재로 실제 수정 화면/실기기 검증 미완료. 공개 main 5f44247 유지, 별도 승인 후 공개 반영.

<a id="story-hover-public-20261213"></a>

## 2026-12-13 · 이야기 hover 및 press 공통화 공개 배포

혜린님의 공개 배포 승인에 따라 테스트 554bddb의 Hover 관련 수정만 공개 main 4b4c018에 적용했다. 공개 [5f44247](https://github.com/crazyjamy/dustgame/commit/5f442476f2cd383de509cbb94ebb6d8dea210be4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48990098177) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-554bddb-public.4. 변경 경로 10개는 공통 CSS/정본·분할 테마·성장 지도 CSS 6개, 회귀 검사 2개, index/VERSION이며 검증한 Blob SHA와 일치한다. 공개 GA 및 모듈 캐시 키 public-511-1 유지, CSS 캐시만 갱신. 게임 JS와 읽기·성장·보상·저장 정책은 변경하지 않았다.

- 공개 후보 npm test 746/746(실패·건너뜀 0). 공개 페이지 재접속 후 CSS 최신 캐시 키 확인.
- 실제 공개 PC 1363×936: 기존 솔라 선택 → 별 상세보기 → 함께 쓴 이야기. 진입 카드와 열린 성장 회차, 좋아하는 자리의 후일담을 실제 포인터로 가리켜 모두 rgb(43,49,56) (#2B3138) 확인. 잠긴 회차의 rgb(22,26,31) 및 그룹 배경 rgb(31,36,42)는 유지. 그룹 행과 외곽의 폭 580px 일치, radius 16px 확인. 뒤로가기로 별 상세에 정상 복귀.
- 기존 골드 275·반짝이 24·솔라 Lv.2·성장 1/5·자리 1 유지 확인. 엽서·친구 보유 분기와 모바일 실기기 터치 동작의 실제 화면 검증은 미완료(자동 검사 통과). 테스트판 인증 보호 및 다른 배포 채널 유지.

## 2026-12-13 · 별 단서와 배웅 식별, 친구 기록 카드 (테스트판)

담당자 화면 제보 및 공통 이야기 카드 적용 요청. 나리 별 단서 카드에 패널 여백을 적용하고 배웅 목록에 별 번호를 추가했다. 친구 기록을 개별 카드로 표시하고 모달 내부 포커스 이동 때 누름 효과가 해제되던 문제를 수정했다. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/7bd59a9dd1883060f1a39c316351d93743ada958) Vercel 성공. npm test 787개 통과, 실패·건너뜀 0. 로컬 Chromium 360·440·1280px에서 나리 → 별 상세 → 같은 날 배웅한 솔라 두 마리 중 한 마리 재초대 → 새로고침 후 나머지 한 마리 표시, 함께 쓴 이야기 → 친구 카드 hover·press → 이야기 열기를 확인했다. 테스트 사이트에서는 나리 → 별 단서 진입을 확인했다. 플레이어 원본 저장과 iPhone 실기기는 미검증.

## 2026-12-13 · 나리 별 단서와 배웅 번호, 친구 이야기 카드 공개 배포

담당자의 공개 반영 요청에 따라 [공개 커밋](https://github.com/crazyjamy/dustgame/commit/231f6b8af075a58ed673c5e463a090458676b5f6)을 배포했다. [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/49099606925). 공개판 기준 npm test 766/766, 실패·건너뜀 0. 공개 후보 360·440·1280px에서 여백·재초대 후 새로고침·친구 카드 hover/press/읽기를 검증했다. 배포 후 실제 나리 → 별 단서에서 여백 16px, 솔라 상세에서 같은 날 배웅한 두 개체의 서로 다른 별 번호, 함께 쓴 이야기에서 친구 기록 두 편의 독립 카드 적용을 확인했다.

## 2026-12-13 · 영입한 모아 상점에서 숨김

프로젝트 담당자의 요청으로 영입 직후와 기존 보유 저장에서 상점 모아 카드를 숨기고 일괄 수령은 은하계에 둔다. 360·440·1280px 로컬 웹에서 영입 → 세 탭 전환 → 새로고침 → 은하계 일괄 수령 후 골드 증가 확인. npm test 788/788, 실패·건너뜀 0. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/d86c536ab0cc3f82c6765142d7736ad7b5b1188d).

## 2026-12-13 · 모아 영입 후 상점 비노출 공개 배포

공개 요청에 따라 적용. 공개 후보 npm test 767개 통과, 실패·건너뜀 0. 360·440·1280px에서 초대 → 세 탭 비노출 → 새로고침 → 은하계 골드 일괄 수령 확인. 배포 후 공개 440px 화면에서 모아 보유 저장의 은하계 수령 버튼과 상점 세 탭 모두 초대·수령 카드 비노출을 확인하고 새로고침 후 재검증했다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/9f6af66fc88b3fcc06f3ea1af24d03aea55df747) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/49100712269).

<a id="story-hover-20261212"></a>

## 2026-12-12 · 이야기 hover 및 press 공통화 (테스트판)

혜린님의 이야기 hover 불일치 피드백과 [기존 공통 호버 가이드](design/components.md#story-card-hover-20261211)에 따라, 독립 회차/그룹 행/관측 기록/별 프로필 이야기 진입의 상이한 CSS 규칙을 `card-surfaces.css`의 공통 색상·상태 조건으로 통합했다. 반응하는 행만 색이 바뀌고 카드 외곽 및 잠김·선택 표현은 유지한다. 터치 환경은 활성 순간에만 반응하도록 기존 테마의 무조건 :hover 및 하드코딩 색과 별도 화면의 중복 규칙을 제거했다. 직접 회차로 구성된 그룹은 공통 패딩과 바깥 라운드 적용, CSS 캐시 갱신. 게임 JS, 읽기/이동/저장/보상 정책, 공개 main은 변경하지 않았다.

테스트 [554bddb](https://github.com/crazyjamy/dustgame/commit/554bddb03acae45ef04f0b1318b91962af977e14) · Vercel success · npm test 746/746(실패·건너뜀 0). 회차/프로필/펼침 행의 공통 상태 선택자, 비활성·잠김·선택·현재 상태 배제, 호버 미지원 환경 조건, 그룹 경계, 분할 테마 원본 일치 검사 통과. 변경 경로 9개와 원격 Blob SHA 검증. 기존 브라우저 세션은 Vercel 인증 화면에서 막히고 로컬 Chromium 실행 바이너리가 없어 실제 PC 포인터 및 모바일 터치 검증은 미완료. 비공개 보호를 유지하고 공개 배포는 별도 승인 후 진행.

<a id="map-reading-public-20261212"></a>

## 2026-12-12 · 은하계 성장 지도 상단 가독성 및 별빛 임무 이동 공개 배포

혜린님의 별도 공개 배포 승인에 따라 미리보기 커밋 0dee798의 검증된 UI 수정만 공개 main cc21d56에 적용했다. 공개 [4b4c018](https://github.com/crazyjamy/dustgame/commit/4b4c018d0d008f897038681c067b5f8e4d7e13dd) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48987605461) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-0dee798-public.3. 변경 경로는 web/dust.mjs, web/galaxy-looks.css, web/index.html, web/VERSION.json, tests/galaxy-looks.test.mjs, tests/release-cache.test.mjs 6개이며, 테스트 후보와 원격 커밋 Blob SHA 일치 확인. 공개 분석 설정 및 공통 모듈 캐시 키 public-511-1은 유지했고, UI 진입·CSS만 map-reading-20261212로 갱신했다. 성장·재화·보상·저장 정책과 다른 배포 채널은 변경하지 않았다.

- 공개 후보에서 npm test 746/746 통과, 실패·건너뜀 0. 로컬 Chromium 실행 환경의 바이너리가 없어 이번 공개 후보에서 별도 로컬 UI 재실행은 불가했다. 이전 테스트판의 360/390/1280px 한영 검증은 [테스트 기록](#map-reading-20261212)에 남겨 둔다.
- 공개 브라우저 새로고침 후 CSS/JS UI 캐시 키 map-reading-20261212 확인. 작은 상점 → 잠긴 별빛 공방 → 은하계 성장 지도: 기존 Lv.1 및 별/가구 자리·보관함 용량 표시, 18/20/14/16px 위계, 별빛 임무로 돌아가기 44px 및 시작선 일치, 본문 너비 628/628, 요약 → 확장 → 목표 순서 확인. 버튼 클릭으로 나리의 은하계 성장 탭 선택 확인. 작은 기록과 설정 → 성장 지도에서는 헤더 뒤로가기만 표시, 표 100개 행 및 설정 복귀 확인. 브라우저의 기존 275골드/24반짝이 및 Lv.1 상태 유지, 비용 결제나 보상 수령은 미실행. 공개 모바일 실기기 미검증.
- [디자인 가이드](design/screens.md#map56)와 [공통 버튼](design/components.md#map-reading-navigation)을 공개 기준으로 갱신했다. 이번 수정 문서의 과거 테스트 주소와 배포 관리 링크는 기존 이력 문구 및 커밋·QA 기록을 보존하며 주소만 생략했다.

<a id="map-reading-20261212"></a>

## 2026-12-12 · 은하계 성장 지도 상단 가독성과 별빛 임무 이동 (테스트판)

혜린님 공개판 캡처 기준: 본문 상단 가운데 정렬의 12px 이동 버튼과 모든 상태를 12px 메타 한 문단으로 묶었던 구성을 개선했다. [화면 기준](design/screens.md#map56) · [공통 이동 버튼](design/components.md#map-reading-navigation). [0dee798](https://github.com/crazyjamy/dustgame/commit/0dee79833160bce89ce086dd15b96fd951a31553) · Vercel success, 공개 main cc21d56 유지. 변경 경로는 web/dust.mjs, web/galaxy-looks.css, web/index.html, tests/galaxy-looks.test.mjs, tests/release-cache.test.mjs 5개이며, 변경 Blob SHA 및 커밋 경로를 대조했다. UI 진입 파일 한정 캐시 suffix와 CSS 키를 갱신하되 공통 모듈 그래프 캐시 버전은 유지했다. 정책·재화·저장·나리 축약 지도 내용은 변경하지 않았다.

- 정확한 preview 파일 목록 67개 테스트에 대해 npm test 746/746 통과, 실패·건너뜀 0. 첫 실행은 로컬 복사본에 기존 gift-motion-art.mjs 및 gift-motion-preview.html이 없어 2개 테스트 파일 실패, 별 자리 공통 함수 추출 범위에 보조 함수가 빠져 1건 실패했다. 원본 파일을 포함하고 보조 함수 위치를 정리하여 다시 실행했다.
- 로컬 Chromium 한국어 1280/360px Lv.6 상점 → 잠긴 별빛 공방 → 성장 지도 → 별빛 임무로 돌아가기(나리 성장 탭 선택 확인), 영어 390px Lv.6·1280px Lv.100 및 한국어 390px Lv.1 설정 → 지도 → 헤더 뒤로가기 → 설정 확인. 현재 레벨·보관함·가구 및 별 자리 표시, Lv.6 비용 5,940골드/1,725반짝이, Lv.100 확장 카드 미노출, 100개 레벨 행·마지막 구간 비용표 스크롤과 닫기, 가로 넘침·페이지 JS 오류 0건. 44px 버튼·18px 구역 제목·20px 레벨·14px 라벨·16px 값 확인. 비용 버튼 클릭/보상 수령 미실행.
- 실제 Vercel 배포본 Chrome 분리 DEV 기록에서 작은 상점 → 잠긴 별빛 공방 → 전체 지도 Lv.1, CSS 및 UI cache suffix map-reading-20261212, 본문 너비 628/628, 돌아가기 버튼 44px 및 시작선 일치, 요약/확장/목표 순서 확인. 별빛 임무 버튼 클릭으로 나리의 은하계 성장 탭 선택·60골드/6반짝이 유지 확인. 닫기 후 다시 성장 지도 열어 둠. 실기기 및 공개판 검증은 미실행, 테스트 주소 비공개 유지.

<a id="map-layout-public-20261212"></a>

## 2026-12-12 · 은하계 성장 지도 디자인 공개 반영

혜린님의 공개 배포 요청에 따라 테스트 수정 ba463af의 성장 지도 스타일·회귀 검사만 기존 공개 main 2c63413에 이식했다. 공개 [cc21d56](https://github.com/crazyjamy/dustgame/commit/cc21d567c527f2abeb91ba1817b24267a6d0f010) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48973676146) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-ba463af-public.2. 변경 경로는 web/galaxy-looks.css, web/index.html(스타일 캐시 키만), tests/galaxy-looks.test.mjs, web/VERSION.json의 4개이며 원격 내용 일치 확인. 공개 분석 설정, 웹 모듈 캐시, 게임 규칙·재화·보상·저장 및 다른 배포 채널은 유지했다.

- 정확한 공개 후보에서 npm test 745/745 통과, 실패·건너뜀 0. 최초 실행은 로컬 검증 복사본에 기존 tests/fixtures/gift-motion-preview.html이 누락되어 1건 실패했으나 원격 원본을 포함해 재실행했다. 게임 코드를 고쳐 통과시킨 것이 아니다.
- 로컬 Chromium 한국어 1280·360px, 영어 390·1280px에서 100개 레벨 행, Lv.1–9·10–19·90–99·100 구간 접기·펼치기, 마지막까지 스크롤 및 팝업 닫기 확인. 가로 넘침·JS 오류 0건.
- 실제 공개 Chrome에서 기존 기록 새로고침 → 작은 기록과 설정 → 은하계 성장 지도, CSS 키 map-layout-20261212, 현재 레벨 강조 및 1px 구분선, 표 524px(넘침 없음) 확인. 기존 Lv.6·별·가구·재화 유지, 결제·보상 수령 미실행. 공개 모바일 실기기는 미검증. 비공개 테스트 주소는 이번 기록에 추가하지 않았다. [디자인 기준](design/screens.md#map56)

<a id="map-layout-20261212"></a>

## 2026-12-12 · 은하계 성장 지도 표와 목록 디자인 보완 (테스트판)

혜린님의 성장 지도 팝업 캡처 개선 요청으로 [화면 기준](design/screens.md#map56)을 보완했다. [수정 커밋 ba463af](https://github.com/crazyjamy/dustgame/commit/ba463af16f231541e414cb260dc41d5e0a8369c8) · Vercel success. 공개 main은 변경하지 않았다. 기존 가격, 레벨별 해금·자리, 보상·저장, 모달 크기와 기능은 유지했다.

- 펼친 구간의 목표·비용표·다음 구간 사이를 공통 구분선과 간격으로 정리했다. 몸체 14px, 헤더 12px, 열 정렬 및 현재 레벨 강조에 기존 공통 토큰을 사용했다. 중첩 카드나 새 색상 토큰은 추가하지 않았다.
- 로컬 Chromium 한국어 1280px 상점 → 별빛 공방(잠금) → 성장 지도, 한국어 360px 및 영어 390·1280px 설정 → 성장 지도. Lv.1~100의 100개 표 행 생성 확인, Lv.1–9·10–19·90–99·100 구간 접기·펼치기, 마지막 영역까지 스크롤, 팝업 닫기 확인. 각 시험 너비에서 표·셀 가로 넘침과 JS 오류 0건. 현재 레벨 색상, 14px 본문 및 1px 구분선의 계산 스타일 확인. 재화 차감이나 보상 수령은 실행하지 않았다.
- 관련 자동 회귀 테스트 56개 통과(실패·건너뜀 0). 전체 npm test는 이 작업에서 재실행하지 않았다. Vercel 배포본 Chrome의 분리된 DEV 탭에서 상점 → 잠긴 별빛 공방 → 성장 지도 Lv.1 진입, CSS 캐시 키 map-layout-20261212, 표 524px(가로 넘침 없음), 행 구분선 1px 및 현재 레벨 강조 확인. 실제 모바일 기기는 미검증. 테스트 주소를 문서에 추가하지 않았다.

<a id="public-integrated-20261212"></a>

## 2026-12-12 · 5-12 최종 통합 및 공개 웹 배포

프로젝트 담당자의 최종 통합 검증 및 공개 배포 승인에 따라 고양이 개발자 제니가 경제 1~3.5단계 공개판을 기준으로 4~5단계 웹 변경을 통합했다. 공개 [2c63413](https://github.com/crazyjamy/dustgame/commit/2c63413be229ecfb7e0f264bf6eb9913c749cec4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48970925406) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 **1.13.81-1e23873-public.1**.

- 통합 99개 경로: 은하계 Lv.1~100 지도와 무료 공간 해금·공간별 꾸미기, 손님·추억 앨범·나만의 별자리, 모아 영입 80 반짝이, 탭 간 저장 충돌 및 보상 중복 방지, 공통 카드·토큰 및 스크롤·모션 개선.
- 정확한 공개 후보에서 npm test 744/744 통과, 실패·건너뜀 0. 기존 공개 저장 200개 조합(레벨 1~100 × 모아 영입 여부), 복원 400회·내보내기/불러오기 200회 통과. 재화·별·이야기·가구·보상 이력 유지. 같은 경로에서 구버전 캐시를 보존한 상태로 새 모듈 주소 101개 로딩, 중복 없음.
- 로컬 Chromium 한국어 모바일 390×844 및 영어 PC 1280×900 합성 저장으로 영입 비용, 공간 이동·꾸미기 결제 및 취소/무료 재장착, 손님 보상·앨범, 도감·보관함, Lv.100의 11공간과 개인 별자리, 성장 지도 스크롤을 확인. 새로고침 후 기록 보존, 두 탭에서 동일 영입 1회 차감, 소행성 귀환 보상 1회 지급을 확인했다.
- 실제 공개 게임에서 갱신된 모듈 키 `public-511-1`, 기존 저장 로딩과 정상 화면 진입, 브라우저 오류 0건을 확인했다. 실제 공개 사용자 기록에서 소비·보상 수령은 실행하지 않았다. 모바일 실기기·장시간 성능은 미확인. iOS·Android·itch.io는 웹 배포 범위가 아니다.
- 이후의 별도 디자인 개선은 후속 공개 이력 참조. 이 기록은 12월 12일의 통합 공개 시점이며 최신 공개 커밋과 혼동하지 않는다.

[현행 공개 기준](save-release.md#current-preview) · [배포 이력](release-history.md#public-integrated-20261212) · [근거](sources.md#public-integrated-20261212) · [은하계 디자인](design/public-galaxy-20261212.md).

<a id="perf511"></a>

## 2026-12-12 · 5-11 반복 플레이와 저장 회귀

프로젝트 담당자의 다음 단계 요청으로 [반복 전환·저장 검증](save-release.md#perf511)을 수행했다. [근거 및 재실행 스크립트](sources.md#perf511). 대상 codex/vercel-preview 1e23873, Vercel success. npm test 744건 통과, 실패·건너뜀 0건. 게임 코드 및 경제·저장 정책 변경 없음, 공개 main b74f0dc 유지.

로컬 Chromium(390×844 한국어, 동작 켜짐)에서 Lv.30 합성 저장으로 모아 영입(300→220 반짝이), 소행성 암석 구매(3,210→3,204골드) 후 나리의 세 탭과 스크롤, 루미의 세 탭, 도감 미발견 10개·발견 40개·전체 50개, 50번째 카드 열기, 보관함 두 탭, 상점 분류 전환 및 은하계 복귀를 반복했다. 워밍업 회차 및 구매 포함 조작 수이며 같은 홈에서 강제 GC 두 번 뒤 JS 힙·DOM 카운터를 읽었다.

| 검사 방식 | 반복 회수(워밍업 별도) | 조작 수 | 홈 복귀 시 DOM(노드) | JS 이벤트 리스너 | JS 힙 MiB |
|---|---:|---:|---|---|---|
| 포인터 클릭·간단 계측 |4|115|1,477→1,477|116→116|6.13→6.42|
| DOM 클릭·두 프레임 측정 |20|467|1,423→1,423|116→116|6.00→6.60|
| 위 20회 후 35초 대기 |—|—|1,375|116|6.72|

DOM 클릭 20회는 워밍업 이후 약 59초 전환과 35초 대기를 거쳤고 새로고침까지 총 95.5초였다. 클릭에서 두 번째 프레임까지 중앙값 26.2ms, 95백분위 69.5ms, 최댓값 123.1ms. 전체 실행에서 50ms 이상 long task 24건(페이지 로딩·측정 포함)으로 일부 간헐적 지연은 남아 있다. 이는 실기기 FPS 또는 전환 애니메이션 종료 시점이 아니다.

최초 포인터 클릭과 별도 요소 대기·클릭 타이밍 측정을 함께 사용한 경우 8회 후 노드 5,625→37,058, 리스너 123→179로 증가했다. 동일 방식 6회 후 18초 대기해도 증가가 남았다. 단순 포인터 클릭 방식(4회), 직접 DOM 이벤트 방식(20회) 및 재실행 스크립트 1회에서는 일정한 홈 노드·리스너 수로 복귀했다. 계측 방법에 따라 결과가 달라 실제 앱의 DOM 누수로 확정하지 않는다. JS 힙의 소폭 증가 원인도 미확정이며 장시간 실기기 검증이 필요하다. 좌표 기반 보조 검사 두 번은 대상 겹침/스크롤로 실패해 성능 비교에서 제외했다.

- 포인터 클릭 방식과 DOM 방식에서 모아 영입 및 구매 후 재접속 시 골드 3,204·반짝이 220·모아 보유, Lv.30·보상 10/20/30·별 이름·읽은 이야기·재료·가구 유지. 모달 종료 시 내용 제거 및 게임 영역 inert 해제와 메뉴 상단 복귀 확인. 1280px 영어(동작 줄이기) 별도 실제 클릭 3회도 화면 전환 및 저장 보존 성공. 각 성공 경로의 페이지 JS 오류 0건.
- 별도 일반 모드 합성 저장에서 루미 → 목적지 변경 → 작은 소행성 → 탐험 시작 → 도감·보관함·상점·홈 → 새로고침 → 20초 귀환 → 기록에서 5골드·암석 1개 수령. 3,210→3,215골드, 암석 0→1, 탐험 기록 1건. 재접속 및 기록 재진입 시 수령 버튼 미노출, 재화 유지, 페이지 오류 0건.
- Vercel 테스트판 (주소 비공개) DEV 모드(탭에 분리된 저장)에 접속, 오늘의 손님 Lv.30 장면 → 나리 오늘·별 단서·은하계 성장(30/100) → 닫기 → 모은 별 → 미발견 49장 → 마지막 50번 카드 단서 → 닫기. 배포 진입 캐시 키 perf510, 오류 로그 0건, 지갑 60골드·6반짝이 표시. 배포본에서는 실제 보상 수령·소비를 하지 않았다.
- 모바일 실기기, 실제 이용자 기록, 30분 이상의 실제 세션, 장시간 백그라운드 복귀 및 저사양 기기 프레임 측정은 미확인. 공개판 변경·배포하지 않았다.

<a id="perf510"></a>

## 2026-12-12 · 5-10 도감·나리 렌더링 확인

프로젝트 담당자의 다음 단계 요청으로 [등장 효과와 팝업 처리](design/motion.md#perf510)를 조정했다. [비교 자료](sources.md#perf510). codex/vercel-preview 1e23873 Vercel success, npm test 744건 통과, 실패·건너뜀 0건. 공개판 유지.

일반 테스트판 (주소 비공개) Chrome 390×844 한국어에서 생활 수첩 닫기 → 나리 오늘·별 단서·은하계 성장·오늘 → 닫기 → 모은 별 → 발견 1/50 → 미발견 49 → 50번 별 단서 팝업 → 전체 50 복귀를 확인했다. 로컬 360·1280px 영어와 390px 한국어 동작 줄이기에서 나리 상단 복귀·탭 선택, 도감 필터 5종 및 마지막 카드 열기 통과. 첫 360px 검사는 스크롤로 접힌 탭을 눌러 실패해 상단 복귀 후 확인했다.

로컬 Chromium 390px 한국어 Lv.30 모의 저장으로 기존→수정→수정→기존 순서로 재측정했다. 단위는 ms이며 클릭에서 두 번째 프레임까지는 애니메이션 종료를 의미하지 않는다.

| 동작 | 버전별 횟수 | 동기 처리 중앙값 | 두 번째 프레임 중앙값 | 두 번째 프레임 최댓값 |
|---|---:|---:|---:|---:|
| 나리 열기 |8|16.5→13|33→33|47→49|
| 도감 진입 |10|21→15.5|33→33|55→37|
| 발견 → 미발견 |10|26→12|50→33|66→36|

미발견 카드 49개 중 등장 효과 대상은 49→4개였다. 앞선 별도 측정에서는 수정판 도감 진입이 최대 139ms까지 지연됐다. 재측정에서 재현되지 않았고 원인은 확정하지 못했다. 모바일 실기기와 장시간 플레이는 미검증이다.

<a id="perf59"></a>

## 2026-12-12 · 5-9 모바일 스크롤과 도감 전환

프로젝트 담당자의 다음 단계 요청에 따라 [동작을 정리](design/motion.md#perf59)했다. [비교 커밋과 배포](sources.md#perf59). codex/vercel-preview 0b90855의 Vercel 상태는 success. 테스트판 (주소 비공개) 로그인 화면까지 확인했다. 배포 환경 플레이와 모바일 실기기 성능은 미확인이다. 공개판은 유지했다.

- npm test 743건 통과, 실패 0건, 건너뜀 0건. 모듈 버전 perf59.
- 로컬 Chromium 390px 한국어, Lv.30 모의 저장. 도감 50종을 끝까지 내리고 상단으로 복귀하는 테스트를 버전별 4회 실시했다. 매회 스크롤 이벤트 146건에 대한 이야기 강조 프레임 예약이 146→0회로 줄었다. 프레임 간격 95백분위는 양쪽 모두 16.7~16.8ms였다.
- 보관함에서 도감으로 재진입한 각 40회 중앙값은 동기 처리 23→21ms, 클릭부터 두 번째 프레임까지 33→34ms다. 후자 최댓값은 51→99ms로 늘었다. 체감 속도 개선은 확정하지 않는다. 간헐적 지연과 첫 진입 원인은 추가 점검 대상이다.
- 390px 한국어와 360·1280px 영어에서 나리 본문 스크롤 시 강조 시작, 루미 진입, 설정 → 성장 지도, 도감 필터 5개와 마지막 카드 열기, 보관함 이동 시 상단 복귀, 상점 모아 80개 표시를 확인했다. 최초 자동 점검은 설정을 건너뛰어 지도 버튼 탐색에 실패했고 경로를 수정해 재검증했다.
- 공개판 모의 저장에서 업데이트 후 모아 영입과 새로고침을 거쳤다. 반짝이 80→0, 모아 보유, 골드 3,210, Lv.30, 보상 10·20·30 수령 기록과 별 이름을 확인했다.

<a id="perf58"></a>

## 2026-12-12 · 5-8 테스트판 첫 로딩 및 저장 확인

프로젝트 담당자의 다음 단계 요청에 따라 [모듈 주소를 통일](save-release.md#perf58)했다. [비교 커밋과 배포](sources.md#perf58). codex/vercel-preview 5231597 Vercel success. 일반 테스트판 (주소 비공개)은 로그인 화면까지 확인했다. 배포 환경 플레이와 실기기 성능은 미확인이다. 공개판은 유지했다.

로컬 Chromium에서 Lv.30 모의 저장으로 두 버전을 교대로 실행했다. 매번 새 컨텍스트에서 첫 표본 제외 각 5회 중앙값을 구했다. 첫 로딩은 loadEventEnd, 메뉴는 클릭부터 두 번째 애니메이션 프레임까지의 ms다.

| 화면 | 요청 수 | 첫 로딩 | 나리 | 루미 | 설정 | 성장 지도 | 도감 | 보관함 | 상점 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 390 한국어 이전 |139|1104|43|32|35|47|33|27|36|
| 390 한국어 변경 |123|987|52|43|29|46|40|26|40|
| 1280 영어 이전 |140|1137|41|28|32|41|41|26|40|
| 1280 영어 변경 |124|1024|43|32|37|43|39|27|39|

중복 요청 16→0건, 디코딩 후 용량 215,106바이트 감소. 모바일 도감 첫 진입이 7ms 늘어 보관함과 도감을 번갈아 열었다. 프레임 시작에 맞춰 각 버전 22회 재진입한 결과 카드 50개, 동기 처리 중앙값은 양쪽 23ms, 두 프레임까지 35→34ms, 최댓값 79→91ms였다. 지속적인 지연은 재현되지 않았다. 첫 진입 차이의 원인은 미확정이다.

npm test 740건 통과, 실패·건너뜀 0건. 공개판 Lv.1~100과 모아 보유 여부 조합 200건을 두 번 복원해 진행도와 재화, 보상 중복 수령 차단을 확인했다. 같은 로컬 주소에 공개판 캐시를 남기고 업데이트해 상점에서 모아 영입 비용 120→80 표시를 확인했다. 영입 후 새로고침해 반짝이 80→0, 모아 보유, 골드 3,210, Lv.30, 10·20·30 보상 수령과 별 이름 유지를 확인했다.

<a id="perf57"></a>

## 2026-12-12 · 5-7 성능·저장 호환성 및 공개 준비

프로젝트 담당자의 다음 단계 요청으로 [공개 준비 항목](save-release.md#perf57)을 점검했다. [비교 소스](sources.md#perf57). 게임 코드·정책·배포 상태는 변경하지 않았다.

로컬 Chromium, /dustgame/ 경로, Lv.30 모의 저장, 모션 켜짐. 매회 새 브라우저 컨텍스트로 실행하고 첫 회 제외 5회 중앙값을 사용했다. 공개판과 테스트판은 교대로, 실험본은 따로 측정했다. 첫 로딩은 loadEventEnd, 나머지는 클릭부터 두 번째 애니메이션 프레임까지의 ms다. 연출 종료나 실제 인터넷 속도를 뜻하지 않는다.

| 환경 | 첫 로딩 | 나리 | 루미 | 설정 | 성장 지도 | 도감 | 보관함 | 상점 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 한국어 390px 공개 | 1045 | 43 | 30 | 30 | 33 | 35 | 27 | 39 |
| 한국어 390px 테스트 | 1106 | 42 | 29 | 37 | 44 | 31 | 27 | 41 |
| 한국어 390px 실험 | 1009 | 44 | 34 | 31 | 38 | 42 | 27 | 33 |
| 영어 1280px 공개 | 1051 | 44 | 28 | 29 | 43 | 40 | 25 | 40 |
| 영어 1280px 테스트 | 1115 | 52 | 34 | 36 | 56 | 48 | 27 | 53 |

- 첫 로딩 후 120ms 시점의 같은 출처 요청과 압축 해제 본문 크기(문서 포함). 한국어 390px 공개 132건 2,426,616B, 테스트 139건 2,507,429B, 실험 123건 2,291,757B. 중복 요청은 테스트 16건에서 실험 0건으로 줄었다. 실험본의 도감은 31→42ms로 느려져 전체 전환 개선으로 판단하지 않는다.
- npm test 공개 676개, 테스트 739개, 실험 739개 통과. 각각 실패·건너뜀 0. 실험 첫 실행에서는 dev-scenes의 이전 참조가 캐시 검사에 걸려 함께 갱신 후 재실행했다.
- 공개판에서 Lv.1~100 × 모아 보유·미보유로 생성한 200개 기록을 테스트와 실험 양쪽에서 각각 두 번 복원했다. 레벨, 재화, 재료, 가구, 이름과 읽은 이야기, 보상 기록 유지 및 이미 받은 레벨 보상 재수령 차단을 확인했다.
- 같은 출처에 기존 공개판 캐시를 유지한 채 테스트 또는 실험본으로 교체했다. 작은 상점 영입 비용 120→80개, 영입 후 80→0개, 새로고침 후 모아 보유 및 재영입 버튼 미노출, 3,210골드와 Lv.10·20·30 수령 기록 유지. 사용자 기록은 사용하지 않았다.
- Vercel은 기존 테스트 커밋의 성공 상태만 재확인했다. 배포본은 이전 로그인 제한 이후 플레이 미확인이다.

<a id="shared56"></a>

## 2026-12-12 · 5-6 지도 외 공통 컴포넌트 및 토큰 점검

프로젝트 담당자의 후속 요청으로 [공통 기준](design/components.md#shared56)과 [화면별 적용](design/screens.md#shared56)을 갱신했다. [화면 수정](https://github.com/crazyjamy/dustgame/commit/5f853e793b2c5394cd20472018e2e7dbcbba0a5d) · [설치물 조건 보완](https://github.com/crazyjamy/dustgame/commit/36f6b421a90adc82c25f53fbce385d1aa692c8d0) · Vercel 성공 (주소 비공개) · 테스트판 (주소 비공개). 공개 main b74f0dc, 저장·보상·경제 정책은 유지했다.

- 로컬 Chromium의 한국어 360px Lv.2, 영어 390px·1280px Lv.30 모의 저장에서 주요 경로를 점검했다. 나리 오늘·단서·성장·설치물 조건, 루미 탐험·별자리·기록, 작은 기록과 설정, 별빛 창가, 생활 수첩, 조합·재료 가방, 도감·엽서·수집, 보관함 → 보유 설치물 → 강화 관리, 상점 → 조합·탐험 재료, 별빛 공방 등을 포함했다. Lv.2에서는 공방 대신 성장 지도로 이동했다.
- 390px에서 재료 구매 버튼을 아래로 내려 Shimmering이 단어 중간에서 나뉘는 문제를 바로잡았다. 설치물 조건 설명을 13px로 덮는 규칙을 제거하고 세 너비에서 14px 적용을 재확인했다. 최종 변경 후 설치물 조건·루미·상점·공방 진입·재료를 다시 확인했다.
- 기존 마크업에 고정된 검사와 공방 표지의 직접 지정 높이에서 실패해 역할 검사와 토큰을 보완했다. 최종 npm test 739개 통과, 실패 0, 건너뜀 0. 배포본은 로그인 화면으로 이동했다. 배포본 플레이, 모바일 실기기 및 모든 저장·해금 상태는 미확인이다.

<a id="map56"></a>

## 2026-12-12 · 5-6 성장 지도 디자인 연결 수정

프로젝트 담당자가 지적한 [지도 컴포넌트·토큰 누락](design/screens.md#map56)을 [f789659a](https://github.com/crazyjamy/dustgame/commit/f789659a95e81d105cd2596c317a389f1848bb0f)에서 수정하고 [6b75c0da](https://github.com/crazyjamy/dustgame/commit/6b75c0dacd47bf7a8ff3deab33762cccb98faf88)에서 모바일 비용 표의 단어 줄바꿈을 보완했다. Vercel 성공 (주소 비공개) · 테스트판 (주소 비공개). 공개판과 게임 정책은 유지했다.

- 초기 테스트에서 기존 목표 행 검사가 새 description 속성을 허용하지 않아 검사를 갱신했다. 최종 npm test 733개 통과, 실패 0, 건너뜀 0.
- 로컬 Chromium 모의 저장으로 설정 → 성장 지도 → 구간 접기·펼치기와 나리 → 은하계 성장을 확인했다. 한국어 360px Lv.2, 390px Lv.10, 영어 375px Lv.9, 1280px Lv.100에서 가로 넘침과 나리 안쪽 그룹 중첩이 없었다. 360px에서 펼침 화살표와 단어 줄바꿈을 시각 확인했다.
- 배포본은 Vercel 로그인 화면으로 이동해 실제 플레이 미확인. 모바일 실기기 미확인.

<a id="audit55"></a>

## 2026-12-12 · 5-5 한영 화면·문구 검증

프로젝트 담당자의 후속 수정 요청으로 [3건을 테스트판에 적용](open-questions.md#audit55)했다. [게임 defed1c3](https://github.com/crazyjamy/dustgame/commit/defed1c36bc51b01adb51283dc2bec18a019e044) · Vercel 성공 (주소 비공개) · 일반 테스트판 (주소 비공개). 공개판 b74f0dc와 재화·저장·보상 정책은 유지했다.

- npm test 732개 통과, 실패 0, 건너뜀 0. 한영 안내와 수량 0·1·2·10 회귀 테스트를 추가했다.
- 로컬 Chromium 375px 한영 모의 저장에서 나리 79/80, 설치물 효과·상점, 성장과 골드 안내, 게임 설명과 탐험 수첩 확인. 한국어 랜덤 선택 → 솔라 보내기 → 귀환 보상 보기 → 수령 후 탐험 2회, 새로고침 후 수첩에서 수령 버튼 사라짐 확인.
- 배포본 일반 모드 한국어에서 루미 → 출발 직전 골드 안내, 작은 기록 → 자세한 게임 설명 → 두 출발 버튼 안내, 성장과 골드 안내 → 궤도 실험실 할인 대상 확인. 배포본 영어·모바일 실기기·지정 탐험 출발은 미확인.

### 수정 전 진단

[최초 발견 3건](open-questions.md#audit55) · [근거](sources.md#audit55)

- 테스트 브랜치 f5e8463e를 로컬 Chromium 375px에서 모의 저장으로 실행했다. 한국어·영어로 나리 오늘, 목표 이동, 은하계 성장, 별 단서, 루미 탐험, 성장과 골드 안내, 자세한 게임 설명, 설치물 효과, 작은 상점을 확인했다.
- 반짝이 79개에서 모아 영입 목표 80개와 부족분 1개가 일치했다. 별 쓰다듬기를 누르면 솔라 상세로 이동했다.
- 한국어에서 루미 → 목적지 변경 → 랜덤 탐험 선택 직후 진행 중인 탐험이 없었다. 솔라 탐험 보내기 → 20초 경과 → 귀환 보상 보기 → 5골드와 소행성 암석 조각 1개 받기 → 엽서 도착을 확인했다. 탐험 횟수가 1회에서 2회로 늘었고 새로고침 후 수첩에 수령 버튼이 남지 않았다.
- 자동 테스트 730개 통과. 배포본·실기기와 실제 이용자 저장은 이번 점검 범위에서 제외했다. 게임 코드와 배포, 기존 정책은 유지했다.

<a id="growth54"></a>

## 2026-12-12 · 모아 영입 80개 적용과 5-4 점검

[결정과 효과](currency-adventure.md#growth54) · [성장과 이야기 분석](dust-growth.md#growth54) · [근거](sources.md#growth54) · [게임 f5e8463e](https://github.com/crazyjamy/dustgame/commit/f5e8463ecdbb101f88c75a780fa534af9bba6dcb) · Vercel 성공 (주소 비공개) · 테스트판 (주소 비공개). 공개 main b74f0dc 유지.

- npm test 730개 통과, 실패 0, 건너뜀 0. 신규 3개에서 79·80·120개 경계, 재영입 차단, 저장 복원과 일괄 수령, 기존 보유자, 나리 부족분·행동 및 영어 문구 확인.
- 로컬 Chromium 한국어 375px 작은 상점에서 79개 비활성, 80→0개, 120→40개 및 재접속 후 모아 유지. 영어 1280px에서 Invite Moa for 80 sparkles와 80→0개 확인.
- 배포본 일반 모드에서 6개 보유 시 80개 영입 버튼 비활성 확인. 별도 DEV 탭 → 은하계 확장 결제 → 작은 상점 → 요정 데려오기 → 220→140개, 900골드 유지. 새로고침 후 140개와 모아 확인. DEV 탭 종료 후 일반 탭 재접속 시 60골드와 6개 유지. 모바일 실기기는 미확인.
- 5-4에서 변경 전후 90쌍, 총 180개 모형을 비교했다. 90쌍 모두 30일 은하계 레벨이 같았다. 기존 5-3 모형도 당시 코드로 재실행해 출력 일치를 확인했다. 추가 관측과 나리 안내, 이야기 추가 및 해금 제안은 미적용.

<a id="audit53"></a>

## 2026-12-12 · 5-3 경제 시뮬레이션 완료

[기준 코드·시드별 결과](sources.md#audit53) · [분석](currency-adventure.md#audit53) · [검토 사항](open-questions.md#audit53). 테스트판 d5269b4d와 공개판 b74f0dc 확인. 게임 코드와 정책 변경 및 배포 없음.

- 테스트판 npm test 727개 통과, 실패 0, 건너뜀 0. 기존 node scripts/simulate-economy.mjs 15건의 Lv.10·25·50·100 중앙값이 [기존 기록](#balance35)과 일치했다.
- 별도 22가지 조건에 같은 난수 시드 1~5를 적용했다. 110개 신규 기록, 총 44,120회 정산. 두 번 실행한 전체 JSON 출력이 일치했다. 매 회차 두 재화의 잔액과 누적 입출금을 대조하고 음수 여부를 검사했다. 확장할 때마다 저장을 직렬화하고 복원했다.
- 한국 시간 2026-12-12 오전 9시 시작, 최초 자리 채우기는 0회차. 이후 365일 또는 Lv.100까지 진행했다. 기본은 8시간 간격, 밀집 조건은 5분·5분·23시간 50분을 반복한다. 별 등급은 실제 무작위 조합 결과를 쓰며, 탐험 난수는 분리했다. 선택한 행동 외에 임무·스토리·튜토리얼 보상, 자연 이탈과 미수령은 포함하지 않았다. 개인별 달성 예측과 실화면 소요 시간 측정은 하지 않았다.

<a id="lock52"></a>

## 2026-12-12 · 5-2 동시 저장과 보상 오류 수정 검증

[저장 보호](save-release.md#lock52) · [근거](sources.md#lock52) · [테스트 d5269b4d](https://github.com/crazyjamy/dustgame/commit/d5269b4dbb977e5240d25a03c9e4901404b7a433) · Vercel 성공 (주소 비공개) · 일반 테스트 (주소 비공개). 공개 main b74f0dc 유지.

- npm test 최종 727개 통과, 실패 0, 건너뜀 0. 초기 4건은 비동기 전환에 맞춰 실행 대기를 추가한 3개 검사와 모듈 버전 키 수정으로 해결했다. 신규 검사 중 불러오기 모의 환경의 누락 변수도 보완했다. 신규 5건은 동시 수령, 자동 저장·불러오기 충돌, 골드·바닥 반짝이·생활 수첩의 실패 후 재시도다.
- 로컬 Chromium 375px 일반 모드. 구형 테스트 저장으로 두 탭에서 손님과 바닥 반짝이 버튼을 같은 시각에 실행했다. 10회 모두 한쪽만 확정되고 다른 탭에는 충돌 안내가 표시됐다. 최신 기록 불러오기 → 남은 보상 수령 → 다시 열기 후 정수 27→28, 방문 기록 1건, 반짝이 6→7 유지. 같은 손님 동시 수령은 1회만 지급했다. Web Locks를 끈 뒤 서로 다른 보상과 같은 보상을 각 1회씩 재검증했다.
- 저장 용량 오류 모의. 골드 60, 반짝이 6, 바닥 버튼 1개 유지. 실패 해제 뒤 손님·반짝이 수령 및 재접속 확인. 루미의 탐험 수첩 → 귀환 실패 후 재시도 → 재접속 시 65골드, 암석 조각 1개, 엽서 1장 유지. 손상 파일 거부, 기존 기록 불러오기와 이전 기록 복구, 구형 백업 실패 후 원본 보존과 v2 전환 확인.
- 배포본 Chrome. 일반 화면의 저장 완료 확인 → 별도 DEV 탭에서 오늘의 손님 Lv.30 → 안부 선물 → 새로고침 → 수령 버튼 사라짐 확인. DEV 탭을 닫고 일반 화면을 새로고침해 13골드와 반짝이 13개 유지 확인. 실제 기록에는 동시 충돌이나 용량 오류를 유발하지 않았다. 모바일 실기기·강제 종료·구버전 탭과의 동시 쓰기는 미검증.

<a id="audit52"></a>

## 2026-12-12 · 5-2 저장과 보상 검증

프로젝트 담당자의 다음 단계 요청에 따라 [테스트판 코드](sources.md#audit52)를 점검했다. [동시 저장과 저장 실패 오류 2건](open-questions.md#audit52)을 기록했다. 게임 코드·정책·배포 변경 없음.

- npm test 722개 통과, 실패 0, 건너뜀 0. 아래 별도 검사는 722개에 포함되지 않는다. 로컬 Chromium 375px 한국어, 이전 08960612에서 만든 테스트 저장 복사본을 일반 모드에 사용했다.
- 순차 수령. A 손님 인사 → B 동일 손님 클릭 시 충돌 안내 → 최신 기록 불러오기 → 정수 27개에서 28개, 손님 버튼 사라짐 → 반짝이 6개에서 7개 → DEV 진입·종료·재접속 후 두 보상 유지, 두 버튼 모두 없음.
- 용량 초과를 모의했을 때 손님은 미수령 유지. 루미의 탐험 수첩 → 솔라 귀환 보상은 실패 후 재시도 가능했다. 다시 저장한 뒤 새로고침해도 60골드에서 65골드, 소행성 암석 조각 1개와 첫 엽서 1장 유지. 귀환 수령 버튼 없음.
- 설정 → 기록 내보내기 → 잘못된 JSON 거부 → 다른 Lv.20 기록 불러오기 → 이전 기록 복구 → 새로고침. Lv.30의 손님·반짝이 수령 상태 유지. 별도 Node 검사로 복구용 백업·게임·설정 쓰기를 각각 실패시켰고 기존 값 유무를 나눈 6가지 모두 세 키가 원래 상태로 돌아왔다.
- 구형 저장의 업데이트 전 백업을 실패시키자 원본이 보존되고 저장이 중지됐다. 장애 해제 후 새로고침하자 원본과 동일한 별도 백업과 v2 전환을 확인했다. 손상된 저장도 자동으로 덮어쓰지 않았다.
- 실제 이용자 피해 여부, 원격 Vercel·공개판 플레이, 모바일 실기기, 실제 디스크 고갈과 강제 종료는 미확인.

<a id="sync52"></a>

## 2026-12-12 · 5-1 오류 3건 수정 및 검토 4건 확정 (테스트판)

[근거](sources.md#sync52) · [코드 2df306bb](https://github.com/crazyjamy/dustgame/commit/2df306bb46552d8b0d48a6998ad2dd26a3e7096f) · 일반 테스트 (주소 비공개) · 공개 main b74f0dc 유지.

- [저장 충돌](save-release.md#sync52), [친구 배치와 합치기](dust-growth.md#sync52), [미수령 반짝이](currency-adventure.md#sync52), [방문 공간과 시료 안내](room-furniture.md#sync52)를 반영했다.
- npm test 722개 통과, 실패 0, 건너뜀 0. 신규 7개에 저장 비교, 친구 이동 순서, 합치기·배웅 후 반짝이 복원과 재수령 방지, 손님 기록·횟수와 유효성, 한영 시료 조건 포함.
- 로컬 Chromium 375px 한국어, 이전 08960612의 Lv.20 장면으로 만든 저장 복사본. 일반 탭 A 솔라 골드 수령 → B 설정 누르면 충돌 안내 → 최신 기록 불러오기 → DEV 진입 및 종료 → 재접속. 200,000에서 200,010골드로 증가 후 유지, 반짝이 6개, 별 6마리와 재료 유지.
- 앞선 로컬 확인에서 확장·재료 구매·개인 별자리 보존, 친구 부탁 첫 이동, 합치기 뒤 반짝이 1회 수령 확인. 실제 동시 쓰기의 원자성, 모바일 실기기와 영문 전체 화면은 미검증. Vercel 상태 success. 일반 URL은 SSO 인증으로 연결되어 원격 플레이 미확인.

<a id="audit51"></a>

## 2026-12-12 · 5-1 정책 정합성 진단

프로젝트 담당자 요청으로 [공개판과 테스트판 소스](sources.md#audit51)를 대조했다. [오류 3건과 검토 항목](open-questions.md#audit51)을 기록했다. 정책 확정·게임 수정·배포 없음.

- 테스트판 npm test 715개 통과, 실패 0, 건너뜀 0. 별도 Node 검사로 공간·생산·친구·탐험·손님·반짝이·합치기·보관·관측·저장 충돌을 대조했다. 추가 진단은 기존 715건에 포함되지 않는다.
- 로컬 Chromium 375px 한국어에서 테스트용 저장 복사본을 일반 모드로 열어 두 탭의 저장 충돌, 나리의 친구 배치, 혜성 얼음 시료 임무를 재현했다. 공개판 코드는 두 탭 재현에 사용했다. 실제 서비스 이용자의 저장 피해 여부, 배포본 플레이, 모바일 실기기, 영어 화면, 모든 별·가구 조합은 미확인이다.

<a id="sky48"></a>

## 2026-12-12 · 나만의 별자리 (4-8 테스트판)

4-7 이후 이어서 진행해 달라는 요청과 이전 Lv.90 제안을 근거로 [개인 별자리](room-furniture.md#sky48)를 테스트판에 추가했다. [테스트 08960612](https://github.com/crazyjamy/dustgame/commit/0896061273b16f7d0932e0e740e7e4565054dd7f) · Vercel 성공 (주소 비공개) · 공개판 b74f0dc 유지.

- npm test 첫 실행 714건 통과, 모듈 캐시 버전 혼용 1건 실패. sky48로 통일 후 715건 통과, 실패 0, 건너뜀 0. 신규 3건은 Lv.89/90 경계와 기존 기록, 재화·수령 상태 유지, 잘못된 저장 검증이다.
- 로컬 Chromium 한국어 375px와 영어 1280px에서 DEV 마지막 성장 지도 Lv.100 → 나만의 별자리 → 솔라·로제타·리라·네뷸라·움브라 선택 → 모양과 이름 저장 → 다시 수정 → 뒤로가기 → 새로고침 → 공간 메뉴에서 재열람했다. 수정한 모양과 이름, 200,000골드와 성장 보상 미수령 상태가 유지됐다. 한국어에서 DEV 종료 후 일반 Lv.1·60골드, 개인 별자리 없음 확인.
- 배포 주소 (주소 비공개)는 Vercel 로그인으로 연결돼 실제 배포본 플레이 미확인. 실기기와 실사용자 저장은 미검증.

<a id="style47"></a>

## 2026-12-12 · 공간별 꾸미기 (4-7 테스트판)

프로젝트 담당자의 4-7 진행 요청에 따라 [공간별 꾸미기](room-furniture.md#style47)를 테스트판에 적용했다. [테스트 b867cace](https://github.com/crazyjamy/dustgame/commit/b867cace8d705052483c609896dbd62e77f1bf52) · Vercel 성공 (주소 비공개) · 공개판 b74f0dc 유지.

- npm test 712개 통과, 실패 0, 건너뜀 0. 기존 공통 장식 복원, 네 분류 무료 재사용, 이름 저장과 충돌, 잘못된 저장 검증 4건 추가.
- 로컬 Chromium 한국어 375px·영어 1280px에서 DEV 은하계 공간 Lv.20 → 공간 1 이름 변경 → 라일락 성운 구매(200,000 → 185,000) → 공간 2에서 무료 적용 → 얼음 결정 구매(182,000) → 새로고침 후 공간 2에만 얼음 결정 유지. 공간 1 이름과 배경 유지, DEV 종료 후 일반 Lv.1·60골드 복귀 확인. 영어에서 사용자 이름이 번역되는 문제를 수정하고 재확인했다.
- 테스트판 (주소 비공개)은 Vercel 로그인 보호로 배포본 플레이 미확인. 모바일 실기기와 실사용자 저장은 미검증.

<a id="zone46"></a>

## 2026-12-12 · 4-6 은하계 공간

혜린님의 다음 단계 요청과 고레벨 화면 밀집 문제에 따라 [공간 분리](room-furniture.md#zone46)와 [거리 조건](dust-growth.md#zone46)을 테스트판에 적용했다. [테스트 30ca9a0d8804dd1301c95b843117e4afcd8e790e](https://github.com/crazyjamy/dustgame/commit/30ca9a0d8804dd1301c95b843117e4afcd8e790e) · Vercel 성공 (주소 비공개) · 38개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최초 659 통과, 44 실패, 건너뜀 0. 합치기 후 남은 별의 공간을 찾는 변수명 오류 수정 후 703 통과. 회귀 테스트 5건 추가 후 최종 708 통과, 실패 및 건너뜀 0. 이전 저장, 해금 경계, 좌표 복원, 별별 30분 생산량 및 자리 한도, 거리, 드롭, 보관·제작 가구 검증.
- 로컬 375px 한국어 DEV 은하계 공간 · Lv.20 → 홈 공간 1 → 솔라와 행성 고리 이동 → 공간 2에 별 1, 가구 1 확인 → 고르게 나누기 확인 → 새로고침 후 세 공간에 각각 별 2, 가구 1 유지.
- 테스트판 (주소 비공개)은 Vercel 로그인 화면까지 확인했다. 배포본 플레이, PC·영어 화면, 실제 레벨업과 DEV 종료 후 일반 저장 전환은 미검증.

<a id="guest45"></a>

## 2026-12-12 · 4-5 은하계 방문객

혜린님의 다음 단계 반영 요청에 따라 [오늘의 손님](room-furniture.md#guest45)과 [앨범](dust-growth.md#guest45)을 연결했다. [테스트 471a5b24f8abd085f9a6b00552787b1cd042a374](https://github.com/crazyjamy/dustgame/commit/471a5b24f8abd085f9a6b00552787b1cd042a374) · Vercel 성공 (주소 비공개) · 변경 38개 파일 일치. 공개판 b74f0dc 유지.

- npm test 첫 실행 697 통과, 1 실패, 0 건너뜀. 손님 보상에 기존 소형 팝업 옵션을 복원했다. 최종 703 통과, 실패 및 건너뜀 0. 자정 경계, 중복, 가구 23종, 가구 없는 장면, 한영 문구, 저장 실패 복구, 내보내기와 복원 검증.
- 로컬 게임 DEV 오늘의 손님 · Lv.30, 375px에서 홈 → 손님 → 태양풍 감지기와 교감 및 잔불 +1 → 앨범 → 같은 기록 재열람. 두 화면이 탭 저장을 공유해 재접속 검증은 단일 화면으로 재실행했다. 새로고침 뒤 선물 버튼이 사라지고 모은 별 → 추억 앨범 → 손님에 한 건 유지됨을 확인했다.
- Vercel 테스트판 (주소 비공개) 로그인 필요. 배포 주소의 실제 플레이, PC·영문 전체 화면, 실기기와 DEV 종료 후 일반 기록 복귀는 미검증.

<a id="album44"></a>

## 2026-12-12 · 4-4 별들의 추억 앨범

혜린님의 다음 단계 진행 요청에 따라 [앨범](dust-growth.md#album44) 및 [화면 기준](design/screens.md#album44) 적용. [테스트 4024ff9b6e2e173526e411d0011d1ce8ace93957](https://github.com/crazyjamy/dustgame/commit/4024ff9b6e2e173526e411d0011d1ce8ace93957) · Vercel 성공 (주소 비공개). 원격 37개 파일 일치. 공개판 b74f0dc 유지.

- npm test 698 통과, 실패 0, 건너뜀 0. 빈 기록, 안 읽은 편 제외, 보관·중복·저장 복원, 마지막 관측·배웅·재초대 후 수량과 조회 시 원본 보존 확인.
- 로컬 게임 DEV 추억 앨범 장면에서 375px 모은 별 → 별 도감 → 추억 앨범 → 첫 만남 → 본문 → 뒤로가기 복귀, 성장 이야기 1화 → 다음 기록 → 2화, 새로고침 후 모험 엽서 본문과 날짜 유지 확인. 920px PC 모험 엽서 본문 확인 후 중복 제목 수정, 모바일 재확인.
- 배포 주소 (주소 비공개)는 Vercel 로그인까지만 확인했다. 실기기, 영문 전체 화면, 10개 초과 목록 이동 및 DEV 종료 후 일반 기록 복귀는 미검증.

<a id="map43"></a>

## 2026-12-12 · 성장 지도 가이드 적용 및 4-3 친구 관계

혜린님의 토큰·컴포넌트 재사용과 다음 단계 요청. [화면 기준](design/screens.md#map43) · [친구 기록](dust-growth.md#map43) · [테스트 e8c42c161444ee800160eac166b04b4e30003bf8](https://github.com/crazyjamy/dustgame/commit/e8c42c161444ee800160eac166b04b4e30003bf8) · Vercel 성공 (주소 비공개). 변경 35개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최종 695 통과, 실패 0, 건너뜀 0. 지도 공통 진행률·중첩 방지와 친구 UID·첫 만남 복원·중복 방지·부재 시 링크 숨김 포함.
- 로컬 게임 브라우저 DEV 375px 나리 → 은하계 성장, 설정 → 은하계 성장 지도에서 현재·목표, 자리, 결제 안내와 영문 전환 확인. 920px Lv.100 → 미수령 Lv.10 이야기 진입 확인. 두 별의 첫 만남 → 친구와의 기록 → 솔라와 함께한 첫 순간 → 솔라 상세 이동 확인. 보상 수령은 실행하지 않음.
- Vercel (주소 비공개) 로그인 필요. 배포 주소에서 플레이, 실기기, DEV 종료 후 일반 저장 복귀는 미검증.

<a id="studio42ui"></a>

## 2026-12-12 · 공방과 성장 지도 디자인 점검

혜린님의 디자인 점검·업데이트 요청으로 [화면 기준](design/screens.md#studio42ui)을 수정했다. [테스트 5cc0e1deebe942de917e8f99c879a71ecdf521f2](https://github.com/crazyjamy/dustgame/commit/5cc0e1deebe942de917e8f99c879a71ecdf521f2) · Vercel 성공 (주소 비공개) · 원격 36개 파일 일치. 공개판은 유지했다.

- npm test 693 통과, 실패 0, 건너뜀 0. 한영 선택·장착 상태 구분, 구매 확인 단계, 지도 항목 분리 검사. 별도 HTML에서 여명의 은하수 구매 후 20만 → 10만 골드, 영어 전환과 지도 소장 수 1 및 공방 복귀를 모의 실행으로 확인했다. 행성 SVG를 렌더링해 확인했다.
- 테스트판 (주소 비공개)은 Vercel 로그인 화면까지 확인했다. 상점 → 공방 → 미리보기 → 구매 → 재접속, 성장 지도 진입 및 모바일·PC 한영 실화면은 미확인이다.

<a id="studio41"></a>

## 2026-12-12 · 4-1 성장 지도 및 4-2 별빛 공방 테스트

혜린님의 제안 순서 진행 요청에 따라 [성장 목표](room-furniture.md#studio41)와 [꾸미기 11종](currency-adventure.md#studio41)을 우선 구현했다. [테스트 d5676245d1e0903fb79f8b82a3b3c4997cbc65e7](https://github.com/crazyjamy/dustgame/commit/d5676245d1e0903fb79f8b82a3b3c4997cbc65e7) · Vercel 성공 (주소 비공개). 변경 35개 파일 일치. 공개판 b74f0dc 유지.

- npm test 최초 674 통과·2 실패·0 건너뜀. 신규 스타일의 직접 지정한 시간과 모서리 값을 기존 토큰으로 교체했다. 최종 692 통과·실패 0·건너뜀 0.
- 자동 검사로 Lv.9 → 10과 Lv.100, 기존 챕터 보상 중복 방지, 한영 목표 안내, 미리보기·취소·잔액 부족·구매와 재적용, 저장 실패 복구, 내보내기와 재불러오기, 효과 조합과 생산량 유지를 확인했다.
- 일반 테스트판 (주소 비공개)은 Vercel 로그인 단계에서 중단됐다. 모바일·PC 실제 시각 표현과 클릭 경로, DEV 종료 후 일반 기록은 미검증. DEV 장면 ‘꾸미기 상점 · Lv.10’과 ‘마지막 성장 지도 · Lv.100’을 추가했다.

<a id="public35"></a>

## 2026-12-12 · 경제 1~3.5단계 공개 배포

혜린님의 경제 구조 공개 요청으로 테스트 3ddbaa1의 경제 변경 45개 파일과 공개 VERSION을 반영했다. [공개 b74f0dc](https://github.com/crazyjamy/dustgame/commit/b74f0dcd884de6f6ab00447781eb52596a9c15a0) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48906129448) · [공개 게임](https://crazyjamy.github.io/dustgame/) · 빌드 1.13.81-3ddbaa1-public.1. 기존 공개 전용 파일, 분석 설정, 네이티브 앱과 itch.io는 유지했다. 4단계 콘텐츠는 제안 중이다.

- 공개 후보 npm test 첫 실행은 검증용 작업본에 모바일 위젯 모듈이 없어 실패했다. 해당 모듈을 포함해 재실행한 결과 676개 통과, 실패 0, 건너뜀 0. node scripts/simulate-economy.mjs에서 신규 게임 15회 결과가 [테스트 기록](log.md#balance35)과 일치했다.
- 공개판 한국어 화면에서 작은 상점 → 별 1/2, 가구 1/2, Lv.2 확장 시 240골드 차감 후 35골드 예상, 반짝이 56개 부족 및 버튼 비활성 확인. 설정 → 성장과 골드 안내에서 5분 단위 수신기와 일반 39,350골드·제작 900골드, Lv.6 확장 4,800골드를 확인했다. 보관함 → 보유 설치물 → 행성 고리 → 강화 관리에서 은하계 Lv.3 조건 확인. 새로고침 후 솔라 빛방울·행성 고리·275골드·반짝이 24개 유지.
- 실제 사용자 재화 차감·보상 수령은 실행하지 않았다. 해당 계산·저장 복원은 자동 테스트로 확인했다. 공개판 영문 화면·모바일 실기기·장기 플레이는 미확인.

<a id="balance35"></a>

## 2026-12-12 · 3.5-1~7 경제 재정비 (테스트판)

혜린님의 신규 플레이 기준 재점검 및 단계별 진행 요청에 따라 [정산과 교감](currency-adventure.md#balance35), [가구 효과·해금·강화](room-furniture.md#balance35)를 조정했다. [테스트 3ddbaa1bf98f86296983e2cf52dd5417e7f92193](https://github.com/crazyjamy/dustgame/commit/3ddbaa1bf98f86296983e2cf52dd5417e7f92193) · Vercel 성공 (주소 비공개) · 공개판 미변경.

- npm test 최초 652 통과·13 실패·0 건너뜀. 기존 수신기·해금 조건의 테스트 설정과 UI 검사·모의 함수 의존성을 갱신하고 새 회귀 테스트를 추가했다. 최종 676 통과·0 실패·0 건너뜀. 변경 파일 40개 원격 일치.
- 가구 교체 직전 생산액 보전, 소수점 이월, 강화 잠금과 차감, 첫 교감 자정 초기화, 저장 복원, 한영 효과·퀘스트 등 자동 검증. 솔라 16마리, 수신기 Lv.3, 30분에 20초·5분·30분마다 모아로 수령하면 모두 반짝이 18개. Lv.25 솔라 Lv.1 50마리 30분은 가구 없음 9,000골드, 기존 Lv.10 생산 3종 89,950골드, 테스트판 상한 Lv.6 생산 3종 12,950골드.
- node scripts/simulate-economy.mjs 로 신규 게임 3유형 × 시드 5개를 비교했다. 무료 랜덤 탄생으로 자리를 채우고 30분마다 일괄로 계산한 개별 수령 후 골드만 지출한다. 방문마다 최대 한 번 확장하고 저장을 복원한다. 교감·합치기·탐험·스토리 및 기타 소비는 제외했다. 성장에 필요한 수령 회차 중앙값은 다음과 같다.

| 시나리오 | Lv.10 | Lv.25 | Lv.50 | Lv.100 |
| --- | ---: | ---: | ---: | ---: |
| 만석 · 가구 없음 | 25 | 77 | 168 | 321 |
| 만석 · 생산 가구 우선 강화 | 24 | 65 | 127 | 219 |
| 절반 배치 · 생산 가구 우선 강화 | 44 | 126 | 248 | 436 |

절반 배치 부담을 고려해 3단계 확장 가격 유지. 실제 접속 일수로 해석할 수 없다. 일반 테스트 (주소 비공개)는 Vercel 로그인 단계에서 중단되어 모바일·PC 나리 수령 → 배치·강화 → 모아 수령 → 새로고침 및 DEV 종료 후 기록은 실화면 미검증.

## 2026-12-12 · 경제 개선 3단계 은하계 확장 테스트

3단계 진행 요청에 따라 [확장 가격과 별 자리](room-furniture.md#galaxy-prices) 및 [재화 결제](currency-adventure.md#galaxy-wallets)를 시험 적용했다. [테스트 dd960b731003181bf2db14023daf14c16a0ff876](https://github.com/crazyjamy/dustgame/commit/dd960b731003181bf2db14023daf14c16a0ff876) · Vercel 성공 (주소 비공개) · 공개판 미변경.

- npm test 665개 통과, 실패 0, 건너뜀 0. 레벨별 가격·자리, 선택한 재화만 차감, 잔액 부족 및 같은 단계 중복 결제 방지, 저장 복원, 귀환 자리와 한영 결제 안내 렌더링 검증. 배포 커밋 변경 파일 33개 일치.
- 테스트판 (주소 비공개)은 Vercel 로그인에서 멈췄다. 모바일·PC 상점과 성장 지도 → 결제 → 새로고침, DEV 종료 후 저장 복귀 및 장기 경제 영향은 미검증.

## 2026-12-12 · 경제 개선 2단계 가구 자리 테스트

레벨에 비해 가구가 많다는 피드백과 다음 단계 진행 요청에 따라 [방과 가구](room-furniture.md#furniture-slots)에 시험 수치를 기록했다. [테스트 8d388931a1424880bd59c9844874e032f7b568bf](https://github.com/crazyjamy/dustgame/commit/8d388931a1424880bd59c9844874e032f7b568bf) · Vercel 성공 (주소 비공개) · 공개판 미변경.

- npm test 663개 통과, 실패 0, 건너뜀 0. 한도 증가, 만석 수령 및 중복 방지, 제작·회수·재배치, 초과 저장 복원, 한영 버튼 렌더링을 자동 검증했다.
- 테스트판 (주소 비공개)에서 Vercel 로그인이 필요해 실제 나리 수령 → 보관함 → 회수 및 재배치 → 새로고침, 모바일·PC 화면, DEV 종료 후 일반 기록은 미검증.

## 2026-12-12 · 탐험 중 골드 생산 일시정지 복구 (테스트판)

기존 탐험 중 생산 정지 정책과 경제 점검 결과를 근거로 [테스트 cbc5a84](https://github.com/crazyjamy/dustgame/commit/cbc5a84c696633e58d6ac25e8f75fd85aaa34b40)에서 귀환 시 탐험 시간이 생산량에 합산되던 오류를 수정했다. 공개판은 유지했다. [재화와 모험](currency-adventure.md#trip-clock) 참고.

- 자동 테스트 658개 통과. 솔라 출발 30분 뒤 수령 시 60 → 65골드(탐험 보상만), 이후 20초 뒤 1골드 생산. 출발 전 누적분과 남은 시간, 이전 저장 형식도 검증했다. 먼 하늘은 탐험 상태를 모의해 검증했다.
- Vercel 배포 (주소 비공개) 성공. 로그인 필요로 배포 화면에서 직접 출발·재접속·수령은 미검증.

## 2026-12-11 · 두 재화의 사용 구분 명문화

혜린님의 확인 요청에 따라 기존 공개판의 [반짝이와 골드 사용 구분](currency-adventure.md#currency-roles)을 행동별로 정리했다. 설치물·조합 재료·모아·탐험 재료·은하계 확장의 결제 방식을 기록했다. 문서 정리이며 게임 가격과 저장 정책은 기존 공개 기준을 따른다.

## 2026-12-11 · 골드 소비처 개선 공개 반영

혜린님의 공개 반영 요청에 따라 테스트 683d24d의 변경 40개 파일과 공개 버전 정보를 main에 적용했다. [공개 커밋 a8b610b](https://github.com/crazyjamy/dustgame/commit/a8b610be0a54fa75a6c9fd3a1f929214129c6de6). [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/48801740768) 성공. npm test 653/653 통과. 공개 VERSION은 1.13.81-683d24d-public.1. 기존 브라우저 저장에서 골드 275·반짝이 24 및 솔라 빛방울 확인. 은하계 → 작은 상점에서 새 골드 사용처 안내와 240골드 확장 버튼을 확인했다. 실제 결제, 모바일 실기기와 장기 잔액 분포는 미검증.

## 2026-12-11 · 성장 단계별 골드 소비처 개선 (테스트판)

혜린님의 단계별 골드 소비처 개선 요청과 테스트 업로드 승인에 따라 [테스트 커밋 683d24d](https://github.com/crazyjamy/dustgame/commit/683d24d02f0829068bbb1c4b622bae5f99d94082)을 codex/vercel-preview에 반영. Vercel success. npm test 653/653 통과(실패·건너뜀 0). 확장 결제·부족 잔액·기존 장식 무료 재장착·저장 복원 검증. 테스트 URL은 Vercel 로그인 화면까지 확인. 실제 기기 결제와 장기 잔액 분포는 미검증. 공개판 적용 전.

## 2026-12-11 · 탐험 보상 칩 공개 반영

테스트 bc56c6a 승인 범위 6개 파일 및 공개 VERSION만 main c8d54e3에 반영. 기존 GA·공개 설정·네이티브·저장/해금/보상 유지. npm test 652/652(실패·건너뜀 0); 로컬/원격 tree 02b207c201217058f6aeaeffd0f2262d6a2bf199 일치. [1caf840](https://github.com/crazyjamy/dustgame/commit/1caf84076a1021a05b3b3072397c33ff8ecc1dc6), [Pages run 48796640349](https://github.com/crazyjamy/dustgame/actions/runs/48796640349) success. 공개 PC에서 새 캐시 키 reward-icons-1 및 루미 탐험·기록 탭 진입, 골드275·반짝이24·솔라 Lv.2·이전 탐험 1회 유지 확인. 기존 QA 기록에 상세 영수증과 설치물 보너스가 없어 실제 칩 출력 및 모바일 실기기는 미검증; 수량·조건·알 수 없는 재료 회귀 검사 통과. 테스트판 Vercel success 유지. [공통 보상 칩](design/components.md#expedition-reward-chips-20261211).

## 2026-12-11 · 탐험 기록·보상 안내 공통 보상 칩 (테스트판)

혜린님 모바일 이미지 1·2를 3번 귀환 팝업과 통일 요청. 기존 rewardAmount/아이콘/보상 색상/16px 및 notificationRow 재사용, rewardGroup 공통 래퍼로 탐험 준비·수령 전 안내·탐험 일지·귀환 결과 연결. 과거 기록의 실제 수량 유지, 랜덤 정수는 공용 recipe 아이콘, 알 수 없는 과거 재료는 bag 아이콘+원래 이름, 조건부 보상의 첫 귀환/새 엽서 문구 유지. 예상 보상과 실제 지급 구분. 저장·보상·해금 정책 변경 없음. npm test 초기 캐시 선택자 실패 649/650 → 독립 UI cache query 허용 후 652/652 (실패·건너뜀 0). 로컬/원격 tree a9d7ed40513c3b7b8d7d05144b6be58ed225ff35 일치. [bc56c6a](https://github.com/crazyjamy/dustgame/commit/bc56c6a760e430761a0eaafa512b349004bcc1f4), Vercel success. 테스트 일반 URL은 로그인 요구로 실제 화면/모바일 실기기 확인 못함; 공개판 c8d54e3 유지. [공통 보상 칩](design/components.md#expedition-reward-chips-20261211).

## 2026-12-11 · 하단 탭 2·3 정보 구조 공개 반영

혜린님 명시적 공개 승인으로 테스트 5b3eb7f의 변경 33개 파일 및 공개 VERSION만 기존 main edc8afb 위에 적용. 기존 GA·공개 설정·네이티브·저장/해금/보상 유지. 후보 tree a598a468741815c33f5307428e19e9e9c6616e82 로컬/원격 일치, npm test 650/650 (실패·건너뜀 0), [c8d54e3](https://github.com/crazyjamy/dustgame/commit/c8d54e35c94c351ddee2ce9f0baa53b72f5b0463), [Pages run 48794843204](https://github.com/crazyjamy/dustgame/actions/runs/48794843204) success. 공개 PC 브라우저에서 별 도감 4탭·배웅 필터 빈 상태·발견한 조합법 팝업 및 복귀, 별자리 수집 중→관측 기록→미수집, 테마 수집→도안과 설치물 순서 확인. 보관함 0/20·은하계 빈자리 1, 보유 설치물 1·설치 중 1·보관 중 0, 행성 고리 Lv.1 효과와 강화 관리 펼침 및 Lv.2 업그레이드 버튼 확인. 기존 골드 275·반짝이 24·솔라 1개체 유지. 보관 별 꺼내기·완성 테마 보상 수령·실제 모바일/iPhone은 대상 데이터/기기 부재로 미검증. [화면 기준](design/screens.md#bottom-tabs-ia-20261211).

## 2026-12-11 · 하단 탭 2·3 정보 구조 정리 (확정)

혜린님 승인에 따라 모은 별 5개 하위 탭을 4개로 정리하고 조합 기록을 별 도감의 팝업으로 옮김. 성장 필터를 마지막 관측 확정 기준의 성장 완료로 명확화하고 배웅 필터 분리. 별자리 및 테마 수집 섹션 우선순위 정리, 보관함의 보관 별·설치물 상태 및 직접 꺼내기 강화. 기존 강화 액션은 접이식 관리에 유지하고 상세의 장식·이야기 연결 유지. 기존 저장·해금·보상 정책 변경 없음. 로컬 npm test 650/650, 로컬/원격 tree 일치, 테스트 브랜치 [5b3eb7f](https://github.com/crazyjamy/dustgame/commit/5b3eb7f71dc8c5335722b00913247ef9d5d296aa) 반영 및 Vercel success. 실화면 검증 잔여, 공개판 유지. [화면 기준](design/screens.md#bottom-tabs-ia-20261211).

## 2026-12-11 · 모바일 이야기 카드 및 별빛 창가 공개 반영

혜린님 명시적 공개 승인에 따라 테스트 ef79973의 모바일 이야기 카드·별빛 창가 잠금 안내 수정만 main 08b6d55에 적용. CSS·회귀 검사·캐시 story-hover-3·공개 VERSION만 변경, 기존 GA·공개 설정·네이티브·저장/보상 유지. 공개 후보 tree 63234afe8a5d29e1df02cdd7f6266dcfd5131034 로컬/원격 일치. npm test 650/650(실패·건너뜀 0), [edc8afb](https://github.com/crazyjamy/dustgame/commit/edc8afbbe361da35f245485dd0309fd23a2ca080), [Pages run 48783380680](https://github.com/crazyjamy/dustgame/actions/runs/48783380680) success. 실제 공개 PC 브라우저 재접속 후 캐시 story-hover-3 확인. 은하계 → 별빛 창가 잠금 안내: border 0px, shadow none, 좌측 정렬, gap 8px, 버튼 44px 확인; 별자리 달력 보기 → 루미 탐험 수첩 별자리 탭 정상 이동. 솔라 → 별 상세보기 → 함께 쓴 이야기 → 좋아하는 자리의 추억: 그룹/행 너비 각각 580px, 그룹 padding 0, radius 16px, hover row #2b3138 / 그룹 #1f242a 확인. 골드275·반짝이24·Lv.2·성장1/5·자리1 기존 기록 유지. 실제 iPhone 터치 및 친구·엽서 보유 상태는 미검증(공통 CSS와 회귀 검사 통과). 테스트판 인증 보호 유지.

## 2026-12-11 · 모바일 이야기 행 및 별빛 창가 잠금 안내 보완 (테스트판)

혜린님 iPhone 공개판 캡처 2건 제보. (1) 함께 쓴 이야기 친구 기록 행의 배경이 사각형으로 잘리고 터치 후 남음. 기존 그룹 padding-inline과 무조건 :hover 규칙 원인. 그룹 여백을 행 내부로 이동, 행 전체 너비 및 첫/마지막 외측 카드 반경 유지, hover:none에서 비활성 hover 제거, 실제 누르는 동안만 공통 토큰 표시. 엽서·자리·친구의 공유 행 적용. [58b72fa](https://github.com/crazyjamy/dustgame/commit/58b72fa1fda2459f08f7bd450c4a014efd1ac8f6) Vercel success, npm test 649/649. (2) 별빛 창가 잠금 안내에 일반 surface inset 테두리 표시. 잠금 안내만 테두리/면 제거, 제목·본문 좌측 정렬, 공통 간격 및 44px 버튼 최소 크기 적용, 해금 Lv.10·달력 이동 유지. [ef79973](https://github.com/crazyjamy/dustgame/commit/ef79973c21bc0f63f2284474e9d94a479e4e112e) Vercel success, npm test 650/650(실패·건너뜀 0), 최종 로컬/원격 tree dccec6e493d68cb1a5b8931db576e393d1c7649e 일치. 모듈 캐시 키 일치 검사 및 역할 전용 선택자 검사 초기 실패 후 CSS 전용 수정으로 재검증 통과. 캐시 story-hover-3. 공개 main 08b6d55는 유지, 별도 승인 전 공개 변경 없음. Vercel 일반 테스트 URL은 로그인 요구로 실제 모바일/PC 수정 화면·동작 미검증. 저장/보상 정책 변경 없음.

## 2026-12-11 · 별 상세 이야기 공통 호버 공개 반영

혜린님 공개 승인에 따라 테스트 2c351f2의 Hover 수정만 main 22f2946에 적용. CSS·회귀 검사·CSS 캐시 키 story-hover-1·공개 VERSION만 변경하고 기존 GA·공개 설정·저장·보상·네이티브 유지. 공개 후보 tree cb3521decb80100c6d71402e1a62abe0722a7e8a 로컬/원격 일치. npm test 648/648(실패·건너뜀 0), [08b6d55](https://github.com/crazyjamy/dustgame/commit/08b6d55f216871104de49969db058c46f3e31395), [Pages run 48776295413](https://github.com/crazyjamy/dustgame/actions/runs/48776295413) success. 실제 공개 브라우저 재접속 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기: CSS 캐시 키 확인. 진입 카드·열린 성장 회차·자리의 추억(행성 고리 곁에서)에 실제 포인터를 올려 모두 rgb(43,49,56) / #2b3138 확인, 그룹 배경 rgb(31,36,42) 유지, 잠긴 회차 기본 rgb(22,26,31) 유지. 골드275·반짝이24·성장1/5·자리1 기존 기록 유지 확인. 엽서·친구 보유 분기와 모바일 실기기는 미검증; 테스트판 인증 보호 유지.

## 2026-12-11 · 별 상세 이야기 공통 호버 (테스트판)

혜린님 제보: 공통 카드 역할이지만 별 상세 이야기와 회차/그룹 행의 hover가 다름. 원인: 기존 chapter-list-row 카드만 hover 토큰에 연결되고 profile star-link 및 그룹 행은 별도/투명 스타일 우선순위를 사용함. 공통 card-surfaces.css에서 독립 진입/회차 및 활성 그룹 행에 동일 `--color-surface-hover` 연결, 그룹 외곽·잠김·읽음·포커스 및 터치/저장/보상 유지. 캐시 키 story-hover-1, 회귀 검사 추가. `npm test` 648/648(실패·건너뜀 0), 원격/로컬 tree 일치, [2c351f2](https://github.com/crazyjamy/dustgame/commit/2c351f22e8bac796c063dae86a28c5b5b65fa154) Vercel success. 실제 테스트 URL 접속 시 Vercel 로그인 화면으로 이동해 마우스 호버 실화면·실기기 미검증. 공개 main 22f2946 변경 없음.

## 2026-12-11 · 이야기 공통 디자인 및 마지막 관측 공개 반영

혜린님 공개 승인에 따라 테스트 bed1c34의 41개 변경 경로와 공개 VERSION 갱신을 main c2a6089에 적용. 기존 공개 전용 설정·GA·네이티브·fixture 유지. 공개 후보 로컬/원격 tree 382eac8894177b20b741f0409b009c991463d4fb 일치. `npm test` 647/647(실패·건너뜀 0), [공개 커밋 22f2946](https://github.com/crazyjamy/dustgame/commit/22f29467b6d1a19230977ec50d52f5c69340bb7b), Pages run 48771984162 success. 실제 공개 VERSION 1.13.81-bed1c34-public.1 및 새 캐시 키 final-observation-ui-1 확인. 브라우저 재접속 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기: 기존 골드275·반짝이24·솔라 빛방울·기존 후일담 1편 유지, 성장 카드 5개(열림1/잠김4), 자리 그룹 1개, radius16px/5% inset 확인, 빈 엽서·친구 안내만 표시. 실제 친구 보유 분기·전체 마지막 관측 실화면 및 모바일 실기기 미검증(자동 검사 통과). 테스트판 비공개 설정 유지; 기존 저장·보상 정책 변경 없음.

## 2026-12-11 · 함께 쓴 이야기 보유 기록 회귀 검증 (테스트판)

기존 ad24921의 디자인·정책 유지. 테스트 데이터에 친구 첫 만남과 미열람 후일담, 자리 추억/후일담 및 엽서를 구성하고 실제 저장 복원·sharedRecords·storyBookSection 렌더러를 실행했다. 성장 독립 카드 5개, 각 일반 기록 그룹당 외곽 역할 1개와 진입 키 보존, 친구 기록 2개, 빈 상태 그룹 생략, 후일담 읽음 처리 후 재복원과 보유 재화 불변을 확인. `npm test` 기존 646/646 및 추가 후 647/647(실패·건너뜀 0). 테스트 브랜치 [bed1c34](https://github.com/crazyjamy/dustgame/commit/bed1c3426e78e04cb54fd518310e4e186031356b)에 회귀 검사 파일만 반영; 게임 런타임 코드와 공개판 미변경. Vercel 인증 화면 및 로컬 Chromium 실행 파일 부재로 이번 실제 화면/실기기 검증 미완료. 기존 실화면 검증은 ad24921 기록 참조.

## 2026-12-11 · 함께 쓴 이야기 일반 기록 그룹 공통 카드 연결 (테스트판)

성장 타임라인은 독립 카드로 유지. 별의 함께 쓴 이야기 하단 도착한 엽서와 여행·좋아하는 자리의 추억·친구와의 기록 및 성장 외 추가 기록을 `recordGroup(rows, '', 'divided', 'group')`에 연결. 기록 그룹 바깥 1px inset 5%, raised #1F242A, radius 16px, 내부 행 투명·무테두리 및 공통 구분선, 읽음/미열람 및 진입 동작 보존. 기록이 없으면 안내 문구만 유지. 해금·저장·보상 정책 변경 없음.

테스트판 [ad24921](https://github.com/crazyjamy/dustgame/commit/ad2492181e70ab51ac623d0353669c107f2bd0ac) Vercel success. 동시 변경 c6d3911(마지막 관측 읽기 버튼 개선)을 보존하고 dust.mjs 및 회귀 테스트 2개 파일만 반영. `npm test` 646/646, 실패·건너뜀 0(신규 그룹 검사 1). 실제 연결 Chrome 새로고침 → 솔라 선택 → 별 상세보기 → 함께 쓴 이야기. 성장 카드 5개 유지, 엽서 및 자리 추억 그룹 각각 computed style 16px/inset rgba(163,175,188,.05)/raised rgb(31,36,42), 내부 행 투명·radius 0·shadow none; 친구 0편 안내만 표시. 390×844 CSS viewport에서 그룹 폭 348px, scrollWidth=clientWidth=348, 가로 넘침 없음; viewport 복원. 골드 13·반짝이 8 및 별 기록 유지. 실제 iOS/Android 기기 및 복수 기록·친구 기록 보유 상태는 미검증(정적 회귀 검사 포함). 공개판 미반영.

## 2026-12-11 · 마지막 관측 공통 디자인 가이드 적용 (테스트판)

혜린님 요청. 기존 전용 details/summary 대신 과거 엽서 마지막 이야기의 정적 읽기 본문과 공통 루미 노트 적용, 출처 여러 개 지원, 읽기 타이포·정렬·간격·구역 제목 토큰 적용. 신규 관측에서 동일 노트 중복 제거. 엽서 원화·반사·뒤집기, 공통 함께한 기록/버튼, 성장·배웅·재초대·보상·기존 저장 정책 유지. 캐시 키 일관화 및 CSS 전달 청크 재생성. 테스트 `npm test` 645/645 통과(실패·건너뜀 0), 50종×한영×과거/신규 200개 조합의 원고·공통 노트·출처와 앞뒤 전환 검사 포함. 최초 cache-key 검사 실패 후 전체 의존 그래프 키 통일 및 재실행 통과. 로컬과 원격 Git 트리 해시 일치. [3eb9b03](https://github.com/crazyjamy/dustgame/commit/3eb9b03a7f0df0c4e63163cf88ec39ddfb978a7c), Vercel success. 테스트 사이트 (주소 비공개). 로컬 Chromium 실행 바이너리 누락을 연결 Chrome으로 대체. 실제 테스트 URL DEV → 마지막 관측 엽서 미리보기 → 솔라 앞뒤 전환 및 한영 전환 확인. PC 640×700, 390×844 모바일 전체 화면·가로 넘침 없음, 본문16px/구역18px/노트 패딩·radius16px/출처44px 확인. 최초 뒤집기 버튼 43px로 측정되어 최소 44px 읽기 타깃 적용 및 별의 기록 버튼도 동일 토큰 연결, [c6d3911](https://github.com/crazyjamy/dustgame/commit/c6d3911f2dfbfe1efb99e348932e2ae4272916b9) Vercel success, npm test 645/645 재통과. 최신 CSS 키와 PC·390px 뒤집기 버튼 44px 확인. DEV 마지막 관측 직전 → 완료 → 엽서 진입에서 새 정책 감사 원고·노트 1개·함께한 기록·별의 기록 확인; 새로고침 후 DEV 완료 상태 유지. 일반 저장 변경 없음. 모바일 실기기 및 전체 50종 실화면, 배웅·재초대 재실행은 미검증. 공개 main 변경 없음.

## 2026-12-11 · 이야기 타임라인 공통 카드 연결 (테스트판)

독립 성장 이야기 타임라인은 `storyStep(available, options, extra)`를 통해 행 자체에 열린 편 `data-card-surface="card"`, 잠긴 편 `data-card-surface="muted"`를 자동 연결한다. 공통 1px inset 5% 외곽선 및 radius 16px, 잠긴 편 panel 면, 열린 편 raised 면, 미열람 보상 면과 기존 hover 상태를 유지한다. 진행점·연결선은 바깥 li에 남겨 카드 테두리와 겹치지 않는다. 별 성장/함께 쓴 이야기·후일담·가구·은하계 기억·별자리·탐험의 독립 이야기 단계에 동일 적용. 일반 `recordGroup` 내부 행 및 은하계 성장 지도 복합 아코디언은 기존 그룹 구조 유지(겹테두리 금지). 해금·읽음·저장·보상 변경 없음.

테스트판 [4b5b2d4](https://github.com/crazyjamy/dustgame/commit/4b5b2d4c5fc3ba4bd1301a914eab1b45382666b2), Vercel success. `npm test` 643/643 통과(신규 2개, 실패/건너뜀 0). 열린/잠긴/미열람 역할 및 행동·그룹/복합 아코디언 예외 자동 검사. 32개 변경 파일(캐시 키 동기화 포함) 원격 후보 비교 일치. 로컬 Chromium 실행 파일 부재 및 Vercel 로그인 보호로 실제 모바일/PC 플레이 경로·시각 검증 미완료. 공개 main c2a6089 유지.

## 2026-12-11 · 가구 보상 개선 공개판 반영

사용자 공개 승인에 따라 52b7622 변경 31개+공개 VERSION 1개를 기존 main 6925dee에 적용. 변경 전 31경로 main/preview 부모 blob 동일, 후보 [c2a6089](https://github.com/crazyjamy/dustgame/commit/c2a60899d8141b077b32fa1262c18d899346e8a9) 32개 blob 전부 원격 일치, main 바로 다음 1커밋. npm test 641/641(468 신규, 기존 173; 실패/스킵 0), Pages run 48741769215 success. 공개 브라우저 새로고침 후 furniture-rewards-1 로딩, 기존 골드275/반짝이24·솔라 빛방울·행성 고리·미수령 보상 유지. 설정→설치물 효과와 중첩 규칙 23표 행+별모빌 설명, 첫 수령·환산·중첩, 성장과 골드 안내 3,700/1,800·별모빌 강화 제외 확인. 실제 지급/합치기/강화/탐험 클릭 및 실기기 검증 잔여; 기존 저장 소비 없음. [가구 정책](room-furniture.md) · [재화 정책](currency-adventure.md).

## 2026-12-11 · 가구 보상 및 중첩 안내 개선 (테스트판)

사용자 승인에 따라 태양 관측기 실제 첫 수령 기록, 합치기 정산 반짝이 합계, 달 착륙 포드 환산 전/강화 비교, 루미 조건부 예상 보상, 설정 24종 및 강화 비용 예외를 보완. 신규 정책 외 수치·비용·저장 유지. [52b7622](https://github.com/crazyjamy/dustgame/commit/52b762255c77eaf55575ccc521b109eb6fb8c1b4) Vercel success, npm test 641/641 (신규 468, 기존 173; 실패·스킵 0), 변경 31경로 캐시 키 furniture-rewards-1. Vercel 테스트 URL 브라우저 진입 시 인증 보호 로그인 표시, 실제 플레이/실기기 검증 미완료. 공개 main 6925dee 유지. [방과 가구](room-furniture.md) · [재화와 모험](currency-adventure.md).

## 2026-12-11 · 공개판 가구 보상 지급 감사

[공개 6925dee](https://github.com/crazyjamy/dustgame/commit/6925dee0161f27ed8a5127daa937c76b1ac3073c) 기준 일반 가구 20종·제작 3종의 1~10레벨 배치/회수 460건, 귀가 별모빌 2건, 경계 재현 2건, 요정 일괄 수령·저장 복원 중첩 1건 총 465/465 및 기존 173/173 통과. 태양 관측기 첫 수령 날짜 조건 불일치 및 합치기 보상 표현, 환산 전 골드, 조건부 귀환 보너스 및 설정 안내 누락을 검토 항목으로 기록. [방과 가구 감사](room-furniture.md) · [기록 커밋](https://github.com/crazyjamy/lmmwiki/commit/6e47ad078c1762aa4a24f88df511caa74e6b6cf7). 게임 코드·공개판·실제 사용자 저장 변경 없음. 실기기 클릭 검증은 미실시.

## 2026-12-11 · 가구 함께 쓴 이야기 스크롤 공개 반영

사용자 공개 승인에 따라 테스트 88ce24a의 CSS/캐시 키/회귀 검사 4개 경로 및 공개 VERSION 갱신만 main에 적용. [6925dee](https://github.com/crazyjamy/dustgame/commit/6925dee0161f27ed8a5127daa937c76b1ac3073c), GitHub Pages run 48725612603 success, npm test 173/173. 공개 실제 브라우저 새로고침 후 notebook-layout.css?v=shared-story-scroll-1 CSSOM 55규칙/contain paint 확인. 도감→솔라→함께 쓴 이야기(같은 공통 컴포넌트) 본문 630px/스크롤 1135px, 헤더 68px 고정, 프로필 64px·그룹 헤더 static, 실제 스크롤 505/505 도달 및 마지막 버튼 본문 내 확인. 골드275/반짝이24/기존 솔라·저장 정상, 보상 소비 없음. 탐험 제작 가구 미보유로 가구 전용 진입 및 모바일 실기기 가림 재현 검증은 잔여.

## 2026-12-11 · 가구 함께 쓴 이야기 스크롤 보완 (테스트판)

가구 ‘함께 쓴 이야기’ 스크롤 시 화면 가림 제보. 공통 기록 팝업의 본문을 독립 페인트·스크롤 영역으로 제한하고 가구 및 별 프로필 원화는 PC 64px/600px 이하 52px, 목록 제목은 일반 흐름에 유지하며 긴 목록의 단일 레이어 등장 애니메이션 제외. 공통 제목 및 닫기/뒤로가기, 기존 카드·읽음·해금·저장 유지. CSS 및 정적 회귀 검사만 변경. [88ce24a](https://github.com/crazyjamy/dustgame/commit/88ce24a4af00d2a34ad88b960e1ad39743888c61) Vercel success, npm test 173/173. 공개판 행성 고리의 작은 이야기 목록은 헤더 68px/본문 630px 별도 스크롤 확인, 다만 해당 기록에서 탐험 제작 가구 미보유로 함께 쓴 이야기 현상 미재현; 로컬 Chromium 실행 파일 부재, Vercel 로그인 보호로 실제 수정 화면/실기기 미검증. 공개 main b9d655c 유지.

## 2026-12-11 · 언어 혼용 개선 및 다중 탭 회귀 공개 완료

사용자 공개 승인에 따라 테스트 ec15819의 변경 경로 28개와 공개 VERSION 갱신을 기존 공개 main 6a4a242에 적용. 공개 전용 파일·GA·네이티브 유지. [b9d655c](https://github.com/crazyjamy/dustgame/commit/b9d655cdf581f77c1ebbcbeed35b97defae3a070), Pages run 48723487594 success, npm test 171/171, 캐시 키 `copy-polish-1`. 실제 공개 브라우저 새로고침 후 새 캐시 키 로딩 및 기존 골드 275·반짝이 24·솔라 빛방울·미수령 임무 보상·저장 완료 상태 유지. 설정을 닫지 않고 KO→EN→KO 전환, 원본 백업 안내/버튼과 성장 안내 완전 영문 확인(성장 안내 화면 한글 없음). 원래 한국어로 복원; 재화·보상 수령/소비·배웅·초대·초기화 미실행. 실제 충돌 유발·실기기·복구 실행은 미검증. 게임 정책·경제·보상 변경 없음.

## 2026-12-11 · 공개 후 언어 혼용 개선 및 다중 탭 회귀 (테스트판)

설정 백업 안내·원본 내보내기 라벨·실패/복구 안내·처음 안내 및 성장과 골드 전체 문장을 중앙 번역 사전으로 처리. 즉시 KO→EN→KO 및 영어 상태에서 새로 생성한 노드 전환 모의 DOM 검사, 기존 다중 탭 충돌 판단 함수 추출 후 실제 상태 기반 배웅/초대 및 4개 보호 기록 충돌 검사. 첫 실행 170/171(기존 welcome 라벨 구현 방식에 묶인 정적 검사 실패), 검사 기준을 안정 원문/완전 번역으로 갱신 후 최종 npm test 171/171(실패·건너뜀 0). 캐시 관련 모듈 참조 일관 갱신 `copy-polish-1`. 테스트 [ec15819](https://github.com/crazyjamy/dustgame/commit/ec158197f65cd6a24f8819e050030fcd99df830e) Vercel success, 공개 main 6a4a242 미변경. 인증 보호로 실제 화면/실기기·다중 탭 미확인. 정책·재화·보상 및 디자인 변경 없음.

<a id="farewell-public-20261211"></a>

## 2026-12-11 · 배웅 선택·재초대/공통 카드/저장 보호 공개 반영

사용자 공개 승인. 공개/테스트 공통 104개 경로 SHA 대조(82 일치/22 차이), public 전용 DEPLOY·desktop-layout·fixture·GA 유지, 테스트 모션 데모/네이티브 변경 제외. 첫 main 3df7ab939030679934cfbab0a46216d4a3da766c Pages success, 166/166. 실공개 새로고침에서 캐시 모듈 export 오류 발생 → 관련 모듈 29개 동일 캐시 버전, 캐시 검사 추가, 최종 main [6a4a242](https://github.com/crazyjamy/dustgame/commit/6a4a2425d6dea82514e47303abd2ca61df9f99f6) Pages run 48711976474 success · npm test 167/167. 실제 공개 주소 재접속 정상, 기존 골드275/반짝이24/솔라 빛방울/설치물·미수령 보상 보존, 설정의 업데이트 전 원본 내보내기 노출, 도감50 카드 및 솔라 상세 그룹, 한영 성장 완료 안내 확인. 영어 즉시 전환 시 일부 한영 혼용 잔여. 한국어 및 은하계 복귀. 실제 저장 변경 없음. 테스트 [9e0c5c1](https://github.com/crazyjamy/dustgame/commit/9e0c5c14f19c5eccb382f89f57623052a606989d) Vercel success/167통과. [상세](save-release.md#farewell-public-release). 실제 공개 성숙 개체 배웅/재초대·실기기·다중 탭 미검증.

## 2026-12-11 · 공개 전 저장 보호 및 안내 문구 보완

사용자 최종 의견 진행. 테스트 [277ccf6](https://github.com/crazyjamy/dustgame/commit/277ccf6611300d9e8890abc3d7c50eee46c20f08) · Vercel success · npm test 166/166(실패/건너뜀 0). 구형 정상 기록 최초 이행 시 원본 별도 보관, quota 실패 시 자동 저장 중단 및 한영 안내/원본 다운로드, 기존 import 백업 보존. 신규 기록 v2 생성. 성장/골드 안내 및 DEV companions 장면명 한영 수정. [복구 브랜치 recovery/farewell-v2](https://github.com/crazyjamy/dustgame/tree/recovery/farewell-v2) 직전 안정 테스트 52700ec550cb450400ada3dbb6067eb26b1db8d0; 해당 엔진·save-files 비교 실행에서 신형 관측·0마리 내보내기·재초대·재저장 정상. 실제 테스트 사이트는 클라우드에서 Vercel 로그인 보호로 진입 못함; 브라우저/실기기·실제 다중 탭/동일 공개 주소 복구 리허설 및 공개 전용 변경 대조 잔여. [상세 정책](save-release.md#farewell-v2-recovery). 공개 main 1b7edad 미변경.

## 2026-12-11 · 공개 전 최종 점검 (공개 보류 권고)

테스트 52700ec, 공개 1b7edad 기준. npm test 163/163(실패·건너뜀 0). 실제 공개 커밋의 엔진/생명주기/저장 모듈과 의존 파일을 SHA 검증 후 비교 실행하여 구형 일반·후계 데이터의 신형 이행, 신형 마지막 배웅→빈 저장→내보내기/가져오기→동일 UID 재초대→재저장을 확인. 기존 공개 엔진은 신형 관측 완료 및 재초대 기록을 invalid final observation record, 0마리 기록을 invalid dusts로 거부. P0 롤백 호환 복구 빌드 및 백업/장애 안내 준비 필요. P1 안내 문구 및 콘텐츠 검토 잔여. 공개/테스트 코드와 배포 미변경. 이전 동일 테스트 커밋의 실제 브라우저 QA는 기존 결과 참조(이번에 재실행하지 않음). [저장 검증](save-release.md#final-release-gate-20261211) · [잔여 사항](open-questions.md).

## 2026-12-11 · 공통 컴포넌트 QA 4단계 (테스트판)

4단계 공통 컴포넌트 QA: 카드·행동 버튼·탭·팝업·구분선·공용 SVG·간격 기준을 소스 및 실제 대표 화면에서 비교. 역할 누락된 확장/강화/장식/테마 보상/도안 제작·탐험 준비/설치물 획득 조건 및 기억/탐험 귀환 카드·동적 하단 액션에 기존 콘텐츠 역할 연결; 영문 설정 DEV 메뉴 한글 잔여 수정. 상태 색·조건·이동 훅·보상·저장 정책 유지. 신규 자동 QA는 공용 UI 아이콘의 정적 참조 31종(24단위/1.6/aria-hidden), 153개 정적 카드 역할 참조, 도안 3종×잠김/발견×재료4조건 24개 검사. 구분선은 기존 공통 하단 액션과 행 구분 구현 재사용; 화면별 의도된 원화/특수 상태/행 레이아웃 유지.

[테스트 커밋 52700ec](https://github.com/crazyjamy/dustgame/commit/52700ec550cb450400ada3dbb6067eb26b1db8d0) · Vercel success · npm test 163/163(실패·건너뜀 0). 공개 main 1b7edad 미변경.

실제 Vercel 테스트판 (주소 비공개) 배포 전 80bd5e4: 360×800 한국어 은하계·도감 5개 주 탭·보관함 2개·상점 3개·나리 3개·루미 3개·설정, 430×932 영어 설정/안내/도감·솔라 상세/이야기·상점 도안/설치물 검증. 확인된 문서 가로폭=viewport, tablist 선택 1·tabstop 1·선택 패널 존재, 표본 버튼 44px 목표(일반 면 버튼), 아이콘 접근 이름 누락 없음, 도감/별 상세/상점 중립 카드 edge 5%/16px 일치, 페이지 팝업 viewport 일치. 430px 상단 조작 48px, 모달 뒤로/닫기 44px, 하단 메뉴46px. PC 페이지 팝업 640×700. 기존 루미 nav의 aria-pressed 방식과 원고/소형 확인 예외 유지.

수정 배포 후 390×844 실제 상점: 확장 버튼 활성/비활성 각각 64px, 보관함 강화 3개 44px, 설치물 획득 퀘스트 제목16px, 한영 전환 DEV mode 확인. DEV 탭 전용 솔라 개별 배웅 직전→별의 기록→이 별 배웅하기→추억 간직→다시 은하계로 초대하기→성장 완료 솔라 2마리/기존 편지 유지, 확인/추억 카드 16px·5% edge·8px gap·title16px·초대 버튼44px, 문서 가로폭390. DEV 종료 일반 기록 골드273/반짝이8/솔라 빛방울 복원. 일반 초기화 확인 팝업은 컴팩트 366×407, 취소만 실행, 기록 변화 없음. 원래 viewport·한국어 복원. DEV 초기 진입에서 골드60→62(기존 게임 동작, 일반 저장과 분리); 경제 변경은 없음. 일반 기록에 소비/수령/초기화 없음. 모든 기기·모든 잠금/상태/언어 조합, 실제 네이티브 기기, 귀환 카드 최신 실화면 및 스크롤 FPS는 미검증. 공개 전에는 별도 승인 및 저장/롤백 호환 등 기존 P0 정책 후속 검토 필요.

## 2026-12-11 · 카드 내부 콘텐츠 구조 3단계 (테스트판)

3단계: 공통 카드 외곽 역할과 독립적인 콘텐츠 역할 `data-card-part` 7개를 적용한다. title 16px/650/1.45, description 14px/1.6, meta 12px/1.5, media는 원화 비율 유지, actions 8px 간격 및 줄바꿈, action/footer 최소 44px. `data-card-layout="related"` 8px / `"action"` 12px은 기존 grid/flex 방향을 유지한다. 기존 색상과 상태, 패딩 16px 기준, 카드 하단 공통 행동 및 data 행동 훅 유지. 도감·조합 기록·보관함 별과 설치물·상점 설치물/은하 확장/모아·도안·테마·엽서 목록·배웅 기억 카드에 역할 연결. 긴 이야기 원고와 compact 별 상세 행, 특수 상태 및 엽서 원화는 강제 변경하지 않는다. 빈 슬롯을 만들지 않으며 게임 정책·저장 로직 변경 없음.

[테스트 커밋 80bd5e4](https://github.com/crazyjamy/dustgame/commit/80bd5e44228548bc76715dcd55ef0f40dd355b7d) · Vercel success · npm test 160/160(실패·건너뜀 0). 공개 main 미변경.

실제 Vercel 테스트판 (주소 비공개) 390×844: 도감 50종 제목 16px/650·설명14px/메타12px(100개), 조합 기록 2개 행동 44px, 상점 설치물 17개 및 확장/모아 제목 16px·행동 44~46px·하단 44px, 탐험 재료 도안 3개 간격 12px/패딩16px, 보관함 별 1마리·보유 설치물 3개 제목/상태/설명 및 행동 44px 확인. 모두 문서 가로폭 390px로 넘침 없음. 보유 설치물 실제 화면 캡처 확인. PC 2560px 보유 설치물 및 탐험 재료 계산 스타일 확인 후 은하계 복귀. 일반 기록 골드273/반짝이8·보관함 1 유지, 소비/수령 없음. 영문·360/430px 등 다른 폭·실기기, 실제 배웅/재초대 카드 및 모든 콘텐츠 분기는 이번 실화면 미검증. 다음 단계: 전수 컴포넌트 QA 및 미분류 콘텐츠/상태 검토.

## 2026-12-11 · 공통 카드 역할 전환 2단계 (테스트판)

2단계: 기존 공통 카드의 화면별 호환 선택자 목록을 제거하고 역할만으로 공통 외곽을 적용한다. 조합 재료 상점·탐험 재료·재료 가방·조합 기록·은하계 성장·탐사 주머니·이전 모험 진행/기록·DEV 옵션·라이선스에 명시적 역할을 연결했다. 기존 5개 역할, 16px/5% 경계, 선택·보상·완료·원화 예외는 유지한다. 탐험 귀환 외곽은 레이아웃으로 유지하고 내부 카드만 경계를 갖는다. 배웅 기억 카드의 레이아웃은 star-detail.css로 분리했다. 두 ID의 기존 화면 스타일 우선순위를 충족하도록 공통 루트 선택자 구체성을 유지한다. 기존 플레이 정책·저장 로직 변경 없음.

[테스트 커밋 117c9e8](https://github.com/crazyjamy/dustgame/commit/117c9e8fa1d3873a90464a58742fdd7404e923ba) · Vercel success · npm test 159/159(실패·건너뜀 0). 공개 main 미변경.

실제 Vercel 테스트판 (주소 비공개) PC 조합 재료 3그룹·탐험 재료 1그룹/도안 3개·라이선스 13그룹·은하 성장 지도 그룹의 16px 및 5% inset 확인. 390×844에서 탐험 상점 카드 폭 358px, 문서 가로 스크롤 폭 390px, 도감 50개(2 발견/48 미발견) 공통 경계, 조합 기록 2개, 보관함 공유 카드와 투명 행(경계 없음) 확인. viewport 복원, 기존 골드155/반짝이8·보유 2 유지, 수령/소비 없음. 재료 가방·탐사 주머니·모험 진행/귀환의 모든 분기, 영문 최신판과 실기기 전수는 미검증. 이전 ChatGPT Site 주소는 별도 오래된 빌드임을 확인(이번 배포 대상 아님).

## 2026-12-11 · 공통 카드 역할 구조 정리 (테스트판)

혜린님 승인으로 공통 카드 구조 정리 1단계 적용. 새 카드 소유 요소에는 `data-card-surface` 역할을 명시한다. `card` 독립 raised, `group` 그룹 바깥 한 장, `muted` panel 미발견, `surface` 맥락 배경 유지(작성자 관측 노트), `row` 그룹 내부 무테두리. 공통 외곽 5% 1px inset 색상 토큰은 color-tokens.css `--color-card-edge`, 역할 스타일은 card-surfaces.css. 라운드 16px, 기존 패딩/레이아웃/행동 훅 유지. 기존 .needs-review/.progress-complete/.is-new/aria 선택 상태와 원화·엽서 아트는 예외 보존. recordGroup 네 번째 인자 group은 카드 소유 그룹에만 사용. 신규 화면에 화면별 선택자를 추가하지 않고 역할을 지정. 이전 선택자는 안전한 점진 이행을 위한 호환 어댑터로 남겨 두며, 전수 매핑/레거시 제거는 별도 후속 단계. 별 상세 star-link/favorite/news 및 나리 별 단서/은하계 진행도 누락 해결, 기존 역할·레이아웃 상태 유지.

[테스트 커밋 c6b7e03](https://github.com/crazyjamy/dustgame/commit/c6b7e03a658f932995b1ff46454d496d1b111291) · Vercel success · npm test 158/158(실패·건너뜀 0). 공개 main 미변경.

테스트 웹 실제 PC에서 도감 50종(2종 발견/48종 미발견), 별 상세의 이야기·성장 독립 카드, 좋아하는 설치물 그룹과 내부 행, 보관함 그룹/행·보유 설치물 3개, 상점 설치물 17개 및 재화·확장·모아, 생활 수첩, 나리 오늘/별 단서/은하계 성장, 루미 탐험/별자리 및 노트의 계산 스타일 확인. 외곽 1px inset rgba(163,175,188,.05), 독립/그룹 radius 16px, 내부 row edge none·투명. 390×844 CSS viewport에서 별 상세/나리 진행도 및 별 단서 확인(대표 카드 폭 358px, 확인한 별 상세·진행도 가로 넘침 없음), 원래 viewport 복원. 실제 iOS/Android 실기기, 영문/360·430px, 모든 하위 상태 및 나머지 레거시 화면은 미검증. 일반 저장 골드155·반짝이8 유지; 게임 규칙/저장 파일 변경 없음.

[공통 컴포넌트 가이드](design/components.md#card-surface-roles). 배웅 콘텐츠/정책 잔여는 이번 범위 아님.

## 2026-12-11 · 배웅/재초대 후속 QA (검토)

실제 Vercel 테스트판의 탭 전용 DEV 솔라 마지막 관측 장면에서 관측 완료→선택→별 배웅→빈 은하계→새로고침→도감 바로가기→성장 완료 1/50·보유 0→솔라 상세→다시 은하계로 초대→Lv.6·성장 5/5→새로고침 후 복귀 유지 확인. 골드 60·반짝이 6 불변, DEV 종료 후 일반 기록 골드 155, 반짝이 8, 솔라 Lv.2 확인. npm test 158/158, 실패/건너뜀 0. 자동 테스트와 실제 PC DEV 경로를 구별; 일반 0마리·50종 전수·구버전 이행은 자동 회귀, 실제 iOS/Android 및 구버전 실저장 미검증.
- P0 공개 이전: 구버전 restore가 동일 old/new UID와 일반 0마리를 허용하지 않아 다운그레이드 복원 실패 위험. 배포 및 롤백용 저장 호환/백업 안내 설계·검증 필요.
- P1 성장과 골드 안내의 ‘첫 배웅 후 남은 일반 별’(한영) 및 DEV 장면명은 관측 완료 후로 갱신 필요. 50종 신규 개별 한영 엽서 제목/앞·뒤/마지막 이야기를 감수, 기존 획득 원고 그대로 보존. 현재 choice 엽서 .details 마지막 이야기와 루미 관측 노트가 같은 letter.note를 반복 렌더하는 코드 확인. 만석은 안내와 비활성 제공 중이며 보관/확장으로 이동 개선 권장. 재초대 대상 도감 필터는 P2 제안, 미확정. UID 단위 일일 보상/생산 재시작/중복 방지 자동 확인.
- 코드 변경/배포 없음; 디자인 및 정책 검토만. [디자인 상세 검토](design/components.md) · [핵심 정책](dust-growth.md#player-choice-farewell).

## 2026-12-11 · 카드 경계·공통 컴포넌트 QA (검토, 미수정)

기준: 테스트 커밋 8b43458. 실제 연결된 PC 브라우저에서 도감 50종(발견 2/미발견 48), 상점 설치물 17개, 보관함 그룹/설치물 3개, 생활 수첩/루미 탐험·별자리·기록/설정 대표 카드의 CSS 계산값 확인. 공통 16px 반경 및 1px inset rgba(163,175,188,.05) 정상. 보관함 개별 행의 무테두리는 의도된 규칙.
- 실제 누락: 별 상세 좋아하는 설치물 그룹 .star-favorite-group(raised, 16px, border 0, shadow none). 코드상 독립 .star-link/.star-news-group도 공통 경계에 미등록. 그룹 내부 행에는 별도 외곽 금지. 나리 별 단서 #missionCollection 및 은하계 진행도 .mission-progress도 raised/16px, border 0, shadow none. 인접 related-themes/shelter-memory-card 정상. 루미 비교 카드 내부 observation-note는 별도 면+외곽이 있어 의도적인 작성자 노트 예외인지 검토.
- 공통 CSS/JS 재사용 있음: .button, .card-footer-action, .modal-card, uiIcon, storyRow, recordGroup, notificationRow, postcardCard, clueNote, blueprintCard, choiceFilters. 하지만 card-surfaces.css의 화면별 선택자 열거 및 star-detail.css 등 개별 스타일이 누락을 만들 수 있음. 권장: 독립 card/group/flat row 및 state/art 예외를 명시하는 공통 역할 클래스, 토큰 단일 소스, 기존 화면 점진 전환; 모든 테두리 강제 적용 금지. 기존 선택/완료/보상/미수집/엽서 원화 예외 유지. 계산 스타일 회귀와 360/390/430px·PC 한영 체크 추가 권장. 실제 모바일 실기기 및 모든 하위 상태는 미검증.

## 2026-12-11 · 배웅한 별 다시 초대 (확정 · 테스트 적용)

혜린님 2026-12-11 확정: 도감에서 배웅한 별의 상세 또는 추억의 다시 초대 행동을 선택하면 은하계 빈자리 조건에서 동일 UID·별명·성장 완료·기억으로 복귀한다. 비용·새 탄생·추가 엽서/보상 없음. 반복 배웅/초대는 동일 개체로 처리. 배웅 시점 이후 수입은 없으며 초대 시 생산 시계 재시작, 선물/부탁/반짝이 일일 제한 유지. 예전 기록에 남지 않은 과거 시계·세부 데이터는 복원할 수 없으며 보존된 이름/이야기와 UID 기반으로 이행한다. 빈 은하계도 저장 가능.

[테스트 커밋 8b43458](https://github.com/crazyjamy/dustgame/commit/8b43458c015cef9768f03a2b3845b60e415a4349) · Vercel success · 자동 158/158 통과(실패·건너뜀 0). 실제 테스트 URL 기존 저장에서 홈→모은 별(도감), 성장 완료 0/50·보유 2 표시 확인. 배웅된 개체가 없는 저장이라 실제 배웅/재초대 클릭 및 모바일 실기기·구버전 실제 저장 이행은 미검증(자동 시나리오 확인). 공개판 미변경. 신규 관측 엽서는 공통 한영 감사 문구 및 종별 루미 관측 문장으로 적용, 50종 개별 원고 감수 잔여. [성장](dust-growth.md#player-choice-farewell) · [화면](design/screens.md#player-choice-farewell-ui) · [QA](save-release.md#farewell-migration-qa).

## 2026-12-11 · 성장 완료와 배웅 선택 분리 (최종 기획 확정)

혜린님이 개선 정책의 최종 점검 및 위키 반영을 요청. 첫 배웅과 후계 별 자동 생성 → Lv.6/성장 5편/마지막 관측 확정으로 종류 완료, 기존 개체 유지, 이후 함께/보관/배웅 선택. 기존 최종 별도 배웅 선택 가능, 같은 종 추가 탄생 제한 유지, 도감/기록/엽서 종류당 한 번, 50종 완료와 동시 보유 분리. 공개/테스트 게임 미변경. 실제 기존 코드의 newUid 필수, 일반 0마리 restore 거부와 50종 완료 후 탄생 차단, 현재 보유 기반 초기 미션 조건 확인. 전 종 완료 후 빈 은하계 재활동 경로는 P0 미확정(명시적인 동일 개체 재초대 추천; 영구 배웅 대안 별도 검토)으로 기록. 기존 문서의 과거 배포 정책은 역사 기록으로 보존·새 기준 연결. [핵심](dust-growth.md#player-choice-farewell) · [자리](room-furniture.md#galaxy-capacity) · [화면](design/screens.md#player-choice-farewell-ui) · [경제](currency-adventure.md#farewell-economy) · [나리](nari-missions.md#farewell-missions) · [저장 QA](save-release.md#farewell-migration-qa) · [잔여](open-questions.md#farewell-open-review). 문서만 변경, 게임 테스트 미실행.

## 2026-12-11 · 배웅 뒤 이어받은 별의 구분 (테스트판)

- 첫 배웅 전 최종 별은 재배웅 불가·보관 가능, 이미 함께 지내던 일반 별은 계속 성장·개별 배웅 가능함을 한영 안내한다. 배웅 결과 제목은 ‘별빛이 이어졌어요’, 최종 별은 ‘빛을 이어받은 별’로 표기하고 정적인 점선 후광으로 구분한다. 별 상세·개체 선택·보관함·조합 기록의 안내를 일치시킨다. 기존 생성·배웅·저장·재화 규칙은 변경하지 않는다.
- 검토 중: 최종 별도 영구 배웅하도록 허용하는 방향은 별 50종 완성·자리·저장 검증에 영향을 주므로 별도 정책 승인 필요. 현재 보관함에서 쉬게 할 수 있다.
- 테스트 커밋 [54d44eb](https://github.com/crazyjamy/dustgame/commit/54d44eb3ba7c860e81c8e9bf97dda31262a1f31c), `npm test` 155/155 통과·실패/건너뜀 0. 로컬 Chromium 실행 파일 부재로 실화면 및 실제 재접속 검증 미완료. 공개판 미변경.

<a id="public-final-qa-20261211"></a>

## 2026-12-11 · 최종 QA 수정분 공개 배포

- 혜린님 명시 승인으로 [공개 커밋 1b7edad](https://github.com/crazyjamy/dustgame/commit/1b7edad182f7f91baade5034fcd9c17fc31683c3) 적용. 이전 공개 779a61b 및 테스트 27633f0 비교, 스타일 보완 이후 변경 6개 파일만 반영(게임 3개, 테스트 3개). 공개 기존 파일·배포 설정·테스트 접근 보호 유지. Pages [workflow](https://github.com/crazyjamy/dustgame/actions/runs/48702860415) success.
- 가구 신규 디자인 구분 및 제작/구매 저장 실패 복구, 선물 재고/필요 재료 안내, 표정 투명도 복원. 비용·보상·해금·저장 형식 변경 없음. 테스트 자동 154/154, 390×844 실제 브라우저 기록 4상태·선물·장식·재접속 검증 통과 후 공개.
- 실제 공개 브라우저 2560×1215 확인: 기존 저장 골드 10780·반짝이 317·솔라 성장 완료·별 6마리 및 설치물 유지, 선물 재고 암석 4개/나머지 0개, 선물 미선택 버튼 비활성. 루미 기록 탐험 6회·이전 5회·최근 30개 안내 유지, 직접 탐사 미노출. 공통 CSS 1,576 규칙 정상, 확인한 콘솔 오류 0. 보상·재료 소비 없음.
- 공개 실기기 FPS, 전체 32종 감정 시각 검증 및 공개 4상태 전수 실화면은 미검증(테스트 브라우저 4상태 성공). 공개 후 모니터링 대상.

## 2026-12-11 · 최종 통합 QA (테스트판)

- 테스트 27633f060eab6dbbe8385960646180bf516dc9ac, Vercel Ready 확인. f0d9705 기준 변경 17개 파일을 복원하고 모두 Git blob 해시 일치 확인. npm test 154/154, 실패·건너뜀 0.
- 승인된 Vercel 브라우저에서 비공개 배포 및 브랜치 연습 모드 실제 실행. 390×844 CSS viewport, 일반 저장과 분리된 DEV 탭 저장. 공통 CSS 467+530+450+129=1,576 규칙 로드 확인. 실제 iOS Safari/Android 실기기와는 구분.
- 루미 기록의 4상태 실제 화면 확인: 둘 다 없음(탐험 일지만), 귀환 보상만, 첫 보상 수령 후 새 이야기만, 새 이야기를 읽기 전 두 번째 랜덤 탐험 귀환으로 둘 다 표시. 보상→이야기→탐험 일지 순. 1화 열람 후 새 이야기 제거, 남은 보상 유지. 직접 탐사 미노출, 마차부자리 달력·관측 비교 카드 정상. 첫 귀환 60→65골드와 암석 1개, 별빛 0→1, 탐험 일지 1회.
- 가구: 보관함→보유 설치물→별빛 분광기 신규 결정 분광 프레임 제작. 감람석 9→6, 기본 복귀/신규 무료 재장착 후 재접속에도 6개 및 장착 상태 유지. Lv.2·골드 60·반짝이 6 유지. 기본/기존/신규 원화 차이 및 장식 Lv.1 잠금 확인.
- 선물: 헬리아 Lv.5, 빈 재고 버튼 비활성 및 획득 안내; 상점에서 암석 1개를 6골드 구매(60→54), 선택 시 남은 수량 0 및 작은 돌의자 필요 3개 안내. 선물 반응 대사·선호 발견·오늘 선물 완료, 모션 중 쓰다듬기 잠금 후 활성 복귀 및 표정 레이어 0개 확인. 재접속 이후 Lv.5·골드54·반짝이6·일일 제한·선호 발견 유지. 확인한 콘솔 오류 0건.
- 실제 화면 검증은 대표 개체/가구와 4상태이며 전체 별 및 가구는 기존 전수 엔진/정적 검사로 분리. 실기기 FPS/프레임 끊김, 32종 감정의 모든 시각 표현, OS 동작 감소 전환, 실제 구버전 보유 세이브 마이그레이션은 미검증(구버전 호환 시뮬레이션 및 자동 회귀 통과). 일반 저장·공개판·접근 설정 변경 없음. 이번 작업 게임 코드 수정 없음.

## 2026-12-11 · 32종 감정 모션 수명주기 QA (테스트판)

- [테스트 커밋 27633f0](https://github.com/crazyjamy/dustgame/commit/27633f060eab6dbbe8385960646180bf516dc9ac). 50종 × 감정 32종 × 성장 rank 3–6 = 6,400 조합의 보간 연속성·유한 좌표·끝 표정 복귀 검증. 25개 우선순위 조합의 중첩 거부/선점 및 이전 종료 콜백 무효 확인.
- 실제 렌더러 함수의 모의 DOM·WAAPI 테스트: 완료/선점/외부 거부/DOM 분리/감소 모션 중단 시 얼굴 레이어 제거, 원래 투명도·버튼 상태 복원. 기존 인라인 투명도가 초기화되던 문제 수정.
- 전체 자동화 154/154 통과. 발생 조건·시간·보상·저장 정책 변경 없음. 공개판 및 테스트 접근 설정 변경 없음.
- 실제 모바일 화면의 반달 눈·입 표현 가독성, FPS·프레임 드롭·장시간 성능, 실제 기기 입력 및 감소 모션 설정 전환은 미검증(브라우저 접근/실행 환경 제한). 자동화 결과를 실제 시각 QA로 간주하지 않는다.

## 2026-12-11 · 선물 50종 및 공유 재료 경제 집중 QA (테스트판)

[테스트 커밋 8982563](https://github.com/crazyjamy/dustgame/commit/8982563dfab9ae4ed2f8c76601655213fac872e1) · Vercel success. 공개판 779a61b 및 테스트 접근 정책 유지.

- 50종 × 재료 3종 × XP 0/2/4/8/10 × 재고 0/1/3/4 = 3,000 독립 조건. 실제 선물 엔진으로 해금/재고/선호/대사 연결/재료 1 차감/골드·반짝이·성장·조합 재료 불변, 같은 한국 날짜 중복 방지 및 자정 이후 가능, 저장 복원 검사.
- 3종 재료별 실제 구매 6개 + 지정 탐험 귀환 1개 − 선물 1개 − 신규 장식 3개 − 도안 가구 제작 3개 = 잔량 0. 탐험 중 선물 불가, 재제작·중복 차감 방지, 장식 기본 복귀/무료 재장착 및 재접속 소유권 정상.
- 빈 재고 안내 추가(탐험·작은 상점), 소비 전 필요한 설치물명과 남은 수량을 한영 표시. 재료 부족으로 제작 불가한 경우 추가 경고 중복 제거. 제작·구매·배치·강화 workshop 저장 실패 시 상태 복원 및 실패 알림; 실제 UI 핸들러 VM 모의 실패 검사에서 제작/성공 렌더 미발생. 비용·해금·재료 수급·일일 제한 변화 없음.
- 추가 테스트 3개, 전체 152/152 통과. 실제 모바일 클릭/저장 실패 재현/감정 모션 프레임은 미검증. 기존 7일 시뮬레이션은 가정 기반이며 실사용 데이터 아님.

## 2026-12-11 · 가구 꾸미기 23종 전수 QA (테스트판)

[테스트 커밋 c6c53ee](https://github.com/crazyjamy/dustgame/commit/c6c53ee541f4d903e248c0c3727acb7486fd3ca8) · Vercel success. 공개 779a61b 유지, 접근 보호 변경 없음.

- 23종의 기본/기존/신규 69외형을 실제 게임 SVG 원화 함수와 장식 레이어 함수로 Lv.2 80px, Lv.10 36px 각각 정적 렌더링(총 138개). 카드 배경 #1f242a, 원화 opacity .65 적용. 실제 브라우저의 non-scaling-stroke/배치/조명 및 터치 실화면과는 구분한다.
- 별빛 분광기(prism): 기존 장식과 신형의 유사한 사선 프레임 → 세 꼭짓점의 결정으로 차별화, 중앙 분광선 유지. 궤도 실험실(workbench): 신규 트레이가 기존 계기판을 가림 → 하단 트레이로 이동하여 화면 노출. 나머지 21종 보존. 신규 장식의 이름·재료·비용·효과·좌표계 52×52 유지.
- 23종 × Lv.1/2/10 × 재료 0/1/2/3/6 × 기존/신규 2종 = 690개 독립 상태 조합. 조건부 제작·재료 차감·실패 무변경 및 성공 시 재접속, 기본 복귀, 무료 재장착, 강화/배치/골드/반짝이 보존 검사. 추가 자동 테스트 2개, 전체 149/149 통과. 별모빌 제외.
- 실제 모바일 장식 선택/제작/재접속 클릭 플레이 및 홈 배치·별과의 조화/실기기 스트로크 검증은 미완료. 본 작업은 정적 원화 렌더 및 엔진 테스트이며 실제 모바일 화면이라고 표기하지 않는다.

## 2026-12-11 공개판 공통 스타일 2차 회귀 QA

- 공개판 779a61b, 실제 공개 URL의 1363×936 브라우저에서 모은 별 → 솔라 Lv.2 → 좋아하는 설치물 → 설치물 보기 → 보유 설치물 → 가구 상세 및 복귀 정상. 별 상세 아이콘 16~20px, 가구 목록 10개 아이콘 모두 16px 및 grid 정상. Lv.2 선물 버튼 미노출, Lv.1 장식 해금 안내 유지.
- 루미 → 기록: 보상/미열람 이야기 둘 다 없는 공개 저장에서 탐험 일지만 노출, 이전 탐험 1회 및 최근 30개 안내 유지. 직접 탐사 전용 기록 미노출. 탭 3열 grid, 공통 CSSOM 1,576개 정상.
- 루미 → 별자리: 12/11 마차부자리, 12/10 카시오페이아자리 전환, 오늘 버튼 활성/비활성 및 복귀 정상. 관측/이야기 진행도와 비교 하늘 카드 정상 표시.
- 공개 릴리스 코드로 관련 자동 회귀 19/19 통과(기록 4상태, 읽음 제거, 직접 탐사 비노출, 30개/5개 페이지, 스크롤, 모바일 팝업 CSS, 스타일 분할 등).
- 공개 실제 화면의 나머지 3가지 보상/미열람 조합 및 모바일 실기기 렌더링은 미검증. 로컬 Chromium 실행 파일 부재 및 클라우드 브라우저 모바일 크기 조절 미지원. 플레이 보상 소비, 성장, 설정 및 배포 변경 없음.

## 2026-12-11 공개판 공통 스타일 복구 완료

- 테스트 수정 커밋 `9d672b2`의 스타일 전달 변경만 공개판 `779a61b`에 반영. GitHub Pages workflow #107 성공.
- 원본 공통 CSS의 규칙 및 순서를 유지한 4개 파일로 분할. 회귀 테스트 147/147 통과.
- 공개 URL 실제 브라우저 1363×936에서 은하계 → 행성 고리 → 이야기 읽기 확인. CSSOM 규칙 467+530+450+129=1,576개 정상 로드. 이전 0개.
- 가구 이야기 목록: block/decimal 및 5,244px 높이 → grid/none 및 811.75px. 행 flex, 높이 70.375px. 잠금/책 아이콘 16×16px. 실제 캡처에서 모달 및 타임라인 정상.
- 기존 보상·성장·재료·저장 로직은 수정하지 않았으며 QA 중 보상 수령/업그레이드를 하지 않음. 비공개 테스트 설정도 변경하지 않음.
- CSS 전달 실패의 근본 원인은 확정하지 않음. 실기기 모바일 및 전체 화면 전수 QA는 별도 검증 대상.

## 2026-12-11 공개 안정화 QA · 스타일 누락
- 실제 공개 브라우저 1363×936에서 모은 별 → 솔라 Lv.2 → 좋아하는 설치물 → 설치물 보기 → 가구 상세 확인. 선물 미해금·Lv.2 장식 안내 정상. 가구 이야기 목록이 5,244px 높이, 첫 아이콘 약 90px로 표시되고 공통 galaxy-theme.css CSSOM 규칙 0개 관측. 직접 CSS 파일 열기는 브라우저 차단, 원인 확정 못함.
- 테스트 9d672b21d5d7ee09e033dbde1575b84b9d8d3b5c: 기존 227,212바이트 스타일을 4개(~70KB, 마지막 17KB)로 규칙 경계에서 분할해 같은 순서로 로드, 원본과 바이트 동일·색상/레이아웃 정책 불변. 생성 스크립트와 회귀 검사 추가. npm test 147/147, 실패/건너뜀 0. 공개 main 변경 없음, 실제 재렌더링 검증 대기.

<a id="public-launch-20261211"></a>

## 2026-12-11 공개 게임 출시
- 혜린님 공개 배포 승인(2026-12-11). 공개 main `611d00745be6b88cc4a7722b7f5bea74cdfcd1ae`, 테스트 d5cca0b. 신규 선물(50종), 장식 23종, 32종 감정 라이브 정책 및 이야기 연계, 직접 탐사 비노출/기존 재개 보존, 일반 탐험 상세 최근 30개/5개씩 더 보기. 기존 보상·저장 호환 자동 검증 146/146, 실패·건너뜀 0. 실제 모바일 시각·프레임 QA 미완료 상태에서 사용자 명시 승인으로 공개 전환. 테스트 사이트 인증 보호 변경 없음.
- 공개 main 기존 파일과 배포 설정을 보존하고 테스트와 다른 게임/테스트 파일 39개만 반영. 독립 모션 검증 HTML은 테스트 fixture로만 보존하여 Pages 미노출. 기존 직접 탐사 내부 이력/누적 퀘스트 보존.
- GitHub Actions Pages 106 성공 확인(커밋 611d007). 공개 주소 실제 브라우저 접속 성공: 이전 저장의 솔라 Lv.2·골드 275·반짝이 24 확인, 루미 → 탐험/별자리/기록 중 기록 이동 성공, 기존 누적 1회 및 최근 30개 문구 확인, 직접 탐사 미노출, 보상·새 이야기 없는 상태에서 빈 섹션 미노출. 재화 수령/소비는 실행하지 않음. 실제 모바일 실기기·선물/장식 UI·FPS 미검증.

## 2026-12-11 모바일 입력 충돌 보완
- 테스트 `d5cca0b1332344d16614eba4b59f1340f27adecf`: 스크롤 및 키보드 입력 시 자율 표정 중단, 최종 입력 이후 최소 12초 유예. 스크롤은 이야기/선물 모션을 끊지 않음. 기존 16초 전역 간격 유지. npm test 146/146, 실패/건너뜀 0.
- 로컬 Chromium 실행 파일 누락, 원격 브라우저는 Vercel 인증 origin 접근 권한 거절. 실제 모바일 화면/프레임 미검증; 접근 보호 및 공개 main 변경 없음. 저장/보상 정책 변경 없음.

## 2026-12-11 종합 플레이 회귀 QA (테스트판)
- 게임 `1d82e8c461ec6679a02d9dbb2acd3baa54e72112`: 신규 조합·성장·이야기·탐험 귀환·선물·재접속, 기존 장식 소유/재장착, 1·2·4·5·6·10개체 각 120회 감정 순환 테스트 추가. 전체 144개 통과.
- 공통 순번 → UID별 일상/교감 순번, 연속 동일 표정 방지, 성공한 모션만 순번 변경. 기존 12초 보호/16초 간격, 충돌 우선순위 유지.
- 전체 50종의 250개 성장 이야기 본문과 감정 매핑 재점검, 부정확한 감정 조정. 신규 저장 필드 없음.
- 공개 main과 비공개 접근 정책 변경 없음. 로그인 보호된 실제 모바일 장치의 시각적 모션/프레임 QA는 미확인.

<a id="dec11-story-emotions"></a>

## 2026-12-11 · 성장 이야기와 감정 연결 (테스트)

고양이 개발자 제니. [테스트 f0d9705](https://github.com/crazyjamy/dustgame/commit/f0d9705c37b606c2b623382c7e7e343719136cc5), 공개 main 변경 없음, 테스트 비공개 유지. 50종×5 성장편의 기존 제목 및 대표 본문을 참고해 장면별 감정 메타데이터 250개 연결; 50종×4 후일담 공통 상황 매핑 200개. 최초 읽기와 Lv.3 이상에서만 이야기 모션, 재열람/낮은 성장 단계는 정적. 배웅 선택 화면은 그대로, 성공 저장 후 고마움 표현. 홈의 친구 낮잠/놀이 및 선호 설치물 상황을 기존 자율 감정에 교대로 연결. 기존 성장, 저장, 보상 변경 없음. 141개 자동 테스트 통과(450개 매핑, 재열람 제외 및 진입 경로 소스 검사). 실제 브라우저/모바일 시각 검증, 전체 250편 본문별 감정의 서사 적합성 최종 감수는 남음.

<a id="dec11-p1-qa"></a>

## 2026-12-11 · P1 선물 경제·캐릭터·모바일 코드 QA

고양이 개발자 제니. 테스트 [8627aef](https://github.com/crazyjamy/dustgame/commit/8627aef4b74dc93971d0ca789977bfc7cd5ed6cd), 공개 main 유지. 테스트는 일반 사용자에게 비공개로 유지(혜린님 확정). 실제 탐험/귀환/선물/설치물 제작/저장 복원 함수로 7일 시뮬레이션. 기존 경제 수치 변경 없음. 50종 한영 고유 대사 쌍과 일반/선호 반응 차이 검증(5종 고유 및 공통 성격 모션, 50종 모두 개별 모션은 아님). 선물 기억 5개 문구 영문화, 좁은 화면의 재료명/장식명 줄바꿈, 44px 터치 목표, 비활성 표시 보완. 전체 자동 검사 138개 통과. 실제 모바일 렌더링/시각적 개성 및 실기기 FPS 검증은 별도 승인 세션 필요.

<a id="dec11-p0-qa"></a>

## 2026-12-11 · P0 생활 감정 및 저장 QA

고양이 개발자 제니. 테스트 [48abda9](https://github.com/crazyjamy/dustgame/commit/48abda99b47f9045a0da1643049c21b8b0de40db), 공개 main 유지. 화면 밖 별 제외, 기존 쓰다듬기 모션 우선, 귀환 표현은 실제 재생 시작 뒤에만 대기 제거, 기존 눈 깜빡임/캐릭터 표정과 보간 겹침 보완, 애니메이션 오류 시 상태 복원, 기존 장식 경로 저장 실패 롤백. 134개 테스트 통과; 50종×Lv.3~6×32 감정 6,400조합 수치 보간, 기존 저장/재료 부족 검증. Vercel Preview 주소는 보호 설정 변경 후에도 로그인으로 리디렉션되어 브라우저 재접속·실제 모바일 FPS 및 시각 QA 미완료. 공개 승인과 별개.

<a id="dec11-life-test"></a>

## 2026-12-11 · 생활 감정 → 선물 → 장식 테스트 적용

작성: 고양이 개발자 제니. 근거: 혜린님의 스레드 테스트 승인. 공개 main 변경 없음. 테스트 브랜치 [c181f61](https://github.com/crazyjamy/dustgame/commit/c181f617e00f34a5210691ddf296bb0d620a4c94), 테스트 사이트 (주소 비공개).

- [감정 조건](dust-growth.md#live-emotion-policy)과 [모션 충돌](design/motion.md#live-motion-policy) 확정(테스트 범위), 이어서 [선물](currency-adventure.md#gift-live-test), [장식](room-furniture.md#variant-live-test) 구현. 통합 번들 배포이며 개별 순차 공개는 아님.
- 자동 회귀 검사 133개 통과: 50종 선호/대사, 23종 장식 소유 및 무료 교체, 저장 검증 포함. 기본 영문 대사 100개 연결. 실기기 표정/스크롤/FPS 및 실제 브라우저 플레이 검증은 미완료. 배포 결과는 커밋 상태에서 확인.
- 기존 저장과 재화/성장 유지, 새로운 생활 감정 자체는 저장하지 않음. 이야기 전용 강한 감정의 세부 트리거는 후속 기획.

관련 문서: [목차](index.md), [확인이 필요한 사항](open-questions.md)
