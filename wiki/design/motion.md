---
분류: 디자인 기초
순서: 5
메뉴: 모션과 접근성
---

# 모션과 접근성

## 2026-12-11 · 32종 감정 모션 수명주기 QA (테스트판)

- [테스트 커밋 27633f0](https://github.com/crazyjamy/dustgame/commit/27633f060eab6dbbe8385960646180bf516dc9ac). 50종 × 감정 32종 × 성장 rank 3–6 = 6,400 조합의 보간 연속성·유한 좌표·끝 표정 복귀 검증. 25개 우선순위 조합의 중첩 거부/선점 및 이전 종료 콜백 무효 확인.
- 실제 렌더러 함수의 모의 DOM·WAAPI 테스트: 완료/선점/외부 거부/DOM 분리/감소 모션 중단 시 얼굴 레이어 제거, 원래 투명도·버튼 상태 복원. 기존 인라인 투명도가 초기화되던 문제 수정.
- 전체 자동화 154/154 통과. 발생 조건·시간·보상·저장 정책 변경 없음. 공개판 및 테스트 접근 설정 변경 없음.
- 실제 모바일 화면의 반달 눈·입 표현 가독성, FPS·프레임 드롭·장시간 성능, 실제 기기 입력 및 감소 모션 설정 전환은 미검증(브라우저 접근/실행 환경 제한). 자동화 결과를 실제 시각 QA로 간주하지 않는다.

## 2026-12-11 공개 반영
- 눈/입 보간 및 감정 순환, 선물/이야기/귀환 우선순위, 입력·스크롤 보호 정책을 공개 611d007에 적용. 모바일 시각 및 실기기 FPS는 미검증.

## 2026-12-11 입력 우선 보완 (테스트 확정)
- 포인터/키보드는 기존 선물 이외의 모션 중단 정책을 적용. 스크롤(모달/기록 내부 포함)은 자율 감정만 중단하고 이야기/선물 등 명시 반응 유지. 최종 입력부터 최소 12초 대기, 기존 16초 재생 간격을 단축하지 않음. 이벤트는 수동 스크롤을 차단하지 않는다.
- 146개 자동 테스트 통과. 실제 모바일 렌더링 및 FPS는 인증 세션에서 추가 검증.

## 2026-12-11 감정 반복 검증 및 개선 (확정)
- 전체 공통 순번의 나머지 연산으로 개체별 반복이 고정될 수 있어 개체 UID별 일상/교감 커서를 사용한다. 교감 조건이 있으면 일상과 교대로 선택하고, 직전 감정과 동일하면 다음 후보 선택. 모션 시작 성공 시만 커서를 진행하며 삭제된 개체의 커서는 정리한다. 저장하지 않는 일시 상태.
- 12초 입력 후 보호 및 16초 전역 간격과 귀환/선물/이야기 우선순위 유지. 개체 1·2·4·5·6·10개 환경 각각 120회 시뮬레이션에서 전체 순환 및 연속 동일 얼굴 방지 확인. 실제 기기의 프레임/시각 피로도는 별도 검증 필요.

<a id="story-emotion-motion"></a>

## 2026-12-11 · 이야기 감정 모션

기존 우선순위 story(3)를 사용. 성장/공유 기록/후일담의 첫 열람, 확정 배웅 직후 초상의 기존 보간 모션 1450ms 사용. 포인터·화면 전환·숨김 시 중단. 동작 감소/효과 끄기 시 1100ms 정적 표현. 새 감정은 별의 표정과 몸짓에만 적용하며 본문 문장/재화/읽음 전환에 영향을 주지 않는다. 기존 이야기 읽기·배웅 정책 변경 없음. 실제 모바일 렌더링과 텍스트 애니메이션 동시성은 미검증.

## 2026-12-11 · 생활 모션 P0 QA 보완

화면 가시 영역과 기존 쓰다듬기 상태를 먼저 확인하고 귀환 대기 상태는 모션 실제 시작시에만 삭제한다. 보간 중 기존 눈 깜빡임 비활성화, 좋아하는 설치물의 특수 표정과 중립 얼굴 교차 표현 보완. 애니메이션 초기화 오류 시 정리 및 입력 상태 복원. 자동 수치 검증 Lv.6 포함 6,400조합. 실기기 시각 판단·FPS 미확인. 일반 선물 1100ms, 선호 선물 및 생활 감정 1450ms, 동작 줄이기 정적 1100ms (코드 기준 정정). [QA 기록](../log.md#dec11-p0-qa).

<a id="live-motion-policy"></a>

## 2026-12-11 · 생활 모션 충돌 정책 (테스트 적용 확정)

우선순위: 선물(5) > 쓰다듬기(4) > 이야기(3) > 귀환/발견(2) > 자율 감정(1). 같거나 낮은 요청은 중복 재생하지 않는다. 한 번에 하나의 생활 모션, 높은 우선순위는 현재 생활 모션을 취소하고 중립 상태부터 재생한다. 기존 쓰다듬기와 기존 이야기 팝업이 자율 재생을 중단하며, 이야기별 신규 표정 연결은 아직 없음. 입력(포인터/키보드), 탭/화면 이동, 화면 비활성화, 팝업, 드래그/배치 시 자율 모션 중단. 귀환은 보상 안내에 양보한다.

표정은 프레임별 이미지 교체가 아닌 연속 보간 및 얼굴/몸 분리; 생활 반응 기본 1100ms, 선호 선물 1450ms. 움직임 감소 설정은 1100ms 정적 표정만 유지, 시각 효과 꺼짐이면 자율 재생 금지. 모션 겹침 방지를 위해 재생 중 해당 별의 기본 CSS 루프도 억제한다. 실기기 FPS/눈 감김/반달 눈/입 보간의 시각적 합격 여부는 별도 QA로 남긴다.

<a id="star-emotion-motion"></a>

## 2026-12-10 · 별 감정 모션 기준 (독립 테스트판)

| 항목 | 구현 기준 |
|---|---|
| 일반 선물 | 1100ms, 인지 0–150 / 변화 150–400 / 유지 400–800 / 복귀 800–1100ms |
| 선호 선물 및 독립 감정 | 1450ms, 인지 0–180 / 변화 180–550 / 유지 550–1050 / 복귀 1050–1450ms |
| 동작 줄이기 | 0ms, 정적 표정과 텍스트; 저장/보상과 애니메이션 분리 |
| 얼굴 | 동일 SVG 노드의 곡선 좌표 smoothstep 보간, 광택·볼·눈썹·눈물 연속 보간; 원래 얼굴과의 접점 45ms |
| 몸 | 동일 transform 목록, 구간별 cubic-bezier(.42,0,.58,1); 실제 애니메이션 currentTime으로 얼굴 동기화 |
| 입력·복귀 | 재생 중 중복 방지, 별/레벨/감정 변경 시 취소 및 복귀, 재생 중 감소 설정 변경 시 정적 표시 |

성격 5종: 관찰자 작고 차분한 반응, 꿈꾸미 낮은 진폭, 수줍은 다정함 시선 이동/작은 몸짓, 장난꾸러기 큰 진폭, 수집가 관찰/눈빛. 기존 선물의 5종 고유 몸짓(knead/roll/peek/sway/rest) 유지. 독립 감정은 감정별 동작과 성격별 진폭으로 구분한다. 졸림·피곤함·외로움은 droop, 하품은 stretch, 화남·짜증은 grumble, 두려움·싫음은 recoil, 집중은 lean, 혼란·의심은 look 등. 장시간 반복·일상 트리거는 아직 미구현.

검증: 50×3×32 조합에서 16ms 간격 숫자 연속성, 유한 좌표와 보조 표현, 1450ms 복귀, 기존 1100/1450ms 회귀, 전체 테스트 129/129. Vercel 배포 success. 실제 iPhone Safari 및 Android 프레임 시간·육안 재생, 작은 초상 판독성, Lv.6와 여러 별 동시 모션은 별도 확인. [원화 시트](art-icons.md#emotion-library-32) · [독립 화면](screens.md#gift-motion-preview) · [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/91d600a0a229c909700c2c4698b6035d225056ec).

모션 토큰의 시간·곡선, 컴포넌트와 행동별 모션, 개별 연출, 동작 줄이기.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-09
- 출처: 각 항목의 근거 링크. 2026-12-02에 기존 단일 문서 [디자인 가이드](https://github.com/crazyjamy/lmmwiki/blob/2a1820a/wiki/design-guide.md)에서 내용을 바꾸지 않고 주제별로 옮겼습니다.


<a id="final-letter-motion"></a>

## 마지막 관측 엽서의 빛과 뒤집기

2026-12-06 · 고양이 개발자 제니. 마지막 관측 엽서 앞뒷면의 배경 그라데이션 중심이 손가락이나 마우스 위치를 따른다. 움직이는 빛의 최대 농도는 양면 모두 **5%**다. 글자와 우표, 종이의 위치와 크기는 고정한다.

- ‘뒷면 보기’와 ‘앞면 보기’ 버튼 또는 좌우 스와이프로 한 장을 뒤집는다. 세로 제스처는 본문 스크롤에 사용한다.
- 양면은 같은 공간을 사용한다. 문장 길이가 다른 엽서도 뒤집는 동안 조작 버튼이 밀리지 않는다. 기기나 게임 설정에서 동작 줄이기를 선택하면 양면을 즉시 전환한다.
- 배웅 뒤에는 이전 별의 마지막 모습과 눈을 뜬 우주먼지를 두 컷으로 보여 준다. 엽서를 뒤집거나 이야기를 다시 읽을 때는 보상이나 별을 추가하지 않는다.

[별의 생애 정책](../dust-growth.md#final-observation) · [양면 엽서 구현](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/web/final-postcards.mjs) · [5% 반응과 모션 설정](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/web/galaxy-theme.css)

## 모션과 접근성

<a id="popup-cue-shimmer"></a>

### 은하계 팝업의 단서와 장식 재료 · 2026-12-04 공개 기준

안내 문구는 열자마자 모두 읽을 수 있다. 솔라 등 별의 ‘다음 단서’는 한 문장씩 강조한다. 가구에 ‘다음 레벨’과 ‘장식 재료’가 함께 보이면 위쪽 안내를 마친 뒤 아래 안내를 강조한다.

- 글자는 제자리에 두고 회청색 본문(`#AFBDCE`) 위로 은청색 빛(중심 `#EFF6FF`, 양옆 `#D3E3F3`)이 부드럽게 지나간다.
- 안내 한 문장마다 300ms 쉬고 표시 한 줄당 3200ms 동안 재생한다. 은하계에서 별이나 가구 팝업을 열 때마다 한 차례 재생한다. 열린 채로 두면 마지막 문장에서 멈추고, 같은 팝업 안에서 정보가 갱신될 때는 새 문구만 강조한다.
- 시스템의 동작 줄이기나 강제 색상이 켜져 있거나 게임에서 시각 효과를 끄면 본문만 표시한다.

공개 빌드 **1.13.81-e2b9e94e**. [공개 게임 소스](https://github.com/crazyjamy/dustgame/commit/e2b9e94ed5223eaa4fcbffccb8fb641db236345a) · [테스트와 검증 기록](../sources.md#popup-cue-shimmer-test)

<a id="motion-tokens"></a>

### 모션 토큰 선택 기준

버튼을 눌렀을 때는 즉시 반응하고, 화면에 들어오는 요소는 도착 지점에서 부드럽게 멈춘다. **시간**은 동작이 얼마나 오래 보이는지, **이징**은 그 시간 동안 속도가 어떻게 바뀌는지를 정한다. 게임의 공통 선언 파일은 `motion-tokens.css`다. 기존 동작은 아래 역할 토큰을 재사용하고, 새 동작은 Material 3 기본 단계에서 시간과 곡선을 고른다. [공개 게임 토큰 CSS](https://github.com/crazyjamy/dustgame/blob/79f2187726a9535e7e342be21d86196a562ffa04/web/motion-tokens.css) · [Material 3 모션 명세](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs)

<a id="popup-section-motion"></a>

### 팝업과 섹션의 등장 · 2026-12-04 공개 기준

테스트판 355를 기준으로 공개 빌드 **1.13.81-6281d083**에 적용했다. [공개 소스](https://github.com/crazyjamy/dustgame/commit/6281d083dbc89a3e6cc03047a27d0c2de756ae22)

| 상황 | 팝업 | 본문 |
| --- | --- | --- |
| 닫힌 팝업 열기 | 최종 레이아웃을 잡은 뒤 중앙에서 88% → 100%로 350ms 확대 | 첫 섹션은 150ms 뒤에 시작. 각 섹션은 이동 없이 200ms 동안 선명해진다. 시작 간격은 65ms, 추가 지연은 최대 200ms다. |
| 열린 팝업의 탭 전환 | 크기 고정 | 첫 섹션은 즉시 시작. 40ms 간격으로 2px 아래에서 제자리로 올라오며 200ms 동안 나타난다. 추가 지연은 최대 150ms다. |
| 시스템·게임 움직임 줄이기 또는 시각 효과 끄기 | 즉시 표시 | 순차 등장 생략 |

나리, 루미, 설정, 생활 수첩 등 공통 모달과 별·가구의 빠른 팝업에 적용한다. 이미 재생 중인 이야기·일러스트의 고유 효과는 이어서 재생한다. 팝업을 닫고 다시 열면 확대를 다시 재생한다.

#### 메인 화면과 필터의 기본값

| 역할 토큰 | 기본값 | 적용 기준 |
| --- | --- | --- |
| `--motion-section-enter` | 150ms · `standard-decelerate` | 공통 `--motion-content-enter`를 참조한다. 한 섹션이 제자리에 도착하며 감속한다. |
| `--motion-section-stagger` | 50ms · `duration-short1` | 읽는 순서에서 한 칸 뒤인 섹션의 시작을 늦춘다. |
| `--motion-section-max-delay` | 150ms · `duration-short3` | 섹션 수가 늘어도 마지막 시작 시각에 상한을 둔다. |
| `--motion-section-start-opacity` | 0.4 | 40% 불투명도에서 시작해 100%가 된다. |
| `--motion-section-offset-y` | 3px | 최종 위치보다 3px 아래에서 시작해 제자리로 올라온다. |

| 섹션 순서 | 시작 | 종료 |
| --- | ---: | ---: |
| 첫 번째 | 0ms | 150ms |
| 두 번째 | 50ms | 200ms |
| 세 번째 | 100ms | 250ms |
| 네 번째 이후 | 150ms | 300ms |

**적용 방법.** 공통 진입 함수 `enterSections(container)`에 새로 열린 본문을 전달한다. 단일 레이아웃 래퍼 안에서는 실제 콘텐츠 묶음을 찾아 화면에 보이는 순서로 번호를 붙인다. 숨은 탭과 내비게이션은 순서에서 제외하며, 이미 실행 중인 일러스트나 이야기 애니메이션은 이어서 재생한다. 사용자는 등장 중에도 버튼을 누를 수 있다. 시스템·게임의 동작 줄이기 또는 게임의 시각 효과 끄기를 사용하면 본문을 즉시 표시한다.

**메인 화면과 필터.** 은하계·도감·보관함·상점으로 이동하면 새 화면의 콘텐츠 묶음에 같은 시간표를 적용한다. 은하계는 별과 설치물의 배치를 한 장면으로 표시한다. 같은 화면에서 탭을 바꾸면 해당 탭 본문에, 도감·상점·엽서의 필터를 바꾸면 결과 영역에 적용한다. 현재 탭을 다시 선택하거나 재화·진행 수치가 갱신될 때는 순차 등장을 다시 시작하지 않는다. [메인 화면 적용 근거](../sources.md#main-section-motion-source)

**조정 방법.** 시작 지연은 `min(순번 × 간격, 최대 지연)`이며 첫 순번은 0이다. 섹션 사이의 박자는 `section-stagger`로, 긴 목록의 마지막 섹션이 얼마나 일찍 보여야 하는지는 `section-max-delay`로 조정한다. 기본값에서는 네 번째 이후가 함께 출발하며 전체 등장은 최대 300ms에 끝난다. [테스트판 구현과 검증 범위](../sources.md#popup-section-motion-source)

<a id="interaction-motion"></a>

#### 컴포넌트와 행동별 모션 · 2026-12-02 공개판

컴포넌트와 상태 변화를 먼저 고른다. 아래 이름에는 공통 접두어 `--motion-`가 붙는다. 예를 들어 `button-press`는 CSS에서 `var(--motion-button-press)`로 참조한다. 시간과 이징을 함께 쓰는 UI 동작은 두 값을 하나의 토큰으로 묶고, 읽기·연속 동작·JavaScript 타이머는 기존 전용 시간 토큰을 공유한다. 분류 참고 자료는 [Atlassian Applying motion](https://atlassian.design/foundations/motion/applying-motion)이다.

| 컴포넌트 | 사용자 행동 또는 상태 | 토큰 이름 | 표현 |
| --- | --- | --- | --- |
| 공통 버튼·아이콘 버튼 | 마우스 올림 / 누름 / 뗌 | `button-hover` / `button-press` / `button-release`, `button-state` | 100 / 80 / 160ms. 표면 색 상태는 180ms. 키보드 포커스 표시는 즉시 적용 |
| 버튼 반사·조작 아이콘 | 반사광과 아이콘 제스처 | `command-reflection`, `icon-gesture`, `icon-stagger`, `settings-icon` | 재사용되는 버튼과 아이콘의 개별 동작 |
| 별 초상·은하계 별 | 마우스 올림 / 누름 / 선택 | `star-hover` / `star-press` / `star-select`, `star-label` | 초상만 확대·축소. 선택 후 이름과 후광 표시 |
| 별 돌보기 | 쓰다듬기 / 손 떼기 / 두 번째 손길 | `rub-squish`, `pet-hint`, `pet-peek`, `pet-curl`, `pet-hop`, `europa-lean`, `pet-roll`, `pet-rock-reply` 등 | 별 성격과 반응 단계에 따라 기존 동작 선택 |
| 배치·합치기·파견 | 길게 누름 / 집어 들기 / 대상에 올리기 / 합치기 | `hold-intent`, `drag-pickup`, `drop-target`, `merge-feedback`, `merge-arrive` | 포인터로 위치를 바꾸는 동안에는 좌표를 즉시 갱신 |
| 하단 메뉴 | 누름 / 다른 메뉴 선택 | `nav-icon-press`, `nav-selection`, `nav-drop-in` | 아이콘 눌림과 선택 표시 이동 |
| 도감·상점·보관함·나리·탐험 수첩 | 다른 탭 선택 | `tab-select` | 150ms. 이전·다음 방향에 따라 밑줄 표시. 엽서 종류 선택기는 면의 밝기로 표현 |
| 도감·상점 필터 | 다른 조건 선택 | `filter-select` | 선택한 필터에 150ms 피드백 |
| 설정 스위치 | 켜기 / 끄기 | `switch-toggle` | 150ms. 손잡이 위치와 트랙 색 전환 |
| 선택 필드 | 선택 목록 열기 / 닫기 | `field-open` / `field-close` | 150 / 100ms. 브라우저가 제공하는 선택 창은 해당 플랫폼의 동작 사용 |
| 접이식 항목 | 펼치기 / 접기 | `disclosure-toggle` / `disclosure-close` | 150 / 100ms. 콘텐츠 종료 전환은 지원 브라우저에 적용 |
| 설정·수첩·이야기 모달 | 열기 / 닫기 | `modal-enter` / `modal-exit` | 250 / 100ms. 같은 모달 내부의 내용 교체 시 진입 효과 생략 |
| 모달 뒤 배경 | 나타남 / 사라짐 | `blanket-enter` / `blanket-exit` | 200 / 100ms. 닫기 후 원래 조작으로 포커스 복귀 |
| 은하계 별·설치물 요약 팝업 | 선택 / 해제 | `popup-enter` / `popup-exit` | 150 / 100ms. 다른 항목으로 바로 이동하면 새 선택 우선 |
| 툴팁 | 안내 표시 / 숨김 | `tooltip-enter` / `tooltip-exit` | 100 / 50ms. 표시·숨김 전환을 지원하는 브라우저에서 적용 |
| 토스트·완료 체크 | 표시 / 닫기 / 완료 | `toast-enter` / `toast-exit` / `check-complete` | 180 / 100 / 550ms. 알림 읽기 시간은 별도로 관리 |
| 골드·반짝이 | 획득 / 지갑 도착 | `currency-gain-fade`, `currency-flight` | 수량 1.35초, 이동 660ms |
| 모험·별자리 엽서 | 엽서 열기 / 기울이기 / 광택 | `postcard-reveal`, `postcard-tilt`, `postcard-highlight` | 엽서 표면이 포인터의 위치와 터치에 반응한다. |
| 이야기·성장·탐험 | 처음 읽기 / 진행 / 도착 | `story-shimmer`, `growth-progress`, `trip-progress`, `trip-arrival`, `trip-homecoming` | 문장·진행 표시·귀환에 맞는 기존 속도 사용 |
| 별 돌보기 | 손을 뗀 후 두 번째 터치 초대 / 답례 / 은하계에서 기뻐하는 표정 | `pet-invite-window` / `pet-reply-display` / `star-happy-display` | 초대를 2.6초간 표시하고, 응답 후 표정은 850ms, 은하계 기쁨 표시는 1.8초 유지 |
| 엽서·안내 | 엽서에서 손 떼기 / 툴팁에 포인터 진입·이탈 / 토스트 읽기 | `postcard-touch-linger`, `tooltip-hover-wait` / `tooltip-leave-grace`, `toast-read-time` | 각각 180ms, 350 / 150ms, 2.5초. 토스트 위에 포인터나 키보드 포커스가 있으면 읽기 시간 일시 정지 |
| 배치 모드·별 숨기기·별자리 달력·나리 부탁 | 선택·해제 / 날짜 교체 / 목록 펼치기·접기 | `choice-change` | 상태가 바뀐 조작에 150ms. 화면을 다시 그린 경우 새로 표시한 버튼에 적용 |
| 링크·기록 불러오기·설치물 | 누름 / 뗌 | `button-press` / `button-release` | 공통 눌림을 재사용. 설치물은 돌보기 모드에서 눌림을 표시 |
| 직접 탐사 | 걷기 / 목적지 표시 / 화물 상자 밀기 / 재료 수집 | `desk-walk-cycle`, `desk-target-pulse`, `desk-push-pose`, `desk-crate-settle`, `desk-collect-burst`, `desk-walk-trail` | 지도 캔버스에서 토큰을 읽어 발걸음·파동·상자·입자를 그린다. 움직임 줄이기에서는 위치와 발견 상태를 즉시 읽을 수 있다 |
| 당겨서 새로고침·위치 안내 | 당기기 안내 표시 / 재료 조합 또는 별 위치로 스크롤 | `refresh-hint` / `scroll-to-target` | 안내를 처음 표시할 때만 100ms. 움직임 줄이기 또는 장식 효과 끄기에서 스크롤은 즉시 이동 |
| 직접 입력 | 음량 조절 / 별명·날짜 입력 / 끌기 | `input-direct` | 0ms. 값과 좌표는 입력 이벤트에서 바로 갱신 |

동작 줄이기에서는 선택·내용·포커스를 즉시 반영한다. 비활성 조작에 눌림을 적용하지 않는다. 탐험 소요 시간, 보상 지급, 저장과 같은 게임 진행 조건은 시각 효과의 종료를 기다리지 않는다.

#### 2026-12-02 공개 게임 적용 범위

같은 날 테스트판에서 검증한 행동별 모션을 GitHub Pages에 배포했다. 공개판의 엽서 잔광은 `web/postcard-foil.mjs`에서 `postcard-touch-linger`를 읽는다. 직접 탐사 연출은 `web/desk-scene.mjs`, 설정·상점·배치 모드는 게임 화면에서 같은 토큰을 사용한다. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/b58053744e06e706d7610ac1a77bb2b42d31f7fe)

쓰다듬기 반응, 캐릭터의 반복 동작, 골드 획득, 은하 배경, 완료 체크의 시간과 이징은 `motion-tokens.css`에서 관리한다. 골드와 반짝이가 지갑으로 날아가는 시간과 하단 메뉴 물방울의 표시 시간도 JavaScript에서 같은 CSS 토큰을 읽는다. 한 동작이 두 단계로 이어지면 앞 단계의 시간 토큰을 다음 단계의 지연에도 사용한다. 탐험 소요 시간과 보상 조건은 게임 진행 규칙을 따른다.

#### 새 전환의 시간과 곡선

시간 이름은 `--motion-duration-` 뒤에 단계와 번호를 붙인다. 예를 들어 `--motion-duration-medium2`는 300ms다. 아래 사용 예는 게임의 새 컴포넌트를 위한 선택 기준이다.

| 단계 | 1 | 2 | 3 | 4 | 고르는 때 |
| --- | ---: | ---: | ---: | ---: | --- |
| `short` | 50ms | 100ms | 150ms | 200ms | 작은 아이콘이나 컨트롤의 상태 변화 |
| `medium` | 250ms | 300ms | 350ms | 400ms | 선택 표시 이동, 패널 진입 |
| `long` | 450ms | 500ms | 550ms | 600ms | 완료 체크처럼 한 번 읽을 수 있어야 하는 동작 |
| `extra-long` | 700ms | 800ms | 900ms | 1000ms | 장면에서 시선을 옮기는 큰 이동 |

곡선 이름 앞에는 `--motion-easing-`을 붙인다. 예를 들어 새 패널이 들어올 때의 출발점은 `medium1`(250ms)과 `emphasized-decelerate`, 닫힐 때는 `short3`(150ms)과 `emphasized-accelerate`다.

| 움직임 | 곡선 | CSS 값 |
| --- | --- | --- |
| 화면 안에서 위치나 크기 변경 | `standard` | `cubic-bezier(.2, 0, 0, 1)` |
| 짧은 등장 / 퇴장 | `standard-decelerate` / `standard-accelerate` | `cubic-bezier(0, 0, 0, 1)` / `cubic-bezier(.3, 0, 1, 1)` |
| 큰 이동이나 크기 변화 | `emphasized` | Material Web의 단일 곡선 근사값으로 `standard`와 같은 값 사용 |
| 강조된 등장 / 퇴장 | `emphasized-decelerate` / `emphasized-accelerate` | `cubic-bezier(.05, .7, .1, 1)` / `cubic-bezier(.3, 0, .8, .15)` |
| 일정한 속도로 빛이 지나감 | `linear` | `linear` |

#### 게임에서 이미 쓰는 동작

| 상황 | 시간 토큰 | 곡선과 사용법 |
| --- | --- | --- |
| 버튼을 누르고 놓기 | `--motion-press` 80ms / `--motion-settle` 160ms | 크기는 `--motion-easing-settle`(ease-out)로 복귀 |
| 표면 색과 토스트 | `--motion-state` 180ms | `--motion-easing-state`(ease)로 색 또는 불투명도 전환 |
| 하단 메뉴 선택 표시 | `--motion-nav-selection` 340ms | `--motion-easing-nav-selection`으로 선택한 메뉴까지 이동 |
| 조작 아이콘 | `--motion-icon-gesture` 420ms | `--motion-easing-gesture`(ease-in-out)로 한 번 재생. 도감 타일은 `--motion-icon-stagger` 40ms씩 두 번까지 늦게 시작하고, 마지막 타일 뒤 `--motion-icon-rest` 70ms 후 다시 재생 가능 |
| 주요 버튼의 반사 | `--motion-command-reflection` 480ms | `--motion-easing-settle`로 한 번 통과 |
| 모험·별자리 엽서의 광택 | `--motion-postcard-reveal` 1250ms | 열 때 `--motion-easing-gesture`로 한 번. 마우스 이동이나 터치에는 기울임 `--motion-settle`, 광택 농도 `--motion-state`를 쓰고 둘 다 `--motion-easing-settle`로 복귀 |
| 별·가구 팝업의 안내 | `--motion-cue-shimmer` 표시 줄당 3200ms | 문장마다 300ms 쉬고 `--motion-easing-linear`로 한 문장씩 강조 |
| 처음 읽는 이야기의 빛 | `--motion-story-shimmer` 표시 줄당 2000ms | `--motion-easing-linear`로 문장을 차례로 비춤 |

**적용과 변경.** 화면 CSS는 `transition: transform var(--motion-settle) var(--motion-easing-settle)`처럼 값을 참조한다. 같은 동작이 여러 화면에 생기면 공통 역할 이름을 재사용한다. 시간을 바꿀 때는 선언 파일을 먼저 고치고, 이 표와 해당 컴포넌트의 설명을 함께 갱신한다. 탐험 소요 시간, 알림을 읽는 시간, 별의 배경 궤도는 각 기능의 기준을 따른다.

**입력과 동작 줄이기.** 마우스·터치·키보드는 같은 동작 토큰을 사용한다. 첫 탭에 행동을 처리하고, 손을 떼거나 스크롤로 터치가 취소되면 엽서를 원위치로 돌린다. 시스템 또는 게임에서 동작을 줄이면 아이콘은 정지하고 엽서는 고정된 광택을 보여준다. 게임에서 화면 효과까지 끄면 엽서 하단의 별 고유색 줄만 남는다. 설정을 바꾼 상태에서도 포커스, 선택 표시와 본문을 확인할 수 있어야 한다.

2026-12-01 공개 웹 게임 빌드 **1.13.81-79f21877**에 적용했다. [실게임 검증 기록](../sources.md#motion-tokens) · [Material Web 토큰 원본](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)

### 개별 연출과 접근성

| 모션 | 시간과 상태 |
| --- | --- |
| 버튼 반사 | `--motion-command-reflection` 480ms, 사용 가능한 주요 버튼과 이야기의 다음 버튼에 호버·포커스로 한 번 재생. 터치에서는 누르는 중 표면이 바뀝니다. |
| 처음 읽는 이야기의 쉬머 | `--motion-story-shimmer` 2000ms × 표시 줄 수. 글자를 제자리에 두고 문장을 차례로 강조한다. 별·가구의 안내에는 [팝업 단서 기준](#popup-cue-shimmer)을 적용한다. |
| 골드·반짝이 수령 | 수령 가능 골드 아이콘은 3초 주기로 첫 22% 동안 1회전. 획득 숫자는 1.35초 동안 표시·페이드하며 아이콘은 조작한 지점에서 해당 재화 잔액으로 이동합니다. |
| 별과 배경 | 은하계 배경 두 레이어는 120초와 84초로 이동. 탐험 중 별의 궤도는 해당 탐험 시간과 진행 시간에 맞춰 재생. 방 안 별의 이동과 포즈는 기본 CSS의 `dust-drift` 및 `.dust-lift`를 사용합니다. |

시스템 동작 줄이기, 게임의 움직임 감소·간소화 효과 설정에서는 쉬머, 반사, 재화 이동을 줄이거나 정지 상태로 표시합니다. 강제 색상에서는 쉬머를 끕니다. 시스템 투명도 줄이기에서는 팝업과 토스트를 불투명하게 표시하고 버튼의 이동 반사를 생략합니다.

근거 · [문장 순서와 줄 수](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/story-effects.mjs#L7-L85) · [쉬머 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L923-L954) · [재화 효과](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L586-L645) · [골드 회전](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L337-L345) · [별 배경](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1384-L1415) · [탐험 궤도](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2582-L2591)

[디자인 가이드](index.md) › 모션과 접근성

### 팝업 등장 · 테스트판 354

팝업 첫 진입은 중앙 97% → 100%로 200ms 확대한다. 본문은 50ms 뒤부터 40ms 간격으로 밝아지며 추가 시차는 150ms까지다. 탭 전환에서는 본문만 2px 이동한다. 움직임 줄이기에서는 즉시 표시한다.

### 팝업 확대 · 테스트판 355

테스트판 354의 확대가 눈에 잘 띄지 않는다는 피드백으로, 355에서 팝업 시작 크기를 97%에서 88%로, 확대 시간을 200ms에서 350ms로 조정했다. 본문은 150ms 뒤에 시작하며 섹션 간격은 65ms, 추가 지연 상한은 200ms다.


## 모바일 수첩 탭 · 2026-12-09 테스트판

나리와 루미의 본문 스크롤 방향에 따라 탭을 접거나 펼친다. 숨김은 `--motion-notebook-tabs-hide` (150ms, standard-accelerate), 표시에는 `--motion-notebook-tabs-show` (200ms, standard-decelerate)를 사용한다. 탭 높이와 opacity만 전환한다. 12px 방향 임계값과 상단 복귀, 탭 포커스·키보드 대응을 공통 처리한다. 움직임 줄이기/간소화 모드는 즉시 전환한다. 기존 탭 선택 모션은 유지한다. 전체 CSS 참조 및 JS 모션 테스트 통과 (92/92). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/3182156c07c0e82677a4a4f099b1e4fe8811f498).
