---
분류: 운영과 기록
순서: 1
메뉴: 저장과 배포
---

# 저장과 배포

지금 공개된 버전, 게임을 고쳐서 공개하는 절차, 플레이 기록을 저장하고 보호하는 방식이다.

- 기준 날짜: 2026-12-31 · [공개 144](release-history-2026-12.md#public144) · [공개 검사](sources-2026-12-21.md#public144)
- 최종 수정일: 2026-12-31
- 작성: 고양이 개발자 제니
- 출처: 공개판 [저장 파일 코드](https://github.com/crazyjamy/dustgame/blob/5a01264/web/save-files.mjs) · [탭 간 저장 보호](https://github.com/crazyjamy/dustgame/blob/5a01264/web/save-lock.mjs) · [게임 개발 지침](https://github.com/crazyjamy/dustgame/blob/main/AGENTS.md) · [배포 문서](https://github.com/crazyjamy/dustgame/blob/main/DEPLOY.md). [대조 기록](sources-2026-12-21.md#save-release86)

| 찾는 것 | 이동 |
| --- | --- |
| 지금 공개된 버전 | [배포처](#current-preview) |
| 고치고 공개하는 순서 | [개발 절차](#development-workflow) |
| 장면을 골라 테스트 | [DEV 테스트 장면](#dev-scenes) |
| 기록이 저장되는 곳, 옮기기, 복구 | [플레이 기록 저장](#save-data) |
| itch.io 파일 | [itch.io](#itch-launch) |
| 공개할 때마다의 기록 | [배포 이력](release-history.md) |
| 바뀐 과정과 이전 전문 | [이력](save-release-history.md) |

<a id="current-preview"></a>
<a id="현행-기준--2026-12-25"></a>

## 배포처

| 배포처 | 지금 버전 | 첫 실행 언어 |
| --- | --- | --- |
| [공개 게임](https://crazyjamy.github.io/dustgame/) | [공개 144 · 94a7278](https://github.com/crazyjamy/dustgame/commit/94a7278bd3d6069ab2daebbc4b075c51e26e015f)<br>1.13.81-7f093939-public.144 | 한국어 |
| [dev](https://crazyjamy.github.io/playground/dustgame/) | [배포 버전](https://crazyjamy.github.io/playground/dustgame/VERSION.json) · [첫 배포 검증](sources-2026-12-21.md#pg-dev) | 한국어 |
| itch.io 업로드 파일 | 1.13.81-7856ff17-itch.3 | 영어 |

- 앱 버전 1.13.81은 계속 같다. 공개 여부는 **커밋, 배포 성공, 빌드 번호**로 판단한다.
- 게임 파일을 받지 못하면 새 파일이 준비됐는지 확인한 뒤 한 번 새로고침한다([공개 109](release-history-2026-12.md#public109)). [검사](sources-2026-12-21.md#entry-reload)
- 개발판 이름은 **dev**다. 작업 결과에는 [게임 직행 주소](https://crazyjamy.github.io/playground/dustgame/)를 보낸다. 장면을 골라 확인할 때만 [연습 모드](https://crazyjamy.github.io/playground/dustgame/?dev=1)를 함께 보낸다. dev에는 공개 승인 전인 기능이 포함될 수 있다.
- iOS 앱은 12월 23일 공개 72를 시뮬레이터에 넣은 것이 마지막 기록이다([기록](release-history-2026-12.md#public72)).
- 예전 ChatGPT 테스트 주소와 ZIP은 과거 자료다.

<a id="operating-rules"></a>
<a id="development-workflow"></a>

<a id="개발-변경의-테스트공개-절차"></a>

## 테스트·공개 절차

프로젝트 담당자가 확정한 절차다. **테스트 요청이나 위키 기록 요청은 공개 승인이 아니다.** 공개하겠다고 명시한 범위만 공개한다.

1. **시작 전 확인.** 위키 목차와 변경 기록, 확정 정책, 공개판과 `codex/vercel-preview`의 최신 커밋을 본다. 정책이 바뀌면 관련 화면·문구·보상을 함께 점검한다.
2. **dev에서 수정.** `codex/vercel-preview`에서 고치고 회귀 테스트를 더한다. 배포할 변경분에서 `npm test` 전체를 돌린다. 실패가 있으면 배포하지 않는다.
3. **dev 배포 확인.** 원본 브랜치에 푸시한 뒤 [playground](https://github.com/crazyjamy/playground)에서 `bash scripts/update.sh`를 실행한다. 이 명령은 원격 브랜치의 최신 커밋을 가져온다. 다른 작업이 먼저 올라왔으면 배포할 변경 범위를 다시 확인한다. 생성된 `dustgame/VERSION.json`의 `sourceCommit`이 검증한 커밋과 일치하면 변경 파일을 검토하고 playground의 main에 커밋·푸시한다. GitHub Pages 배포 성공과 [실제 버전](https://crazyjamy.github.io/playground/dustgame/VERSION.json)을 대조한다.
4. **실제 플레이.** 실제 버튼부터 눌러 본다. 모바일을 먼저 보고, 변경에 따라 PC·한영·디자인 가이드를 확인한다. 재현이 어려우면 DEV 장면을 쓴다.
5. **기록 확인.** 저장·해금·보상을 바꾸면 예전 기록 유지, 새로고침 뒤 진행도, 중복 수령 방지, DEV를 끈 뒤 일반 기록 유지를 확인한다. 사용자의 기록은 초기화하지 않는다.
6. **보고.** 변경 범위, 테스트 수치, 커밋, 배포 상태와 링크, 플레이 경로와 결과, 미확인 항목을 나눠 적는다. 접속하지 못했으면 화면 검증은 미완료다.
7. **공개.** 프로젝트 담당자가 따로 승인한 범위만 반영한다. 공개 뒤 커밋, 배포 상태, 바뀐 화면을 다시 확인한다.
8. **브랜치 맞추기.** 검증한 커밋을 `git cherry-pick -x`로 `main`에 옮기고 다시 작성하지 않는다. 공개판 배포 값은 별도 커밋으로 나눈다. 공개 직후 `main`을 `codex/vercel-preview`에 병합하고, 배포 값이 충돌하면 개발 브랜치 값을 유지한다. 개발 브랜치 전체를 `main`에 병합하지 않는다.

- dev의 접근 보호 설정은 작업자가 임의로 바꾸지 않는다.
- dev 전용 기능에 기대는 수정은 그대로 옮길 수 없다. 공개 76은 담당자가 승인한 범위만 공개판 구조에 맞게 이식했다([기록](release-history-2026-12.md#public76)).
- 공개한 뒤에는 [새 배포를 적는 방법](release-history.md)에 따라 기록한다.

<a id="ticket-release"></a>

### 여러 담당자가 티켓을 하나씩 공개할 때

한 티켓의 승인 범위에 다른 담당자의 작업이나 [다른 티켓](stellar-life-backlog.md#backlog-next)은 포함되지 않는다.

1. **작업 시작** · 최신 로컬 위키와 두 브랜치를 확인한다. 티켓 번호별로 코드와 검사를 묶어 커밋한다. 같은 파일을 함께 고쳤다면 다른 담당자의 변경을 보존한다.
2. **dev 적용** · 티켓에 커밋과 배포 주소, 확인한 경로와 남은 점을 적는다. 승인 전에 dev가 바뀌면 승인할 변경과 현재 화면의 차이를 확인한다.
3. **공개 승인 후** · 최신 공개판 위에 승인된 티켓의 커밋만 옮긴다. 미승인 기능에 의존하는지 확인한다. 배포 값은 분리하고 실제로 배포할 코드에서 전체 검사와 관련 기능 검사를 다시 한다.
4. **완료 처리** · 공개 주소에서 빌드와 동작을 확인하고 개발 브랜치에 이력을 병합한다. [배포 이력](release-history.md#rel-write)과 [검사 기록](sources.md)을 남긴다. 대기 목록에서 빼고 [확정된 정책](stellar-life-backlog.md#release94)에 한 줄로 넣는다. 티켓 번호의 링크는 유지하고 상세 내용은 [작업 기록](stellar-life-backlog-released-history.md)으로 옮긴다.

적용 사례 · [T-02](release-history-2026-12.md#public97) · [T-20](release-history-2026-12.md#public98) dev에 있던 T-09를 빼고 공개

<a id="dev-scenes"></a>

<a id="dev-장면"></a>

## DEV 테스트 장면

원하는 상태를 골라 바로 확인하는 연습 모드다. **dev와 개발자 컴퓨터의 로컬 실행에서만** 열린다. 공개 게임과 앱에서는 버튼이 없고 주소로도 들어갈 수 없다.

| 하는 일 | 방법 |
| --- | --- |
| 켜기 | 설정의 ‘DEV 모드’, 또는 dev 주소 끝에 `?dev=1` |
| 장면 고르기 | ‘장면 선택’에서 고른다. ‘다시 시작’은 같은 장면을 처음부터 준비한다. |
| 끄기 | ‘DEV 모드’의 스위치를 끈다. 일반 기록으로 돌아간다. |

- 튜토리얼, 별 상세, 이야기, 합치기, 마지막 관측과 배웅, 엽서 귀환, 확장, 장식, 빈 은하계 같은 장면이 있다.
- 연습 기록은 그 탭에만 저장한다. 연습에서 받은 별과 재화는 일반 기록에 더하지 않는다.
- 이야기 미리보기는 읽음이나 보상을 기록하지 않는다. 실제 해금 확인과 구분한다.

<a id="save-data"></a>
<a id="기록-저장"></a>

## 플레이 기록 저장

| 항목 | 기준 |
| --- | --- |
| 저장 위치 | 공개 웹 브라우저 `tiny-dust-club-v1:E:launch` · 설정 `tiny-dust-settings-v1:E:launch` |
| 옮기기 | 설정 → 나의 별 기록 → 기록 내보내기·불러오기 |
| 파일 형식 | 정식 웹은 JSON `tiny-dust-save`, schemaVersion 4. 기존 E 형식의 내보내기 파일은 수동으로 불러올 수 있다. 구형 일반판과는 호환되지 않는다. |
| 파일 크기 | 5MB 이하 |
| 계정 동기화 | 코드에서 찾지 못함. 도입 계획은 **미확인** |

dev와 공개 게임은 같은 도메인에서 서로 다른 저장 키를 사용한다. dev 키는 `playground:`로 시작한다. 이전 개발 환경의 기록은 자동으로 옮겨지지 않는다. dev, 공개 게임, itch.io, 다른 기기 사이는 내보내기와 불러오기로 옮긴다.

<a id="save-protect"></a>

### 기록 보호

**[dev 통합](sources-2026-12-21.md#oneDev31)** · [dev](https://crazyjamy.github.io/playground/dustgame/)에서 별마다 다른 탄생 시간과 골드 생산량, 긴 탐험을 사용한다. 예전 E 링크도 같은 주소와 같은 기록을 연다. 연습 모드는 탭에만 저장한다.

**[dev 새 출발](sources-2026-12-21.md#devReset31)** · 2026-12-31 프로젝트 담당자 요청으로 기존 기록의 자동 이관과 E 기록 불러오기를 종료했다. 업데이트 후 브라우저에서 dev를 처음 열 때 이전 dev 진행도·설정·백업과 E 기록을 한 번 지운다. 각 탭의 옛 연습 기록도 한 번 지운다. 이후 새로 만든 기록은 새로고침이나 다음 배포 때 유지한다. 정식판과 사용자가 따로 내보낸 파일은 건드리지 않는다.

**공개 143 · 정식판으로 통합** · 프로젝트 담당자 요청으로 [기본 주소](https://crazyjamy.github.io/dustgame/)에서 새 경제와 긴 탐험을 사용한다. 처음 업데이트를 연 브라우저는 이전 일반판과 E판 진행도에 관계없이 새 게임을 시작한다. 새로고침이나 다음 접속은 같은 기록을 이어간다. 예전 `?tempo=E` 북마크도 이 주소를 연다.

이전 공개 저장 `tiny-dust-club-v1`과 `tiny-dust-club-v1:E`는 삭제·복사·자동 이관하지 않는다. 옛 링크로 예전 기록을 다시 여는 기능은 없다. 설정과 복구 키도 분리했다. 정식 저장의 접미사는 빌드 번호에 따라 바뀌지 않는다. [전환 검증](sources-2026-12-21.md#public143)

| 상황 | 게임의 동작 |
| --- | --- |
| 불러오기 | 별, 은하계, 골드 요약을 먼저 보여 주고 확인한 뒤 바꾼다. |
| 불러오기·초기화 직전 | 지금 기록 한 개를 복구용으로 남긴다. 설정의 ‘이전 기록 복구’로 되돌린다. |
| 다른 탭에서 진행 | 이 탭의 저장을 멈추고 ‘최신 기록 불러오기’를 보여 준다. |
| 기록을 읽지 못함 | 원본을 덮어쓰지 않고 저장을 멈춘다. 원본을 내려받을 수 있다. |
| 보상 저장 실패 | 받기 전으로 되돌리고 다시 시도하도록 알린다. |

- 배웅 기능이 생기기 전의 기록은 원본을 따로 한 번 보관한다.
- 저장 형식을 바꿀 때는 예전 기록이 열리는지 먼저 확인한다.

<a id="itch-launch"></a>

## itch.io

- 업로드 파일은 `where-stars-stay-itch.zip`이고 소스는 `release/itch-html5` 브랜치에 있다. 12월 4일 이후 갱신하지 않아 지금 공개판보다 오래됐다.
- 저장된 언어가 없으면 영어로 시작하고, 고른 언어는 다음 접속에도 유지한다.
- 게임을 열 때마다 `itch_game_open`을 한 번 집계한다. 새로고침도 한 번이다. 소개 페이지만 본 방문은 세지 않는다.
- 파일을 다시 만들고 올리는 방법은 [배포 문서](https://github.com/crazyjamy/dustgame/blob/main/DEPLOY.md#itch-html5)에 있다.
- itch.io 실제 페이지의 파일 교체와 운영 집계 수신은 **미확인**이다.

<a id="이-문서를-고칠-때"></a>

## 문서 수정 방법

공개할 때마다 배포처 표의 버전을 바꾼다. 절차는 프로젝트 담당자가 확정한 뒤에만 고치고, 게임 저장소의 개발 지침과 함께 맞춘다. 버전별 검증 결과는 [배포 이력](release-history.md)에 적는다.
