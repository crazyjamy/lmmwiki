---
분류: 디자인 기초
순서: 5.05
메뉴: 모션 이력
목차: 이력
---

# 모션과 접근성 이력

누름, 팝업, 화면 전환, 개별 연출의 시간과 곡선을 정하고 바꾼 기록이다. 지금 쓰는 기준은 [모션과 접근성](motion.md)에 있다. 제목을 누르면 본문이 열린다. 상태 표기(테스트판·공개)는 기록 당시 그대로다. 지금과 다른 부분은 [달라진 점](motion.md#move-changes)에 모았다.

- 기준 날짜: 항목별 표기
- 최종 수정일: 2026-12-25
- 출처: 각 항목의 근거 링크. 2026-12-25에 [모션과 접근성](motion.md)에서 본문을 바꾸지 않고 옮겼다.

<a id="motion-basics"></a>

## 모션 토큰 · 팝업과 화면 등장 · 동작 줄이기

모션 토큰 선택 기준, 팝업과 섹션의 등장, 컴포넌트와 행동별 모션, 개별 연출과 접근성.

<a id="popup-cue-shimmer"></a>

### 은하계 팝업의 단서와 장식 재료 · 2026-12-04 공개 기준

안내 문구는 열자마자 모두 읽을 수 있다. 솔라 등 별의 ‘다음 단서’는 한 문장씩 강조한다. 가구에 ‘다음 레벨’과 ‘장식 재료’가 함께 보이면 위쪽 안내를 마친 뒤 아래 안내를 강조한다.

- 글자는 제자리에 두고 회청색 본문(`#AFBDCE`) 위로 은청색 빛(중심 `#EFF6FF`, 양옆 `#D3E3F3`)이 부드럽게 지나간다.
- 안내 한 문장마다 300ms 쉬고 표시 한 줄당 3200ms 동안 재생한다. 은하계에서 별이나 가구 팝업을 열 때마다 한 차례 재생한다. 열린 채로 두면 마지막 문장에서 멈추고, 같은 팝업 안에서 정보가 갱신될 때는 새 문구만 강조한다.
- 시스템의 동작 줄이기나 강제 색상이 켜져 있거나 게임에서 시각 효과를 끄면 본문만 표시한다.

공개 빌드 **1.13.81-e2b9e94e**. [공개 게임 소스](https://github.com/crazyjamy/dustgame/commit/e2b9e94ed5223eaa4fcbffccb8fb641db236345a) · [테스트와 검증 기록](../sources-2026-12-01.md#popup-cue-shimmer-test)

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

**메인 화면과 필터.** 은하계·도감·보관함·상점으로 이동하면 새 화면의 콘텐츠 묶음에 같은 시간표를 적용한다. 은하계는 별과 설치물의 배치를 한 장면으로 표시한다. 같은 화면에서 탭을 바꾸면 해당 탭 본문에, 도감·상점·엽서의 필터를 바꾸면 결과 영역에 적용한다. 현재 탭을 다시 선택하거나 재화·진행 수치가 갱신될 때는 순차 등장을 다시 시작하지 않는다. [메인 화면 적용 근거](../sources-2026-12-01.md#main-section-motion-source)

**조정 방법.** 시작 지연은 `min(순번 × 간격, 최대 지연)`이며 첫 순번은 0이다. 섹션 사이의 박자는 `section-stagger`로, 긴 목록의 마지막 섹션이 얼마나 일찍 보여야 하는지는 `section-max-delay`로 조정한다. 기본값에서는 네 번째 이후가 함께 출발하며 전체 등장은 최대 300ms에 끝난다. [테스트판 구현과 검증 범위](../sources-2026-12-01.md#popup-section-motion-source)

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

2026-12-01 공개 웹 게임 빌드 **1.13.81-79f21877**에 적용했다. [실게임 검증 기록](../sources-2026-12-01.md#motion-tokens) · [Material Web 토큰 원본](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)

### 개별 연출과 접근성

| 모션 | 시간과 상태 |
| --- | --- |
| 버튼 반사 | `--motion-command-reflection` 480ms, 사용 가능한 주요 버튼과 이야기의 다음 버튼에 호버·포커스로 한 번 재생. 터치에서는 누르는 중 표면이 바뀝니다. |
| 처음 읽는 이야기의 쉬머 | `--motion-story-shimmer` 2000ms × 표시 줄 수. 글자를 제자리에 두고 문장을 차례로 강조한다. 별·가구의 안내에는 [팝업 단서 기준](#popup-cue-shimmer)을 적용한다. |
| 골드·반짝이 수령 | 수령 가능 골드 아이콘은 3초 주기로 첫 22% 동안 1회전. 획득 숫자는 1.35초 동안 표시·페이드하며 아이콘은 조작한 지점에서 해당 재화 잔액으로 이동합니다. |
| 별과 배경 | 은하계 배경 두 레이어는 120초와 84초로 이동. 탐험 중 별의 궤도는 해당 탐험 시간과 진행 시간에 맞춰 재생. 방 안 별의 이동과 포즈는 기본 CSS의 `dust-drift` 및 `.dust-lift`를 사용합니다. |

시스템 동작 줄이기, 게임의 움직임 감소·간소화 효과 설정에서는 쉬머, 반사, 재화 이동을 줄이거나 정지 상태로 표시합니다. 강제 색상에서는 쉬머를 끕니다. 시스템 투명도 줄이기에서는 팝업과 토스트를 불투명하게 표시하고 버튼의 이동 반사를 생략합니다.

근거 · [문장 순서와 줄 수](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/story-effects.mjs#L7-L85) · [쉬머 스타일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L923-L954) · [재화 효과](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/dust.mjs#L586-L645) · [골드 회전](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L337-L345) · [별 배경](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L1384-L1415) · [탐험 궤도](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/galaxy-theme.css#L2582-L2591)

### 팝업 등장 · 테스트판 354

팝업 첫 진입은 중앙 97% → 100%로 200ms 확대한다. 본문은 50ms 뒤부터 40ms 간격으로 밝아지며 추가 시차는 150ms까지다. 탭 전환에서는 본문만 2px 이동한다. 움직임 줄이기에서는 즉시 표시한다.

### 팝업 확대 · 테스트판 355

테스트판 354의 확대가 눈에 잘 띄지 않는다는 피드백으로, 355에서 팝업 시작 크기를 97%에서 88%로, 확대 시간을 200ms에서 350ms로 조정했다. 본문은 150ms 뒤에 시작하며 섹션 간격은 65ms, 추가 지연 상한은 200ms다.

<a id="motion-bond"></a>

## 별 교감과 감정 모션

별을 눌렀을 때의 순서와 시간, 성장별 표현, 감정의 우선순위는 [별 교감 가이드](bond.md)에 정리했다. 이전 기록은 [적용 이력](bond-history.md)과 [시안 이력](bond-study-history.md)에서 본다.

<a id="motion-press"></a>

## 누름과 카드 상태

공통 누름 스케일, 카드 상태 모션, 이야기 행과 보조 버튼의 눌림·호버.

<a id="motion-sec-92"></a>

### 2026-12-13 · 보조 버튼 고정 면과 레이블 호버 (공개판)

[공개 변경](https://github.com/crazyjamy/dustgame/commit/4f1b0dc6175e81f61d11b70530ee011d1191aa5d) · [GitHub Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49102155933). 공개 후보 npm test 767개 통과. 360·440·1280px에서 설치물 행, 하단 행동, 나리 보조 버튼의 배경 크기 고정과 레이블 95%를 확인했다.

보조 면 버튼·텍스트 버튼·카드 하단 행동·별 상세 바로가기 행은 배경, 테두리, 구분선, 아이콘, 클릭 영역을 고정한다. 마우스 호버 시 텍스트만 95%로 축소하고 포인터가 벗어나면 복원한다. 누름 색은 고정된 면 안에 표시한다. 터치 호버, 비활성 버튼, 동작 줄이기 및 간소화 모드에는 텍스트 축소를 적용하지 않는다. 일반 이야기 카드의 기존 눌림 규칙은 계속 적용한다. [테스트 변경](https://github.com/crazyjamy/dustgame/commit/90908fa0055efcb1ed8791a76225a3797180e3fe).

<a id="shared-card-scale-20261213"></a>

### 2026-12-13 · 공통 누름 스케일 토큰과 이야기 목록 (공개 반영)

`--motion-button-scale: .95`를 정의해 일반 버튼과 공통 클릭 카드/행이 같은 값을 재사용한다. 기본 및 Hover는 100%, 누름 95%, 해제 시 100%로 복귀. 기존 `--motion-button-press`(80ms), `--motion-button-release`(160ms), `--motion-button-state` 및 색 토큰 그대로 사용한다. 단일 행 그룹은 그룹 면과 외곽 테두리만 스케일하며 내부 행은 중복 축소하지 않는다. 다중 행 그룹은 해당 행만 축소한다.

이전 공통 색상/실제 포인터 입력 규칙은 유지하며 스크롤·8 CSS px 팬·취소/해제 시 누름 해제, 동작 줄이기/효과 끄기 시 스케일 없음. PC와 모바일에 동일하게 적용한다. [컴포넌트](components-history.md#shared-card-scale-20261213) · [공개 검증](../log-2026-12-11.md#shared-card-scale-public-20261213) · [테스트 검증](../log-2026-12-11.md#shared-card-scale-20261213).

<a id="shared-card-feedback-20261213"></a>

### 2026-12-13 · 공통 카드 상태 모션 (공개 반영)

아래는 이전 공개 배포의 기록이다. 현재 공개판과 테스트판은 [공통 누름 스케일 토큰과 이야기 목록](#shared-card-scale-20261213)을 우선한다.

PC와 터치 입력은 같은 Hover/Pressed 상태 색 토큰, 기존 `--motion-button-hover`, `--motion-button-press`, `--motion-button-release`, `--motion-button-state`를 공유한다. 기기 구분은 실제 hover 입력을 식별할 때만 사용한다. 독립 카드만 기존 95% 눌림 모션을 적용하고, 묶음 행은 크기를 고정하며 같은 색 상태와 시간 토큰을 사용한다. 누름 종료·스크롤·취소 시 입력 속성을 즉시 제거하며 동작 줄이기에서는 색만 즉시 반영한다. 이야기 전용 모션 예외가 아닌 표면 역할 공통 규칙이다. [컴포넌트](components-history.md#shared-card-feedback-20261213) · [테스트 검증](../log-2026-12-11.md#shared-card-feedback-20261213) · [공개 검증](../log-2026-12-11.md#shared-card-feedback-public-20261213).

<a id="story-touch-20261213"></a>

### 2026-12-13 · 이야기 행 색 상태와 눌림 모션 예외 (공개 반영)

아래는 이전 공개 배포 기록이다. 현재 공개판과 테스트판은 [공통 카드 상태 모션](#shared-card-feedback-20261213)을 우선한다.

이야기 회차/목록 행·별 상세 이야기 진입은 공통 spring 버튼의 95% 축소 효과를 적용하지 않고 크기를 고정한다. 마우스 표면 색 변경은 `--motion-button-hover`와 기존 색 토큰을 사용하고, 터치/펜은 실제 입력 중 색만 바뀌며 스크롤 또는 취소·해제 즉시 원래 상태로 복귀한다. 포커스 및 동작 줄이기, 다른 버튼 모션은 유지한다. [공통 컴포넌트](components-history.md#story-touch-20261213) · [테스트 검증](../log-2026-12-11.md#story-touch-20261213) · [공개 검증](../log-2026-12-11.md#story-touch-public-20261213).

<a id="motion-scroll"></a>

## 스크롤 · 탭 · 화면 전환

모바일 스크롤, 도감 전환과 필터, 수첩 탭 숨김·표시.

<a id="perf510"></a>

### 2026-12-12 · 5-10 도감 필터와 나리 팝업 (테스트판)

도감 필터 변경 시 보이는 카드와 화면에 일부 걸친 카드에만 순차 등장 효과를 적용한다. 화면 밖 카드도 목록에 남겨 스크롤하거나 키보드로 이동하면 바로 선택할 수 있다. 섹션 순번은 자식 요소에 상속하지 않는다. 기존 시간·간격 토큰과 동작 줄이기 설정을 유지한다.

나리 팝업은 첫 탭 내용을 채운 후 등장 효과와 포커스를 적용한다. 오늘의 목표를 열 때 같은 내용을 두 번 만들지 않는다. 플레이 규칙·보상·저장 변경 없음. [검증 기록](../log-2026-12-11.md#perf510)

<a id="perf59"></a>

### 2026-12-12 · 5-9 모바일 스크롤과 도감 전환 (테스트판)

대화창과 별 관리 패널이 닫히고 진행 중인 문장 강조도 없으면 스크롤 시 강조 처리를 예약하지 않는다. 숨겨진 툴팁의 반복 갱신도 생략한다. 기존 강조 순서와 모션 토큰은 유지한다.

도감은 보유 수와 최고 경험치를 한 번에 집계하고 배웅한 종류는 중복을 제거해 센다. 상세 기록 정렬은 유지한다. 골드 표시 요소가 없는 화면은 표시용 생산량 계산을 생략한다. 생산·지급·저장 규칙은 그대로다. [측정 결과](../log-2026-12-11.md#perf59)

<a id="motion-sec-374"></a>

### 모바일 수첩 탭 · 2026-12-09 테스트판

나리와 루미의 본문 스크롤 방향에 따라 탭을 접거나 펼친다. 숨김은 `--motion-notebook-tabs-hide` (150ms, standard-accelerate), 표시에는 `--motion-notebook-tabs-show` (200ms, standard-decelerate)를 사용한다. 탭 높이와 opacity만 전환한다. 12px 방향 임계값과 상단 복귀, 탭 포커스·키보드 대응을 공통 처리한다. 움직임 줄이기/간소화 모드는 즉시 전환한다. 기존 탭 선택 모션은 유지한다. 전체 CSS 참조 및 JS 모션 테스트 통과 (92/92). [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/3182156c07c0e82677a4a4f099b1e4fe8811f498).

<a id="motion-scenes"></a>

## 개별 연출

마지막 관측 엽서의 빛과 뒤집기.

<a id="final-letter-motion"></a>

### 마지막 관측 엽서의 빛과 뒤집기

2026-12-06 · 고양이 개발자 제니. 마지막 관측 엽서 앞뒷면의 배경 그라데이션 중심이 손가락이나 마우스 위치를 따른다. 움직이는 빛의 최대 농도는 양면 모두 **5%**다. 글자와 우표, 종이의 위치와 크기는 고정한다.

- ‘뒷면 보기’와 ‘앞면 보기’ 버튼 또는 좌우 스와이프로 한 장을 뒤집는다. 세로 제스처는 본문 스크롤에 사용한다.
- 양면은 같은 공간을 사용한다. 문장 길이가 다른 엽서도 뒤집는 동안 조작 버튼이 밀리지 않는다. 기기나 게임 설정에서 동작 줄이기를 선택하면 양면을 즉시 전환한다.
- 배웅 뒤에는 이전 별의 마지막 모습과 눈을 뜬 우주먼지를 두 컷으로 보여 준다. 엽서를 뒤집거나 이야기를 다시 읽을 때는 보상이나 별을 추가하지 않는다.

[별의 생애 정책](../dust-growth-history.md#final-observation) · [양면 엽서 구현](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/web/final-postcards.mjs) · [5% 반응과 모션 설정](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/web/galaxy-theme.css)

## 공개 기준을 모은 표 (2026-12-24)

<a id="motion-status-1224"></a>

### 현재 기준 · 2026-12-24

모션 묶음마다 최근 공개 기준과 관련 검증 기록, 비교 시안을 연결한다. 본문은 아래 묶음별로 모았고, 묶음 안에서는 날짜 역순이며 날짜가 없는 절은 원래 순서대로 뒤에 둔다. 각 절의 상태 표기는 기록 당시 그대로다.

| 모션 | 가장 최근 공개 기준 | 검증 기록과 비교 시안 |
| --- | --- | --- |
| [모션 토큰 · 팝업과 화면 등장 · 동작 줄이기](#motion-basics) | [팝업과 섹션의 등장 · 2026-12-04 공개 기준](#popup-section-motion) · [컴포넌트와 행동별 모션 · 2026-12-02 공개판](#interaction-motion) | 같은 묶음의 ‘팝업 등장 · 테스트판 354’, ‘팝업 확대 · 테스트판 355’는 공개 여부를 이 문서에서 확인하지 못했다. |
| [별 교감과 감정 모션](#motion-bond) | [별 교감 가이드 · 공개 77](bond.md) · [공개 78 · 아이폰 재검사](../sources-2026-12-21.md#qa78-review) | [적용 이력](bond-history.md) · [시안 이력](bond-study-history.md) |
| [누름과 카드 상태](#motion-press) | [2026-12-13 · 보조 버튼 고정 면과 레이블 호버 (공개판)](#motion-sec-92) | — |
| [스크롤 · 탭 · 화면 전환](#motion-scroll) | [12-09 누락 UI 공개 동기화 · 모바일 수첩 탭](../log-2026-12-01.md#public-dec09-notebook-sync) · [12-12 5-12 통합 공개 · 4~5단계 웹 변경 통합](../log-2026-12-11.md#public-integrated-20261212) | 이 묶음의 5-9·5-10(12-12 테스트판)은 4~5단계 웹 변경을 통합한 5-12 공개에 포함된 것으로 기록돼 있다. 절별 확인 범위는 공개 기록을 따른다. |
| 세 요정 | [요정 가이드 · 공개 81](fairies.md#reactions) | [요정 모션 이력](fairies-motion-history.md) |
| [개별 연출](#motion-scenes) | 공개 기준 미확인 | [마지막 관측 엽서의 빛과 뒤집기](#final-letter-motion)는 2026-12-06 기록이며 공개 반영 기록을 찾지 못했다(**미확인**). |

‘가장 최근 공개 기준’은 제목에 공개 표기가 있는 가장 최근 절이다. 이후 공개된 변경이 다른 문서에만 기록된 경우가 있으므로 채널별 상태는 [저장과 배포](../save-release.md#current-preview)와 [컴포넌트와 패턴](components.md#current-preview)을 함께 본다.
