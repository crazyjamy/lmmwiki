---
분류: 운영과 기록
순서: 5
메뉴: 자료 목록과 출처
---

# 자료 목록과 출처

<a id="stellar-8-3"></a>

## 2026-12-25 · 8-3 성장 완료 이후

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-8-3)

[공개 84](release-history.md#public84)의 [관측·배웅·초대](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/star-lifecycle.mjs) · [친구와 기억](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/star-records.mjs) · [종별 엽서](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/final-postcard-text.mjs) · [손길과 보관](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust-engine.mjs) · [확인과 기록 화면](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust.mjs#L645). 기존 정책은 [성장과 수집](dust-growth.md)을 참조한다.

- [시안](../raw/2026-12-25-stellar-8-3/sky.html) · [화면](../raw/2026-12-25-stellar-8-3/stage.tpl) · [동작](../raw/2026-12-25-stellar-8-3/life.js) · [합성 상태](../raw/2026-12-25-stellar-8-3/model.js) · [조립](../raw/2026-12-25-stellar-8-3/pack.cjs). [7-3](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·표정·배경을 재사용했다. 밤이 #2와 달이 #3의 첫 만남, 솔라, 오래된 자리 표시를 예시로 넣었다. ♥는 밤이에게 고정했다. 시안은 stellar83.postcard.v1에만 저장하며 설정 변경은 시안만 초기화한다. 실제 계정과 장기 저장 이관, 합치기 이후 관계 복구는 다루지 않았다.
- [공개 모듈 검사](../raw/2026-12-25-stellar-8-3/check.cjs) · [결과](../raw/2026-12-25-stellar-8-3/checks.txt). 탐험·같은 종 탄생 대기 중 관측 거부, 대상 해제, 동종 성장, 배웅한 친구 이름과 번호, 두 차례 왕복과 부재 생산, 보관·복원, 빈 하늘과 마지막 자리 예약, 50종 관측 뒤 재초대·인사를 검사했다. 왕복 골드 누계 3과 6은 각 배웅 전 하늘에서 60초씩 쌓은 양이다. 시간은 대입했다.
- [Chrome 검사](../raw/2026-12-25-stellar-8-3/verify.cjs) · [결과](../raw/2026-12-25-stellar-8-3/results.txt). 터치 모사 [320×568](../raw/2026-12-25-stellar-8-3/320.png), [390×844](../raw/2026-12-25-stellar-8-3/390.png), [430×932](../raw/2026-12-25-stellar-8-3/430.png)에서 다섯 설정, 관측 미루기, 보관·배웅 후 새로고침, 양방향 친구 찾기, 재초대와 전종 완료를 조작했다. 430은 동작 줄이기다. 빈 배열은 각각 화면 넘침과 실행 오류가 없었다는 뜻이다. 30초·5분은 체험 제안이며 실제 사용자 시간 측정은 하지 않았다.
- GAME은 esbuild와 playwright-core가 있는 게임 저장소, PUB는 git archive로 추출한 f3062e3의 web 절대 경로다. 이 폴더에서 node pack.cjs로 단일 HTML과 검사용 public.cjs를 만든 뒤 node check.cjs와 node verify.cjs를 실행한다.

<a id="stellar-8-2"></a>

## 2026-12-25 · 8-2 성장·합치기 경제

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-8-2)

[공개 84](release-history.md#public84)의 [합치기와 저장](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust-engine.mjs#L57) · [확인 화면](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust.mjs) · [첫 만남 재연결](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/story-aftermath.mjs#L101) · [선물](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/star-gifts.mjs#L27) · [골드](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/economy.mjs) · [적립 상한](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/gold-clock.mjs) · [가구](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/furniture.mjs) · [보충](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/economy-support.mjs) · [탐험](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/adventures.mjs) · [성장 완료](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/star-lifecycle.mjs).

- [시안](../raw/2026-12-25-stellar-8-2/sky.html) · [화면](../raw/2026-12-25-stellar-8-2/stage.tpl) · [동작](../raw/2026-12-25-stellar-8-2/life.js) · [공통 계산](../raw/2026-12-25-stellar-8-2/model.js) · [조립](../raw/2026-12-25-stellar-8-2/pack.cjs). [7-3](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·표정·배경을 사용했다. ♥와 회상은 임시 예시이며 새로고침하면 초기화한다. 실제 저장을 읽거나 쓰지 않는다.
- [규칙 검사](../raw/2026-12-25-stellar-8-2/check.cjs) · [계산표](../raw/2026-12-25-stellar-8-2/data.json). 합성 계정 3종 × 보관 여부 × 달 착륙 포드 Lv.3 유무다. Lv.1 솔라 1+1, Lv.5 움브라 3+4, Lv.25 움브라 5+3 조합이고 나머지 별은 도감 순서 Lv.1이다. 포드는 효과만 분리한 가정이다. 요정·다른 가구·별도 보상은 제외했다. 5분·7일은 시각을 대입해 개별 수령액을 합산했다. 둘 다 하늘에 있을 때만 무료 보충 50종을 모두 비교했다. 공개 모듈로 합치기 전후 복원, 교대 후 선택, 첫 만남, 선물, 읽은 이야기, 마지막 관측 조건도 검사했다. 장기 저장 이관과 실계정 분포는 미확인이다.
- [Chrome 검사](../raw/2026-12-25-stellar-8-2/verify.cjs) · [결과](../raw/2026-12-25-stellar-8-2/results.txt). 터치 모사 [320×568](../raw/2026-12-25-stellar-8-2/320.png), [390×844](../raw/2026-12-25-stellar-8-2/390.png), [430×932](../raw/2026-12-25-stellar-8-2/430.png)에서 인사·♥·유지·선택 바꾸기·합치기·교대 결과를 조작했다. 430은 동작 줄이기다. 너비별 100개 상태의 넘침과 실행 오류를 각각 빈 목록으로 확인했다. 실기기와 사람의 체험은 미검증이다.
- 재현할 때 GAME은 esbuild와 playwright-core가 있는 게임 저장소, PUB는 git archive로 추출한 f3062e3의 web 절대 경로다. 이 폴더에서 node pack.cjs로 HTML과 검사용 public.cjs를 만들고 node check.cjs와 node verify.cjs를 실행한다.

<a id="stellar-8-1"></a>

## 2026-12-25 · 8-1 발견 주기

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-8-1)

[공개 84](release-history.md#public84)와 공개 83의 web 차이는 CSS 두 파일, 버전과 HTML이다. [탄생](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust-engine.mjs#L37) · [성장 후보](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/star-lifecycle.mjs) · [도감](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/collection-book.mjs) · [보충](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/economy-support.mjs) · [탐험](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/adventures.mjs) · [공간](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/rooms.mjs) · [성장 목표](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/progression.mjs#L17) · [목표 표시](https://github.com/crazyjamy/dustgame/blob/f3062e3/web/dust.mjs#L4453). 탄생 결과의 isNew는 현재 보유와 비교하므로 도감 발견 수의 전후 차이를 썼다.

- [단일 HTML](../raw/2026-12-25-stellar-8-1/sky.html) · [화면](../raw/2026-12-25-stellar-8-1/stage.tpl) · [동작](../raw/2026-12-25-stellar-8-1/life.js) · [조립](../raw/2026-12-25-stellar-8-1/pack.cjs). [7-3](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·표정·배경과 공개 84 모듈을 내장했다. 도감 순서로 채우고 19종 이상은 움브라 한 마리를 더 둔다. 백색왜성만 남은 설정은 그 자리에 프리즘성을 넣었다. 초기 재료와 반짝이 6개, 성장 완료 0종으로 비교했다. 합성 상태는 stellar81.discovery.v1만 쓴다. 탐험은 한 번에 하나만 연결했고 생활·생산·성장 실행은 생략했다.
- [규칙 검사](../raw/2026-12-25-stellar-8-1/compare.mjs) · [수치](../raw/2026-12-25-stellar-8-1/comparison.json). 후보별 난수 구간 중앙을 한 번씩 대입했다. 50개 조합은 매번 재고를 초기화하고 부족분 구매가 불가능한 경우 결과 검증에만 잔액을 보충했다. 30초·5분은 시각 대입, 하루·일주일은 확률 계산이다. 성장 완료 수 비교는 후보 필터만 바꿨다. 공개판 화면 분기는 소스와 함수 결과로 확인했다.
- [Chrome 검사](../raw/2026-12-25-stellar-8-1/verify.cjs) · [실측](../raw/2026-12-25-stellar-8-1/results.txt). 터치 모사 [320×568](../raw/2026-12-25-stellar-8-1/320.png), [390×844](../raw/2026-12-25-stellar-8-1/390.png), [430×932](../raw/2026-12-25-stellar-8-1/430.png)에서 다섯 설정, 단서 유지, 탄생 중 재접속, 중복 보관과 완성을 확인했다. 430은 동작 줄이기, 탐험 실시간 검사는 390만 진행했다. 실기기·만족도·실제 계정 분포는 미확인이다.
- 재현하려면 GAME에 esbuild와 playwright-core가 있는 게임 저장소, PUB에 git archive로 추출한 f3062e3의 web 절대 경로를 지정한다. 시안 폴더에서 node pack.cjs, node compare.mjs, node verify.cjs를 실행한다.

<a id="stellar-7-6"></a>

## 2026-12-25 · 7-6 통합 체험

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-7-6)

[7-3 원본](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·모션·배경, [7-4 가구](stellar-life-backlog.md#thread-7-4), [7-5 재회](stellar-life-backlog.md#thread-7-5)를 연결했다. 공개 83 [공간](https://github.com/crazyjamy/dustgame/blob/52efc69/web/galaxy-zones.mjs), [선택](https://github.com/crazyjamy/dustgame/blob/52efc69/web/adventures.mjs#L73), [생활](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-life.mjs#L99), [생산](https://github.com/crazyjamy/dustgame/blob/52efc69/web/economy.mjs#L100), [저장 복원](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-engine.mjs#L27)을 대조했다. [기록](log.md#stellar-7-6)

- [시안](../raw/2026-12-25-stellar-7-6/sky.html) · [화면](../raw/2026-12-25-stellar-7-6/stage.tpl) · [동작](../raw/2026-12-25-stellar-7-6/life.js) · [조립](../raw/2026-12-25-stellar-7-6/pack.cjs). 합성 상태를 stellar76.home.v1에만 저장한다. 은하계 Lv.25, 별 경험치 8, 포드 Lv.3이다. 다시 접속하면 생활 장면은 새로 시작하고 생산은 플레이한 시간만 누적한다. 실제 부재 생산·장기 관계·미션·성장·합치기 실행·신규 탄생은 범위 밖이다.
- [20마리 실시간 경로](../raw/2026-12-25-stellar-7-6/watch.cjs) · [기록](../raw/2026-12-25-stellar-7-6/watch.txt) · [50마리 짧은 경로](../raw/2026-12-25-stellar-7-6/short.cjs) · [기록](../raw/2026-12-25-stellar-7-6/short.txt). 20마리 실시간 검사는 초기 통합본에서 시작했다. 수첩과 큰 공간의 차례를 고친 뒤 [최종본 재현](../raw/2026-12-25-stellar-7-6/replay.cjs)과 [결과](../raw/2026-12-25-stellar-7-6/replay.txt)로 같은 경로를 시간 이동해 대조했다. [첫 짝 조정 전](../raw/2026-12-25-stellar-7-6/replay-first.txt)과 수정 후 번호는 시안 내부의 0부터 시작하는 순번이다.
- [화면과 경계 검사](../raw/2026-12-25-stellar-7-6/verify.cjs) · [실행 결과](../raw/2026-12-25-stellar-7-6/results.txt) · [비교표](../raw/2026-12-25-stellar-7-6/comparison.json). Chrome 터치 모사 320×568, 390×844, 430×932 × 20·50마리 × 카드·상단 × 8상황이다. 430은 동작 줄이기다. 5분 무입력은 1초 간격 계산, 위치는 각 차례 4초 후 중심과 가로·세로 ±6·12px의 25지점이다. 실기기와 실제 사용자 반응은 미확인이다.
- 재현 시 GAME에 playwright-core와 esbuild가 있는 게임 저장소, PUB에 git archive로 추출한 52efc69의 web 절대 경로를 지정한다. 시안 폴더에서 node pack.cjs, node verify.cjs, node short.cjs, node watch.cjs, node replay.cjs를 실행한다.

<a id="stellar-7-5"></a>

## 2026-12-25 · 7-5 좋아하는 친구와 다시 만나기

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-7-5)

[7-3 원본](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·배경·표정 모션과 [7-4 포드 단서](stellar-life-backlog.md#thread-7-4)를 활용했다. 공개 83의 [선택](https://github.com/crazyjamy/dustgame/blob/52efc69/web/adventures.mjs#L73), [복원](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-engine.mjs#L27), [합치기](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-engine.mjs#L58-L74), [보관](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-engine.mjs#L91-L92), [도감 상세](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust.mjs#L1513-L1524)를 대조했다. [변경 기록](log.md#stellar-7-5)

- [시안](../raw/2026-12-25-stellar-7-5/sky.html) · [화면](../raw/2026-12-25-stellar-7-5/stage.tpl) · [동작](../raw/2026-12-25-stellar-7-5/life.js) · [조립](../raw/2026-12-25-stellar-7-5/pack.cjs). 시안 키 stellar75.visit.v1에 예시 번호, 최근 선택, ♡, 공간별 선택, 직접 선택 횟수와 끝낸 놀이를 저장한다. 저장을 막은 환경에서는 현재 탭에서만 이어진다. 부재와 이사는 예시로 설정하며 공개 게임 저장을 읽거나 쓰지 않는다.
- [공개 함수 검사](../raw/2026-12-25-stellar-7-5/public.cjs)와 [결과](../raw/2026-12-25-stellar-7-5/public.txt)는 4-10의 합성 저장에서 실제 선택·보관·여행·합치기 함수를 실행한 뒤 일부러 이전 번호 3을 넣고 복원했다. 정상 합치기가 선택한 생존자 번호 2와 낡은 번호를 넣은 결과를 구분한다. 시안의 달이는 2번이다.
- [경로 검사](../raw/2026-12-25-stellar-7-5/routes.cjs) · [경과 밀리초](../raw/2026-12-25-stellar-7-5/routes.txt). 열은 폭, 보유 수, 예시 번호, 최근·♡·목록·도감 순서다. 자동 입력과 다시 접속 버튼을 포함한다. [상황 검사](../raw/2026-12-25-stellar-7-5/verify.cjs) · [결과](../raw/2026-12-25-stellar-7-5/results.txt). 첫 줄은 보유 수, 공간 번호, 정책, 등장한 별·관심 외 행동 개체·놀이 짝·관심 별 미등장 차례의 범위다. none은 순환, keep은 자리 유지, replace는 단독 차례 대체다. 320·390·430px × 20·50마리 × 7상황을 검사했다. 각 폭에서 6초 놀이 완료와 중단, 실제 파일 새로고침을 확인했다. 5분은 시간표 계산이며 실기기·사람의 반응은 미확인이다.
- 재현은 GAME에 playwright-core와 esbuild가 있는 게임 저장소, PUB에 공개 83 커밋 52efc69의 web 추출 경로를 넣고 시안 폴더에서 node pack.cjs, node public.cjs, node verify.cjs, node routes.cjs를 실행한다.

<a id="stellar-7-4"></a>

## 2026-12-25 · 7-4 가구와 행동

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 다음 단계](stellar-life-backlog.md#thread-7-4)

[7-3 원본](../raw/2026-12-25-stellar-7-3/sky.html)의 원화·배경·표정 모션·시간표와 공개 83의 [설치물 원화](https://github.com/crazyjamy/dustgame/blob/52efc69/web/icons.mjs#L224), [생활과 취향](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-life.mjs#L81-L109), [기억](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-life.mjs#L156-L167), [개인 행동 표시](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust.mjs#L3146-L3154), [설치 효과](https://github.com/crazyjamy/dustgame/blob/52efc69/web/furniture.mjs#L53-L56), [골드](https://github.com/crazyjamy/dustgame/blob/52efc69/web/economy.mjs#L36-L60), [공간 이동](https://github.com/crazyjamy/dustgame/blob/52efc69/web/galaxy-zones.mjs)을 대조했다. [변경 기록](log.md#stellar-7-4)

- [50종 검사](../raw/2026-12-25-stellar-7-4/favorites.cjs)와 [취향별 목록](../raw/2026-12-25-stellar-7-4/favorites.json). 종마다 한 마리씩 가까이·경계·멀리·다른 공간·미설치 5조건이다. Lv.3의 기억을 두 번 관찰해 중복 여부를 확인하고 설치한 네 조건의 미수령 골드를 대조했다. 10종 선호 가구 전체의 행동을 그린 것은 아니다.
- [단일 HTML](../raw/2026-12-25-stellar-7-4/sky.html) · [화면](../raw/2026-12-25-stellar-7-4/stage.tpl) · [시안 로직](../raw/2026-12-25-stellar-7-4/life.js) · [조립](../raw/2026-12-25-stellar-7-4/pack.cjs) · [검사](../raw/2026-12-25-stellar-7-4/verify.cjs) · [결과](../raw/2026-12-25-stellar-7-4/results.txt). 시안 폴더에서 GAME은 playwright-core와 esbuild가 설치된 게임 저장소, PUB은 git archive로 추출한 52efc69의 web 절대 경로다. node pack.cjs, node verify.cjs, node favorites.cjs 순으로 재현한다.
- 결과의 m은 0부터 가까이·멀리·다른 공간·미설치, cycle은 순환 여부, priority는 비교용 가구 우선이다. Chrome 터치 모사 320×568, 390×844, 430×932에서 20·50마리, 취소·별만·가구만·동행·중단·수령을 검사했다. 430은 동작 줄이기다. 50마리의 두 시간표는 1초 간격으로 전개해 화면에 나온 별의 중심과 완료 수를 확인했다. 390에서 직접 6초 놀이도 검사했다. 실제 사람의 반응 구분, 피로도와 실기기 성능은 미확인이다.

<a id="stellar-7-3"></a>

## 2026-12-25 · 7-3 은하계별 생활과 이동

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 로드맵](stellar-life-backlog.md#thread-7-3)

[7-2 원본](../raw/2026-12-25-stellar-7-2/sky.html)의 원화, 배경, 감정 모션과 차례를 활용했다. [7-3 시안](../raw/2026-12-25-stellar-7-3/sky.html)에는 공개 83의 [초기 상태](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-engine.mjs), [공간](https://github.com/crazyjamy/dustgame/blob/52efc69/web/galaxy-zones.mjs), [골드](https://github.com/crazyjamy/dustgame/blob/52efc69/web/economy.mjs), [반짝이](https://github.com/crazyjamy/dustgame/blob/52efc69/web/daily-sparkles.mjs) 함수를 포함했다. 직접 작성한 시간표·공간별 선택·이사 미리보기·도착 표현·수첩은 기획 실험이다. [변경 기록](log.md#stellar-7-3)

- [현행 선택](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust.mjs#L2434-L2446) · [다중 이동](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust.mjs#L2533-L2564) · [추천 배치](https://github.com/crazyjamy/dustgame/blob/52efc69/web/related-zones.mjs) · [생활 이웃](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-life.mjs#L87-L96). [공개판 로컬 검사](../raw/2026-12-25-stellar-7-3/public.cjs)와 [결과](../raw/2026-12-25-stellar-7-3/public.txt)는 390px에서 4-10의 합성 저장을 썼다. 이 검사에서만 솔라 1, 밤이 2, 달이 3번이다. 시안은 밤이 1, 달이 2, 솔라 3번이다.
- [시안 검사](../raw/2026-12-25-stellar-7-3/verify.cjs) · [결과](../raw/2026-12-25-stellar-7-3/results.txt). Chrome 터치 모사 320×568, 390×844, 430×932이며 마지막은 동작 줄이기다. 5분 경로는 1초 간격으로 계산했다. again은 12초 이후 밤이·솔라, moon은 밤이·달이, all은 모든 공간의 전체 완료 수, ready는 미수령 골드다. [경계 검사](../raw/2026-12-25-stellar-7-3/boundaries.cjs) · [결과](../raw/2026-12-25-stellar-7-3/boundaries.txt)는 두 규모 × 6시점 × 2목적지 × 동행 여부다.
- 재현하려면 시안 폴더에서 GAME에 playwright-core와 esbuild가 설치된 게임 저장소 절대 경로, PUB에 git archive로 추출한 52efc69의 web 경로를 지정한다. node public.cjs, node verify.cjs, node boundaries.cjs를 실행한다. 실제 사용자 저장과 실서버를 사용하지 않았다. 30초 만족도, 실제 재방문과 장기 애착은 미확인이다.

<a id="public84"></a>

## 2026-12-25 · 공개 84 실서버 확인

- **테스트** 공개 트리 전체 1,223개 통과, 실패와 건너뜀 0. 실서버 `index.html`, `VERSION.json`, `dust.css`, `dust-growth.css`, 화면 묶음 `game-d366244809ac9035.mjs`가 로컬 공개 빌드와 바이트 단위로 같았다.
- **화면** 실서버에서 새 게임을 Chrome 390px와 1280px로 열어 되풀이되는 동작을 셌다. 장식 효과를 끄면 5개(별 넷, 떠다니는 골드 하나), 켜면 40개, 움직임 줄이기는 0개다. 바꾸기 전 공개 83은 끈 상태에서 9개였다.
- **미확인** 실기기, 앱(Capacitor) 화면, 별과 설치물이 많은 은하계.

<a id="index-guide"></a>

## 2026-12-25 · 전체 목차 정리

최근 소식 열 건과 문서 목록만 [전체 목차](index.md)에 남기고, 나머지 소식과 이전 시안 목록은 문구를 바꾸지 않고 [지난 소식](index-history.md)으로 옮겼다. 정리 전 문서 목록도 그 문서 끝에 보존했다.

<a id="overview-guide"></a>

## 2026-12-25 · 게임 개요 정리

- 별 50종, 별자리 88종, 설치물 20종, 은하계 100레벨, 별 자리 2~200, 설치물 자리 2~23, 공간 11개, 시작 골드 60과 반짝이 6개, 모아 80개를 공개 83([52efc69](https://github.com/crazyjamy/dustgame/tree/52efc69/web)) 코드를 실행해 확인했다.
- 홈 그림은 같은 코드를 로컬 Chrome 390px에서 새로 시작해 찍었다. 말투 예시는 이전 문서의 제안을 그대로 옮겼다.

<a id="open-guide"></a>

## 2026-12-25 · 확인할 사항 정리

- 공개 83([52efc69](https://github.com/crazyjamy/dustgame/tree/52efc69/web)) 코드와 [공개 이력](release-history.md)을 이전 문서의 열린 항목과 대조했다. [해결을 확인한 항목](open-questions.md#oq-done)마다 근거를 적었다.
- 저장 잠금, 나리, 배웅, 공간, 가구, 손님, 탐험 관련 게임 테스트 550개가 통과했다. 두 탭의 동시 저장이나 저장 실패를 화면에서 다시 재현하지는 않았다.
- 앱 실행과 실기기 상태는 위키 기록만 확인했다.

<a id="galaxy-guide"></a>

## 2026-12-25 · 은하계 성장 이야기 정리

- [원고 문서](galaxy-story-texts.md)의 100편은 공개 83([52efc69](https://github.com/crazyjamy/dustgame/tree/52efc69/web))의 데이터에서 만들고, 만든 뒤 제목과 본문, 관측 노트, 자료 링크, 보상을 다시 한 글자씩 비교했다. 영어는 빠진 문장이 없는지만 확인했다.
- 해금, 읽음, 보상 규칙은 코드에서 확인했다. 로컬 Chrome 390px에서 Lv.21로 맞춘 기록을 열어 안 읽은 이야기 바로가기, 읽음 저장, Lv.20 보상을 받을 때 장식이 바뀌는 것을 확인했다. 실기기는 확인하지 않았다.
- 이야기와 은하계 성장 관련 게임 테스트 133개가 통과했다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/story-83)

<a id="sky-guide"></a>

## 2026-12-25 · 별자리 이야기 정리

- 위키 원고 88종의 별자리 이름, 제목, 이야기 440편, 관측 노트 440개, 완성 엽서 문구와 그림 설명을 공개 83([52efc69](https://github.com/crazyjamy/dustgame/tree/52efc69/web))의 데이터와 한 글자씩 비교했다. 다른 곳은 없었다. 영어 문장은 비교하지 않았다.
- 같은 코드로 서울 50종, 먼 하늘 38종, 관측 별점 합계 461개를 셌다. 탐험별 적립은 코드에서 확인했고 원정을 직접 보내 보지는 않았다.
- 별자리 관련 게임 테스트 43개가 통과했다. 달력 그림은 로컬 Chrome 390px에서 새로 시작한 기록으로 찍었다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/sky-83)

<a id="play1225"></a>

## 2026-12-25 · 배포 기준 동기화

정기 플레이 검사에서 [저장과 배포](../raw/2026-12-25-qa/beforesave-release.png)와 [QA 상단](../raw/2026-12-25-qa/beforeqa.png)의 공개 82 표시를 [공개 83 이력](release-history.md#public83) 및 [버전 파일](https://github.com/crazyjamy/dustgame/blob/52efc6941d8eb20bb1db9eca8461cb8c402a49b2/web/VERSION.json)과 비교했다. 공개판 52efc69와 테스트판 4e29da8의 격리 빌드는 각각 실제 HTML·버전 파일·스크립트·스타일 24개와 일치했다. 게임과 운영 정책은 그대로다.

<a id="motion-guide"></a>

## 2026-12-25 · 모션과 접근성 정리

- 로컬 Chrome에 공개 83([52efc69](https://github.com/crazyjamy/dustgame/tree/52efc69/web))을 띄우고 390px와 1280px에서 기본, 기기의 동작 줄이기, 게임의 움직임 줄이기, 반짝이 장식 효과 끄기를 비교했다. 설정 팝업 열기와 닫기, 버튼 올림과 누름을 쟀다.
- 새로 시작한 은하계에서 되풀이되는 애니메이션은 기본 40개, 두 가지 움직임 줄이기 0개, 장식 효과 끄기 9개였다. 남은 9개는 별의 이동과 호흡, 그림자, 선택한 별의 빛, 별 주변과 배경의 반짝임, 떠다니는 골드였다. 별과 설치물이 늘면 개수도 달라진다.
- 탭, 필터, 엽서, 재화, 토스트의 시간은 코드에서 확인했고 화면에서 재지 않았다. 실기기도 확인하지 않았다.
- 공개 83 코드에서 모션 관련 테스트 22개가 통과했다. 그림은 잰 시간으로 그렸다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/motion-83)

<a id="type-guide"></a>

## 2026-12-25 · 글자와 여백 정리

- 로컬 Chrome에 공개 82([a6ed7e6](https://github.com/crazyjamy/dustgame/tree/a6ed7e6/web))를 띄우고 팝업 안에 역할별 예문을 넣어 390px와 1280px에서 크기, 줄 높이, 굵기, 서체를 쟀다. 실제 이야기 화면을 하나씩 열어 잰 값은 아니다.
- 서체 요청에는 고딕 400·500·600·700·800과 명조 400·500만 있다. 같은 문장을 그려 채워진 정도를 비교하니 650과 700이 같았다. 다른 브라우저와 실기기에서는 비교하지 않았다.
- 견본은 같은 토큰과 서체로 그렸다. 게임 화면을 찍은 것이 아니다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/type-82)

<a id="stellar-7-2"></a>

## 2026-12-25 · 7-2 화면 밀집과 모바일 성능

고양이 개발자 제니 · 프로젝트 담당자 요청 · [검토 결과와 다음 단계](stellar-life-backlog.md#thread-7-2)

[7-1 시안](../raw/2026-12-25-stellar-7-1/sky.html)의 원화·배경·감정 표현·시간표와 [4-11 조건](stellar-life-backlog.md#thread-4-11)을 이어 받았다. [변경 기록](log.md#stellar-7-2)

- [공개 82](../raw/2026-12-25-stellar-7-2/public82.json) · [공개 83](../raw/2026-12-25-stellar-7-2/public83.json) · [공개판 검사](../raw/2026-12-25-stellar-7-2/public.cjs) · [버튼 분류](../raw/2026-12-25-stellar-7-2/mask.cjs) · [재검사](../raw/2026-12-25-stellar-7-2/mask.json). [공개 83 홈](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust.mjs#L395)과 [생활 배치](https://github.com/crazyjamy/dustgame/blob/52efc69/web/dust-life.mjs)를 대조했다. 공개 82 결과를 보존하고 83부터 골드 슬롯·일일 반짝이 구분을 추가했다. 합성 저장은 격리된 Chrome 문맥에서만 사용했다.
- [시안](../raw/2026-12-25-stellar-7-2/sky.html) · [터치와 성능 검사](../raw/2026-12-25-stellar-7-2/verify.cjs) · [18조건 수치](../raw/2026-12-25-stellar-7-2/results.json) · [430 재검사](../raw/2026-12-25-stellar-7-2/repeat.cjs) · [재측정 수치](../raw/2026-12-25-stellar-7-2/repeat.json) · [선택 검사](../raw/2026-12-25-stellar-7-2/pin.cjs) · [결과](../raw/2026-12-25-stellar-7-2/pin.txt). M은 0부터 6마리, 12마리, 전원이다. 매 장면의 25지점은 가로·세로 각각 −12, −6, 0, 6, 12 CSS px이다. 얼굴 가림은 SVG 중심의 폭 44%, 높이 32% 사각형끼리의 교차로 근사했다. 선택 번호와 자리, 차례를 바꾼 74,880개 계산 및 동작 줄이기에서 놀이 중 표시 수 변경도 확인했다.
- 시안 폴더에서 GAME에 playwright-core와 esbuild가 설치된 게임 저장소 경로, PUB에 git archive로 추출한 52efc69의 web 경로를 지정한다. node public.cjs, node mask.cjs, node verify.cjs, node pin.cjs, node repeat.cjs 순으로 각각 실행한다. 공개판 검사는 약 6초, 시안의 프레임은 1.8초와 재검사 3초 구간이다. 메모리는 쓰레기 수집 후 CDP Runtime.getHeapUsage의 usedSize다. GPU와 전체 프로세스는 제외한다. 5분 검사는 18차례를 건너가며 계산했다. 장시간 실행이나 실기기 검증은 하지 않았다.

<a id="token-guide"></a>

## 2026-12-25 · 기초 토큰 정리

- 값은 공개 82 커밋 [a6ed7e6](https://github.com/crazyjamy/dustgame/tree/a6ed7e6/web)의 `color-tokens.css`에서, 쓰는 곳은 같은 커밋에서 불러오는 CSS에서 확인했다.
- 로컬 Chrome에 공개 82를 띄워 390, 800, 1280px에서 여백 토큰과 하단 메뉴, 상단 메뉴, 팝업, 토스트의 모서리와 배경을 쟀다. 팝업은 설정 화면으로 확인했다. 휴대폰 실기기에서는 재지 않았다.
- 간격 선언 840개 중 토큰을 쓴 것은 285개다. 나중에 다른 규칙이 덮어쓰는 선언도 포함한 수다.
- 공개 82 사본에서 `npm run test:design` 29개가 통과했다.
- 견본은 같은 커밋의 토큰으로 그렸다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/token-82)

<a id="stellar-7-1"></a>

## 2026-12-25 · 7-1 다수 생활 구조 비교

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 로드맵](stellar-life-backlog.md#thread-7-1)

[인계 조건](stellar-life-backlog.md#resume-7-1) · [변경 기록](log.md#stellar-7-1) · [시안](../raw/2026-12-25-stellar-7-1/sky.html) · [검사 코드](../raw/2026-12-25-stellar-7-1/verify.cjs) · [결과](../raw/2026-12-25-stellar-7-1/results.txt)

- [6-9 원본](../raw/2026-12-25-stellar-6-9/night.html)의 은하계 배경, 50종 SVG와 도감 정보, 세 친구의 감정 표현, 18개 시작 시각을 활용했다. 새 시안의 행동과 짝은 고정 순서다. 직접 놀이 기억은 이번 실행에만 남는다. 시간표를 멈추는 메뉴, 직접 놀이와 겹친 사건, 장기 부재와 저장은 무입력 집계 밖이다.
- 공개 82 [공간](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/galaxy-zones.mjs), [생활](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust-life.mjs#L87-L96), [표시](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust.mjs#L395), [수용량](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/rooms.mjs#L52), [생산](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/economy.mjs#L33-L55)을 대조했다. 테스트판 기준은 73e9895다. 별도 은하계의 성장·재화를 새로 나누지 않고 기존 다섯 공간으로 생활 분리만 모사했다.
- 재현은 게임 저장소의 a6ed7e6에서 git archive로 web의 mjs 파일을 임시 폴더에 풀고 시안 폴더에서 GAME에 playwright-core가 설치된 게임 저장소 절대 경로, PUB에 추출한 web 절대 경로를 지정해 node verify.cjs를 실행한다. Chrome 터치 모사 3크기 × 2규모 × 3조건에서 검색을 열고 달이를 입력해 선택했다. 18/18 성공, 0.090~0.180초는 자동 입력 시간이다. 도감에서 밤이 선택과 6초 놀이 완료도 확인했다.
- 5분은 시간표 계산이다. 결과의 M은 0 한곳, 1 분산 고정, 2 순회다. miss는 미등장, idle은 전체 차례 없음, off는 화면 내 차례 없음이다. 각 공간 내 두 별 조합을 검사했다. 공개 goldProduction에 같은 개체별 xp 0, Lv.40, 가구 없음, 첫 생산까지 한 주기, 300초 미수령을 넣고 공간만 바꿔 개체별로 대조했다. HTML은 생산 참여 수만 표시한다. 실제 게임 저장·수령이나 실기기 성능은 검사하지 않았다.

<a id="color-guide"></a>

## 2026-12-25 · 색상과 명도 정리

- 값은 공개 82 커밋 [a6ed7e6](https://github.com/crazyjamy/dustgame/tree/a6ed7e6/web)의 `color-tokens.css`, `action-surfaces.css`, `card-surfaces.css`, `galaxy-theme-1.css`~`galaxy-theme-4.css`, `notebook-layout.css`, `level-horizon.mjs`, `galaxy-looks.css`에서 확인했다.
- 명도 대비는 불투명한 색 값으로 계산했다. 화면을 재서 얻은 값이 아니다.
- 나리의 연보라와 살구색은 2026-12-23 [4a30c07](https://github.com/crazyjamy/dustgame/commit/4a30c07)과 [3578bb7](https://github.com/crazyjamy/dustgame/commit/3578bb7)에서 들어갔다.
- 견본과 지평선 그림은 같은 커밋의 토큰과 그리기 함수를 로컬 Chrome에서 그려 저장했다. 게임 화면을 찍은 것이 아니다. 공방 배경 네 장은 귀환의 은하계 위에 겹쳤다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/color-82)
- 공개 82 사본에서 버튼, 카드, 지평선, 공방 테스트 49개가 통과했다.

<a id="resume-7-1"></a>

## 2026-12-25 · 새 스레드 인계 자료

고양이 개발자 제니 · 프로젝트 담당자의 진행 상황 정리 요청을 요약했다. [로드맵](stellar-life-backlog.md#stellar-plan-10)과 [6-9 실험 기록](#stellar-6-9)을 바탕으로 [7-1 시작 지점](stellar-life-backlog.md#resume-7-1)을 정리했다. 7-1의 비교 조건은 제안이며 새 실험 결과나 구현 승인은 없다. [변경 기록](log.md#resume-7-1)

<a id="stellar-6-9"></a>

## 2026-12-25 · 6-9 통합 체험과 5분 경로 대조

고양이 개발자 제니 · 프로젝트 담당자 요청 · [판단과 로드맵](stellar-life-backlog.md#thread-6-9) · [변경 기록](log.md#stellar-6-9)

[단일 HTML](../raw/2026-12-25-stellar-6-9/night.html)에 [도감 기준](stellar-life-backlog.md#thread-5-4), [표정과 모션](../raw/2026-12-25-stellar-6-6/night.html), [생활과 복귀](../raw/2026-12-25-stellar-6-8/night.html)를 이었다. 공개판 82의 [생활 처리](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust-life.mjs#L212-L234)와 [감정 정책](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/star-emotion-policy.mjs)을 참조했다. 시안의 시간표와 부재 계산은 실험용이다. 긴 부재는 처음 600초까지만 사건을 계산하고 지난 시간을 건너뛴다. 브라우저 로컬 저장소에 시안 전용 키 stellar69.sky.v1을 쓰며 관찰 메모는 직접 내려받아 보관한다.

- [실시간 5분 검사](../raw/2026-12-25-stellar-6-9/watch.cjs) · [기록](../raw/2026-12-25-stellar-6-9/watch.txt). Chrome 오프라인 390×844 두 화면에서 무입력과 지정 행동을 동시에 실행했다. [실제 닫기와 다시 열기](../raw/2026-12-25-stellar-6-9/return.cjs) · [96초 부재 기록](../raw/2026-12-25-stellar-6-9/return.txt)에서 밤이의 구름과 솔라의 응답, 첫 선택, 흔적 종료를 확인했다.
- [최종 경로 검사](../raw/2026-12-25-stellar-6-9/paths.cjs) · [시간별 결과](../raw/2026-12-25-stellar-6-9/paths.txt). 실시간 검사 도중 기록 메뉴, 긴 부재 처리, 다음 주기 순서와 화면 겹침을 손봤다. 최종 파일에서 시간을 앞당겨 두 경로의 5분 완료 수와 조합이 일치하는지 확인하고 시작 시각 271개씩 세 친구의 대기 시간을 계산했다.
- [화면과 상태 검사](../raw/2026-12-25-stellar-6-9/verify.cjs) · [결과](../raw/2026-12-25-stellar-6-9/results.txt). 320·360·390·430px 폭에서 중심점 총 7,212개와 친구·놀이·부재 조합 총 72건을 검사했다. 재현 시 GAME 환경 변수에 dustgame 경로를 지정하고 시안 폴더에서 Node로 각 검사 파일을 실행한다. Chrome과 playwright-core를 사용했다. 실기기 조작성과 사람이 자발적으로 돌아오는지는 확인하지 못했다.

<a id="art-guide"></a>

## 2026-12-25 · 원화와 아이콘 정리

- 수치는 공개 82 커밋 [a6ed7e6](https://github.com/crazyjamy/dustgame/tree/a6ed7e6/web)의 `star-art.mjs`, `star-eyes.mjs`, `dust.mjs`, `icons.mjs`, `space-items.mjs`, `furniture-designs.mjs`, `ornament-variants.mjs`, `ui-icons.mjs`와 스타일에서 확인했다.
- 별빛 분광기와 궤도 실험실의 장식 좌표는 테스트판 수정 커밋 [c6c53ee](https://github.com/crazyjamy/dustgame/commit/c6c53ee541f4d903e248c0c3727acb7486fd3ca8)와 공개 82가 같다.
- 그림표 네 장은 같은 커밋의 원화 함수를 로컬 Chrome에서 그려 저장했다. 게임 화면을 찍은 것이 아니며 방의 빛과 움직임은 뺐다. [그림 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/wiki/design/assets/art-82)
- 공개 82 사본에서 눈, 실루엣, 장식, 골드 원화 테스트 7개가 통과했다.
- 아이콘 사용처는 코드 검색으로 확인했다. 실행 중에만 정해지는 이름은 놓칠 수 있어 `menu4`, `send`, `moon`, `upgrade`는 ‘찾지 못함’으로 적었다.
- 글꼴은 공개 82의 `dust.css`와 `LICENSES.md`에 Noto Sans KR과 Noto Serif KR만 있다. DM Sans를 뺀 기록은 [12-15 테스트판](log-2026-12-11.md#story-fonts-15)에 있다.

<a id="roadmap-guide"></a>

## 2026-12-25 · 주간 UX 로드맵 정리와 12·13단계 결과

- 단계별 공개 여부는 [배포 이력](release-history.md)과 [2026-12-11~12-20 변경 기록](log-2026-12-11.md)에서 대조했다.
- 12·13단계의 원본은 프로젝트 담당자 컴퓨터의 `Dustgame-QA-20261218/stage12-performance/12단계-기록-초안.md`와 `Dustgame-QA-20261218/stage13-ux/13단계-검수-결과.md`다. 2026-12-18에 측정했으며 이번에 다시 재지 않았다. 원자료는 이 저장소에 넣지 않았다.
- 먼 하늘 원정 90·90·135초와 재료 할인 최대 20개는 공개 82의 [economy-support.mjs](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/economy-support.mjs)에서 확인했다.
- 14단계 결과는 공개 82 코드를 로컬에서 열어 확인했다. 은하계 Lv.20, 별 한 마리인 임시 저장으로 한국어 320·390·1280px, 영어 320·390px을 봤다. 다섯 화면 모두 두 시간 뒤 다시 들어오면 수첩 대신 토스트가 떴고, 확장 카드는 접혀 있었다. 가로 넘침과 페이지 오류는 0건이었다. 상점 높이는 영어 320px이 3,352px로 가장 길었다. 저장 조건이 달라 14-6의 높이와 직접 비교하지 않는다.

<a id="stellar-6-8"></a>

## 2026-12-25 · 6-8 놀이 흔적과 재입장

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-25 · [판단과 다음 작업](stellar-life-backlog.md#thread-6-8) · [이력](log.md#stellar-6-8)

- 프로젝트 담당자의 후속 요청과 [6-7](#stellar-6-7)을 바탕으로 만든 [독립 HTML](../raw/2026-12-25-stellar-6-8/night.html). 이전 원화·배경·두 놀이와 수첩 문구를 유지했다. [공개 82 부재 기록](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust-life.mjs#L212-L234)과 [복귀 안내](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust.mjs#L3737-L3751)를 대조했다. 공개판의 1분 기준, 읽음과 수령은 바꾸지 않았다.
- 시안 전용 localStorage 키 stellar68.return.v1에 선택한 별과 놀이, 조건, 부재 시각, 방문 단계, 첫 관찰 행동과 복귀 이유 선택을 보관한다. 자유 입력은 현재 창에만 남는다. 같은 브라우저의 같은 파일 기준이며 ‘처음부터’는 이 키만 지운다. 저장이 차단되면 같은 탭에서 체험한다. 화면 가림과 페이지 종료 신호를 사용하므로 강제 종료, 기기 시각 변경과 다중 탭은 신뢰할 수 없다. 관찰 도중 다시 열면 중단으로 표시한다. 실제 게임 데이터와 연결하지 않는다.
- [검사 코드](../raw/2026-12-25-stellar-6-8/verify.cjs) · [검사 결과](../raw/2026-12-25-stellar-6-8/results.txt). 자료 폴더에서 GAME 환경 변수에 dustgame 절대 경로를 설정하고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 개체 2 × 놀이 2 × 좌우 2 × 복귀 상황 6 × 표시 방식 2를 각각 검사했다. 75초와 완료 후 24시간 경계, 네 가지 첫 행동, 기록 유지, 중단, 새로고침과 저장 제한도 확인했다. 시간 이동과 함수 호출을 포함한다.
- [실시간 재입장 검사](../raw/2026-12-25-stellar-6-8/watch.cjs) · [기록](../raw/2026-12-25-stellar-6-8/watch.txt). node watch.cjs로 390×844 두 조건에서 밤이와 구름을 그리고 탭을 닫았다. 약 78.6초 뒤 같은 파일을 다시 열어 같은 수첩 문장과 서로 다른 흔적 표시를 확인했다. 이후 무입력 30초 동안 행동 기록은 두 조건 모두 비어 있었다. 부재 시간은 실제 측정값이고 부재 중 사건은 시안이 계산한 예시다. 실제 기기와 사람의 재방문 효과는 미확인이다.

<a id="nari-guide"></a>

## 2026-12-25 · 나리 미션 기준의 공개 82 대조

- 추천 순서는 공개 82의 [nari-growth.mjs](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/nari-growth.mjs)와 [progression.mjs](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/progression.mjs), 처음 안내는 [nari-journey.mjs](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/nari-journey.mjs)에서 읽었다.
- 설치물 20종의 레벨과 조건, 송신기 없음·Lv.1·2·10의 고마움(3·4·4·8개)은 해당 모듈을 실행해 표와 대조했다. 모두 같았다.
- 공개 82 코드를 로컬에서 390px 한국어로 열어 새 게임, 행성 고리 받기 직전, 은하계 Lv.3에서 재화가 모자랄 때와 충분할 때의 나리 화면을 확인했다. 네 경우 모두 탭이 없었고 페이지 오류는 0건이었다.
- 상태 9가지를 넣어 추천 함수를 실행했고, 나온 순서가 문서의 표와 맞았다. 16개를 모두 화면에서 띄워 보지는 않았다.

<a id="stellar-6-7"></a>

## 2026-12-25 · 6-7 부재 중 이야기

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-25 · [판단과 다음 작업](stellar-life-backlog.md#thread-6-7) · [이력](log.md#stellar-6-7)

- 프로젝트 담당자의 후속 요청과 [6-6 인수인계](stellar-life-backlog.md#thread-6-6). [독립 HTML](../raw/2026-12-25-stellar-6-7/night.html)은 [6-3](#stellar-6-3)의 두 놀이와 [6-5](#stellar-6-5)의 배경·원화·기본 표정을 활용한다. 공개 82 a6ed7e6의 [resumeLife](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust-life.mjs#L212-L234)와 [복귀 알림 및 생활 수첩 안내](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/dust.mjs#L3737-L3751)를 코드로 대조했다. 미리보기 73e9895는 커밋만 확인했다.
- 시안 전용 localStorage 키 stellar67.oneVisit.v1에 완료한 놀이와 개체 선택, 조건, 좌우 배치와 방문 단계를 둔다. 같은 입력으로 부재 사례를 다시 계산하고 식별자로 구분한다. 저장할 수 없는 브라우저에서는 같은 창에서 이어 본다. 자유 답과 첫 관찰 메모는 창에만 남고 ‘처음부터’는 시안 키만 지운다. 실제 계정, 날짜별 일지 누적, 다중 탭 동기화와는 연결하지 않았다.
- [검사 코드](../raw/2026-12-25-stellar-6-7/verify.cjs) · [결과](../raw/2026-12-25-stellar-6-7/results.txt) · [작은 화면](../raw/2026-12-25-stellar-6-7/320.png). 자료 폴더에서 GAME에 dustgame 절대 경로를 설정하고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 개체 2 × 놀이 2 × 좌우 2 × 부재 상황 6 × 표시 2를 각각 시간 이동으로 검사했다. 중단, 저장 제한, 새로고침, 조기 종료, 수첩과 첫 선택 기록도 별도로 확인했다.
- [실시간 검사](../raw/2026-12-25-stellar-6-7/watch.cjs) · [결과](../raw/2026-12-25-stellar-6-7/watch.txt). node watch.cjs로 390×844에서 밤이와 구름 그리기를 마치고 모의 5분 뒤 두 조건의 30초를 무입력으로 관찰했다. 먼저 표시한 글은 약 8초 후 사라졌고 조용한 조건에서는 자동 표시되지 않았다. 양쪽 모두 별 선택과 수첩 열기는 없었다. 실기기와 실제 부재·재방문, 글을 읽었는지는 미확인이다.

<a id="public82"></a>

## 2026-12-25 · 공개 82 확인

[공개 게임](https://crazyjamy.github.io/dustgame/)의 빌드가 `1.13.81-7ab4f896-public.82`이고 진입 파일 `game-3a260f176aa1ab00.mjs`가 로컬 빌드와 같은 것을 확인했다. [배포 이력](release-history.md#public82). `npm test` 공개 1,219개, 병합한 테스트판 1,233개 통과, 실패와 건너뜀 0개. `npm run test:design:browser` 통과.

도안과 재료를 갖춘 시험 기록을 넣은 Chrome에서 390px 한국어·영어와 1280px 한국어로 모은 별 → 수집, 작은 상점 → 탐험 재료를 열었다. 두 버튼이 같은 파랑이었고, 모은 별에서 제작하면 재료 3개가 차감됐다. 실제 휴대전화에서는 확인하지 않았다.

<a id="components-guide"></a>

## 2026-12-25 · 컴포넌트 기준의 공개 81 대조

- 공개 81의 [컴포넌트 가이드](https://github.com/crazyjamy/dustgame/blob/a3b44a6/COMPONENT-GUIDE.md)를 [버튼](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/action-surfaces.css), [카드](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/card-surfaces.css), [이야기 행](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/story-timeline.mjs), [모바일 팝업](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/mobile-dialog.css), [화면 코드](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/dust.mjs)와 비교했다. 둘이 다르면 코드를 따랐다. 가이드의 처음 안내 ‘네 장’과 팝업 최대 500px이 그런 경우다.
- 공개 81의 도안 제작 버튼은 `destinationCards`에서 보상 색, `blueprintCard`에서 주요 색이다. 담당자 결정에 따라 [테스트판 bb92494](https://github.com/crazyjamy/dustgame/commit/bb92494)에서 주요 색으로 맞췄다. `npm test` 1,233개와 `npm run test:design:browser`를 통과했다. 테스트판 배포 화면에서 390px 한국어·영어와 1280px 한국어로 두 버튼의 색과 제작 뒤 재료 차감을 확인했다.
- 크기와 간격은 스타일 값으로 확인했다. 게임을 새로 플레이하거나 화면을 재지 않았다.

<a id="stellar-6-6"></a>

## 2026-12-25 · 6-6 감정과 기존 모션

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-25 · [판단과 다음 실험](stellar-life-backlog.md#thread-6-6) · [이력](log.md#stellar-6-6)

- 프로젝트 담당자의 후속 요청과 [6-5](#stellar-6-5) 인수인계에 따른 [독립 HTML](../raw/2026-12-25-stellar-6-6/night.html). 기존 시안의 원화, 배경과 처음 30초의 빛 놀이·낮잠을 사용했다. 표정만 분리하기 위해 무작위 눈 깜빡임을 껐다. 첫 관찰 뒤 비교는 10초 놀이를 반복해서 보는 구성이다.
- [공개 82](release-history.md#public82) a6ed7e6의 [공용 표정 경로와 전환](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/gift-face-tween.mjs), [동작과 성격별 강도](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/gift-motion.mjs), [반응 우선순위](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/star-emotion-policy.mjs)를 사용했다. Lv.3 공용 얼굴을 기준으로 편안함·기쁨을 비교한다. 겹침 검사는 귀환에 안도, 이야기에 호기심, 첫 손길에 기쁨, 선물에 일반 선물 동작을 사용한다. [실제 적용 경로](https://github.com/crazyjamy/dustgame/blob/a6ed7e6/web/live-star-motion.mjs) 중 공용 표정과 우선순위만 대조했다. 미리보기 bb92494는 커밋만 확인했다.
- [자동 검사](../raw/2026-12-25-stellar-6-6/verify.cjs) · [결과](../raw/2026-12-25-stellar-6-6/results.txt). 자료 폴더에서 GAME 환경 변수에 dustgame 절대 경로를 설정하고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 10초를 0.01초 간격으로 대조했다. 각 화면 1,001시점에서 세 조건의 빛 SVG와 몸의 위치·변환이 일치했다. 서로 다른 표정 경로, 잔광과의 비중첩, 기록 화면과 개체별 선택도 확인했다. 두 개체 × 먼저 시작한 5종 × 뒤에 요청한 5종 × 4화면으로 200건을 검사했다. 우선순위와 종료 뒤 표정 레이어 투명도 및 동작 해제를 확인했다.
- [실시간 검사](../raw/2026-12-25-stellar-6-6/watch.cjs) · [상태 기록](../raw/2026-12-25-stellar-6-6/watch.txt). node watch.cjs로 390×844에서 세 조건을 고정해 각각 약 30초간 입력 없이 확인했다. 상태를 50ms 간격으로 읽어 전환 시각은 근삿값이다. 실제 휴대전화와 사람의 인식·선호, 공개 게임 전체 반응 흐름은 미확인이다.

<a id="stellar-6-5"></a>

## 2026-12-25 · 6-5 함께 노는 사건

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-25 · [기획 판단](stellar-life-backlog.md#thread-6-5) · [변경 기록](log.md#stellar-6-5)

- 프로젝트 담당자의 다음 단계 요청. [독립 HTML](../raw/2026-12-25-stellar-6-5/night.html)은 [6-4](#stellar-6-4)의 배경·원화·표정과 [6-2](#stellar-6-2)의 B 시간표를 이용했다. [공개 81 감정 우선순위](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/star-emotion-policy.mjs)의 손길 우선 원칙을 참고했다. 시안의 궤적, 두 별의 짝과 대답, 임시 이탈은 실험용이다.
- [검사 코드](../raw/2026-12-25-stellar-6-5/verify.cjs) · [결과](../raw/2026-12-25-stellar-6-5/results.txt) · [320 화면](../raw/2026-12-25-stellar-6-5/320.png). 자료 폴더에서 GAME 환경 변수에 dustgame 절대 경로를 설정하고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 조건 3종 × 놀이 6번 × 중단 시점 5곳 × 상황 4종(보낸 별·받은 별·구경하는 별을 누름, 상대 이탈)을 각각 검사했다. 화면별로 360건이며 시간 이동과 함수 호출을 사용했다. 별도 버튼 조작으로 이탈·손길·기록·재시작을 확인했다. 6-2 원본과 시작 시각·행동·주인공 18건이 일치했다. 결과의 repeat와 ends 내부 숫자 쌍은 재등장 수와 바로 전 차례와 겹친 수다.
- [실시간 검사](../raw/2026-12-25-stellar-6-5/watch.cjs) · [기록](../raw/2026-12-25-stellar-6-5/watch.txt). node watch.cjs로 390×844에서 첫 조건을 각각 고정해 두 번 관찰했다. 30초간 무입력으로 인사에서는 밤이와 솔라가 차례로 웃고, 주고받기에서는 약 7.3초에 밤이가 다시 웃었다. 5분 수치는 예정표 계산이다. 실제 기기, 이용자의 이해와 만족도, 자발적 재방문은 미확인이다.

<a id="stellar-6-4"></a>

## 2026-12-25 · 6-4 친구 관계와 인사 대상

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-25 · [판단과 다음 실험](stellar-life-backlog.md#thread-6-4) · [이력](log.md#stellar-6-4)

- 프로젝트 담당자의 후속 요청과 [6-3 인수인계](stellar-life-backlog.md#thread-6-3)를 바탕으로 만들었다. [단일 HTML](../raw/2026-12-25-stellar-6-4/night.html)은 [6-3 시안](../raw/2026-12-24-stellar-6-3/night.html)의 배경·원화·눈과 입을 사용한다. 배치·인사 동작·시간표·관계 조건은 실험용이다.
- 공개 81 [생활 장면과 첫 만남 기록](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/dust-life.mjs)의 lifeScene은 거리 14 이내에서 목록의 첫 이웃을 짝으로 본다. [손길에 따른 답례](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/room-neighbor.mjs)의 nearestFriend는 같은 구역에서 만난 기록과 거리·표정·응답 가능 여부 등을 확인해 가까운 한 친구를 고른다. 시안은 둘의 거리 순서만 모의하며 공개판 거리 단위나 저장을 재현하지 않는다.
- [검사 코드](../raw/2026-12-25-stellar-6-4/verify.cjs) · [결과](../raw/2026-12-25-stellar-6-4/results.txt). 자료 폴더에서 GAME을 dustgame 절대 경로로 설정하고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 배치 4종 × 선택 3종 × 10차례의 답례 표정과 부재, 시각 이동, 재시작, 기록 화면을 검사했다. 배정 함수는 익숙한 개체 두 경우까지 24조합이다. 결과 배열은 배치 번호, 선택 번호, 인사 횟수 쌍, 다른 친구에게 인사를 시작한 첫 시각 순서다.
- [무입력 검사](../raw/2026-12-25-stellar-6-4/watch.cjs) · [기록](../raw/2026-12-25-stellar-6-4/watch.txt) · [화면 예시](../raw/2026-12-25-stellar-6-4/390.png). node watch.cjs로 390×844에서 실제 30초 동안 달이가 왼쪽과 오른쪽에서 한 번씩 답한 실행을 기록했다. 무작위 조건이라 재실행과 별도 촬영 화면의 주인공은 달라질 수 있다. 5분 결과는 고정 시간표와 시간 이동 검사다. 실제 기기, 사람의 판단과 장기 관계 누적은 미확인이다.

<a id="screens-guide"></a>

## 2026-12-24 · 화면별 기준의 공개 81 대조

- [공개 81의 화면 코드](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/dust.mjs)에서 탭 이름, 표시 순서, 노출 조건을 읽었다. 폭 기준은 [별빛 공방](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/galaxy-looks.css)과 [별 선택 창](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/wayfinding.css) 스타일에서 확인했다.
- 44px, 12px, 8px 같은 간격은 이전 공개 검증 기록을 옮겼다. 이번에 화면을 다시 재거나 플레이하지 않았다.
- 화면 이미지는 [공개 69](release-history.md#public69)와 [공개 78 재검사](#qa78-review) 자료다.

<a id="stellar-6-3"></a>

## 2026-12-24 · 6-3 두 밤의 놀이

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [판단과 다음 단계](stellar-life-backlog.md#thread-6-3) · [이력](log.md#stellar-6-3)

- 프로젝트 담당자의 다음 단계 요청. [5-3의 놀이](../raw/2026-12-24-stellar-5-3/night.html)와 [6-2](#stellar-6-2)의 배경·원화·표정·B 시간표를 활용한 [독립 HTML](../raw/2026-12-24-stellar-6-3/night.html)이다. 시안 전용 localStorage 키 stellar63.pending.v1에 완료한 놀이와 조건을 임시 보관한다. 저장 불가 시 같은 창에서 진행한다. 두 번째 밤 관찰을 마치면 지운다. 관찰 도중 새로고침하면 다시 입장할 수 있어 첫 체험만 비교한다. 자유 답과 체험 기록은 창을 닫으면 사라진다.
- [자동 검사](../raw/2026-12-24-stellar-6-3/verify.cjs) · [결과](../raw/2026-12-24-stellar-6-3/results.txt) · [작은 화면](../raw/2026-12-24-stellar-6-3/320.png). 자료 폴더에서 GAME을 dustgame 절대 경로로 두고 node verify.cjs를 실행한다. 6-2 원본과 18개 사건이 일치한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 각 32조합(개체·놀이·재현·진입 시점·좌우)을 시간 이동으로 확인했다. 조기 종료 3종, 첫날 취소·완료 후 새로고침, 첫 터치, 자유 답변과 조건 전환도 검사했다.
- [실시간 검사](../raw/2026-12-24-stellar-6-3/watch.cjs) · [기록](../raw/2026-12-24-stellar-6-3/watch.txt). node watch.cjs로 달이와 빛 굴리기를 마치고 재현 조건에서 390×844 화면을 무입력으로 30초 관찰했다. 약 12~18초에 달이에게만 놀이 궤적이 나타났다. 실제 기기, 다음 날의 자발적 복귀, 기억 인식과 애착은 미확인이다.

<a id="stellar-6-2"></a>

## 2026-12-24 · 6-2 생활 패턴 비교

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [결과와 다음 판단](stellar-life-backlog.md#thread-6-2) · [기록](log.md#stellar-6-2)

- 프로젝트 담당자의 후속 기획 요청과 [6-1](#stellar-6-1)에 따라 [독립 HTML](../raw/2026-12-24-stellar-6-2/night.html)을 만들었다. 배경·움브라·눈과 입 표현은 6-1, 솔라 원화는 [4-4](../raw/2026-12-24-stellar-4-4/stars-4-4.html)에서 가져왔다. 시간표와 동작은 새 실험용이다. [공개판 은하계 기준](room-furniture.md#current-preview)은 바꾸지 않았다.
- [검사 코드](../raw/2026-12-24-stellar-6-2/verify.cjs) · [시간표와 화면 측정](../raw/2026-12-24-stellar-6-2/results.txt) · [320 화면](../raw/2026-12-24-stellar-6-2/320.png). GAME 환경 변수에 dustgame 절대 경로를 설정하고 자료 폴더에서 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 390×844, 360×640(동작 줄이기), 430×932에서 3조건 × 2규모 × 601시점(0.5초 간격)을 검사했다. 작은 화면에서 비교 버튼이 접혀 문구를 줄였다. 별 중심 28,848회 좌표 검사에서 다른 대상에 닿은 경우 0회. 직접 자동 클릭은 조건마다 마지막 시점에 따로 확인했다. 일시 정지, 다른 순간, 도감 복귀와 수령 후 선택·시각, 종료·재시작도 확인했다.
- [실시간 검사](../raw/2026-12-24-stellar-6-2/watch.cjs) · [관찰 기록](../raw/2026-12-24-stellar-6-2/watch.txt). node watch.cjs로 390×844의 C안 100초부터 약 30초간 입력 없이 관찰했다. 밤이의 빛 놀이가 끝나고 솔라가 잠시 눈을 붙였다. 상태 0은 빛 놀이, 1은 살피기, 2는 휴식, -1은 대기다. 5분 전체 수치는 시간 이동과 시간표 계산 결과다. 실제 기기 성능, 사람의 만족도, 자발적 복귀와 20·50마리 밀집은 미확인이다.

<a id="plan-history"></a>

## 2026-12-24 · 기획 문서의 공개 81 대조

- 규칙 120개를 대조한 [QA-007](#qa007)의 공개 63 코드와 [공개 81 a3b44a6](https://github.com/crazyjamy/dustgame/commit/a3b44a6)을 비교했다. 재화, 방, 가구, 탐험, 선물, 성장 완료, 저장 파일 모듈에는 차이가 없다. [두 버전 비교](https://github.com/crazyjamy/dustgame/compare/6630268...a3b44a6)
- `dust-engine.mjs`에는 요정별 보상일 복원이 추가됐다. `dust-life.mjs`의 친구 거리 기준은 14로 같고 별도 함수로 옮겨졌다.
- 화면과 교감에서 바뀐 내용은 [배포 이력](release-history.md)의 공개 55~81에서 골라 현재 기준에 더했다. 새 플레이 검증은 하지 않았다.

<a id="stellar-6-1"></a>

## 2026-12-24 · 6-1 움브라의 밤

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [판단과 다음 단계](stellar-life-backlog.md#thread-6-1) · [이력](log.md#stellar-6-1)

- 프로젝트 담당자의 6-1 요청과 [5-11 수첩](#stellar-5-11)을 바탕으로 만들었다. [5-3 단일 HTML](../raw/2026-12-24-stellar-5-3/night.html)의 은하계 배경·움브라 SVG·눈과 입 표현을 재사용했다. 빛의 궤적과 몸의 이동은 시안 전용이다.
- 공개 81 [종별 성격과 개체·친구 기록](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/dust-life.mjs) · [개체별 표정 순환과 우선순위](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/star-emotion-policy.mjs) · [교감 가이드](design/bond.md). 원격 main a3b44a6과 미리보기 fd9e425의 커밋을 확인했다. 게임은 코드 대조만 했다.
- [단일 HTML](../raw/2026-12-24-stellar-6-1/night.html) · [검사 코드](../raw/2026-12-24-stellar-6-1/verify.cjs) · [측정 결과](../raw/2026-12-24-stellar-6-1/results.txt). 자료 폴더에서 GAME을 dustgame 절대 경로로 두고 node verify.cjs를 실행한다. Chrome 오프라인 320×568, 360×640(동작 줄이기), 390×844, 430×932에서 시간을 앞당겨 두 조건의 일시 정지·관찰·선택·메모와 좌우 경계를 검사했다. 320 화면 질문 영역의 13px 초과를 고친 뒤 재검사했다. REAL=1로 390 화면에서 첫 질문까지 약 30초를 무입력으로 별도 확인했다.
- 메모는 탭 안에만 유지한다. 조건과 선택을 확인하는 기록은 직접 복사할 수 있다. 실제 기기, 장기 저장, 5분 연속 생활, 만족도와 자발적 재방문은 검사 범위 밖이다.

<a id="stellar-5-11"></a>

## 2026-12-24 · 5-11 종합 검토와 독립 체험 수첩

고양이 개발자 제니 · [판단과 6-1 인수인계](stellar-life-backlog.md#thread-5-11) · [이력](log.md#stellar-5-11)

[5-1 보류 기록](stellar-life-backlog.md#thread-5-1)과 [5-2 우선순위](stellar-life-backlog.md#thread-5-2)를 기준으로, 5-3부터 5-10까지의 원본 HTML·검사 기록과 프로젝트 담당자의 엽서·도감·별명 의견을 대조했다. [체험 수첩](../raw/2026-12-24-stellar-5-11/review.html) · [첫 화면](../raw/2026-12-24-stellar-5-11/sheet.png).

자료 폴더에서 [python3 build.py](../raw/2026-12-24-stellar-5-11/build.py)를 실행하면 여덟 시안을 포함한 단일 HTML을 만든다. 실행 중 저장과 화면 재시작은 수첩 안에서만 처리한다. 메모는 직접 내려받을 때만 파일로 남는다. 기존 시안의 저장과 이어지지 않는다.

[검사 코드](../raw/2026-12-24-stellar-5-11/verify.cjs) · [결과](../raw/2026-12-24-stellar-5-11/results.txt). GAME에 dustgame 루트를 지정해 node verify.cjs로 Chrome 화면 크기 3종에서 시안별 진입·복귀, 대표 조작, 메모 다운로드와 삭제를 확인했다. 기존 시안별 전체 검사를 재수행한 것은 아니다. 사람의 응답을 수집하거나 자동으로 점수화하지 않았다.

<a id="stellar-5-10"></a>

## 2026-12-24 · 5-10 합치기 순서와 보관 장면

고양이 개발자 제니 · [검토](stellar-life-backlog.md#thread-5-10) · [이력](log.md#stellar-5-10)

[공개 81](https://github.com/crazyjamy/dustgame/tree/a3b44a6b034ef46d1df93c27b0558990028a19d8/web)의 mergeDust, restore, goldProduction, unlockedStories와 [4-5 모델](../raw/2026-12-24-stellar-4-5/model.js)을 대조했다. [5-9](../raw/2026-12-24-stellar-5-9/merge.html)의 원화와 놀이를 [단일 HTML](../raw/2026-12-24-stellar-5-10/memories.html)에 활용했다. Lv.3 별명과 개체별 놀이는 가상 조건이다.

- [계산 코드](../raw/2026-12-24-stellar-5-10/audit.cjs) · [300행 표](../raw/2026-12-24-stellar-5-10/gold.csv). 자료 폴더에서 GAME은 dustgame 루트, WEB은 공개 81 web 폴더로 지정해 node audit.cjs를 실행한다. 은하계 레벨 25, 종마다 같은 Lv.3 네 마리, 5분 정산 직후 6개 구성으로 비교했다. levels는 개체별 레벨을 내림차순으로 이은 값이다. refilled300은 남은 별 생산에 새로 생산을 시작한 같은 종 Lv.1의 5분 생산을 빈자리 수만큼 더한 가정이다.
- [브라우저 검사](../raw/2026-12-24-stellar-5-10/verify.cjs) · [결과](../raw/2026-12-24-stellar-5-10/results.txt). node verify.cjs로 독립 시안의 144개 선택 경로에서 원래 식별자·별명·놀이가 겹치거나 사라지지 않는지 확인했다. Lv.5로 끝나는 48경로와 Lv.6으로 끝나는 96경로는 가능한 선택 수이며 이용자 비율을 뜻하지 않는다. Chrome에서 320×568, 390×844, 430×932로 두 경로를 조작했다. 실제 기기와 사람의 체험은 미확인이다.

<a id="stellar-plan-10"></a>

## 2026-12-24 · 게임성 개선 로드맵의 범위

고양이 개발자 제니 · [단계별 계획](stellar-life-backlog.md#stellar-plan-10) · [변경 이력](log.md#stellar-plan-10)

프로젝트 담당자와 논의한 수집·애착 기준, [초기 로드맵](../raw/2026-12-24-stellar-life/stellar-gameplay-roadmap.md), [통합 기획](stellar-life-backlog.md#thread-4-11), [5-9 합치기 실험](stellar-life-backlog.md#thread-5-9)까지의 기록을 바탕으로 정리했다. 5-10 이후는 제안 순서이며 기존 주간 UX 로드맵과 별도로 관리한다.

<a id="stellar-5-9"></a>

## 2026-12-24 · 5-9 합치기 선택과 기록

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [검토](stellar-life-backlog.md#thread-5-9) · [이력](log.md#stellar-5-9)

[공개 81 원본](https://github.com/crazyjamy/dustgame/tree/a3b44a6b034ef46d1df93c27b0558990028a19d8/web)의 previewMerge, mergeDust, restore, goldProduction을 확인했다. [4-5 모델](../raw/2026-12-24-stellar-4-5/model.js)을 공개 81 모듈과 결합했다. [4-5 원화](../raw/2026-12-24-stellar-4-5/merge-4-5.html), [5-7의 배경과 놀이](../raw/2026-12-24-stellar-5-7/twins.html), 네 예시 계산값을 [단일 HTML](../raw/2026-12-24-stellar-5-9/merge.html)에 담았다. 공개판에서 개체별 놀이를 읽거나 저장하지 않는다.

GAME에 dustgame 루트, WEB에 공개 81 web 폴더를 지정하고 자료 폴더에서 [node audit.cjs](../raw/2026-12-24-stellar-5-9/audit.cjs)와 [node verify.cjs](../raw/2026-12-24-stellar-5-9/verify.cjs)를 실행한다. 50종 × 두 별의 Lv.1~5 조합 25개 × 양방향 2회에서 복원 뒤 식별자·이름·공간·레벨을 확인했다. 별명은 가상 입력이며 Lv.5 미만의 이름은 5-8 제안을 가정한다. 네 시나리오의 양방향 결과와 HTML에 담은 수치도 대조했다.

[결과](../raw/2026-12-24-stellar-5-9/results.txt). Chrome의 390×844, 320×568, 430×932 화면 모사에서 양방향 24개 경로와 두 별 유지·선택 전환·기록 복귀를 확인했다. 실제 이용자의 선택과 실기기 검증은 별도다.

<a id="stellar-5-8"></a>

## 2026-12-24 · 5-8 무작위 이름 추천 및 보관

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [기획과 체험](stellar-life-backlog.md#thread-5-8) · [이력](log.md#stellar-5-8)

[공개 80](https://github.com/crazyjamy/dustgame/tree/fe2e15cf19981d2645de4464added6613e2cec05/web)의 nicknameDialog, renameDust, personality, storeDust, takeOutDust를 기준으로 삼았다. [5-7](../raw/2026-12-24-stellar-5-7/twins.html)의 배경과 놀이, [통합 홈](../raw/2026-12-24-stellar-postcards/home-postcards.html)의 성장 단계별 원화, 직접 작성한 별명 후보를 [한 파일](../raw/2026-12-24-stellar-5-8/names.html)에 넣었다.

- [공개판 검사](../raw/2026-12-24-stellar-5-8/check.mjs)는 WEB에 공개 80 web 경로를 지정해 node check.mjs로 실행한다. 50종 각각 Lv.5 두 개체의 중복 별명, 길이 한도, 보관·복귀에 따른 이름과 선택을 메모리에서 확인했다.
- [시안 검사](../raw/2026-12-24-stellar-5-8/verify.cjs)는 GAME에 dustgame 경로를 지정해 node verify.cjs로 실행한다. Chrome에서 390×844, 320×568, 430×932를 모사했다. 화면에는 다섯 종 여섯 마리가 있다. 전체 50종은 후보 함수를 검사했다. 시작 시 보관한 몽실이를 제외하고 움브라 후보 11개가 겹치지 않는지, 추천 확정·직접 입력·취소·원복, 새로고침과 놀이 기록 복귀를 확인했다.
- [검사 결과](../raw/2026-12-24-stellar-5-8/results.txt). 실기기 키보드, 사용자의 이름 선호와 실제 애착은 검증하지 않았다.

<a id="stellar-5-7"></a>

## 2026-12-24 · 5-7 같은 종 개체의 기록과 현재 선택

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [판단](stellar-life-backlog.md#thread-5-7) · [이력](log.md#stellar-5-7)

[공개 80 원본](https://github.com/crazyjamy/dustgame/tree/fe2e15cf19981d2645de4464added6613e2cec05/web)의 dust-engine을 [검사 스크립트](../raw/2026-12-24-stellar-5-7/check.mjs)로 실행했다. 종마다 같은 레벨의 두 마리를 만들어 한쪽만 쓰다듬은 후 합치기를 검사했다. 보관 시의 자동 선택은 별도 복사본으로 확인했다. WEB에 공개 80 web 폴더를 지정해 node check.mjs로 재현한다.

[5-3](../raw/2026-12-24-stellar-5-3/night.html)의 원화·배경·표정과 놀이를 사용한 [단일 HTML](../raw/2026-12-24-stellar-5-7/twins.html)이다. GAME에 dustgame 경로를 지정해 자료 폴더에서 [node verify.cjs](../raw/2026-12-24-stellar-5-7/verify.cjs)로 실행한다. [검사 결과](../raw/2026-12-24-stellar-5-7/results.txt)는 Chrome에서 390×844, 320×568, 430×932로 모사한 자동 검사다. 마지막 조건은 동작 줄이기를 켰다. 시간을 가속했고 실제 사용자 인식률과 애착은 측정하지 않았다.

<a id="stellar-5-6"></a>

## 2026-12-24 · 5-6 도감 탐색과 개별 친구 선택

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [판단](stellar-life-backlog.md#thread-5-6) · [이력](log.md#stellar-5-6)

[5-5 원본](../raw/2026-12-24-stellar-5-5/together.html)을 보존하고 [별도 단일 HTML](../raw/2026-12-24-stellar-5-6/catalog.html)에 가상 진행 상태 3개를 추가했다. 보유·배웅·성장과 별명은 검사 예시다. 공개판 계정은 읽지 않는다.

[자동 검사](../raw/2026-12-24-stellar-5-6/test.cjs) · [측정 결과](../raw/2026-12-24-stellar-5-6/results.txt). GAME 환경 변수에 dustgame 루트를 지정해 자료 폴더에서 node test.cjs로 실행한다. Chrome의 320×568, 390×844, 430×932 화면 모사에서 스크롤 전후 카드 윗변을 CSS 픽셀로 비교했다. 초반 37번은 두 버전의 이동 차이를 반올림해 출력했다. 완성 상태 5개 위치는 2px 미만을 검사했다. 후반 필터와 개체 전환, 배웅, 엽서도 확인했다. 실제 사용자와 기기 성능 검사는 별도다.

<a id="stellar-5-5"></a>

## 2026-12-24 · 5-5 도감과 두 번째 밤

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [검토](stellar-life-backlog.md#thread-5-5) · [이력](log.md#stellar-5-5)

[5-4 도감과 엽서](../raw/2026-12-24-stellar-5-4/album.html), [5-3 놀이와 표정](../raw/2026-12-24-stellar-5-3/night.html), [공개 80](https://github.com/crazyjamy/dustgame/tree/fe2e15cf19981d2645de4464added6613e2cec05/web)의 dust-data, collection-book, adventures에서 가져온 소개·조합 분류·재료 항로를 [단일 HTML](../raw/2026-12-24-stellar-5-5/together.html)에 담았다. 재료 항로 안내는 해당 별의 모험 목적지를 지정하는 기능과 별개다.

[자동 검사](../raw/2026-12-24-stellar-5-5/verify.cjs) · [결과](../raw/2026-12-24-stellar-5-5/results.txt). GAME 환경 변수에 dustgame 경로를 지정해 자료 폴더에서 Node와 Chrome으로 실행한다. 320×568, 390×844, 430×932에서 50종 식별자, 필터별 수, 엽서 연결, 목표 저장·변경, 미리보기 취소와 진입, 놀이 중단, 초기화를 점검했다. 390×844에서 놀이 완료와 다시 열기, 1회 재현, 밤이·달이의 별도 기억도 확인했다. 모바일 화면 모사이며 실제 기기와 사용자 체험 결과는 없다.

<a id="stellar-5-4"></a>

## 2026-12-24 · 5-4 엽서 이어 읽기와 수집 관심

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [설계](stellar-life-backlog.md#thread-5-4) · [이력](log.md#stellar-5-4)

[공개 80](https://github.com/crazyjamy/dustgame/tree/fe2e15cf19981d2645de4464added6613e2cec05/web)의 keepPostcard로 가상 네 장을 만들고 recipeHint로 50종 단서를 추출했다. [기존 엽서 시안](../raw/2026-12-24-stellar-postcards/home-postcards.html)의 카드 모듈·스타일·원화와 [5-3](../raw/2026-12-24-stellar-5-3/night.html)의 배경을 유지했다. [단일 HTML](../raw/2026-12-24-stellar-5-4/album.html) 안에 포함한 자료는 WEB에 공개 80 web 폴더를 지정하고 해당 자료 폴더에서 [build.mjs](../raw/2026-12-24-stellar-5-4/build.mjs)를 Node로 실행해 갱신할 수 있다. 게임 원본은 수정하지 않는다.

[검사 코드](../raw/2026-12-24-stellar-5-4/verify.cjs) · [검사 결과](../raw/2026-12-24-stellar-5-4/results.txt). GAME에 dustgame 루트를 지정해 Node와 Chrome으로 조건별 한 크기씩 검사했다. 390×844, 320×568, 360×640, 820×1024에서 두 장 열기, 후보 필터, 50종 목록, 단서와 복귀, 기록 초기화, 외부 요청과 오류를 확인했다. 마지막 조건의 5분 종료는 시간을 가속했다. 후보가 없거나 본문이 같은 경우는 함수에 별도 입력을 넣었다. 실기기 검사와 사람의 수집 의향 측정은 하지 않았다.

<a id="stellar-5-3"></a>

## 2026-12-24 · 5-3 두 번의 밤 실험 자료

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [설계와 읽는 법](stellar-life-backlog.md#thread-5-3) · [이력](log.md#stellar-5-3)

[4-5](../raw/2026-12-24-stellar-4-5/merge-4-5.html)의 은하계 배경·움브라 원화·표정과 놀이 움직임을 [단일 HTML](../raw/2026-12-24-stellar-5-3/night.html)에 담았다. 게임 저장은 읽지 않는다. [자동 검사](../raw/2026-12-24-stellar-5-3/verify.cjs)와 [결과](../raw/2026-12-24-stellar-5-3/results.txt)는 Chrome 모바일 화면 모사이며 일부 시간을 가속했다. 시안 폴더에서 GAME 환경 변수에 dustgame 루트 경로를 주고 node verify.cjs로 재현한다.

조건별 한 가지 크기씩 검사했다. 390×844는 놀이 취소·재선택과 구름 재현, 320×568은 평소 행동과 30초 미선택, 430×932는 동작 줄이기와 빛 놀이 재현 전 선택, 360×640은 관찰 중 새로고침을 확인했다. 결과 행의 숫자는 조건, 너비, 높이, 통과 표시 뒤 놀이(0 빛, 1 구름), 첫 선택(0 밤이, 1 달이) 순이다. 실기기와 사람의 경험은 별도 검증이 필요하다.

<a id="stellar-5-2"></a>

## 2026-12-24 · 5-2 공개판의 소장 단위와 개체 이력

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [기획](stellar-life-backlog.md#thread-5-2) · [이력](log.md#stellar-5-2)

[공개 79 원본](https://github.com/crazyjamy/dustgame/tree/6f932f6151384fc46babd85b777aa675820b82ae/web)에서 추출한 web 폴더 경로를 WEB 환경 변수로 지정해 Node로 [검사 스크립트](../raw/2026-12-24-stellar-5-2/check.mjs)를 실행했다. [결과](../raw/2026-12-24-stellar-5-2/results.txt)는 종마다 새로 만든 같은 종 두 개체의 선물·합치기와 항로 세 곳의 엽서 직접 생성 검사다. 개인 추억 없는 본문을 postcardPassages로 분리해 같은 글 그룹별 쌍을 합산했다. 제목·프로필·실제 모험 추첨·사용자 저장과 행동은 검사 대상에서 뺐다.

<a id="stellar-5-1"></a>

## 2026-12-24 · 5-1 별 찾기와 수령 안내 중간 자료

기준일·최종 수정일 2026-12-24 · [보류 기록](stellar-life-backlog.md#thread-5-1) · [이력](log.md#stellar-5-1)

프로젝트 담당자의 추후 조정 의견을 반영했다. [중간 기록](../raw/2026-12-24-stellar-5-1/README.md) · [위치 판정](../raw/2026-12-24-stellar-5-1/summary.csv) · [독립 시안](../raw/2026-12-24-stellar-5-1/find-5-1.html) · [자동 검사](../raw/2026-12-24-stellar-5-1/results.txt). 위치 계산과 시안 동작 검사는 별개이며 사용자 체험 결과는 없다.

<a id="stellar-postcards"></a>

## 2026-12-24 · 공개판 엽서 디자인 유지

기준일·최종 수정일 2026-12-24 · 프로젝트 담당자의 기존 디자인 유지 요청 · [결정](stellar-life-backlog.md#postcard-design) · [변경 기록](log.md#stellar-postcards)

- 공개 79의 [모험 엽서 구성](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust.mjs#L3794)과 [공용 카드](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/journal-components.mjs#L7), [기존 스타일](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/journal-components.css), [빛 반응](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/postcard-foil.mjs)을 사용했다. [통합 홈 수정본](../raw/2026-12-24-stellar-postcards/home-postcards.html)은 4-10의 항로별 읽기 흐름과 분리된 시안 저장을 사용한다. 카드 서명은 공개판처럼 별의 종류를 쓴다.
- [조립 코드](../raw/2026-12-24-stellar-postcards/build.cjs)와 [읽기 화면](../raw/2026-12-24-stellar-postcards/letters.js)은 GAME에 의존성이 설치된 게임 저장소, WEB에 공개 79의 web 폴더, HOME410에 기존 4-10 HTML 경로를 지정해 복사본에서 실행한다. [화면 검사](../raw/2026-12-24-stellar-postcards/check.cjs)로 320·390·820px의 카드 두 장, 우표·본문·초상·날짜, 빛 반응과 동작 줄이기, 원래 선택 및 재열람을 확인했다.

<a id="stellar-4-11"></a>

## 2026-12-24 · 4-11 두 별을 다시 찾는 밤

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-11) · [변경 기록](log.md#stellar-4-11)

- [공개 79 원본](https://github.com/crazyjamy/dustgame/tree/6f932f6151384fc46babd85b777aa675820b82ae/web) · [선택 처리](https://github.com/crazyjamy/dustgame/blob/6f932f6151384fc46babd85b777aa675820b82ae/web/dust.mjs#L2053) · [4-10 상태](../raw/2026-12-24-stellar-4-10/model.js) · [체험 시안](../raw/2026-12-24-stellar-4-10/home-4-10.html). 게임 작업 폴더와 분리한 공개 79 복사본과 기존 시안을 사용했다.
- [비교표와 기록지](../raw/2026-12-24-stellar-4-11/review-4-11.html) · [재현 절차와 열 정의](../raw/2026-12-24-stellar-4-11/README.md) · [화면 검사](../raw/2026-12-24-stellar-4-11/compare.cjs) · [72행 결과](../raw/2026-12-24-stellar-4-11/touch.csv) · [별도 위치 비교](../raw/2026-12-24-stellar-4-11/auto.csv). 320×568, 390×844, 820×1024에서 합성 상태를 같은 조건으로 준비하고 판본 순서를 교대했다. 화면 판정과 자동 터치를 분리했다.
- [후보 선택](../raw/2026-12-24-stellar-4-11/candidates.txt) · [개체 전이 검사](../raw/2026-12-24-stellar-4-11/boundaries.cjs) · [결과](../raw/2026-12-24-stellar-4-11/boundaries.txt) · [기록지 검사](../raw/2026-12-24-stellar-4-11/review-test.txt). 저장·귀환·합치기 검사는 시안 내부에서 실행했다. 실서비스 사용자 자료, 성능 측정, 장기 행동 관찰과 실제 계정의 저장 이전은 포함하지 않았다.

<a id="stellar-4-10"></a>

## 2026-12-24 · 4-10 돌아온 밤

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-10) · [변경 기록](log.md#stellar-4-10)

- 공개 79 [홈 메뉴](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/index.html) · [화면 동작](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust.mjs) · [성장과 보관](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-engine.mjs) · [생활 위치와 부탁](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-life.mjs) · [골드](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/economy.mjs) · [탐험](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/star-trips.mjs). 로컬 공개 78에서 가져온 계산 모듈은 공개 79와 같다. 공개판 화면을 참고해 독립적으로 구성했다.
- [단일 HTML](../raw/2026-12-24-stellar-4-10/home-4-10.html) · [상태와 계산 연결](../raw/2026-12-24-stellar-4-10/model.js). 4-3 배경, 4-4의 50종 원화와 동작, 공개판의 어린 별·요정·눈 표정·메뉴 아이콘을 활용했다. 아이콘 사용 조건은 파일 안에 보존했다. 체험 전용 브라우저 저장만 사용한다. 초기 Lv.5·골드 60·반짝이 86·첫 귀환과 안부는 비교를 위해 설정했다.
- 범위는 공간 하나, 오리온자리 1화, 설치물 목표 두 개, 일부 상점과 최초 복귀 예시다. 실제 부재 시간에 따른 새 소식, 매일 선물 재생성 전체 주기, 설치물 배치, 직접 끌기, 월간 관측 정산, 전체 상점·저장 이전은 검증하지 않았다. 레벨별 외형은 어린 별과 성장한 별로 단순화했다. 공개판이나 테스트판에 연결하지 않는다.
- [계산 검사](../raw/2026-12-24-stellar-4-10/audit.cjs) · [화면 검사](../raw/2026-12-24-stellar-4-10/verify.cjs) · [가상 시간](../raw/2026-12-24-stellar-4-10/elapsed.cjs) · [경로별 결과](../raw/2026-12-24-stellar-4-10/paths.csv). 자료 복사본에서 GAME 환경 변수를 의존성이 설치된 게임 저장소 절대 경로로 지정하고 node audit.cjs, node verify.cjs, node elapsed.cjs를 실행한다. Chrome 모의 화면 320×568, 390×844, 820×1024에서 3·20·50마리와 모아·귀환 유무를 교차했다. 가상 시각 이동과 자동 터치 검사이며 실기기·사용자 평가는 남아 있다.

<a id="stellar-4-9"></a>

## 2026-12-24 · 4-9 다시 만난 별빛

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-9) · [변경 기록](log.md#stellar-4-9)

- 공개 79 [골드 시계](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/gold-clock.mjs) · [모아·비용](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/economy.mjs) · [탄생·합치기·교감](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-engine.mjs) · [하루 선물](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/daily-sparkles.mjs) · [부재 소식과 부탁](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-life.mjs) · [수신기](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/receiver.mjs) · [귀환](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/star-trips.mjs). 불러온 계산 모듈은 로컬 공개 78과 동일하다.
- [독립 HTML](../raw/2026-12-24-stellar-4-9/return-4-9.html) · [계산 연결](../raw/2026-12-24-stellar-4-9/model.js). 별 원화·눈 모션·은하계 배경을 활용했다. 한국 시간 12월 24일 정오 기준 합성 상태로 시작한다. 실제 저장은 읽거나 쓰지 않는다. 좌표는 부탁 판정용이다. 충돌·이동 시간·정산 화면·다른 지출·랜덤 탐험은 생략했다.
- [960개 조건](../raw/2026-12-24-stellar-4-9/sessions.csv) · [구성 20건](../raw/2026-12-24-stellar-4-9/composition.csv) · [확장 29건](../raw/2026-12-24-stellar-4-9/growth.csv) · [가상 보정 10건](../raw/2026-12-24-stellar-4-9/probes.csv). 세션 표는 5개 규모 × 모아 2 × 설치물 2 × 행동 8 × 방문 일정 6이다. totalGold·totalSpark·stock·essence는 기간 누계, 나머지 보상 열은 마지막 방문이다. 가상 보정은 공개 계산과 분리했다.
- [계산 검사](../raw/2026-12-24-stellar-4-9/audit.cjs) · [화면 검사](../raw/2026-12-24-stellar-4-9/verify.cjs) · [검사 결과](../raw/2026-12-24-stellar-4-9/results.txt). 자료 복사본에서 GAME 환경 변수를 의존성이 설치된 게임 저장소 절대 경로로 지정하고 node audit.cjs와 node verify.cjs를 실행한다. Chrome 모의 화면 320×568, 390×844, 820×1024에서 조건 변경, 결과, 가로 넘침, 외부 요청을 확인했다. 실기기 속도 및 이용자 행동 자료는 없다.

<a id="stellar-4-8"></a>

## 2026-12-24 · 4-8 나리의 작은 관측실

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-8) · [변경 기록](log.md#stellar-4-8)

- 공개 79 [나리 화면과 받을 보상](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust.mjs#L3865) · [첫 안내](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/nari-journey.mjs) · [부탁과 한국 날짜](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-life.mjs#L170) · [설치물 조건](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/furniture-quests.mjs) · [귀환](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/star-trips.mjs). 시안에서 가져온 계산 모듈은 로컬 공개 78과 공개 79가 같다.
- [단일 HTML](../raw/2026-12-24-stellar-4-8/nari-4-8.html) · [상태 연결](../raw/2026-12-24-stellar-4-8/model.js). 은하계 25, 3종 4개체, 귀환 5회, 모험 엽서 4장, 한국 시간 12월 24일 21시로 시작한다. 보유 상한은 설정하지 않았다. 기존 나리·별 원화, 눈 모션, 은하계 배경을 활용했다. 별 배치는 단순 좌표 예시다. 기존 은하계 장 보상, 설치물 공간 검사, 전체 성장 화면, 실제 오프라인 정산은 재현하지 않았다. 날짜 이동은 부탁을 다시 계산하기 위한 시안 기능이다.
- [계산 검사](../raw/2026-12-24-stellar-4-8/audit.cjs) · [조건표](../raw/2026-12-24-stellar-4-8/missions.csv) · [화면 검사](../raw/2026-12-24-stellar-4-8/verify.cjs) · [결과](../raw/2026-12-24-stellar-4-8/results.txt). 복사본에서 GAME 환경 변수를 의존성이 설치된 게임 저장소 경로로 두고 node audit.cjs와 node verify.cjs를 실행한다. 추가 조건을 충족시킨 합성 자료로 20개 레벨 경계와 중복 수령을 확인했다. 첫 탐험 종료 직전·직후, 자정, 7일, 두 귀환 결과도 검사했다. Chrome 모의 화면 320×568, 390×844, 820×1024에서 관찰 전후 상태, 부탁 수령, 저장 복원, 가로 넘침과 외부 요청을 확인했다. 실기기와 실제 선호는 미검증이다.

<a id="stellar-4-7"></a>

## 2026-12-24 · 4-7 별이 부친 안부

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-7) · [변경 기록](log.md#stellar-4-7)

- 공개 79 [화면과 정산](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust.mjs) · [탐험](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/star-trips.mjs) · [엽서와 후일담](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/dust-life.mjs) · [귀환 이력](https://github.com/crazyjamy/dustgame/blob/6f932f6/web/expedition-history.mjs). 로컬 공개 78과 공개 79 사이에 시안에서 가져온 계산 모듈 변경은 없었다.
- [단일 HTML](../raw/2026-12-24-stellar-4-7/letters-4-7.html) · [상태 연결](../raw/2026-12-24-stellar-4-7/model.js). 기존 은하계 배경·별 3종 원화·눈 모션에 시안용 몸짓을 더했다. 은하계 70, 별 네 개체, 첫 이야기 열람, 솔라 옛 엽서와 밤이 귀환을 설정했다. 보유 제한은 없다. 별자리 탭은 오리온자리 원문 예시다. 시안 전용 브라우저 저장을 쓴다. 실제 저장 이전, 합치기, 별자리 적립, 퀘스트·빛 정산과 가구 배치는 범위 밖이다.
- [계산 검사](../raw/2026-12-24-stellar-4-7/audit.cjs) · [150건 목록](../raw/2026-12-24-stellar-4-7/cases.csv) · [화면 검사](../raw/2026-12-24-stellar-4-7/verify.cjs) · [결과](../raw/2026-12-24-stellar-4-7/results.txt). 자료 폴더 복사본에서 GAME 환경 변수를 의존성이 설치된 게임 저장소 절대 경로로 두고 node audit.cjs와 node verify.cjs를 실행한다. Chrome 모의 화면 320×568, 390×844, 820×1024에서 초기 비교, 전시와 해제, 저장 복원, 외출 중 반응 억제, 귀환, 가로 넘침과 외부 요청을 검사했다. 실기기·사용자 검사는 진행하지 않았다.

<a id="stellar-4-6"></a>

## 2026-12-24 · 4-6 함께 읽은 밤 실험

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-6) · [변경 기록](log.md#stellar-4-6)

- [단일 HTML](../raw/2026-12-24-stellar-4-6/sky-4-6.html) · [시안 상태와 계산 연결](../raw/2026-12-24-stellar-4-6/model.js). 공개 78의 [원고](https://github.com/crazyjamy/dustgame/blob/2871908/web/monthly-story-data.mjs), [별빛과 열람](https://github.com/crazyjamy/dustgame/blob/2871908/web/monthly-sky.mjs), [관측과 그림](https://github.com/crazyjamy/dustgame/blob/2871908/web/constellation.mjs), [화면에서의 읽음 처리](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust.mjs#L4840), [귀환 분기](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust.mjs#L5495)를 대조했다. 미리보기 347ceb4는 제외했다. [4-4](#stellar-4-4)의 원화와 배경을 재사용했고 장면별 동작·짧은 반응은 새 시안이다.
- [계산 검사](../raw/2026-12-24-stellar-4-6/audit.cjs) · [결과](../raw/2026-12-24-stellar-4-6/audit.txt) · [88종 표](../raw/2026-12-24-stellar-4-6/chapters.csv). 전체 88종은 대상 ID를 지정해 별빛 누적 함수를 직접 검사했다. 88종을 실제로 모두 파견한 결과가 아니다. 시안의 세 별자리에서는 원정별 분기, 10회 서울 관측과 동일 관측 재입력 차단, 45개 동행 기록·중복 차단을 확인했다.
- [브라우저 검사](../raw/2026-12-24-stellar-4-6/verify.cjs) · [출력](../raw/2026-12-24-stellar-4-6/results.txt). Chrome 모바일 모사 320×568 동작 줄이기와 360×740·390×844·820×900 일반 화면에서 15편 열람, 혼자 읽기, 같은 편의 세 별 반응, 양방향 합치기 비교, 엽서, 새로고침과 초기화를 확인했다. 합치기 비교는 개체 선택 가능 여부와 과거 기록의 표시만 바꾼다.
- 원본 보존을 위해 빈 폴더에 HTML, model.js, 두 검사 파일을 복사한다. GAME 환경 변수에 공개 78과 기존 의존성이 있는 게임 저장소 경로를 지정한 뒤 Chrome 환경에서 `node audit.cjs`, `node verify.cjs`로 재현한다. 일반 체험은 HTML만 있으면 된다.

<a id="stellar-4-5"></a>

## 2026-12-24 · 4-5 합치기와 기억 실험

기준일·최종 수정일 2026-12-24 · [검토 결과](stellar-life-backlog.md#thread-4-5) · [변경 기록](log.md#stellar-4-5)

- [독립 단일 HTML](../raw/2026-12-24-stellar-4-5/merge-4-5.html) · [가상 상태](../raw/2026-12-24-stellar-4-5/model.js). 공개 78의 [확인창과 첫 솔라 예외](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust.mjs#L1333), [합치기](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-engine.mjs#L54), [후일담](https://github.com/crazyjamy/dustgame/blob/2871908/web/story-aftermath.mjs#L101), [선물](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-gifts.mjs), [생산](https://github.com/crazyjamy/dustgame/blob/2871908/web/economy.mjs)을 대조했다. 기존 배경·움브라 Lv.3~5 원화·눈 표정과 공개 계산 함수를 활용했다. 미리보기 347ceb4는 비교에서 제외했다.
- [계산 검사](../raw/2026-12-24-stellar-4-5/audit.cjs) · [출력](../raw/2026-12-24-stellar-4-5/audit.txt) · [양방향 2,500건](../raw/2026-12-24-stellar-4-5/growth.csv). 두 레벨이 2 이상이면 같은 종류의 후일담 기록을, 오른쪽이 3 이상이면 당일 선물 기록을 넣어 이관을 검사했다. 보관·파견·최대 레벨·다른 종의 합치기 차단 16건과 첫 솔라 쌍 정렬도 확인했다. 파견은 후보를 거르기 위한 임시 플래그만 썼다. 공개 UI의 첫 안내를 직접 플레이한 것은 아니다.
- [보관 별 보충 검사](../raw/2026-12-24-stellar-4-5/refill.cjs) · [출력](../raw/2026-12-24-stellar-4-5/refill.txt) · [계산표](../raw/2026-12-24-stellar-4-5/refill.csv). 가상 시작 5분 뒤 정산하고 그 시점부터 각각 300초·1,800초가 흐른 값을 독립 계산했다. 같은 종 Lv.1을 미리 보관한 가정이다. 새 별 획득 비용과 시간은 포함하지 않았다.
- [브라우저 검사](../raw/2026-12-24-stellar-4-5/verify.cjs) · [실행 결과](../raw/2026-12-24-stellar-4-5/results.txt). Chrome 320×568 동작 줄이기, 360×740·390×844·820×900 일반 모션에서 각 세 방식 × 두 방향을 시험했다. 새로고침 시 시안 전용 키의 선택값으로 동일한 가상 결과를 재구성한다. 합치기 계산의 저장 복원 검사와 분리했다. 실기기나 실제 계정 전환은 미검증이다.
- 재현하려면 임시 폴더에 HTML과 model.js, 검사 파일 3개를 복사하고 GAME 환경 변수에 공개 78과 기존 의존성이 있는 게임 저장소 경로를 지정한다. Chrome 환경에서 `node audit.cjs`, `node refill.cjs`, `node verify.cjs` 순서로 실행한다. 첫 검사가 HTML에 포함된 계산 코드의 일치 여부를 확인하고 다음 검사에 쓸 fixture.cjs를 만든다. 체험에는 HTML 하나만 필요하다.

<a id="stellar-4-4"></a>

## 2026-12-24 · 4-4 개성과 놀이 기억

기준일·최종 수정일 2026-12-24 · [4-4 기획 검토](stellar-life-backlog.md#thread-4-4) · [변경 기록](log.md#stellar-4-4)

- [단일 HTML](../raw/2026-12-24-stellar-4-4/stars-4-4.html). [4-3 자료](#stellar-4-3)의 공개 78 기반 Lv.5 SVG와 배경, [기존 눈 표정](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-eyes.css), [캐릭터 설정](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-character.mjs), [2-1D](../raw/2026-12-24-stellar-integration/stellar-2-1D/stellar-2-1D.html)의 동작 순서와 자세를 사용했다. 인사·놀이 연결과 타이밍, 두 종의 첫 동작 변형은 시안 전용이다. 미리보기 15aa377은 비교에서 제외했다.
- [브라우저 검사](../raw/2026-12-24-stellar-4-4/verify.cjs) · [실행 결과](../raw/2026-12-24-stellar-4-4/results.txt) · [종별 100조건](../raw/2026-12-24-stellar-4-4/actions.csv). 데스크톱 Chrome 모바일 모사로 390×844는 실제 경과 시간, 320×568 동작 줄이기와 360×740·820×900은 검사 시계로 실행했다. 50종 검사는 두 놀이별 원화·동작 생성 검사다. 브라우저가 내부 순서를 읽어 채점 분기를 검사했으므로 사람의 정답률을 측정하지 않았다. 첫 변형 버튼을 추가한 뒤 320×568에서 세로로 14px 넘쳐 작은 화면의 중복 설명을 줄이고 재검사했다.
- [동작 순서 검사](../raw/2026-12-24-stellar-4-4/audit.py) · [1,225쌍 비교표](../raw/2026-12-24-stellar-4-4/pairs.csv). commonStart와 alternateStart는 첫 동작부터 연속으로 일치하는 자세 수다. 비슷한 몸짓의 시각적 거리나 시간은 반영하지 않는다. actions의 play 0은 굴리기, 1은 구름이다.
- 재현은 원본을 보존하도록 빈 폴더에 HTML과 두 검사 파일을 복사한 뒤 진행한다. GAME에 playwright-core가 설치된 게임 저장소 경로를 지정하고 Chrome 환경에서 `node verify.cjs`, `python3 audit.py`를 실행한다. 체험은 HTML 하나만 사용하며 게임 저장과 분리된 키를 쓴다.

<a id="stellar-4-3"></a>

## 2026-12-24 · 4-3 별 찾기와 친구 이사 실험

기준일·최종 수정일 2026-12-24 · [검토 결과](stellar-life-backlog.md#thread-4-3) · [변경 기록](log.md#stellar-4-3)

- [독립 단일 HTML](../raw/2026-12-24-stellar-4-3/space-4-3.html). 공개 78의 [원화와 홈](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust.mjs)에서 은하계 배경과 Lv.5 별 SVG를 가져오고 기존 눈 표정·교감 동작을 활용했다. [근접 판정](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-life.mjs)과 [공간 이동](https://github.com/crazyjamy/dustgame/blob/2871908/web/galaxy-zones.mjs) 계산을 시안 안에 묶었다. 모션의 반복과 크기, 가상 기억, 좌표 유지 선택은 시안 전용이다. 미리보기 2b6dc69는 사용하지 않았다.
- [선택 검사](../raw/2026-12-24-stellar-4-3/verify.cjs) · [출력](../raw/2026-12-24-stellar-4-3/results.txt). Chrome 모바일 모사 320×568, 390×844, 390×568 동작 줄이기, 320×844, 820×900에서 검사했다. 화면 번호 0은 A, 1은 B다. 각 축 −12, −6, 0, 6, 12px 조합에서 miss는 후보 누락, centers는 중심 포함, direct는 한 번에 고른 중심, wrongDirect는 잘못된 단독 지정, max와 total은 최대·합계 후보 수다. 목표 탐색 시간은 사람에게 측정하지 않았다.
- [이사 검사](../raw/2026-12-24-stellar-4-3/neighbors.cjs) · [결과표](../raw/2026-12-24-stellar-4-3/neighbors.csv) · [집계](../raw/2026-12-24-stellar-4-3/changes.txt). otherChanges는 자동 정렬, heldChanges는 남은 별의 기존 좌표를 복사한 조건이다. 각 300건이다. 집계는 앞 세 행과 뒤 세 행 순으로 건수·최소·중앙 두 값·최대·변경 발생 건수를 적었다. 기본 이동 전후 5분 생산 계산이 같았다. 실제 수령·저장 검사는 아니다.
- 재현할 때는 빈 폴더에 HTML과 두 검사 파일을 복사하고 GAME 환경 변수에 playwright-core가 설치된 dustgame 경로를 지정한다. Chrome이 있는 환경에서 `node verify.cjs`, `node neighbors.cjs`를 실행한다. 체험은 HTML 하나로 가능하다.

<a id="stellar-4-2"></a>

## 2026-12-24 · 4-2 공간 비교 측정

기준일·최종 수정일 2026-12-24 · [검토 결과](stellar-life-backlog.md#thread-4-2) · [변경 기록](log.md#stellar-4-2)

- [공개 78 홈](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust.mjs) · [친구와 엽서](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-life.mjs) · [공간 분산](https://github.com/crazyjamy/dustgame/blob/2871908/web/galaxy-zones.mjs). 미리보기 0a32b43은 비교에 섞지 않았다.
- [단일 HTML](../raw/2026-12-24-stellar-4-2/space-4-2.html) · [측정표](../raw/2026-12-24-stellar-4-2/summary.csv) · [방법과 재현](../raw/2026-12-24-stellar-4-2/README.md) · [36회 측정](../raw/2026-12-24-stellar-4-2/measure.jsonl) · [16회 교차 검사](../raw/2026-12-24-stellar-4-2/detail.jsonl). 데스크톱 Chrome 159 모바일 화면 모사다. 화면 비교 도구는 너비 320·390·1100에서 각각 18가지 전환을 검사했다.

<a id="stellar-4-1"></a>

## 2026-12-24 · 4-1 통합 검토 근거

기준일·최종 수정일 2026-12-24 · [검토안](stellar-life-backlog.md#thread-4-1) · [변경 기록](log.md#stellar-4-1)

- 프로젝트 담당자의 이번 요청 요약. 많은 별을 모으고 각 개체를 특별하게 느끼는 경험을 함께 평가한다. 3~6마리는 실험 조건이다. 30초와 5분의 모바일 방문을 기준으로 하며 승인 전에 게임을 수정하거나 배포하지 않는다.
- [공개 78](release-history.md#public78) 코드 2871908 · [조합과 합치기](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-engine.mjs) · [배웅과 재초대](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-lifecycle.mjs) · [친구와 엽서](https://github.com/crazyjamy/dustgame/blob/2871908/web/dust-life.mjs) · [선물](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-gifts.mjs) · [은하계](https://github.com/crazyjamy/dustgame/blob/2871908/web/rooms.mjs) · [생산](https://github.com/crazyjamy/dustgame/blob/2871908/web/economy.mjs) · [탐험](https://github.com/crazyjamy/dustgame/blob/2871908/web/adventures.mjs) · [모험](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-trips.mjs) · [나리](https://github.com/crazyjamy/dustgame/blob/2871908/web/nari-progress.mjs) · [감정](https://github.com/crazyjamy/dustgame/blob/2871908/web/star-emotion-policy.mjs)
- [3-1 검토표](../raw/2026-12-24-stellar-integration/stellar-3-1/review.md) · [3-2~3-8 자료](#stellar-playtest). 단일 HTML의 SHA-256이 3-8 기록과 일치했다. 3-8 당시 미리보기 743423e와 이번 확인 시점의 [0a32b43](https://github.com/crazyjamy/dustgame/commit/0a32b43)을 구분한다. 비교 대상은 공개판이다. 코드와 기존 측정 기록을 대조했으며 새 플레이 측정은 하지 않았다.

<a id="bond-guide"></a>

## 2026-12-24 · 별 교감 가이드

- [공개 81 a3b44a6](https://github.com/crazyjamy/dustgame/commit/a3b44a6)의 [손길의 순서](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/room-touch.mjs), [친구 반응](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/room-neighbor.mjs), [감정 우선순위](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/star-emotion-policy.mjs), [상황별 감정](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/story-emotions.mjs), [성장별 표현](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/room-star-growth.mjs), [표정과 감정색](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/room-expression.mjs), [밀집 공간](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/live-star-motion.css), [시간 토큰](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/motion-tokens.css)을 위키의 기존 교감 절과 대조했다.
- 성격별 별 목록은 같은 커밋의 `personality()` 출력이다. 화면은 [공개 77 배포 확인](#room357)에서 저장한 [솔라](../raw/2026-12-23-room357/solar.png)와 [움브라](../raw/2026-12-23-room357/umbra.png)를 썼다. 새 플레이 검증은 하지 않았다.

<a id="fairy-guide"></a>

## 2026-12-24 · 요정 가이드

- [공개 81 a3b44a6](https://github.com/crazyjamy/dustgame/commit/a3b44a6)의 [원화](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/icons.mjs), [표정과 반응 조건](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/fairy-moods.mjs), [움직임](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/dust-growth.css), [시간 토큰](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/motion-tokens.css), [만난 날 기록](https://github.com/crazyjamy/dustgame/blob/a3b44a6/web/fairy-visits.mjs)을 위키의 기존 요정 절과 대조했다. 배포와 공개 화면 확인은 [공개 81 기록](#public81)을 따른다.
- [기본 원화](../docs/design-examples/assets/fairies/public81.svg)와 [표정 여덟 가지](../docs/design-examples/assets/fairies/moods81.svg)는 같은 커밋의 `fairyArt()`와 `showMood()` 출력을 나란히 놓은 것이다. 새 플레이 검증은 하지 않았다.

<a id="fairies-81-example"></a>

## 2026-12-24 · 세 요정 디자인 예시

[공개 80](../wiki/release-history.md#public80)과 [공개 81](release-history.md#public81)의 요정 SVG를 같은 크기로 놓았다. [비교 예시](../docs/design-examples/fairies-81/index.html)는 공개 81의 표정 함수와 CSS를 발췌해 재생한다. 인사 다시 보기와 동작 줄이기는 비교용 조작이다. [실제 게임 확인](#public81) · [디자인 기준](design/fairies-art-history.md#soft-moa)

<a id="public81"></a>

## 2026-12-24 · 공개 81 확인

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 빌드 `1.13.81-2c179726-public.81`과 진입 파일 `game-c87e68daccc839bf.mjs`를 확인했다. [배포 이력](release-history.md#public81). `npm test` 결과 공개 1,218개, 병합 후 테스트판 1,232개 통과. 두 실행 모두 실패와 건너뜀 0개.

Chrome에서 첫날 안내 → 은하계로 가기 → 상점으로 이동했다. 나리 8.6초, 루미 7초, 모아 6초 주기를 확인했다. 375px에서 손짓과 [눈웃음](../raw/2026-12-24-public81/pub81shop375joy.png), 평온, [터치 후 별 안기](../raw/2026-12-24-public81/pub81shop375shy.png)를 확인했다. 1280px에서 마우스를 올려도 별을 안았다. 두 화면 모두 [동작 줄이기](../raw/2026-12-24-public81/pub81shop1280reduce.png)를 켜면 손짓과 반사광 이동이 멈췄다. 영어 화면과 구매는 별도로 확인하지 않았다.

<a id="soft-moa"></a>

## 2026-12-24 · 세 요정의 반사광과 상점 모아

[원화](https://github.com/crazyjamy/dustgame/commit/0d9c9d3f56944ffbca916109f168c6af263e3a1f)와 [상점](https://github.com/crazyjamy/dustgame/commit/74419128f4a36647d5cd4f47ae594d37727e95dd)에서 각각 `npm test` 1,231개와 1,232개 통과, 실패·건너뜀 0개. 상점 첫 실행은 로컬 의존성 누락으로 3개 실패해 연결 후 다시 확인했다. 두 커밋 모두 Vercel success.

[일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 첫날 안내 → 은하계로 가기 → 상점으로 진입했다. Chrome 375px에서 인사와 눈웃음, [평온](../raw/2026-12-24-soft-moa/shop375rest.png), 터치 반응을 확인했다. 1280px에서 마우스 반응을 확인했다. 두 화면에서 [동작 줄이기](../raw/2026-12-24-soft-moa/shop375reduce.png)를 켜면 손짓과 반사광 이동이 멈췄다. [화면 비교](design/fairies-art-history.md#soft-moa). 구매·저장·보상은 변경하지 않았고 실구매와 영어 화면은 확인하지 않았다. 공개판에는 적용하지 않았다.

<a id="fairies-public80"></a>

## 2026-12-24 · 공개 80 · 모아·루미·나리

[배포 이력](release-history.md#public80) · [공개 화면](design/fairies-art-history.md#fairies-public80) · [검사 출력](../raw/2026-12-24-fairies-public80/results.txt) · [테스트판 → 공개판 커밋 대조](../raw/2026-12-24-fairies-public80/mapping.txt)

- 공개판의 `npm test` 1,216건 통과, 실패·건너뜀 0건. `npm run build:web` 성공. `npm run test:design:browser` 한영 10개 조합과 배포 전 check-fairy-results 20개 조건 통과. [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/51577732290) 성공 뒤 HTML, VERSION.json, game-8a18f84bb44054fe.mjs, motion-tokens.css, notebook-layout.css, dust-growth.css가 로컬 빌드와 바이트 단위로 일치했다.
- 공개 79에서 별도 Chrome 환경에 만들어 둔 기존 기록으로 공개 80을 열었다. 첫 실행 안내가 생략되는 기존 기록에 시작 버튼을 기다리던 검사 코드를 바로잡았다. 방 레벨 10, 별 경험치 4, 골드 60과 반짝이 6을 확인했다. 모아로 골드 수령 후 75, 새로고침 뒤에도 75와 방문 1회였다.
- 공개 주소에 새 기록으로 들어가 첫날 안내 4쪽 → 시작 → 나리 → 설정을 375px 한국어·1280px 영어에서 확인했다. 공개판에는 DEV 진입이 노출되지 않았다.
- 공개 주소의 격리된 Chrome 기록으로 check-fairy-encounter 4건, check-fairy-results 20건, check-fairy-growth 4건, check-moa-crest 5건, check-nari-motion 7건 통과. 일시적 읽기 실패와 두 탭 수령에서 골드 60 → 63, 모아 방문 1회였다. 테마 보상 저장 실패 후 재시도와 기록 내보내기·불러오기·이전 기록 복구도 통과했다.
- 병합 후 테스트판은 `npm test` 1,230건 통과, 실패·건너뜀 0건. Vercel 성공, 진입 파일 game-b36663841af21ae6.mjs 유지. [기존 iPhone 측정](#guide-save-recheck)은 테스트판 기준이다. 공개판 재검사는 브라우저에서 했다. 발열과 배터리 검사는 연기했고 화면 잠금은 제외했다.

<a id="guide-save-recheck"></a>

## 2026-12-24 · 저장 오류 재발 및 최종 동작 확인

[검수표](design/fairies-motion-history.md#guide-save-recheck) · [게임 8fd7f0a](https://github.com/crazyjamy/dustgame/commit/8fd7f0af0ed0b9e9a26a4be17f8ba4d5ae3ecc62) · [검사 출력](../raw/2026-12-24-save-recheck/results.txt) · [읽기 실패와 두 탭 검사 코드](../raw/2026-12-24-save-recheck/conflict.mjs.txt) · [파일 복원 검사 코드](../raw/2026-12-24-guide-check/restore-test.mjs.txt)

- Vercel 상태 성공. 배포판과 로컬 빌드의 게임 파일명이 game-b36663841af21ae6.mjs로 일치했다. 게임 저장소는 수정하지 않았다.
- 실기기에서는 같은 커밋을 빌드하여 임시 주소로 열었다. `node scripts/check-room-device.mjs --save`로 주소를 바꾸며 5회 실행했다. 여섯 번째는 검사 도구의 교감 횟수만 5회로 늘렸다. 실제 Safari 저장을 사용했다. 각 검사에서 수령 전보다 잔액이 증가한 뒤 새로고침을 거쳐 저장된 골드·반짝이·선택한 별이 일치해야 reload-ok를 남긴다.
- 일반 테스트판의 격리된 Chrome 기록에서 읽기 결과가 한 번 null이 되도록 주입했다. 별도 검사에서는 첫 탭이 열린 상태로 다른 탭에서 먼저 수령하고 첫 탭이 같은 보상을 다시 요청했다. 두 경우 모두 기록 보호 안내를 거쳐 최신 기록을 불러왔다. 이 검사는 첫 Safari 실패의 원인을 특정하지 않는다.
- `npm test` 1,230건 통과, 실패·건너뜀 0건. `npm run build:web` 성공. `npm run test:design:browser` 10개 조합 통과. 배포판에서 check-fairy-encounter 4건, check-fairy-results 20건, check-fairy-growth 4건, check-moa-crest 5건, check-nari-motion 7건 통과.
- 재현용 코드는 게임 루트에 .mjs 확장자로 저장하고 첫 인자로 테스트판 주소를 전달한다. 기기 주소와 임시 접속 경로는 기록에서 제외했다.

<a id="guide-review-12"></a>

## 2026-12-24 · 요정 공개 전 검수

[검사한 게임 커밋](https://github.com/crazyjamy/dustgame/commit/8fd7f0af0ed0b9e9a26a4be17f8ba4d5ae3ecc62) · [검사 출력](../raw/2026-12-24-guide-check/results.txt) · [복원 검사 코드](../raw/2026-12-24-guide-check/restore-test.mjs.txt) · [검수표](design/fairies-motion-history.md#guide-review-12)

- Vercel 성공 상태와 일반 테스트판의 game-b36663841af21ae6.mjs를 확인했다. 게임 코드와 배포는 변경하지 않았다. `npm test` 1,230건 통과, 실패·건너뜀 0건.
- 배포판 Chrome에서 `scripts/check-fairy-encounter.mjs` 4건, `check-fairy-results.mjs` 20건, `check-fairy-growth.mjs` 4건, `check-moa-crest.mjs` 5건을 실행했다. 브라우저별 테스트 기록을 주입하고 실제 게임 버튼을 조작했다.
- 별도 파일 복원 검사에서 첫 테마 보상 저장 실패를 한 번 유도했다. 보상 창이 뜨지 않고 이전 값이 유지됐다. 재시도 후 정상 수령했다. 다른 격리 환경으로 파일을 옮기고 다시 열었을 때 받은 보상 버튼은 사라졌고 이전 기록 복구도 통과했다. 재실행 시 검사 코드를 게임 루트에 .mjs로 저장하고 일반 테스트판 주소를 첫 인자로 전달한다.
- 실기기 Safari는 같은 커밋의 로컬 빌드를 임시 주소로 열었다. `node scripts/check-room-device.mjs --repeat`에서 첫 저장 읽기 실패, `--repeat --volatile`에서 18회 통과, 새 주소 `--save`에서 수령과 새로고침 통과. 임시 메모리 측정은 저장 검증에서 제외했다. 열 상태는 Power Profiler 약 7.5초 표본이다. 원본 기기 식별자와 네트워크 주소는 제외했다.
- 로컬 Chrome `node scripts/check-room-density.mjs soak`을 다른 검사와 함께 한 번, 단독으로 한 번 실행했다. iPhone 17 시뮬레이터에서는 같은 커밋의 로컬 빌드에 상태 관측 코드를 추가했다. 화면 잠금 여부는 앱 전환 결과로 판정하지 않았다.

<a id="guide-review-11"></a>

## 2026-12-24 · 안내와 보상 창의 요정

[게임 변경 8fd7f0a](https://github.com/crazyjamy/dustgame/commit/8fd7f0af0ed0b9e9a26a4be17f8ba4d5ae3ecc62) · [검사 출력](../raw/2026-12-24-guide-panels/results.txt) · [확인 경로](design/fairies-motion-history.md#guide-review-11)

- Vercel 테스트판 배포 성공. game-b36663841af21ae6.mjs 이름과 dust-growth.css 내용을 대조했다. 공개 79와 저장 형식, 보상 규칙을 유지했다.
- `npm test` 1,230건 통과, 실패·건너뜀 0건. `npm run build:web` 성공. `npm run test:design:browser` 한영 10개 조합 통과.
- 첫 검사에서 첫 탐험 보상이 닫히기 전에 루미의 날갯짓이 끝났다. 보상이 떠 있는 동안 루미의 동작을 일시정지하고 다시 검사했다.
- 배포된 게임의 Chrome 격리 기록에서 `node scripts/check-fairy-results.mjs` 20건 통과. 첫날 안내, 새 별, 새 도안, 소원 보상은 320px 한국어 동작 줄이기, 375px 한국어 일반, 390px 영어 간소화, 1280px 영어 일반에서 확인했다. 중복 별과 저장 실패는 320·375px에서 확인했다.
- `node scripts/check-nari-motion.mjs` 7건 통과. 나리의 안내 제목과 버튼이 움직이지 않고 추천이 갱신되어도 인사를 반복하지 않는지 검사했다.
- 비교 화면은 게임 SVG와 표정·동작 코드를 이용한다. 테마와 은하계 이야기 보상은 이번 게임 화면 검사에 포함하지 않았다. 실제 휴대폰 사흘 검수는 12단계에 남아 있다.

<a id="guide-review-10"></a>

## 2026-12-24 · 상황별 감정

[게임 변경](https://github.com/crazyjamy/dustgame/commit/d303ae831192d029049ba6873b99edfb83703b09) · [검사 출력](../raw/2026-12-24-guide-results/results.txt) · [화면 기록](design/fairies-art-history.md#guide-review-10)

- 테스트판 배포 성공. game-e658c3e8dfb9d6d6.mjs 파일명과 dust-growth.css 내용을 대조했다. 정식판은 유지했다.
- npm test 1,229건과 웹 빌드, 한·영 디자인 브라우저 검사 10개 조합을 통과했다.
- 배포된 게임에서 check-fairy-results로 새 별, 새 도안, 소원 보상, 중복 별, 저장 실패를 375px 일반 및 320px 동작 줄이기로 확인했다. 합치기와 기존 귀환·설치물 보상도 재검사했다.
- 비교 화면은 게임의 SVG와 표정 처리 코드를 사용한다. 320·375·900px에서 일곱 장면의 표정과 일시정지, 재생, 가로 넘침을 확인했다. 테마 보상과 탐사 완료는 표정 분기와 비교 화면을 검사했다. 실제 휴대폰 장시간 검사는 남아 있다.

<a id="guide-review-9"></a>

## 2026-12-24 · 별과 요정의 교감

[게임 변경](https://github.com/crazyjamy/dustgame/commit/710d2d66e6044a0cd5e65d3df1d1d37bdb938916) · [검사 캡처 경로 수정](https://github.com/crazyjamy/dustgame/commit/989f786020ddd48f6141b6b0102db7de732f7a84) · [검사 출력](../raw/2026-12-24-guide-bond/results.txt) · [화면 기록](design/fairies-art-history.md#guide-review-9)

- 테스트판 배포 성공. 빌드와 배포본의 game-3b195de7edb21ebc.mjs 이름과 dust-growth.css 내용을 대조했다. 정식판은 유지했다.
- npm test 1,227건, 웹 빌드, 디자인 브라우저 검사 10개 조합 통과.
- Chrome에서 check-fairy-encounter로 별 1·9·24·50개 방의 터치 이동과 취소를 확인했다. 캡처 경로 구문 오류 수정 후 네 조건을 다시 통과했다.
- check-fairy-growth에서 375·1280px 일반 동작, 320px 동작 줄이기, 390px 효과 간소화와 재접속을 확인했다. check-guide-depth와 check-moa-crest도 통과했다.
- 비교 화면은 게임 SVG와 동작 규칙을 사용한다. 실제 휴대폰에서의 장시간 플레이는 별도 점검 대상이다.

<a id="guide-review-8"></a>

## 2026-12-24 · 루미와 나리의 성격별 대기와 보상 반응

[게임 3c98078](https://github.com/crazyjamy/dustgame/commit/3c9807811019b5e83bb82cd8cf38a657c56d9951) · [게임 화면](design/fairies-art-history.md#guide-review-8) · [검사 출력](../raw/2026-12-24-guide-personality/results.txt)

- `npm test` 1,224건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한영 10건 통과. Vercel 성공 후 게임 번들 이름과 변경한 CSS 내용을 대조했다.
- 일반 테스트판에서 격리된 저장으로 게임을 시작했다. `scripts/check-guide-depth.mjs` 4조건에서 10초간 41시점을 비교했다. 머리와 두 발이 몸통에서 떨어지지 않았고 버튼 중심은 고정됐다. 동작 줄이기와 효과 간소화에서는 새 동작이 없었다.
- [루미 검사](../raw/2026-12-24-guide-personality/lumi8.mjs) 6건 통과. 탐험 귀환 보상 수령 후 보고서를 닫으면 고개와 날개가 함께 움직였다. 수령하지 않고 닫거나 저장에 실패하면 귀환 동작이 없었다. [나리 검사](../raw/2026-12-24-guide-personality/nari8.mjs) 4건 통과. 첫 이야기 보상 후 방에서 박수 두 번과 윙크를 확인했다. 새로고침 뒤 수령 기록과 동작 종료 상태를 확인했다.
- [별 조작](../raw/2026-12-24-nari-intro/postnari24.mjs) 1·9·24·50개 방 및 `scripts/check-nari-motion.mjs` 팝업 7조건 통과. 로컬 빌드의 iOS 시뮬레이터 Safari에서 두 요정의 고개 변화와 버튼 위치를 확인했다. 실제 기기 체감과 장시간 성능은 미확인이다. 정식판과 보상 규칙은 유지했다.

<a id="moa-crest"></a>

## 2026-12-24 · 모아의 기본 불꽃과 골드 수령 동작

[게임 5ffd685](https://github.com/crazyjamy/dustgame/commit/5ffd685296ec5e1d92fd15bfdc546ef2d9f9e24b) · [화면 비교](design/fairies-art-history.md#moa-crest) · [검사 출력](../raw/2026-12-24-moa-crest/results.txt)

- 첫 화면 확인에서 발의 기본 회전과 발짓 중심이 겹쳐 발이 떨어져 보였다. 두 회전을 별도 요소로 분리하고 몸과 발이 겹치는지 검사했다. 320px 동작 줄이기에서 수령 숫자를 늦게 읽어 한 차례 실패했다. 숫자는 수령 직후, 자세는 이후에 나눠 확인했다.
- 최종 `npm test` 1,223건 통과, 실패·건너뜀 0건. `npm run build:web` 성공과 `npm run test:design:browser` 한영 10건 통과. Vercel 성공 뒤 테스트판 번들 이름과 CSS 내용을 대조했다.
- 일반 테스트판의 격리 저장에서 시작 → 모아 → 골드 수령 → 재입력 순으로 `scripts/check-moa-crest.mjs` 5건 통과. 일반 수령과 별 한 개 수령, 효과 간소화와 동작 줄이기를 포함했다. 375px에서 새로고침 뒤 잔액이 유지되고 수령 동작이 반복되지 않았다.
- `scripts/check-guide-depth.mjs` 4조건과 별 1·9·24·50개 방의 [드래그 취소](../raw/2026-12-24-nari-intro/postnari24.mjs) 4건 통과. 로컬 빌드에 검사 코드를 덧붙여 iOS 시뮬레이터 Safari에서도 양발 위치와 손짓, 대기 복귀를 확인했다. 실제 휴대폰은 미확인이다.

<a id="moa-search"></a>

## 2026-12-24 · 모아 감정과 수집 독립 시안

**기본 불꽃과 방향 전환 검사** · 프로젝트 담당자가 제공한 콘셉트 원화에 맞춰 산책 시안의 기본 불꽃을 복원했다. [Chrome 검사 코드](../raw/2026-12-24-moa-search/flight.mjs)로 375px 확대·0.5배속에서 양방향 비행, 정지와 재개, 도착 후 잔광 소멸을 확인했다. 대기와 복귀, 동작 줄이기 모두 머리의 기본 윤곽을 유지했다. 기존 네 화면 조건의 수집 검사도 통과했다. 실제 기기 체감은 미확인이다.

[게임 347ceb4](https://github.com/crazyjamy/dustgame/commit/347ceb4b2cf1b1341a020aac5ead9a8045ef65eb)의 모아 SVG와 표정 함수, [자유 부유 시안](../docs/design-examples/guide-drift/index.html)의 모션 CSS를 사용했다. 이동 경로와 대사, 수집 대상은 검토용이다. [화면 비교](design/fairies-art-history.md#moa-search)

- [Chrome 검사](../raw/2026-12-24-moa-search/check.mjs)에서 320·375·390·960px 네 조건 통과. 움직이는 버튼이 정지할 때까지 기다리는 첫 검사에서 시간 초과가 발생해 현재 위치를 직접 눌러 재검사했다. 390px은 동작 줄이기를 적용했다.
- 모아 쓰다듬기, 레벨별 대상 활성화, 대사 감추기, 일시정지와 재개, 골드·반짝이·새 별의 복귀 후 카운트와 초기화를 확인했다. 자동 산책은 다음 목표 탐색까지 확인했다. 320px 확대에서 별 장식과 입이 겹쳐 장식을 내렸다.
- 실기 사용성, 대사 없이 표정을 읽을 수 있는지에 대한 플레이어 평가, 실제 재화 연동은 미확인이다. 위키 독립 시안만 변경했다.

<a id="guide-drift"></a>

## 2026-12-24 · 요정의 자유 부유

[게임 347ceb4](https://github.com/crazyjamy/dustgame/commit/347ceb4b2cf1b1341a020aac5ead9a8045ef65eb) · [실제 화면](design/fairies-art-history.md#guide-drift) · [검사 출력](../raw/2026-12-24-guide-drift/results.txt)

- `npm test` 1,222건 통과, 실패·건너뜀 0건. `npm run build:web` 성공과 `npm run test:design:browser` 한영 10건 통과. Vercel 성공 후 게임 번들 이름과 CSS 내용을 대조했다.
- 일반 테스트판에서 게임 시작 → 방의 세 요정 → 나리 임무 → 창 닫기 → 별 이동과 취소를 확인했다. `scripts/check-guide-depth.mjs` 4조건에서 10초간 41시점의 위치를 비교했다. 일반 모드에서는 요정이 두 방향으로 움직이고 버튼 중심은 고정됐다. 동작 줄이기와 효과 간소화에서는 부유하지 않았다.
- `scripts/check-nari-motion.mjs` 팝업 7조건과 별 1·9·24·50개 방의 [터치 검사](../raw/2026-12-24-nari-intro/postnari24.mjs)를 통과했다. 로컬 빌드의 iOS 시뮬레이터 Safari에서 두 시점의 위치를 비교했다. 실제 휴대폰은 미확인이다. 정식판은 변경하지 않았다.

<a id="guide-depth"></a>

## 2026-12-24 · 요정 모션 7단계

[게임 15aa377](https://github.com/crazyjamy/dustgame/commit/15aa377f856f1f6b894ff9115f40af1fc76b9979) · [실제 화면](design/fairies-art-history.md#guide-depth) · [재생 기준](design/fairies-motion-history.md#guide-review-7) · [검사 출력](../raw/2026-12-24-guide-depth/results.txt)

- 첫 검사에서 아이콘 모듈에만 다른 버전을 붙여 공통 주소 검사 1건이 실패했다. 기존 공통 주소를 복구하고 CSS 버전과 빌드에서 생성하는 번들 이름으로 구분했다. 최종 `npm test` 1,222건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한영 10건 통과.
- Vercel 성공 후 일반 테스트판의 번들 이름과 CSS 내용을 대조했다. 격리된 저장에서 게임 시작 → 방 오른쪽 요정 세 명을 확인했다. `scripts/check-guide-depth.mjs`로 375·1280px에서 동작 시작과 최고점을 비교하고 320·390px에서 동작 줄이기와 효과 간소화를 확인했다. 발밑 중심과 버튼 위치가 유지됐다.
- 로컬 빌드에 검사 코드를 붙인 iOS 시뮬레이터 Safari에서도 두 시점에 그림자의 중심 좌표가 같았다. 실제 휴대폰의 장시간 발열과 배터리는 미확인이다.
- 배포판에서 [창을 닫은 뒤 별 이동과 터치 취소](../raw/2026-12-24-nari-intro/postnari24.mjs) 1·9·24·50개 방과 `scripts/check-nari-motion.mjs` 7건 통과. 나리 팝업의 기존 그림자와 인사를 유지했다. 정식판은 변경하지 않았다.

<a id="nari-shadow"></a>

## 2026-12-24 · 나리 발밑 그림자

[게임 2b6dc69](https://github.com/crazyjamy/dustgame/commit/2b6dc6969153c13e34890983af4b9f4f4a81986d) · [화면 전후](design/fairies-art-history.md#nari-intro) · [검사 출력](../raw/2026-12-24-nari-shadow/results.txt)

- 첫 검사에서 고정 색상 사용으로 디자인 검사 1건이 실패해 공통 그림자 토큰으로 바꿨다. 완료 카드의 보상 버튼이 다음 영역에 있어 검사 범위를 목표 패널로 수정했다. 동시 변경된 말풍선 수정을 포함한 최종본에서 `npm test` 1,221건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한영 10건 통과.
- Vercel 성공 후 일반 테스트판의 번들 이름과 두 CSS를 빌드와 대조했다. `node scripts/check-nari-motion.mjs`에 테스트판 주소를 전달해 진입 버튼 → 나리 → 오늘 할 일 경로에서 320~1280px 7건 통과. 첫 임무와 완료, 목표 전환, 동작 줄이기와 효과 간소화를 포함한다. 제목과 버튼은 고정되고 그림자는 터치를 받지 않았다.
- 로컬 빌드의 iOS 시뮬레이터 Safari에서도 그림자 축소와 농도 변화를 확인했다. 실제 아이폰은 미확인이다. 정식판과 저장·보상 규칙은 변경하지 않았다.

<a id="nari-intro"></a>

## 2026-12-24 · 나리 임무 카드와 공개 전 조작 점검

[게임 a09290a](https://github.com/crazyjamy/dustgame/commit/a09290ad70f3d737370f2bfd72c320ec9542cd80) · [화면 비교](design/fairies-art-history.md#nari-intro) · [동작 기준](design/fairies-motion-history.md#nari-intro) · [검사 출력](../raw/2026-12-24-nari-intro/results.txt)

- 로컬에서 `npm test` 1,221건과 한영 브라우저 검사 10건을 통과했다. 웹 빌드와 Vercel 배포 성공 후 일반 테스트판의 게임 번들 이름과 동작 관련 CSS 두 파일의 내용을 대조했다.
- 배포판에서 `scripts/check-nari-motion.mjs`로 320~1280px 여섯 조건을 확인했다. 인사 전후 카드 배치, 고리의 앞뒤 각도, 목표 전환, 첫 임무와 동작 줄이기·효과 간소화를 살폈다. 임무와 단서, 가구, 지도 스크롤 12건도 통과했다.
- iOS 27.2 시뮬레이터 Safari에서 로컬 빌드에 검사 코드를 덧붙여 402×714에서 확인했다. 눈웃음 불투명도가 1에서 0으로 바뀌고 손짓이 끝난 뒤에도 호흡과 고리 움직임이 이어졌다.
- [창 닫기와 터치 취소 검사](../raw/2026-12-24-nari-intro/postnari24.mjs)에서 별 1·9·24·50개로 각각 모아와 나리 사이를 오갔다. 경계에서 2px씩 흔들어도 시선이 튀지 않았고 터치 취소 뒤 끌던 별과 시선 상태가 정리됐다. [이전 단계](#guide-familiar)의 보상 박수와 친밀도 검사도 다시 통과했다.
- 로컬 Chrome에서 `node scripts/check-room-density.mjs soak`로 별 50개 방을 123초 동안 18회 반복 조작했다. 매회 재화가 유지되고 조작 상태와 임시 효과가 정리됐다. 실제 휴대폰의 발열, 앱 복귀, 사흘간의 실사용은 추가 확인이 필요하다.

<a id="guide-familiar"></a>

## 2026-12-24 · 세 요정 1~6단계 테스트판 종합 점검

[게임 803e842](https://github.com/crazyjamy/dustgame/commit/803e842d589ffa05b22b8bd307a092235425ca75) · [6단계 기준](design/fairies-motion-history.md#guide-review-6) · [실제 화면](design/fairies-art-history.md#guide-familiar) · [저장과 복원](save-release-history.md#guide-familiar)

- `npm test` 1,220건 통과, 실패·건너뜀 0건. 첫 실행에서 새 모듈 주소의 버전 누락을 발견해 기존 버전 규칙을 적용하고 재실행했다. `npm run build:web`와 `npm run test:design:browser` 한영 10개 조합 통과. [검사 출력](../raw/2026-12-24-guide-familiar/tests.txt)과 Vercel 성공, 일반 테스트판 번들 `game-e3d191164ebd97ec.mjs` 및 두 스타일 파일 일치를 확인했다. 검사 중 [별 말풍선 후속 수정](https://github.com/crazyjamy/dustgame/commit/0a32b434ec843c70d854f4d528446fa3cf953e0e)이 배포되어 나리 보상과 6단계 전체 경로는 해당 수정이 포함된 테스트판에서도 다시 확인했다.
- 격리한 Chrome 저장본에서 일반 진입 버튼으로 시작했다. [보상일 검사](../raw/2026-12-24-guide-familiar/familiar24.mjs)는 이틀치 기록을 준비하고 세 번째 날 게임 조작으로 수령했다. 이전 날짜부터 순서대로 준비했다. 최초 검사에서 날짜를 거꾸로 넣어 이전 날짜가 제외됐으며, 배포판에서 진입과 순간 표정을 고정 시점에 읽다 놓친 경우가 있어 실제 표정 전환을 기다리도록 바꿨다.

| 단계 | 관측 결과와 기록 |
|---|---|
| 1 · 나리 축하 | [4개 화면](../raw/2026-12-24-guide-familiar/clap24ok.log)에서 박수·윙크와 재진입을 검사했다. [저장 실패 후 재시도와 연속 클릭](../raw/2026-12-24-guide-familiar/clap24.mjs)에서도 행성 고리 하나와 보상일 하루만 남았다. |
| 2 · 시선 | [별 1·9·24·50개](../raw/2026-12-24-guide-familiar/live24-gazetouch.log)에서 경계 왕복과 터치 취소 후 시선 해제를 확인했다. |
| 3 · 장식 | [모아 머리끝과 루미 날개, 나리 고리](../raw/2026-12-24-guide-familiar/live24-followproof.log)의 지연과 고리 양쪽 일치, 별 이동·합치기·탐험 수첩 열기를 확인했다. |
| 4 · 인사 | [모아의 손짓과 두 화답](../raw/2026-12-24-guide-familiar/live24-pairproof.log), 보상 목록 열기와 설치물 수령을 확인했다. |
| 5 · 시간대 | [기지개와 하품](../raw/2026-12-24-guide-familiar/live24-dayproof.log), 시간대 변경과 화면 복귀 이벤트 뒤 반복 억제를 확인했다. |
| 6 · 환영 | [7개 조건](../raw/2026-12-24-guide-familiar/warm24ok.log)에서 모아 모두 받기·루미 탐험·나리 설치물 수령 시 해당 요정만 3일에 도달했다. 재진입 후 날짜·골드·탐험 횟수·설치물이 유지됐다. 기록 없음·동작 줄이기·효과 간소화에서는 추가 동작이 없었다. |

[연습 모드 검사](../raw/2026-12-24-guide-familiar/dev24.mjs)와 [결과](../raw/2026-12-24-guide-familiar/live24-dev24.log)에서 종료 후 일반 기록의 요정 보상일과 골드, 별 수가 유지됐다. [위키 체험 검사](../raw/2026-12-24-guide-familiar/checkmeet24.mjs)는 실제 저장과 분리했다. 실제 사흘 경과와 기기 간 백업 복원, 모바일 실기 발열·장시간 프레임, 모든 임무 종류의 개별 수령은 미확인이다.

<a id="stellar-playtest"></a>

## 2026-12-24 · 차기 게임성 3-2~3-8 실험 자료

기준일·최종 수정일 2026-12-24. [차기 기획 백로그](stellar-life-backlog.md#thread-3-8) · [변경 기록](log.md#stellar-playtest) · [3-1까지의 자료](#stellar-integration) · [이번 보관 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/raw/2026-12-24-stellar-playtest)

프로젝트 담당자의 위키 기록 요청에 따라 작업 공간의 단계별 검토서와 검사 산출물 38개, [3-7 및 3-8 단일 HTML](../raw/2026-12-24-stellar-playtest/stellar-2-4B-3/stellar-2-4B-3.html)을 보존했다. 검토서 7편의 [원본 ZIP](../raw/2026-12-24-stellar-playtest/original-reviews.zip)을 함께 두고, 아래 열람본은 저장소 경로에 맞게 상대 링크만 조정했다. 대화 요약과 검토 의견은 백로그에 기록했다. 테스트판 또는 공개판의 실사용자 통계와 구분한다.

|검토서|주요 근거|
|---|---|
|[3-2 수집과 생활](../raw/2026-12-24-stellar-playtest/stellar-3-2/review.md)|[거주·보관·파견·재초대 검사](../raw/2026-12-24-stellar-playtest/stellar-3-2/check.mjs)|
|[3-3 성장과 구매력](../raw/2026-12-24-stellar-playtest/stellar-3-3/review.md)|[계산 코드](../raw/2026-12-24-stellar-playtest/stellar-3-3/check.mjs) · [250경로](../raw/2026-12-24-stellar-playtest/stellar-3-3/results.csv)|
|[3-4 홈과 답장](../raw/2026-12-24-stellar-playtest/stellar-3-4/review.md)|[화면 검사](../raw/2026-12-24-stellar-playtest/stellar-3-4/check.cjs) · [관찰 코드](../raw/2026-12-24-stellar-playtest/stellar-3-4/observe.cjs) · [30초 관찰](../raw/2026-12-24-stellar-playtest/stellar-3-4/observed.csv)|
|[3-5 모험과 성격](../raw/2026-12-24-stellar-playtest/stellar-3-5/review.md)|[50종 함수 검사](../raw/2026-12-24-stellar-playtest/stellar-3-5/check.mjs) · [수첩 화면 검사](../raw/2026-12-24-stellar-playtest/stellar-3-5/browser.cjs)|
|[3-6 부재와 반복](../raw/2026-12-24-stellar-playtest/stellar-3-6/review.md)|[공개판 계산](../raw/2026-12-24-stellar-playtest/stellar-3-6/public.csv) · [400회 모의 결과](../raw/2026-12-24-stellar-playtest/stellar-3-6/pace.csv) · [복귀 검사](../raw/2026-12-24-stellar-playtest/stellar-3-6/check.cjs)|
|[3-7 통합 플레이](../raw/2026-12-24-stellar-playtest/stellar-3-7/review.md)|[통합 경로](../raw/2026-12-24-stellar-playtest/stellar-3-7/play.cjs) · [귀환](../raw/2026-12-24-stellar-playtest/stellar-3-7/return.cjs) · [이전 실험실](../raw/2026-12-24-stellar-playtest/stellar-3-7/lab.cjs)|
|[3-8 종합 검토](../raw/2026-12-24-stellar-playtest/stellar-3-8/review.md)|[시간별 요약](../raw/2026-12-24-stellar-playtest/stellar-3-8/summary.csv) · [빠른 진행](../raw/2026-12-24-stellar-playtest/stellar-3-8/boundary.json) · [짧은 접속](../raw/2026-12-24-stellar-playtest/stellar-3-8/short.json) · [가상 재접속](../raw/2026-12-24-stellar-playtest/stellar-3-8/revisit.json)|

- 3-8에서 검사한 HTML의 SHA-256은 `da7bc906dfa6fbfdcb0773c96255d58974660ede01be322dc5af2d888b2961d0`이다. 파일명은 초기 시안 이름을 이어 썼다. 3-2~3-6 시점별 HTML 사본은 별도로 남아 있지 않다. 당시 측정값과 코드를 보존했고, 이전 화면은 통합판의 실험실에서 확인할 수 있다.
- 재현할 때는 보관 폴더의 하위 폴더들과 [공개 78 소스](https://github.com/crazyjamy/dustgame/tree/2871908)를 담은 dustgame 폴더를 같은 상위 경로에 둔다. Chrome과 게임 저장소의 playwright-core를 사용한다. 3-4~3-6 당시 화면 검사는 통합 전 시안 기준이다. 현재 통합판의 이전 화면은 3-7의 lab.cjs로 검사한다. 결과를 다시 쓸 때는 별도 작업 사본에서 실행한다.

<a id="qa015-public79"></a>

## 2026-12-24 · QA-015 재발 수정과 공개 79 검사

기준일·최종 수정일 2026-12-24. [해결 기록](qa-2026-12.md#closed-qa-015-2026-12-24) · [공개 79](release-history.md#public79) · [변경 기록](log.md#qa015-public79)

- **측정 방법** Chrome 터치 모의(320×568·375×667·390×844·430×932)와 PC(1280×800·1920×1080), 한영. 동작 줄이기 끔에서 별의 떠다니는 애니메이션을 24위상에 멈춰 말풍선과 창가·새 별 만나기·탭 바·화면 경계의 겹침과 단어 분리를 쟀다. 동작 줄이기 켬은 위치 비교만 했다.
- **수정 전** 테스트판 743423e. DEV 전 장면과 일반 홈에서 창가 겹침 108건, 새 별 만나기 겹침 136건, 화면 밖 4px 38건. 동작 줄이기 켬에서는 0건.
- **수정 후** 테스트판 b37d55b와 공개 79 트리에서 세 항목 모두 0건. 동작 줄이기 켬 말풍선 376개 위치는 수정 전과 같다. 공개 79 실서버 한영 320·375 실시간 0.5초×40회 겹침 0건.
- **별도 관찰** 로컬 정적 서버(python)에서만 영어 전환 직후 말풍선이 가끔 보이지 않았다(스타일 미적용). 수정 전 트리에서도 같았고, 테스트 배포 16회·공개 79 실서버 반복에서는 재현되지 않았다.
- 실기기 확인은 하지 않았다.

<a id="public83"></a>

## 2026-12-25 · 공개 83 실서버 확인 (QA-032·QA-033)

기준일·최종 수정일 2026-12-25. [배포 이력](release-history.md#public83) · [변경 기록](log.md#public83)

- **테스트** 공개 트리 `npm test` 1221개 통과, 실패·건너뜀 0. 테스트판 병합 후 1235개 통과. 로컬 공개 빌드(`npm run build:web`)에서 DEV 장면 확인 후 배포했다.
- **배포 확인** 실서버 `VERSION.json` `1.13.81-90f2e77b-public.83`. 실서버 `index.html`, 화면 묶음 `game-d366244809ac9035.mjs`, `card-surfaces.css`, `journal-components.css`가 로컬 공개 빌드와 바이트 단위로 같았다.
- **화면** 새 Chrome 프로필, 한영 터치 모의 320×568·375×667·390×844·430×932(안전 영역 위 59px·아래 34px 주입), PC 1280×800·1920×1080. 실서버에는 DEV가 없어 로컬 공개 빌드의 ‘보관함 긴 목록’과 ‘마지막 성장 지도’ 장면 저장을 새 프로필에 넣었다. 두 별 카드 안쪽 16px·다음 카드 12~16px, 다섯 버튼 48px·14px, 도안 제작 버튼(새 저장에 제작 가능 상태 주입) 48px·14px 한 줄, 도감 단서 버튼 14px. 공개 82와 같은 일반 화면 96개 비교에서 새로 생긴 문제 0건.
- **미확인** 실기기, 앱(Capacitor) 화면.

<a id="qa032-033-fix"></a>

## 2026-12-25 · QA-032·QA-033 테스트판 수정 검증

기준일·최종 수정일 2026-12-25. 프로젝트 담당자 요청으로 [테스트판 b5e62c0](https://github.com/crazyjamy/dustgame/commit/b5e62c0)에서 수정했다. 공개판에는 반영하지 않았다. [재현 기록](#design1225) · [변경 기록](log.md#qa032-033-fix)

- **수정** 도감 성장 단서, 두 별 꺼내기·합치기, 재료 조합하러 가기, 한 종 먼저 완성하기, 모은 별과 상점의 도안 제작 버튼에 [큰 행동 역할](design/components.md)(`action-large`)을 붙였다. 상점 도안 카드의 44px 규칙보다 큰 행동 높이를 우선한다. 카드 쌓기(`[data-card-stack]`)의 안쪽 여백 규칙을 팝업 전용에서 본문까지 넓히고 다음 카드와 간격을 둔다. 회귀 테스트 `tests/qa032-033-action-roles.test.mjs`.
- **테스트** `npm test` 1235개 통과, 실패·건너뜀 0. Vercel success, 배포본의 바뀐 네 파일이 커밋과 같았다.
- **재검증** 배포본에서 Chrome 새 프로필, 한영 터치 모의 320×568·375×667·390×844·430×932, PC 1280×800·1920×1080. 다섯 버튼과 도안 버튼 두 곳이 모두 48px·14px, 한 줄이었다. 두 별 카드는 ‘보관함 긴 목록’과 ‘보관함 · 첫 이야기’ 장면 모두 안쪽 16px, 다음 카드까지 모바일 12px·PC 16px였다. 수정 전 배포본과 같은 화면 552개를 비교해 새로 생긴 잘림·겹침·44px 미만은 0건이었다. [두 별 카드 영어 320](../raw/2026-12-25-design-qa/after-pair-en-320.png) · [재료 조합 375](../raw/2026-12-25-design-qa/after-combine-ko-375.png) · [상점 도안 375](../raw/2026-12-25-design-qa/after-craft-shop-ko-375.png) · [도감 단서 375](../raw/2026-12-25-design-qa/after-clue-ko-375.jpg)
- **미확인** 실기기, 공개판 반영.

<a id="design1225"></a>

## 2026-12-25 · 공개 82와 테스트판 금요일 디자인 검사

기준일·최종 수정일 2026-12-25. 정기 디자인 검사 run-1249의 금요일 확대 범위(긴 목록·앨범·공방·별자리·Lv.100 끝까지 스크롤)다. [공개 82](https://github.com/crazyjamy/dustgame/commit/a6ed7e6)는 DEV 장면을 같은 트리 로컬에서, [테스트판](https://github.com/crazyjamy/dustgame/commit/73e9895)은 배포 화면에서 Chrome 새 프로필로 확인했다. 비교용 공개 74 트리도 같았다. 프로젝트 담당자가 2026-12-25 등록과 수정을 요청했다. [진행 목록](qa.md#issues) · [변경 기록](log.md#design1225)

- **QA-032 추가 화면** · 역할 클래스(`action-large`·`action-compact`) 없이 `.button.full`만 붙은 버튼은 공통 기본값(최소 40px, 위아래 11px, 12px)으로 그려진다. DEV ‘보관함 긴 목록’ → 보관함의 ‘두 별 꺼내기’, DEV ‘마지막 성장 지도’ → 작은 상점 → 조합 재료 맨 아래 ‘재료 조합하러 가기 →’, 같은 장면 → 모은 별 → 별자리 → 별자리 달력 보기 → ‘한 종 먼저 완성하기’가 한영 터치 모의 320×568·375×667·390×844·430×932, PC 1280×800·1920×1080 모두 높이 43.2px·글자 12px였다. 상점 → 탐험 재료의 도안 ‘제작하고 놓기’는 44px·12px이다(공개 82 실서버 확인). 기대는 [컴포넌트](design/components.md)의 44px 이상과 [상점 행동 버튼 14px](design/type-spacing.md)이다. [조합 재료 375](../raw/2026-12-25-design-qa/combine-preview-ko-375.png) · [별자리 1280](../raw/2026-12-25-design-qa/calendar-preview-ko-1280.jpg) · [상점 도안 공개 82](../raw/2026-12-25-design-qa/craft-shop-pub82-ko-375.png)
- **QA-033** · DEV ‘보관함 긴 목록’ → 보관함 → 맨 위 두 별 카드(`nari-companion-card`). 같은 여섯 크기 한영에서 안쪽 여백 0, 제목·설명·버튼이 카드 가장자리까지 0px, 다음 카드까지 0px였다. 같은 카드가 나리 창 안에서는 여백이 있다. [공개 82 375](../raw/2026-12-25-design-qa/pair-pub82-ko-375.png) · [테스트 영어 320](../raw/2026-12-25-design-qa/pair-preview-en-320.png) · [공개 74 375](../raw/2026-12-25-design-qa/pair-pub74-ko-375.png)

<a id="play1224"></a>

## 2026-12-24 · 공개 78과 테스트판 화면 검사

기준일·최종 수정일 2026-12-24. 정기 디자인 검사 run-1231과 플레이 검사 150114-kst. [공개 78](https://github.com/crazyjamy/dustgame/commit/2871908)과 [테스트판](https://github.com/crazyjamy/dustgame/commit/743423e) 실제 배포 화면을 Chrome 159의 새 프로필에서 확인했다. [진행 목록](qa.md#issues) · [변경 기록](log.md#play1224)

- **QA-015** · [직전 해결](qa-2026-12.md#closed-qa-015-2026-12-21)과 같은 창가 회피 문제다. 동작 줄이기를 끄고 시작한 뒤 홈에서 솔라 말풍선을 관찰한다. 터치 모의 환경 320×568·375×667 한영 양쪽 배포판 모두 0.5초 간격 24회 중 13~16회 글자 영역과 겹쳤다. [디자인 검사 원본 · 공개 320 한국어](../raw/2026-12-24-qa/window.png)에서 최대 17px 가렸다. 동작 줄이기를 켠 대조군에서는 가리지 않았다. 전날 같은 모션 조건의 정상 기록이 없다. 움직임의 최대 폭을 위치 계산에 반영하고 전체 주기에서 겹침이 없는지 확인한다.
- **QA-032** · 시작 → 모은 별 → 별 도감 첫 버튼 ‘다음에 만날 별과 성장 단서’. [공개 375 한국어 원본](../raw/2026-12-24-qa/clue.png). 두 배포판 한영 터치 모의 320×568·375×667·390×844·430×932, PC 1280×800·1920×1080 모두 글자 12px, 높이 44px였다. 전날 비교 화면에는 해당 버튼이 없었다. 누르면 단서가 열리지만 [도감 단서 기준](design/type-spacing.md)에 맞게 글자를 14px로 조정하고 영어 줄바꿈도 확인한다.

<a id="stellar-prototypes-20261224"></a>

## 2026-12-24 · 단일 은하계 시안 실행 자료

기준일·최종 수정일 2026-12-24. 프로젝트 담당자가 제공을 요청한 2-1과 2-1B 독립 HTML을 최초 기획 자료 등록 후 추가했다. [체험 순서](stellar-life-backlog.md#prototype-handoff) · [변경 기록](log.md#stellar-prototypes-20261224)

- 웹 위키에서 실행 · [2-1 생활과 돌봄](../docs/design-examples/stellar-life/stellar-2-1.html) · [2-1B 별들의 하루](../docs/design-examples/stellar-life/stellar-2-1B.html)
- 보존 원본 · [2-1 직접 돌봄](../raw/2026-12-24-stellar-life/stellar-2-1.html) · [2-1B 자율 생활](../raw/2026-12-24-stellar-life/stellar-2-1B.html)
- 최초 등록본의 실행 파일과 보존 원본은 각각 동일하다. 브라우저 저장 키는 2-1이 `stellar-proposal-21b`, 2-1B가 `stellar-21b-life-v2`다. 시안 간 기록을 합치지 않는다.

<a id="stellar-integration"></a>

## 2026-12-24 · 차기 게임성 2-1C~3-1

기준일·최종 수정일 2026-12-24. 프로젝트 담당자와의 대화에서 작성한 [전체 논의 요약](stellar-life-backlog.md#thread-3-1)과 단계별 기획 자료다. 대화 전문과 구분한다. [기존 자료](#stellar-life-20261224) · [이번 자료 폴더](https://github.com/crazyjamy/lmmwiki/tree/main/raw/2026-12-24-stellar-integration) · [공개 78](https://github.com/crazyjamy/dustgame/tree/2871908/web)

[단일 HTML 보관본](../raw/2026-12-24-stellar-integration/stellar-2-4B-3/stellar-2-4B-3.html)은 2-5B까지 누적한 독립 시안이다. 2-4A 비교 HTML은 빌드 주석의 로컬 경로만 제거한 사본이다. [3-1 검사](../raw/2026-12-24-stellar-integration/stellar-3-1/check.mjs) · [측정 표](../raw/2026-12-24-stellar-integration/stellar-3-1/results.csv)는 합성 상태의 생산·성장 검사다. 이용자 통계와 구분한다.

<a id="stellar-life-20261224"></a>

## 2026-12-24 · 차기 기획 1-1~2-1B 자료

기준일·최종 수정일 2026-12-24. 프로젝트 담당자가 단일 은하계와 반복 부담 완화를 요청하고 현행 기획 보존을 명시했다. [단계별 백로그](stellar-life-backlog.md) · [2026-12-23~24 작성 기획 자료와 화면](../raw/2026-12-24-stellar-life/) · [비교 기준 공개 78](https://github.com/crazyjamy/dustgame/tree/28719087578e2bf7f530f52f62790e8462a4837b/web)

기획서·점검표·시안은 대화에서 작성한 검토 자료다. 1-2H의 365일 경제 모형과 2-1B의 10분 단위 행동 모형은 서로 다른 실험이다. 2-1의 화면 두 장은 독립 시안이며 실제 공개판을 촬영한 자료가 아니다. 최초 등록 당시에는 실행 파일을 제외했고 이후 [독립 시안 두 개](#stellar-prototypes-20261224)를 추가했다. 비공개 테스트 주소는 포함하지 않았다.

<a id="guide-welcome"></a>

## 2026-12-23 · 세 요정 모션 6단계 시안과 저장 기록 검토

[게임 기준 743423e](https://github.com/crazyjamy/dustgame/tree/743423ecb2acfd84b3c942f57039e9015612edd3/web) · [점검표](design/fairies-motion-history.md#guide-review-6) · [장면 6종](design/fairies-art-history.md#guide-welcome)

- `web/economy.mjs`의 `fairyOwned`는 모아 보유 여부다. `moaGold`는 당일 첫 골드 보너스 정산용이며 개별 수령과 모두 받기가 공유한다. `web/star-trips.mjs`와 `web/adventures.mjs`의 `adventureCount`는 탐험을 완료할 때 증가한다. `web/dust.mjs`의 `nariObservation`은 관측 엽서 진행도 0~2로, 누락 시 `web/star-lifecycle.mjs`에서 0으로 복원한다.
- [저장 비교 코드](../raw/2026-12-23-guide-welcome/welcomecheck.mjs) · [결과](../raw/2026-12-23-guide-welcome/welcomechecks.txt) · 게임 루트에서 합성한 신규·진행·엽서 항목 누락·내보낸 파일 복원 상태로 기본 환영과 종료를 확인했다. 신규 방에는 미보유 모아가 나오지 않았다. 나머지 세 상태에서 같은 행동을 각각 실행하니 골드 모두 받기 후 골드 62, 탐험 보상 수령 후 골드 65와 탐험 7회, 임무 보상 수령 후 램프 보유로 일치했다. 각 반응 재생 전후 저장값도 같았다. 실제 이용자의 과거 저장 파일은 사용하지 않았다.
- `node --test tests/fairy-*.test.mjs tests/save-lock.test.mjs` 28건 통과, 실패·건너뜀 0건. 게임 변경과 신규 게임 배포는 없다.
- [브라우저 검사 코드](../raw/2026-12-23-guide-welcome/checkwelcome.mjs) · [검사 결과](../raw/2026-12-23-guide-welcome/welcome-ui-check.txt) · [위키 비교 화면](../docs/design-examples/guide-welcome/index.html)은 게임 SVG와 기본 반응 코드를 사용한다. 오른쪽의 표정과 추가 동작은 시안이다. 320·375·980px에서 요정 3명과 장면 2종을 조합한 18개 화면을 확인했다. 루미의 손을 가슴 쪽으로 옮기고 나리의 고리가 입을 가리지 않도록 낮췄다. 52px, 시간 이동, 일시정지·재생, 반속, 동작 줄이기도 확인했다. 실기와 게임 내 친밀도 판정은 검증 대상에 포함하지 않았다.

<a id="guide-routine"></a>

## 2026-12-23 · 세 요정 모션 5단계 검증

[테스트판 82a93ad](https://github.com/crazyjamy/dustgame/commit/82a93ad9d2d9d66263703c355669c672bf6f2fa2) · [불빛 잘림 수정 743423e](https://github.com/crazyjamy/dustgame/commit/743423ecb2acfd84b3c942f57039e9015612edd3) · [점검표](design/fairies-motion-history.md#guide-review-5) · [확대 화면](design/fairies-art-history.md#guide-routine)

- `web/fairy-moods.mjs`에서 대기 차례와 보상 상태를 확인한다. `web/dust.mjs`에서 요정 재생 간격은 경과 시간으로 계산하고 아침과 밤 판정에는 현지 시각을 쓴다. `web/dust-growth.css`에서 기지개와 하품을 적용했다. 기지개를 켤 때 잘리던 모아 머리 위 불빛도 보이게 했다.
- 첫 `npm test`에서 저장 검사 환경에 `performance`가 없어 1건 실패했다. 검사 환경에 해당 시계를 제공하고 재실행했다. 최종 1,217건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한국어·영어 10개 조합 통과. Vercel 성공, 번들 `game-e6e766d1dadf60fa.mjs`와 CSS 일치 확인.
- [브라우저 검사 코드](../raw/2026-12-23-guide-routine/dayproof.mjs) · [시간대별 결과](../raw/2026-12-23-guide-routine/live-day-final.log) · 격리한 저장 상태에서 일반 진입 버튼을 눌렀다. Chrome 시간대 설정이 두 번 적용된 첫 검사 오류를 고치고 브라우저 안에서만 시간대를 바꿨다. 375px 오전 7시 모아의 기지개와 드래그 전환, 390px 밤 10시 나리의 하품, 1280px 밤 11시 루미의 하품을 확인했다. 자정으로 전환하고 화면 복귀 이벤트를 보낸 뒤 오전 7시로 바꿔도 곧바로 반복하지 않았다. 360px 낮, 320px 동작 줄이기, 380px 효과 간소화에서 추가 동작이 없었다.
- [탐험 종료 검사 코드](../raw/2026-12-23-guide-routine/dayreturn.mjs) · [수령 결과](../raw/2026-12-23-guide-routine/live-day-return-final.log) · 밤 10시의 검사 저장본에서 탐험 종료가 하품 도중 오도록 시간을 미리 설정했다. 루미의 하품에서 보상 미소로 전환하고, 탐험 수첩에서 수령한 뒤 저장본에서 진행 중 탐험이 사라지고 환영 동작이 끝나는 것을 확인했다.
- [인사 회귀 검사](../raw/2026-12-23-guide-greeting/pairproof.mjs) · [82a93ad 결과](../raw/2026-12-23-guide-routine/live-day-pair.log) · 두 상대의 화답과 설치물 수령 확인. [비교 화면](../docs/design-examples/guide-routine/index.html)은 게임 그림과 동작을 사용하며 각 요정의 대기 차례를 동시에 시작한다. 실제 기기의 화면 잠금과 장시간 대기, 실시간 자정 통과는 미확인이다.

<a id="guide-greeting"></a>

## 2026-12-23 · 세 요정 모션 4단계 검증

[테스트판 2ce7ff1](https://github.com/crazyjamy/dustgame/commit/2ce7ff17f0002bdf34a3de655e26fe91b85f7085) · [점검표](design/fairies-motion-history.md#guide-review-4) · [확대 화면](design/fairies-art-history.md#guide-greeting)

- `web/fairy-moods.mjs`에서 모아와 상대 한 명이 같은 시작 시각을 쓴다. 기존 대기 순서를 따르고 화답이 다른 인사를 예약하지 않는다. `web/dust.mjs`에서 누르는 즉시 두 동작을 취소한다. 저장 형식과 보상 조건은 그대로다.
- `npm test` 1,213건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한영 10개 조합 통과. Vercel 성공과 테스트판 번들 `game-2b5967d512472c00.mjs`, CSS 일치를 확인했다.
- [Chrome 검사 코드](../raw/2026-12-23-guide-greeting/pairproof.mjs)와 [배포판 결과](../raw/2026-12-23-guide-greeting/live-pair.log) · 별 두 개를 넣은 격리된 저장 상태에서 일반 진입 버튼을 눌렀다. 375px에서 루미가 답할 때 별을 눌러 인사를 취소하고 드래그 시선으로 전환했다. 390px에서 루미 다음 나리의 화답, 1280px 영어에서 자연 종료를 확인했다. 360px 모아 미보유, 320px 동작 줄이기, 390px 효과 간소화에서는 인사가 없었다.
- 380px에서 모아의 손짓 중 나리 열기 → 받을 보상 펼치기 → 설치물 수령 → 저장된 보유 목록에 `lamp` 포함을 확인했다. 첫 검사에서 접힌 버튼을 기다리다 시간 초과가 발생해 목록을 여는 단계를 추가했다. [기존 조작 검사](../raw/2026-12-23-guide-gaze/gazeproof.mjs)와 [이번 결과](../raw/2026-12-23-guide-greeting/live-pair-gaze.log)에서 별 합치기, 배치, 루미 수첩 열기도 통과했다.
- [비교 화면](../docs/design-examples/guide-greeting/index.html)은 같은 그림과 인사 코드를 사용하고 두 명을 나란히 배치해 대기 시간을 생략했다. 실기 검증과 장시간 관찰은 남아 있다.

<a id="bond-checks-337"></a>

## 2026-12-23 · 별 교감 검증 이력

| 단계 | 확인한 내용 | 근거 |
| --- | --- | --- |
| [3-37B](design/bond-history.md#star-render337) | SVG 속성 변경 횟수가 평균 73.7% 줄었다. 프레임 간격의 95백분위는 19.28ms에서 19.27ms로 거의 같았다. | [변경 전후 측정](#star-render337-source) |
| [3-37C](design/bond-history.md#star-soak337) | 별 50마리와 30분간 교감했다. 저장 복귀 재시도와 발열 측정이 비어 있는 구간도 기록했다. | [회차별 기록](#star-soak337-source) |
| [3-38](design/bond-history.md#star-review338) | 작은 화면에서 겹친 반짝이를 누르면 다른 반짝이를 받을 수 있어 공개를 보류했다. | [공개 전 검사](#star-review338-source) |
| [공개 77](design/bond-history.md#room357) | 골드는 별 가까이, 하루 반짝이는 흘린 자리에 표시하고 수령 대상을 확인했다. | [QA-028 해결](#room357) |
| [공개 78](release-history.md#public78) | 아이폰 Safari 주소창을 펼치거나 접은 상태에서 모두 직접 답례를 받았다. | [QA-026 해결](#qa78-review) |

<a id="qa78-review"></a>

## 2026-12-23 · 공개 78 솔라 교감과 나리 재검사

[공개 78](release-history.md#public78) · [진행 목록](qa.md#issues) · [12월 해결 기록](qa-2026-12.md)

- **솔라 Lv.1** · 아이폰 Safari에서 공개 78과 같은 game-6c5d9919b0b412ff 번들을 임시 주소로 열었다. 직접 누를 수 있도록 안내 대기 시간만 연장하고 자동으로 첫 인사를 시작했다. 화면은 주소창이 보일 때 402×714, 숨겼을 때 402×754였다. 말풍선과 선택 창 사이 간격은 각각 168px, 8px였다. 두 상태 모두 말풍선 전체가 보였고 중앙의 터치 대상이 일치했다. 두 높이 모두 직접 누른 뒤 답례를 확인했다. [실기기 기록](../raw/2026-12-23-qa78-review/safari.jsonl)
- **공개 주소 교차 확인** · Chrome에서 기본 대기 시간으로 높이를 754→714→754→714px로 바꿨다. 최소 간격 8.125px, 마지막 탭과 답례 정상. [714px](../raw/2026-12-23-qa78-review/714.png) · [754px](../raw/2026-12-23-qa78-review/754.png) · [측정값](../raw/2026-12-23-qa78-review/viewport.txt)
- **나리 스크롤** · 공개 주소에서 node scripts/check-nari-scroll.mjs로 375px 한국어·320px 영어 터치 모사와 1280px 한국어 휠 입력을 확인했다. 나리·단서·설치물·성장 지도 12건 모두 끝까지 이동했다. [기록](../raw/2026-12-23-qa78-review/scroll.txt)
- **항법 비콘** · 은하계 Lv.2 임시 기록에서 시작 → 나리 → 받을 보상 → 항법 비콘 → 받아서 놓기 순서로 검사했다. 320px 영어와 363·402·1280px 한국어에서 버튼 위 12px, 아래 16px, 높이 44px, 가로 초과 0px였다. 새로고침 후에도 보유·설치 각 1개를 유지했다. [측정값](../raw/2026-12-23-qa78-review/beacon.txt)
- **검사 기준** · 공개 78의 실제 배포 커밋 2871908에서 npm test 1,183건 통과, 실패·건너뜀 0건. 공개 전환 도중 임시로 조합한 공개 77 기반 검사본에서 디자인 기준과 모바일 스크롤 테스트 두 건이 실패했다. 이후 실제 배포 커밋으로 교체해 재검사했다. 공개 주소에서 node scripts/check-nari-journey.mjs 4건도 통과했다.

<a id="nari-public78"></a>

## 2026-12-23 · [나리 공개 78](release-history.md#public78) 브라우저 검증

공개 URL에 격리된 Chrome 테스트 기록으로 진입해 시작 버튼과 나리를 눌렀다. scripts/check-nari-*.mjs 6종 모두 성공했다.

- [focus](../raw/2026-12-23-nari-public78/focus.txt) 28건에서 상단 행동 1개가 스크롤 없이 보였다. [scroll](../raw/2026-12-23-nari-public78/scroll.txt) 12건에서 나리·단서·설치물·성장 지도 끝까지 도달했다. [return](../raw/2026-12-23-nari-public78/return.txt) 6건에서 복귀 알림 중 나리를 열었다.
- [journey](../raw/2026-12-23-nari-public78/journey.txt) · [growth](../raw/2026-12-23-nari-public78/growth.txt) · [rewards](../raw/2026-12-23-nari-public78/rewards.txt) 각 4개 한영 화면 조합에서 행성 고리 수령, 강화 확인·취소, 장식 획득과 재접속 후 중복 수령 방지를 확인했다.
- 공개판은 모의 터치와 휠로 검사했다. 실제 손가락 스와이프는 미확인이다. [아이폰 Safari 기록](sources.md#nari-phase6)은 배포 전 테스트판에 해당한다.

<a id="guide-follow"></a>

## 2026-12-23 · 세 요정 모션 3단계 검증

[테스트판 30eb57a](https://github.com/crazyjamy/dustgame/commit/30eb57a190d762fc4908cc9558ba19924dc06aa9) · [점검표](design/fairies-motion-history.md#guide-review-3) · [확대 화면](design/fairies-art-history.md#guide-follow)

- `web/icons.mjs`와 `web/dust-growth.css`에서 대기 중 장식에 회전축을 추가했다. 별을 따라 몸이 0.45초 동안 기울 때 루미 날개는 0.60초, 모아 머리카락은 0.70초, 나리 고리는 0.80초에 같은 방향으로 기울기를 마친다. 판정 영역과 저장 데이터는 그대로다.
- `npm test` 1,210건 통과, 실패·건너뜀 0건. `npm run build:web` 성공, `npm run test:design:browser` 한영 10개 조합 통과. Vercel 성공과 일반 테스트판 번들 `game-dc1352d87bbc34c0.mjs`, CSS 일치 확인.
- Chrome의 별 2개·모아 보유 검사 기록으로 일반 진입 버튼 → 별 드래그 → 취소 → 배치 모드 → 위치 이동 → 루미 수첩 → 별 합치기를 확인했다. 375px 한국어와 1280px 영어에서 몸과 장식 사이에 각도 차이가 있었고 나리 고리 양쪽은 일치했다. 320px 동작 줄이기와 390px 효과 간소화에서는 추가 애니메이션이 없었다. [검사 코드](../raw/2026-12-23-guide-follow/followproof.mjs) · [결과](../raw/2026-12-23-guide-follow/live-follow.log) · [별 1·9·24·50개 터치 모의 검사](../raw/2026-12-23-guide-gaze/gazetouch.mjs) · [터치 결과](../raw/2026-12-23-guide-follow/live-followtouch.log)
- [비교 화면](../docs/design-examples/guide-follow/index.html)은 테스트판 그림과 동작을 별도 배치했다. [방향 전환 검사](../raw/2026-12-23-guide-follow/reverse.mjs)와 [결과](../raw/2026-12-23-guide-follow/follow-reverse.log)에서 52px·0.5배속 좌우 반전과 복귀를 확인했다. 검사 도중 SVG 행렬 변환 함수가 지원되지 않아 여섯 성분을 직접 읽었다. 회전으로 달라지는 외곽 폭 대신 CSS 너비를 검사했다. 실제 기기 성능과 탐험 출발·복귀는 미확인이다.

<a id="nari-phase6"></a>

## 2026-12-23 · 나리 6단계 iPhone Safari 실기기 검수 (테스트판)

[간격 수정](https://github.com/crazyjamy/dustgame/commit/ba9e6dfd15e59b6c10e29b95a2e136d61f99db86) · [복귀 알림 닫기](https://github.com/crazyjamy/dustgame/commit/9e67ff650763c72615e5ee45cd8553cacfac83d1) · [검증 배포](https://vercel.com/star-1fcf/dustgame-web/7Pn8jegQN29m6xjmCNbDJ2zvL7dH)

- 테스트판 9e67ff6에서 iOS 27.2.1 Safari 27.2, 402×714 @3x로 [8건 통과](../raw/2026-12-23-nari-phase6/results.jsonl). 첫 관측, 합치기, 행성 고리 수령, 탐험 수첩, 영문 별 단서, 장 보상 +3, 마지막 이야기, 재접속을 확인했다.
- 격리된 자동화 세션에 테스트 저장값을 사용했다. 버튼 중앙에 실제로 닿는 요소를 확인한 뒤 DOM 클릭으로 실행했다. 첫 임무 버튼 높이는 44px이며 목록은 scrollTop으로 끝까지 이동했다(473/473). 실제 손가락 스와이프와 DEV는 미검증이다.
- npm test 1,209건 통과, 실패와 건너뜀 0건. npm run build:web 성공, npm run test:design:browser 10건 통과. Chrome에서 scripts/check-nari-focus.mjs 28건, check-nari-scroll.mjs 모의 터치와 휠 12건, check-nari-return.mjs 6건 통과. 320·375·402px에서 나리 중앙 입력이 [수정 전](../raw/2026-12-23-nari-phase6/before.txt) 실패했고 [수정 후](../raw/2026-12-23-nari-phase6/after.txt) 모두 성공했다.

<a id="guide-gaze"></a>

## 2026-12-23 · 세 요정 모션 2단계 검증

[테스트판 d002806](https://github.com/crazyjamy/dustgame/commit/d002806d14cb57dd44124aa5fbb87f973cb03a57) · [점검표](design/fairies-motion-history.md#guide-review-2) · [화면 기록](design/fairies-art-history.md#guide-gaze)

- 게임의 `web/fairy-moods.mjs`에서 드래그 시작 시 세 요정의 위치를 한 번 읽는다. 반응 반경은 그림 너비의 3배, 나리는 2.15배다. 현재 대상에는 너비의 32%만큼 여유를 둔다. [비교 화면](../docs/design-examples/guide-gaze/index.html)은 게임 SVG와 같은 시선 함수를 쓰며 배치는 비교용이다.
- 전체 테스트 1,208건과 한국어·영어 디자인 브라우저 검사 10개 조합 통과. 웹 빌드 후 Vercel 배포 성공과 번들 `game-239cf5654e9b6675.mjs`, CSS 일치를 확인했다.
- 배포판 Chrome에서 [조작 검사](../raw/2026-12-23-guide-gaze/gazeproof.mjs)와 [결과](../raw/2026-12-23-guide-gaze/live-gazeproof.log), [터치 모의 검사](../raw/2026-12-23-guide-gaze/gazetouch.mjs)와 [결과](../raw/2026-12-23-guide-gaze/live-gazetouch.log)를 남겼다. 스크립트는 해당 커밋의 게임 루트에서 실행한다. 합치기는 즉시 나타나는 결과와 남은 별 수로 확인했다. 터치는 화면 갱신 뒤에 판정했다. 실기 성능과 탐험 출발은 미확인이다.

<a id="room357"></a>

## 2026-12-23 · 3-57 공개 77 배포 확인

[배포 이력](release-history.md#public77) · [커밋별 원본](../raw/2026-12-23-room357/commits.txt) · [검사 기록](../raw/2026-12-23-room357/checks.txt) · [화면 좌표](../raw/2026-12-23-room357/public.jsonl)

- [공개판](https://crazyjamy.github.io/dustgame/)에서 VERSION.json의 1.13.81-92fca33b-public.77과 game-0fa75073427e8ddf.mjs, dust·monthly-sky·live-star-motion의 room77 캐시 값을 확인했다. npm run build:web 및 npm test 통과. 공개판 1,160건과 병합 테스트판 1,206건 모두 실패·건너뜀 0건.
- 배포 전 공개 76 → 77 → 76으로 같은 임시 저장을 열었다. 1마리 390px, 9마리 320·390px, 24마리 390px, 50마리 390·1280px에서 교감과 수령 후 재화·별·재료·설치물·탐험 기록이 유지됐다.
- 공개 주소의 Chrome 390px에서 일반 시작 → 솔라 선택 → 한 번 더 톡 → 답례 → 골드 60→61 → 새로고침 후 61 유지와 DEV 메뉴 미노출을 확인했다. [320px 영어 동작 줄이기](../raw/2026-12-23-room357/en320.png)와 [1280px 영어 효과 끔](../raw/2026-12-23-room357/en1280.png)에서 설정 복원과 터치·키보드 답례를 확인했다.
- [움브라 수령 화면](../raw/2026-12-23-room357/umbra.png) · 공개 주소의 별도 브라우저에 임시 50마리 기록을 넣었다. 390px 너비에서 높이를 660→790→844px로 바꿔도 골드는 별 위 52px에 있었다. 바닥 반짝이를 받은 자리에 다른 별의 반짝이가 나타나 140ms 후 다시 눌렀다. 반짝이는 6→7로 한 번만 늘었고 새로고침 후 골드 88·반짝이 7을 유지했다.
- [실제 아이폰 Safari 측정](../raw/2026-12-23-room357/iphone.jsonl) · 공개 77과 같은 로컬 빌드를 402×714에서 합성 입력으로 검사했다. 움브라와 골드 거리 52px, 수령 후 5회 재로딩에서 선택과 88·7 유지. 첫 교감 입력부터 두 번째 화면 갱신 콜백까지 114ms, 최대 프레임 간격 62ms였다. 솔라 Lv.1의 안내와 선택 창 간격은 168px였다. [공개판 Chrome 높이 변경](../raw/2026-12-23-room357/solar.png)에서 714→790→714px로 바꿔도 최소 26px가 남았고 답례했다. 실제 Safari 주소창을 직접 접고 펴는 검사는 남아 있다.
- [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · b8d1d69의 Vercel 성공과 game-49383ef83f81bfd0 확인. 일반 골드 61 재로딩 → DEV 50마리에서 60·6→91·7 → 종료 후 일반 61·6 유지.

<a id="nari-phase5"></a>

## 2026-12-23 · 나리 5단계 첫 화면 사용성 (테스트판)

[게임 016e73c](https://github.com/crazyjamy/dustgame/commit/016e73cad46bc99d5cb7306a22748a42bed67912) · [Vercel success](https://vercel.com/star-1fcf/dustgame-web/CThLZSRc1yAqpd6foMMNNSEttD1K) · [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/?rev=016e73c)과 npm run build:web의 game-49383ef83f81bfd0.mjs 일치. 공개 게임 미변경.

- npm test 1,206건 통과, 실패·건너뜀 0. npm run test:design:browser 10건 통과. 초기 디자인 검사에서 지적한 고정 터치 크기를 공통 토큰으로 바꾸고 보상 문구 기대값, 테스트의 가구 공간 조건과 펼치기 대기 처리를 수정했다.
- 배포 주소에서 node scripts/check-nari-focus.mjs 28건 통과. Chrome 격리 기록으로 입장 → 나리. 320×480 한국어, 320×568 영어, 375×667 한국어, 1280×600 영어에 각각 신규·합치기·고리·탐험·지정 목표·장 보상·마지막 기억을 확인했다. 주 버튼 1개, 높이 44px 이상, 첫 진입 스크롤 0, 가로 초과 0. [변경 전 20건](../raw/2026-12-23-nari-phase5/before.txt) · [배포판 28건](../raw/2026-12-23-nari-phase5/preview.txt).
- 배포판에서 node scripts/check-nari-scroll.mjs 터치·휠 12건, node scripts/check-nari-journey.mjs 첫 귀환 4건, node scripts/check-nari-growth.mjs 성장 4건, node scripts/check-nari-rewards.mjs 보상 4건 통과. 고마움 수령 후 반짝이 6 → 9, 재접속 후 9 유지와 수령 버튼 제거도 확인했다. 실제 iPhone Safari, DEV 전환과 사용자 인지 시간은 측정하지 않았다.

<a id="guide-review"></a>

## 2026-12-23 · 요정 모션 6단계와 나리 축하 동작

[단계별 계획](design/fairies-motion-history.md#guide-review) · [실제 화면](design/fairies-art-history.md#nari-clap) · [게임 84edc52](https://github.com/crazyjamy/dustgame/commit/84edc528e6dfad7e39466d96589f288d9a9c2ae0)

프로젝트 담당자가 요청한 공개 전 단계별 검토를 바탕으로 작성했다. 2~6단계의 세부 동작과 판정 방식은 제안이다. 1단계는 테스트판의 기존 임무 수령 성공 신호를 사용한다. [나리 임무 진행 표시](nari-missions-history.md#nari-phase4)와 별개로 방 안의 나리만 바뀐다.

- npm test 1,203 통과, 실패 0, 건너뜀 0. npm run test:design:browser 한영 5개 너비 10조합 통과. npm run build:web 성공. Vercel 성공과 일반 테스트판의 game-95266485e2dda53d.mjs 파일명, dust-growth.css 일치를 확인했다. 공개 76은 변경하지 않았다.
- [검사 코드](../raw/2026-12-23-guide-review/nariclap.mjs)를 게임 폴더에서 node nariclap.mjs 뒤에 일반 테스트 주소를 붙여 실행했다. 독립 브라우저에 합칠 별 한 쌍을 준비하고 시작 → 나리 → 합치기 → 첫 이야기 → 오늘 → 행성 고리 수령 → 안내 닫기 → 방 복귀 → 새로고침으로 검사했다. 처음 로컬 새로고침 때 시작 화면에서 대기 시간이 초과되어 재진입 버튼을 누르는 절차를 추가했다.
- [배포 후 결과](../raw/2026-12-23-guide-review/narilive.log) · 375 한국어와 1280 영어에서 두 손의 박수 키프레임, 윙크, 버튼 영역 유지를 확인했다. 320 영어 동작 줄이기와 390 한국어 효과 간소화에서는 애니메이션 없이 정지 자세였다. 390에서는 저장 실패를 한 번 재현하고 보상 미지급과 재시도를 확인했다. 320·390·1280에서는 연속 두 번 눌러도 행성 고리 한 개만 저장됐다. 네 조건에서 새로고침 후 재축하가 없었다.
- 같은 빌드에서 [대기](../raw/2026-12-23-guide-review/clap-idleproof.log), [모아 수령](../raw/2026-12-23-guide-review/clap-goldproof.log), [루미 복귀](../raw/2026-12-23-guide-review/clap-lumiproof.log)를 재검사했다. Chrome 화면 크기 기준이며 DEV와 실제 휴대폰, 나머지 임무별 수령 경로는 미확인이다.

<a id="room356"></a>

## 2026-12-23 · 3-56 아이폰과 공개 후보 검증

[반영 범위와 남은 확인 사항](design/bond-history.md#room356) · [변경 출처 19건과 파일 28개](../raw/2026-12-23-room356/scope.txt) · [아이폰 측정값](../raw/2026-12-23-room356/iphone.jsonl)

- [공개 76](https://github.com/crazyjamy/dustgame/commit/d4bb162832bf3db32b22f2d721973f54c76251e1)에서 [3-55](#room355) 검증본의 차이를 분리하고 새 작업 폴더에서 git apply --check 후 재구성했다. npm run build:web 결과 game-0fa75073427e8ddf가 기존 후보와 일치했다. npm test 1,160건 통과, 실패·건너뜀 0건. node scripts/check-dev-room-toolbar.mjs로 320·390·1280px를 확인했다.
- node scripts/check-solar-motion.mjs --growth로 [50종 × 6단계 × 5감정](../raw/2026-12-23-room356/growth.txt)의 시작·종료 조건을 확인했다. node scripts/check-room-density.mjs matrix로 [54조건](../raw/2026-12-23-room356/matrix.jsonl)을 검사했다. 두 검사 모두 통과했다.
- 공개 후보의 웹 파일 15개, 테스트 7개, 검사 도구 6개를 대조했다. 변경 출처에는 이미 공개된 수정이 포함된다. 실제 이식 시 22baf68은 기존 반영분과 대조하고 d265216, 9edb5e2의 중복 부분은 제외한다. 기존 dock-seat.mjs와 star-directory.mjs의 dockSeat를 동시에 호출하지 않는다. 공개판의 팝업 이동과 DEV 폼 제출 방식은 유지하고 버전과 캐시는 따로 처리한다.
- 실기기는 Safari 402×714, 배율 3이다. 일회용 로컬 주소에 실제 번들을 제공하고 임시 저장과 합성 입력을 사용했다. 50마리 방에서 두 번째 별 선택 → 교감 → 답례 후 효과 정리 → 별·골드·반짝이 중심의 터치 대상 확인 → 두 재화 수령 → 새로고침 5회 순이다. 각 검사가 끝나면 임시 게임 저장과 설정을 제거했다. 실제 손가락 조작감과 앱 내 웹뷰는 확인하지 않았다.

| 원자료 구분 | 빌드와 조건 | 첫 입력 / 답례 입력(ms) | 최대 프레임 간격(ms) | 수령 후 골드 / 반짝이 |
| --- | --- | ---: | ---: | ---: |
| candidate | 공개 후보 한국어 | 120 / 31 | 64 | 88 / 7 |
| english | 공개 후보 영어·동작 줄이기 | 174 / 35 | 110 | 88 / 7 |
| repeat | 공개 후보 한국어 5회 중 첫 회 | 114 / 30 | 64 | 94 / 7 |
| preview | 테스트판 facd5a5 | 115 / 31 | 62 | 88 / 7 |
| latest | 테스트판 16508f3 | 64 / 25 | 72 | 88 / 7 |

각 검사는 골드 60과 반짝이 6으로 시작했다. 5회 반복에서는 마지막 교감 뒤에 한 번씩 수령했다. 입력 시간은 합성 입력부터 두 번째 requestAnimationFrame 콜백까지다. 원자료의 load는 검사 스크립트 시작부터 선택한 별을 찾기까지이며 네트워크 전체 로딩 시간이 아니다.

검사 중 테스트판이 [facd5a5](https://github.com/crazyjamy/dustgame/commit/facd5a5f14a0be093c73c6b82d50b2ff36561503)에서 [16508f3](https://github.com/crazyjamy/dustgame/commit/16508f3b5284a0b1ae252590b3da7aca3381e0ba)로 바뀌어 두 빌드를 구분했다. [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)의 game-8063a73b05c2557d를 대조했다. 최초 검사 도구의 숫자로 시작하는 CSS 선택자를 정정한 뒤 Chrome 390px에서 높이 660·790·844px 모두 골드 거리 52px, 수령 후 재로딩 88·7을 확인했다. 이번 단계에서 게임 커밋과 배포는 없었다.

<a id="nari-phase4"></a>

## 2026-12-23 · 나리 4단계 진행 표시와 보상 연출 (테스트판)

[게임 16508f3](https://github.com/crazyjamy/dustgame/commit/16508f3b5284a0b1ae252590b3da7aca3381e0ba) · [Vercel success](https://vercel.com/star-1fcf/dustgame-web/DueVcc3FN5bWvSqjGDZMXEmnFw3A) · [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/?rev=16508f3)의 game-8063a73b05c2557d.mjs와 npm run build:web 결과 일치. 공개판 미변경.

- npm test 1,202건 통과, 실패·건너뜀 0. npm run test:design:browser 10건 통과. 재료별 체크와 읽은 편, 장 보상·쉼터·테마, 확장 비용에 대한 회귀 검사 6건 추가.
- 배포 주소에서 node scripts/check-nari-rewards.mjs 4건 통과. 격리된 Chrome 기록으로 한국어 375·390, 영어 320·1280 입장 → 나리 → Lv.10 이야기 읽기 → 나리 재진입 → 수령 연속 두 번 → 쉼터 마지막 편 → 테마 액자 → 재접속. 햇살 정수 3개만 증가하고 장식·모빌·액자 기록 유지. 390에서 별모빌 저장 실패 시 지급·연출이 없고 재시도 성공. 320 동작 줄이기에서 입자 없음.
- 배포 주소에서 node scripts/check-nari-growth.mjs 4건, node scripts/check-nari-journey.mjs 4건, node scripts/check-nari-scroll.mjs 12건 통과. 375에서 행성 고리 강화 후 조각 획득 안내와 다음 편 연결 확인. [화면 기록](design/screens-history.md#nari-phase4). 실제 iPhone Safari와 DEV 전환은 이번 점검에 포함하지 않았다.

<a id="room355"></a>

## 2026-12-23 · 3-55 밀집 방 골드 배치

[거리 비교](design/bond-history.md#room355) · [변경 전](../raw/2026-12-23-room355/before.png) · [변경 후](../raw/2026-12-23-room355/after.png) · [테스트판 화면](../raw/2026-12-23-room355/preview.png)

- [61f411b](https://github.com/crazyjamy/dustgame/commit/61f411bef34c8f1f02b1373e1e2097fed8a6b9e6) · npm test 1,195건 통과, 실패·건너뜀 0. npm run build:web 결과 game-efa408472bd81450과 [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 일치, Vercel 성공. node scripts/check-room-touch.mjs의 --seat, --pickups, --floor 통과. node scripts/check-room-density.mjs matrix [54조건 통과](../raw/2026-12-23-room355/matrix.jsonl).
- 390px Chrome에서 은하계로 가기 → 솔라 교감 → 골드 60→61 → 재로딩 후 61 → DEV 50마리 수령 60·6→91·7 → 종료 후 일반 61·6 유지. 검사 도중 [후속 요정 모션](https://github.com/crazyjamy/dustgame/commit/facd5a5f14a0be093c73c6b82d50b2ff36561503)이 배포돼 이전 번들 확인에서 영어·밀집 검사 두 건이 멈췄다. 후속 빌드 game-ca8141d5ec82a938과 Vercel 성공을 확인하고 재실행했다. 영어 320·1280px 설정 복원과 정적 교감, 390px 친구 답례, 움브라 수령과 재로딩 88·7 유지가 통과했다.
- [좌표 원자료](../raw/2026-12-23-room355/positions.jsonl) · probe는 이전 후보, round는 개선 후보, trygame은 61f411b 로컬 빌드, newer는 후속 테스트판이다. 임시 저장의 2번 별을 선택하고 교감한 뒤 높이 660→790→844px 순서로 조정했다. g2는 골드, s2는 반짝이, d는 별과의 중심 거리다.
- 공개 76에 3-54 후보와 이번 변경만 합친 로컬 빌드 game-0fa75073427e8ddf에서 npm test 1,160건 통과, 실패·건너뜀 0. [이전 검사](#room354)와 같은 6조건의 공개 76 → 후보 → 수령·연속 탭 → 재로딩 → 공개 76 저장 왕복 통과. 실제 게임 공개판은 변경하지 않았다.
- [로컬 HTTP 재로딩 5회](../raw/2026-12-23-room355/reload.jsonl) · 390px 일반 플레이에서 골드 61 수령 후 매번 새로고침 시작부터 선택한 별이 보일 때까지 123~180ms. 지난 6.5초 초과는 재현되지 않았으며 원인은 미확정이다. 이번 단계에서는 실기기 재검사를 하지 않았다.

<a id="guide-idle"></a>

## 2026-12-23 · 세 요정의 대기 동작

[게임 facd5a5](https://github.com/crazyjamy/dustgame/commit/facd5a5f14a0be093c73c6b82d50b2ff36561503) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/BSNi22Bc37CXxhhxQYkL8U7j1qUZ) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [모션 비교](../docs/design-examples/guide-idle/index.html)

- npm test 최종 1,196건 통과, 실패와 건너뜀 0건. npm run build:web 성공. 일반 테스트 주소의 game-ca8141d5ec82a938.mjs 파일명과 dust-growth.css 내용이 로컬 빌드와 일치했다. npm run test:design:browser 한영 5개 너비 10조합 통과.
- [검사 코드](../raw/2026-12-23-guide-idle/idleproof.mjs)를 게임 루트에서 node idleproof.mjs 뒤에 테스트 주소를 붙여 실행했다. 모아가 있는 격리된 저장으로 시작 → [방](../raw/2026-12-23-guide-idle/live-idle-375.png) → 루미 탐험 창 열기와 닫기 → 모아의 골드 모두 받기 → 기본 상태 복귀를 검사했다.
- [배포 후 측정](../raw/2026-12-23-guide-idle/idlelive.log)에서 375 한국어와 1280 영어의 세 호흡 주기와 버튼 위치 유지를 확인했다. 첫 로컬 검사에서 창 뒤의 모션 정지가 누락돼 수정했다. 320 동작 줄이기, 390 효과 간소화는 신규 대기 동작 0건이다. [루미의 복귀 회귀 검사](../raw/2026-12-23-guide-idle/idle-return.log)도 통과했다. Chrome에서 확인했으며 실제 휴대폰과 장시간 전력 소모는 미측정이다. 공개판 변경 없음.
- 비교 화면은 이 커밋의 SVG와 관련 CSS를 추출한 것이다. 실제 보상과 대기 감정 전환은 테스트 게임에서 확인한다.

<a id="nari-phase3"></a>

## 2026-12-23 · 나리 3단계 성장 추천 (테스트판)

[게임 aa8c1b2](https://github.com/crazyjamy/dustgame/commit/aa8c1b21f3b9430a0277cc2eddc92bf335483aea) · [Vercel success](https://vercel.com/star-1fcf/dustgame-web/4S6PaaGR94Rqysm3SPZT9XRT4Mrq) · [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/?rev=aa8c1b2)의 game-1c7f1ec6785b8bbd.mjs와 npm run build:web 결과 일치. 공개 게임은 변경하지 않았다.

- npm test 1,194건 통과, 실패·건너뜀 0. 새 회귀 검사 7건에는 보상 장 정산 뒤 Lv.1~100의 지정 목표 우선순위와 저장 불변 검사가 포함된다. npm run test:design:browser 10건 통과.
- 배포 주소에서 node scripts/check-nari-growth.mjs 4건 통과. Chrome 격리 모의 기록으로 입장 후 375·390 한국어와 320·1280 영어에서 도감 지정 목표 움브라 → 별 단서 → 나리 → 다른 일 보기 → 행성 고리 강화 관리로 이동했다. 390은 Lv.50, 나머지는 Lv.3으로 시작했다. 초기 점검에서 강화 정보가 접혀 있던 문제를 수정하고 다시 실행했다.
- 미리보기 직후 골드 100 유지. 375에서 직접 강화 후 재접속하니 골드 0, 고리 Lv.2, 지정 목표 유지. 다른 일 보기가 쉼터 3편으로 바뀌고 읽음이 저장됐다. 다른 세 환경은 재접속 후에도 골드 100과 Lv.1 유지.
- 배포판에서 node scripts/check-nari-journey.mjs 첫 귀환 4건, node scripts/check-nari-scroll.mjs 스크롤 12건 통과. 실제 기기 Safari, DEV 전환, 사용자 인지 시간은 별도 확인 대상이다. [화면 기록](design/screens-history.md#nari-phase3)

<a id="room354"></a>

## 2026-12-23 · 3-54 공개 전 통합 검증

[판정과 거리표](design/bond-history.md#room354) · [공개 76](https://github.com/crazyjamy/dustgame/commit/d4bb162832bf3db32b22f2d721973f54c76251e1) · [3-52](https://github.com/crazyjamy/dustgame/commit/6c4f1047f5af434b1dab66808ebe28cd138cbcf4)

- 공개 76 번들 game-a949943093cf331f와 로컬 후보 game-264455151e1a4b69를 사용했다. 3-48까지의 통합 검증본에 8cbf0ff, 8465984, 154e676, 6c4f104의 모션 관련 변경을 합치고 공개 76의 모바일 표시와 버전 값을 유지했다. 나리·루미 등 별도 테스트판 작업은 제외했다. 후보는 미배포이며 공개 승인 후 실제 이식 커밋에서 재검증한다.
- npm run build:web, npm test 1,159건 통과, 실패·건너뜀 0건. node scripts/check-room-touch.mjs의 --seat, --floor, --pickups, --thanks, --arrival, --resize, --friends를 각각 실행했다. 세 화면 너비에서 바닥 반짝이의 지정 지점 오차는 최대 0.018px 미만이었다.
- [Chrome 54조건](../raw/2026-12-23-room354/matrix.jsonl) · node scripts/check-room-density.mjs matrix. 9·24·50마리 × 320·390·1280px × 한국어·영어 × 일반·동작 줄이기·효과 끔. 교감 중 중복 초상과 보상 숨김, 취소 후 재화 보존, 수령과 화면 이탈을 확인했다.
- [반짝이 수령 직후 교감](../raw/2026-12-23-room354/flow.jsonl) · 같은 스크립트의 flow. 9·24·50마리에서 각각 반짝이 6→7, 골드 60 유지. 수령 직후 남은 낙하 애니메이션과 교감 종료 뒤 남은 효과는 없었다.
- [임시 저장 왕복](../raw/2026-12-23-room354/roundtrip.jsonl) · Chrome에서 같은 주소에 공개 76 → 후보 → 후보 재로딩 → 공개 76을 순서대로 제공했다. 3-46의 왕복 검사를 수정해 교감 뒤 선택한 별의 골드와 바닥 반짝이를 받고, 같은 위치에 다음 보상이 보이면 140ms 뒤 다시 눌렀다. 재화, 별 목록·경험치·저장량, 선택, 재료·설치물, 남은 반짝이와 탐험 기록을 비교했다. 6조건과 50마리 390px 재현 1회 모두 통과했다. g는 골드, s는 반짝이, d는 별 중심까지의 거리(px)다.
- 로컬 후보 390px에서 일반 시작 → 교감 → 골드 60→61 → 재로딩 → DEV 50마리 60·6→91·7 → 종료 후 일반 61·6 유지, 친구 한 명 답례 후 기록 보존을 확인했다. 320·1280px 영어 설정 복원도 통과했다. 최초 로컬 HTTP 검사에서 재로딩 대기 6.5초를 넘겼고 원인은 미확정이다. 동일 번들을 직접 제공하고 대기 한도를 15초로 늘려 재검사했다. DEV 장면 열기는 테스트판 전용 선택자를 공개 76의 폼 제출 버튼으로 바꿔 검사했다.
- [아이폰 Safari](../raw/2026-12-23-room354/iphone.jsonl) · 402×714, 50마리, 일회용 주소와 합성 입력. 교감 1회와 답례 후 수령한 골드 91, 반짝이 7과 선택한 별이 새로고침 뒤에도 유지됐다. 최대 프레임 간격은 61ms였다. 장시간 결과는 [3-53](#room353)의 별도 빌드에서 측정했다.

<a id="lumi-return"></a>

## 2026-12-23 · 루미의 탐험 복귀 환영 · 테스트판

[환영 동작 e9d2ba8](https://github.com/crazyjamy/dustgame/commit/e9d2ba8f120cf9150f8b615b4b1c9722e6177489) · [날개 끝 보정 da7a82d](https://github.com/crazyjamy/dustgame/commit/da7a82d39bb2e1079e104a24a54416a8c22318ff) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/FqBvjjZyLz4pBbCYYoMu6QcbMUrW) · [테스트 게임](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- npm test 최초 1,183건, 후속 변경을 포함한 최종 1,187건 통과. 모두 실패·건너뜀 0건. npm run test:design:browser 한영 5개 너비 10조합 및 npm run build:web 통과. 최종 테스트 주소의 game-81b0cbdac45745ce.mjs와 dust-growth.css가 로컬 빌드와 일치했다.
- [Chrome 검사 코드](../raw/2026-12-23-lumi-return/lumiproof.mjs)를 게임 루트에서 node lumiproof.mjs 뒤에 테스트 주소를 붙여 실행했다. 새 브라우저 컨텍스트마다 완료된 지정 탐험 저장을 준비했다. [최종 결과](../raw/2026-12-23-lumi-return/lumiverified.log).
- [375 한국어](../raw/2026-12-23-lumi-return/live-lumi-375.png)와 [1280 영어](../raw/2026-12-23-lumi-return/live-lumi-1280.png)에서 시작 → 루미 → 지정 탐험 보상 받기 → 결과 창 닫기 → 환영 → 기본 자세 복귀를 확인했다. 수령 전과 결과 창 안에서는 환영하지 않았다. 첫 배포의 375 새로고침 검사에서 한 차례 대기 시간이 초과됐다. 후속 검사와 최종 배포에서는 65골드 유지, 환영 재생 및 보상 버튼 중복 없음이 확인됐다.
- 360에서 받지 않고 닫기, 350에서 테스트 저장 쓰기 실패를 재현해 환영이 나오지 않음을 확인했다. [320 동작 줄이기](../raw/2026-12-23-lumi-return/live-lumi-320.png)와 [390 효과 간소화](../raw/2026-12-23-lumi-return/live-lumi-390.png)에서는 별 애니메이션 없이 자세와 색만 바뀌었다. 실기와 탐험 출발부터의 자연 대기, 다른 탐험 경로는 미확인이다. 공개판은 변경하지 않았다.

<a id="nari-phase2"></a>

## 2026-12-23 · 나리 2단계와 QA-031 (테스트판)

[게임 00269ab](https://github.com/crazyjamy/dustgame/commit/00269ab411e7dce227ccbfc96fcd76f2044a9183) · [Vercel success](https://vercel.com/star-1fcf/dustgame-web/8dqduwG8Cp54AjsgHg6KD7pfdRAG) · [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/?rev=00269ab-2)에서 npm run build:web 결과 game-81b0cbdac45745ce.mjs 일치. 공개판 변경 없음.

- npm test 1,187 통과, 실패·건너뜀 0. npm run test:design:browser 10건 통과. 초기 작업 폴더 의존성·버전 경로 및 테스트 보완 후 최신 루미 변경을 포함해 다시 실행했다.
- 배포 주소에서 node scripts/check-nari-journey.mjs 4건 통과. Chrome 375·390 한국어, 320·1280 영어. 별 한 쌍이 있는 격리 기록으로 입장 → 나리 → 합치기 → 첫 이야기 → 고리 연속 클릭 → 탐험 출발 → 브라우저 시간 23초 진행 → 귀환 보상 → 재접속. 읽음 1편, 고리 1개, 귀환 1회, 골드 65 유지. 390에서 저장 실패를 한 번 모의했을 때 연출과 지급이 없었고 재시도에 성공했다. 320은 동작 줄이기. 화면 캡처 폴더 충돌을 해결하고 재실행했다.
- node scripts/check-nari-scroll.mjs 배포 주소 12건 통과. 새 기록의 첫 진입과 별도 모의 기록에서 수령 전후를 비교했다. 고마움 수령으로 반짝이 6 → 9, 재접속 후 9 유지와 수령 버튼 없음 확인. QA-031 항법 비콘은 363·320·1280에서 위 12px, 아래 16px, 높이 44px, 가로 초과 0px.
- 실제 기기 Safari, 사용자 인지 시간, DEV 전환은 이번 브라우저 점검에서 제외했다. [화면](design/screens-history.md#nari-phase2)

<a id="room353"></a>

## 2026-12-23 · 3-53 장시간 교감 검사

[측정표](design/bond-history.md#room353) · [대상 6c4f104](https://github.com/crazyjamy/dustgame/commit/6c4f1047f5af434b1dab66808ebe28cd138cbcf4) · [이전 단계](#room352)

- 50마리 denseRewards 임시 저장에 솔라를 선택하고 1·2번 별의 친구 관계를 설정했다. 기본 효과와 모션을 켜고 기존 검사 도구의 임시 복사본에서 반복 횟수를 90회로 늘렸다. 첫 탭 → 약 2.1초 후 한 번 더 톡 → 답례와 복귀 → 다음 회차 순이다. 손가락 대신 합성 입력을 사용했다. 첫 회에는 패널을 열고 이후 같은 별의 열린 패널에서 반복했다. 매번 새 패널을 여는 3-52와 구분한다.
- [실제 아이폰 Safari 기록](../raw/2026-12-23-room353/iphone.jsonl) · 402×714, 배율 3, 610초. 3-52의 로컬 번들 game-68b02119d023261d.mjs를 일회용 주소로 열었다. scripts/room-device-probe.js에 화면 요소 수와 회차별 경과 시간 기록을 추가했다. 화면이 숨겨지거나 답례가 빠지거나 잔액이 바뀌거나 임시 효과가 남으면 중단하도록 했다. 90회 전체에서 50ms를 초과한 프레임 간격은 1회였다. 회차 종료 시 화면 요소 수 범위는 3097~3097개였다.
- [Instruments 집계](../raw/2026-12-23-room353/instruments.jsonl) · 실제 아이폰에서 Safari 앱 프로세스에 Activity Monitor와 Thermal State를 연결했다. 약 10회, 43회, 85회 시점에 12초씩 기록을 요청했다. 각 표본의 실제 기록 시간 및 물리 메모리 바이트 수를 첨부했다. 기기 식별자와 원본 트레이스는 제외했다.
- [Chrome 기록](../raw/2026-12-23-room353/chrome.jsonl) · Chrome 159.0.8154.113, 390×844 모바일 모사, 배율 2, 616초. scripts/check-room-density.mjs의 soak 검사에 CDP HeapProfiler.collectGarbage, Runtime.getHeapUsage, Memory.getDOMCounters 측정을 추가했다. 수집은 회차가 끝난 뒤 수행했다. 50ms 초과는 전체 7회였고 가장 긴 간격은 259.2ms였다. 1회와 90회 후 DOM 노드 4576→4576개, 이벤트 리스너 141→141개였다. 마지막 추가 교감 중 도감으로 이동해 임시 요소 제거도 확인했다.
- 검사 도중 [테스트판 d9010b5](https://github.com/crazyjamy/dustgame/commit/d9010b5141ffaecdd93ca0f99a663d6b36a6799a)에 모아의 골드 일괄 수령 연출과 공개 76 병합이 들어왔다. Vercel success와 game-e7cb254215ec5822.mjs 확인 후 [별도 Chrome 검사](../raw/2026-12-23-room353/preview.jsonl)를 했다. 9·24·50마리에서 각각 반짝이 수령 → 교감 → 답례 → 도감 이동을 한 번씩 실행했다. 모두 60골드 유지, 반짝이 6→7, 임시 요소 0개였다. 이 버전의 장시간 반복 및 모아의 일괄 수령은 이번 검사 범위에 포함하지 않았다.
- 두 장시간 검사는 별도의 임시 저장에서 병행했다. iPhone은 포인터 이벤트부터, Chrome은 클릭부터 측정했다. 두 환경 간 수치의 직접 비교나 발열 원인 추정에는 사용하지 않는다. 게임 코드와 실제 사용자 기록을 변경하지 않았으며 이번 단계에서는 테스트판이나 공개 게임에 새로 배포하지 않았다.

<a id="moa-gold"></a>

## 2026-12-23 · 모아 골드 수령 반응 · 테스트판

[게임 004ef93](https://github.com/crazyjamy/dustgame/commit/004ef9301e1e7a5ad21b840fa683eb32802bdc93) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/9H8ZXp85vD5Bo9GDG8CKCiA9Ki9X) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [원화와 동작](design/fairies-art-history.md#moa-gold)

- npm test 1,182건 통과, 실패 0, 건너뜀 0. 저장 실패, 개별·빈 수령, 중복 신호, 화면 재생성 회귀 검사를 포함한다. npm run test:design:browser 한영 5개 너비 총 10조합 통과. npm run build:web 성공. 테스트 주소에서 로컬과 동일한 game-e7cb254215ec5822.mjs를 확인했다.
- [검사 스크립트](../raw/2026-12-23-moa-gold/goldproof.mjs)를 게임 작업 폴더 루트에서 node goldproof.mjs 뒤에 테스트 주소를 지정해 실행했다. [배포 후 결과](../raw/2026-12-23-moa-gold/moalive.log). 새 브라우저 컨텍스트에 모아를 보유한 테스트 저장을 넣고 시작 버튼부터 진행했다.
- [375 한국어](../raw/2026-12-23-moa-gold/livemoa375.png)와 [1280 영어](../raw/2026-12-23-moa-gold/livemoa1280.png)에서 모두 받기 후 60 → 63골드, 모아의 금빛·별 반짝임과 기본색 복귀를 확인했다. 비활성 버튼을 다시 눌러도 금액이 유지되고 375에서 새로고침 후에도 63골드가 남았다.
- [360 개별 동전](../raw/2026-12-23-moa-gold/livemoa360.png)에는 반응이 없었다. [320 동작 줄이기](../raw/2026-12-23-moa-gold/livemoa320.png)와 [390 효과 간소화](../raw/2026-12-23-moa-gold/livemoa390.png)는 금빛만 유지하고 별 애니메이션은 실행되지 않았다. Chrome 화면 크기 기준이며 실제 휴대폰, 자연 해금 및 저장 실패의 실기 재현은 미확인이다. 공개판 변경 없음.

<a id="nari-plan-1"></a>

## 2026-12-23 · 나리 퀘스트 1단계 설계 (검토안)

프로젝트 담당자 요청 요약. 기존 콘텐츠를 확인해 나리의 메인·일일·성장 목표와 보상 구조를 설계한다. [작성한 검토안](../raw/2026-12-23-nari-plan/Nari-Plan.md) · [점검 코드](../raw/2026-12-23-nari-plan/audit.mjs) · [관측 결과](../raw/2026-12-23-nari-plan/audit.json) · [게임 기준](https://github.com/crazyjamy/dustgame/tree/6c4f1047f5af434b1dab66808ebe28cd138cbcf4/web). 모의 상태는 실제 플레이 통계가 아니다.

<a id="guide-room"></a>

## 2026-12-23 · 방에서 만나는 세 요정 적용 제안

[테스트판의 감정 처리](https://github.com/crazyjamy/dustgame/blob/6c4f1047f5af434b1dab66808ebe28cd138cbcf4/web/fairy-moods.mjs)와 [성공 신호](https://github.com/crazyjamy/dustgame/blob/6c4f1047f5af434b1dab66808ebe28cd138cbcf4/web/dust.mjs)를 확인했다. 로컬 Chrome 375×812 한국어 테스트 저장에서 시작 버튼 → 방 → 모아 골드 수령 시 60에서 63골드가 되고 모아만 기쁨에서 뿌듯함으로 바뀌었다. 기존 코드에서 node --test tests/fairy-moods.test.mjs 3건 통과, 실패와 건너뜀 0건.

[방 배경](../docs/design-examples/guide-room/room.png)은 같은 테스트판에서 요정 버튼을 가리고 캡처했다. [적용 시안](../docs/design-examples/guide-room/index.html)은 여기에 위키 fa7242f의 동작과 고정 배지를 올렸다. 배지를 피하도록 위치를 소폭 조정했다. Chrome 320·375·1024px에서 상황 6개와 요정 선택, 동작 줄이기, 일시정지·배속·구간 이동을 검토했다. 실제 탐험 복귀와 임무 수령은 코드 경로만 확인했다. 게임 소스 변경과 Vercel 배포는 없었다.

<a id="room352"></a>

## 2026-12-23 · 3-52 밀집된 방의 교감 시작 시간

[QA-028](#qa028) 후속 · [비교표](design/bond-history.md#room352) · [6c4f104](https://github.com/crazyjamy/dustgame/commit/6c4f1047f5af434b1dab66808ebe28cd138cbcf4) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- Chrome 추적에서 교감 시작 시 약 2,800개 요소의 스타일 갱신이 반복됐다. web/dust.mjs에서 낙하와 지갑 이동 애니메이션을 직접 관리하고, 패널을 열 때 별의 원래 좌표를 필요한 시점에 읽도록 변경했다. web/room-touch.mjs에서 위치 측정과 화면 변경 순서를 조정했다.
- npm run build:web 및 npm test 1,180건 통과, 실패·건너뜀 0. Vercel success 및 game-68b02119d023261d.mjs 일치. 일반 진입 후 골드 60→61과 재접속, DEV 50마리 골드·반짝이 60·6→91·7과 일반 61 복원, 친구 한 명 응답, 영어 320·1280px 설정 복원을 확인했다.
- [입력 측정 8회](../raw/2026-12-23-room352/latency.jsonl). node scripts/check-room-density.mjs latency에 154e676의 web 폴더를 넘겨 실행했다. old가 true면 3-51이다. 390×844, 기기 픽셀 비율 2, 50마리, 한국어, 기본 효과로 고정했다. 낙하 시작 약 180ms 뒤 1번 반짝이를 줍고 두 번째 화면 갱신 콜백으로부터 약 160ms 뒤 별을 눌렀다. ms 배열은 수령 및 교감 클릭부터 각각 두 번째 requestAnimationFrame 콜백까지 걸린 시간이다. 실제 화면 출력 시점과는 차이가 있다.
- node scripts/check-room-density.mjs matrix [로컬 54조합](../raw/2026-12-23-room352/matrix.jsonl)과 node scripts/check-room-touch.mjs --seat를 실행했다. 패널에 가릴 별을 화면 아래에 둔 상태로 320·390·1280px에서 클릭 직전과 준비 단계의 별 중심이 일치하고 교감 중에는 패널 위에 보였다.
- [테스트판 연속 동작](../raw/2026-12-23-room352/flow.jsonl). 격리된 저장에서 9·24·50마리 모두 수령 → 1번 답례 → 교감 → 한 번 더 톡 → 복귀 → 도감 이동 후 60골드와 반짝이 7개, 임시 요소 제거를 확인했다. 테스트판 50마리 단일 검사에서 교감 시작은 61ms였다. 320·390·1280px에서 패널에 가리는 별의 출발점, 화면 크기 변경과 수령을 재확인했다. 390px에서는 화면 숨김·별 변경·길게 누르기·드래그 취소 후 정리도 통과했다. 연결된 iPhone은 잠겨 있어 실기기에서의 지연과 발열은 미확인이다. 공개 게임은 변경하지 않았다.

<a id="room351"></a>

## 2026-12-23 · 3-51 반짝이 수령과 교감 연속 검사

[QA-028](#qa028) 후속 · [변경 기준과 수치](design/bond-history.md#room351) · [154e676](https://github.com/crazyjamy/dustgame/commit/154e6764d81805ec036be739e2e7a5575c3b580e) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- web/dust.mjs에서 낙하 개수와 연출 종료 시점, 별 선택 시 보상 배치를 조정했다. 기존 테스트에서 직접 호출 횟수를 확인하던 한 건을 새 호출 경로에 맞추고 재계산 없이 배치하는 검사를 추가했다. npm run build:web 및 npm test 1,179건 통과, 실패·건너뜀 0. Vercel success, game-a0b78c5f8fbf034d.mjs 일치.
- node scripts/check-room-density.mjs flow와 이전 버전 8465984의 web 폴더로 [9·24·50마리 비교](../raw/2026-12-23-room351/flow2.jsonl)를 실행했다. 첫 낙하가 시작된 뒤 약 180ms에 1번 별의 반짝이를 받고 두 번째 화면 갱신 콜백에서 약 160ms 뒤 별을 눌렀다. 첫 1.6초의 프레임 간격을 기록하고 한 번 더 톡 → 복귀 → 도감 이동으로 마쳤다. 50마리만 순서를 바꿔 [3회씩 추가](../raw/2026-12-23-room351/repeat.jsonl)했다. old가 true인 행이 이전 버전이다.
- [테스트판 격리 저장](../raw/2026-12-23-room351/flow.jsonl)에서도 세 밀집도에서 1번만 답하고 교감 진입 시 답례 정리, 60골드 유지와 반짝이 6→7, 도감 이동 뒤 임시 요소 제거를 확인했다. 일반 시작 → 골드 60→61 → 재진입 → DEV 50마리 60·6→91·7 → 종료 후 일반 61 유지. 친구 한 명의 응답과 영어 320·1280px 설정 복원 확인.
- node scripts/check-room-density.mjs matrix [54개 조합](../raw/2026-12-23-room351/matrix.jsonl)과 node scripts/check-room-touch.mjs --arrival 및 --thanks 통과. iPhone은 잠겨 있어 실기기 검증은 보류했다. 공개 게임은 변경하지 않았다.

<a id="public76"></a>

## 2026-12-23 · 공개 76 확인

[배포 이력](release-history.md#public76) · [측정 기록](../raw/2026-12-23-public76/checks.txt). 공개 주소에서 신규 저장으로 첫 별을 선택했고, 한국어·영어 × 320·375·390·430·1280·1920px로 측정했다.

- **창 가림:** 말풍선과 선택 창의 겹침이 320px 한영 1에서 12개 환경 모두 0이 됐다. 320px에서는 별이 위 322~400px에서 169~247px로 올라와 창 위에 보인다. 375·390·1280px도 창에 가려져 옮겼고, 430·1920px은 원래 자리를 유지했다. [320px](../raw/2026-12-23-public76/ko320-public76.png) · [1280px](../raw/2026-12-23-public76/en1280-public76.png)
- **해제와 저장:** 320px에서 다른 탭에 다녀오면 원래 자리로 돌아오고, 새로고침하면 저장 위치(중심 361px)가 그대로다. 골드 자리는 별과 같은 좌표로 이동한다. 길게 눌러 옮기면 보이는 자리(208px)에서 시작해 놓은 자리에 둔다.
- **회귀:** 페이지 오류, 가로 넘침, 버튼 44px 미만 모두 0. 로컬 DEV 420화면 측정은 공개 74와 차이가 없다.
- **미확인:** 실기기, 골드가 쌓인 상태의 수령, 빈 곳을 눌러 창이 닫히는 경로는 확인하지 않았다. 빈 곳 클릭은 공개 74에서도 창이 닫히지 않는 위치였다.

<a id="public75"></a>

## 2026-12-23 · 공개 75 확인

[배포 이력](release-history.md#public75) · [측정 기록](../raw/2026-12-23-public75/checks.txt). 공개 주소와 테스트판 배포본에서 신규 저장으로 첫 별을 선택했다. 한국어·영어 × 320·375·390·430·1280·1920px로 측정했다.

- **QA-026 버튼 글자:** 공개 75는 모바일 4개 폭에서 글자를 숨기고 버튼 44×44px를 유지한다. PC는 글자를 표시한다. 공개 74는 12개 환경 모두 표시였다. [390px 공개 75](../raw/2026-12-23-public75/ko390-public75.png)
- **QA-028 창 가림:** 공개 74·75 모두 320px 한영에서 선택한 별(위 322~400px)이 창 밑에 놓이고 말풍선(235~276px)이 창 위쪽 끝에 가린다. 테스트판은 3-40이 별을 창 위 빈자리(120~208px)로 옮겨 가리지 않는다. [공개 74](../raw/2026-12-23-public75/ko320-public74.png) · [공개 75](../raw/2026-12-23-public75/ko320-public75.png) · [테스트판](../raw/2026-12-23-public75/ko320-preview.png)
- **미확인:** 실기기와 iOS 주소창 변화는 확인하지 않았다.

<a id="room350"></a>

## 2026-12-23 · 3-50 하루 반짝이 수령 답례

[QA-028](#qa028) 후속 · [답례 연출](design/bond-history.md#room350) · [8465984](https://github.com/crazyjamy/dustgame/commit/8465984ae8f2cd80675fff8de47c4e761301dd90) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- web/dust.mjs에서 수령 저장 성공 후 공유 버튼의 대상이 바뀌기 전에 드롭 UID와 원래 버튼 위치를 읽는다. web/live-star-motion.mjs에서 낮은 우선순위로 재생한다. 두 어린 단계는 눈웃음, 그 뒤는 기존 친구 답례의 표정과 몸짓을 재사용한다.
- 공개 75와 나리 변경을 합친 뒤 npm run build:web, npm test 1,178건 통과, 실패·건너뜀 0. 첫 실행에서 저장 테스트의 가상 화면에 답례 함수가 빠진 3건을 고쳤다. 저장 충돌과 용량 초과 시 답례가 없고 재시도 성공 시 올바른 번호를 받는지 검사했다. Vercel success 및 game-f43c109896a3191b.mjs 일치.
- Chrome에서 일반 시작 → 골드 60에서 61 → 재진입 → DEV 50마리 골드·반짝이 60·6에서 91·7 → 종료 후 일반 61 유지. 친구 한 명의 답례와 기록 유지, 영어 320·1280px 설정 복원 확인.
- node scripts/check-room-touch.mjs --thanks 및 테스트판 격리 저장에서 390·320·1280px로 확인했다. 1번 선택을 유지하고 1번과 2번을 순서대로 수령했다. 반짝이만 6에서 8이 되고 경험치와 친구 관계는 유지됐다. 320px은 동작 줄이기로 정지 표정을 확인했다. 병렬 검사 중 1280px의 답례 및 친구 모션 검사에서 동작을 포착하지 못해 순차로 재검사했다.
- 순차 재검사에서 답례, 친구 반응, 3-49 낙하 모두 세 너비에서 통과했다. 추가 검사에서 별을 지운 임시 저장은 버튼이 나타나지 않아 실제 보관 상태로 다시 구성했다. 공유 버튼을 바로 재클릭하면 반짝이 7개를 유지했고 400ms 뒤 클릭하면 보관한 별의 몫까지 8개가 됐다. 다른 별의 답례는 없었다. Esc 중단, 장식 효과 끄기, 골드 단독 수령도 확인했다. 연결된 아이폰은 잠금 상태여서 실기기 검사는 하지 못했다. 공개 게임에는 배포하지 않았다.

<a id="qa030"></a>

## 2026-12-23 · QA-030 나리 본문 스크롤과 진행도 (테스트판)

프로젝트 담당자의 스크롤 차단 제보와 미션 사례 4장에 따른 진행도 표시 개선. [게임 변경](https://github.com/crazyjamy/dustgame/commit/af159addf7a28b3811efbe8c3de61b83832f52d8) · [기존 화면](../raw/2026-12-23-qa030/beforenari375.png) · [수정 화면](design/screens-history.md#qa030)

<a id="guide-gestures"></a>

## 2026-12-23 · 세 요정의 손짓 비교

[솔라의 감정색](design/art-icons-history.md#solar-light)을 참고해 [요정의 몸색과 별 장식](design/fairies-art-history.md#guide-light)을 조정했다. 요정의 색은 원화 그라데이션에 섞고 별 장식의 크기와 각도는 동작에 맞춰 바꾼다. Chrome에서 8종의 동작별로 확대 및 52px 그림의 효과 전환, 일시정지 위치 유지, 반복 끝에서의 기본색 복귀를 검사했다.

위키 6c3d1b8에서 루미의 눈과 홍조를 수정한 뒤 [루미 표정 8종](../docs/design-examples/guide-gestures/lumi-poses.png)을 동작별 대표 시점에서 캡처했다.

위키 dea47c5의 비교 화면에서 눈과 볼을 캐릭터별로 다시 그렸다. 세 요정의 기본 SVG와 동작별 대표 자세를 새로 추출했다. 기존 표정 도감은 이전 버전 자료로 유지한다.

[동작 비교 화면](../docs/design-examples/guide-gestures/index.html)은 게임 테스트판 d8fa092의 표정과 위키 613750c의 모아 동작을 바탕으로 만들었다. 루미와 나리의 기본 원화는 첫 프레임에서, [비교표](../docs/design-examples/guide-gestures/poses.png)는 감정별 대표 시점에서 추출했다.

로컬 Chrome에서 너비 320·375·960px의 전체 보기와 개별 보기, 52px 표시, 동작 줄이기, 일시정지와 구간 이동을 확인했다. 8개 동작을 20ms 간격으로 검사하고 3.2초 반복 경계에서 머리와 몸통, 팔이 시작 자세로 돌아오는지 확인했다. 실제 기기와 게임 내 적용은 검토 범위에 포함하지 않았다.

<a id="room349"></a>

## 2026-12-23 · 3-49 하루 반짝이 생성 모션

[QA-028](#qa028) 후속 · [연출 비교](design/bond-history.md#room349) · [8cbf0ff](https://github.com/crazyjamy/dustgame/commit/8cbf0ff3391123bdfbfe9835682b05cbcbf1d6e8) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- web/dust.mjs의 방 렌더링 및 날짜 갱신 시 생성 결과만 사용한다. web/dust.css의 버튼 생성마다 실행되던 등장 효과를 제거했다. 기존 반짝이와 골드의 지급·저장 정책은 유지했다.
- 나리 안내 변경 2c96507을 포함해 web/index.html의 CSS 버전을 병합했다. npm run build:web 및 npm test 1,177건 통과, 실패·건너뜀 0. Vercel success와 game-0f41a4313ea23b41.mjs 일치 확인.
- node scripts/check-room-touch.mjs --arrival과 동일한 Chrome 검사를 배포 주소에서도 수행했다. 격리된 저장에서 390px 솔라의 애니메이션을 네 시점에 정지해 버튼 위치와 크기가 동일함을 확인했다. 350ms에 정지 후 바닥 버튼 탭으로 반짝이만 1개 증가했고 재접속 시 중복이 없었다. 320px 시스템 동작 줄이기 및 390px 장식 효과 끄기는 0회, 1280px 50마리 방은 3회, 재진입은 모두 0회였다.
- 배포 주소에서 --floor 시나리오로 별을 옮긴 뒤의 좌표 유지와 수령 후 저장을 320·390·1280px에서 확인했다. 일반 시작 → 골드 60에서 61 → 재접속 → DEV 50마리 골드·반짝이 60·6에서 91·7 → 종료 후 일반 61 유지. 친구 한 명 응답과 기록 유지 확인. 아이폰은 잠겨 있어 이번 단계의 실기기 검증은 보류했다. 공개 게임에는 배포하지 않았다.

<a id="nari-next"></a>

## 2026-12-23 · 나리의 다음 행동 안내 (테스트판)

프로젝트 담당자 요청 요약. 나리를 열었을 때 다음 행동을 바로 알 수 있도록 탭과 긴 카드를 개편한다. [게임 변경분](https://github.com/crazyjamy/dustgame/commit/2c96507dfd20bb3b5c4415b11e5ee4d935a8ce63) · [검증](log.md#nari-next)

<a id="room348"></a>

## 2026-12-23 · 3-48 하루 반짝이 위치와 연속 수령

[QA-028](#qa028) 후속 · [배치 원칙](design/bond-history.md#room348) · [8a946a6](https://github.com/crazyjamy/dustgame/commit/8a946a6f533eb103c42927e86af4bc783d9a581a) · [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- 재화와 모험의 하루 반짝이 정책 및 v1.4.1 기록과 web/daily-sparkles.mjs를 대조했다. 3-47에서는 web/dust.mjs가 저장된 좌표보다 현재 별 위치를 우선했다. 표시 기준과 web/star-directory.mjs의 충돌 처리를 수정했다.
- 공개 74가 합쳐진 테스트판에서 npm run build:web, npm test 1,175건 통과, 실패·건너뜀 0. Vercel success, game-c885ca847772ec8b.mjs 일치. Chrome 일반 시작 → 골드 60에서 61 → 새로고침 → DEV 50마리 골드·반짝이 60·6에서 91·7 → 새로고침 → 종료 후 일반 61 유지. 친구 한 명 응답과 기록 유지, 영어 320·1280px 설정 복원과 동작 줄이기 확인.
- node scripts/check-room-touch.mjs의 --floor, --pickups를 로컬과 배포 주소의 격리된 저장으로 확인했다. [화면 좌표](../raw/2026-12-23-room348/browser.txt). 320·390·1280px에서 별의 저장 위치를 옮겨 재진입해도 빈 곳의 드롭 중심은 동일했고, 1개 수령 후 골드 유지와 재진입 시 드롭 제거를 확인했다. 9마리 솔라 골드 중심 거리 52px. 로컬 --resize, --friends 및 [밀집도 54조합](../raw/2026-12-23-room348/matrix.jsonl) 통과(node scripts/check-room-density.mjs matrix).
- [iPhone Safari 402×714](../raw/2026-12-23-room348/iphone.jsonl)에서 로컬 빌드와 임시 저장으로 9·24·50마리를 검사했다. 2번 별 교감 중 높이 변경 및 보상 숨김 → 복귀 후 골드 거리 52px → 골드와 반짝이 수령 → 같은 자리에서 132~133ms 후 1번으로 바뀐 버튼에 추가 클릭. 모두 2번만 차감되고 88골드·7반짝이로 마쳤다. 스크립트 입력이며 손가락으로 직접 누른 검사는 미실시. 구버전 대조 실행 중 임시 저장을 읽지 못해 전후 수치 비교는 제외했다.
- 공개 74(b645969) 기반 로컬 통합 후보는 병합 표시와 길 찾기 CSS 버전을 정리한 뒤 npm run build:web, npm test 1,156건 통과, 실패·건너뜀 0. --floor와 --pickups 통과. 공개 게임에는 배포하지 않았다.

<a id="public74"></a>

## 2026-12-23 · 공개 74 확인

[배포 이력](release-history.md#public74) · [전후 애니메이션과 12개 화면 측정](../raw/2026-12-23-public74/checks.txt). 테스트판, 로컬 공개 후보, 공개 웹에서 격리 프로필을 사용했다. 설정은 일반 시작 버튼부터, 개별 골드는 별 5마리의 임시 기록으로 확인했다. iPhone 18 Pro 실기기 Safari(402×714)에서는 로컬 공개 후보를 열어 자동 입력으로 ←와 × 간격 0px, 설정 복귀와 닫기, 골드와 별의 정지·재개를 확인했다. 공개판의 게임 JS와 저장 형식은 공개 73과 같다. CSS 두 파일과 진입 JS를 실제 주소에서 받아 후보와 바이트 단위로 대조했다. [이전 측정](#play1223)

<a id="moa-gestures"></a>

## 2026-12-23 · 모아 손짓과 몸짓 검토

[빛방울 움직임](design/fairies-art-history.md#moa-gestures) · [직전 검토안](https://github.com/crazyjamy/lmmwiki/commit/45580af)의 두 점에 생성과 소멸, 머리카락에서 떨어져 흐르는 움직임을 추가했다. Chrome에서 8개 동작을 20ms 간격으로 확인했다. 확대 화면과 52px 화면에서 두 빛방울의 위치와 투명도가 일치했고 3.2초 주기마다 약 0.3초간 둘 다 사라졌다. 검토 화면에만 적용했다.

[팔 길이와 두 갈래 머리카락 검토](design/fairies-art-history.md#moa-gestures) · [직전 검토안](https://github.com/crazyjamy/lmmwiki/commit/034ff32)과 비교해 인사·만세의 팔 뻗기를 줄이고 별빛을 던지고 받는 위치를 손에 맞췄다. Chrome에서 8개 동작의 머리카락 곡선을 20ms 간격으로 검사했다. 확대와 52px의 좌표가 일치하며, 처음과 끝의 곡선이 같고 재생 막대로 같은 시점에 돌아왔을 때 모양이 유지됐다. 320·375·960px에서 동작 선택과 52px 표시도 확인했다. 게임 변경은 없다.

[몸 전체 외곽선 수정](design/fairies-art-history.md#moa-gestures) · [이전 검토안](https://github.com/crazyjamy/lmmwiki/commit/1b0986f)에서 머리·몸통·다리·꼬리의 선을 제거했다. Chrome에서 8개 동작을 100ms 간격으로 각각 33회, 확대와 52px 화면에서 총 528회 검사해 몸의 외곽선이 남지 않았음을 확인했다. 검토용 기본 SVG도 같은 원화에서 추출했다. 게임은 변경하지 않았다.

팔 윤곽 수정 · [초기 버전](https://github.com/crazyjamy/lmmwiki/blob/ac9b1f8/docs/design-examples/moa-gestures/moa.js)의 팔 선과 손 타원을 [연속된 곡선](../docs/design-examples/moa-gestures/moa.js)으로 교체했다. 8가지 동작을 각 7개 시점에서 비교하고 20ms 간격으로 회전 변화를 확인했다. 눈 비비기와 별빛 주고받기의 손 위치도 다듬었다. 검토 화면에서만 변경했다.

[게임 d8fa092의 기본 원화](https://github.com/crazyjamy/dustgame/blob/d8fa092fbcb7789682af27a13679afa0f9febb74/web/icons.mjs)와 [표정](https://github.com/crazyjamy/dustgame/blob/d8fa092fbcb7789682af27a13679afa0f9febb74/web/fairy-moods.mjs)을 바탕으로 [동작 8종](design/fairies-art-history.md#moa-gestures)을 만들었다. [비교 화면](../docs/design-examples/moa-gestures/index.html)은 동작당 3.2초다. [대표 자세](../docs/design-examples/moa-gestures/poses.png)는 동작 줄이기 설정에서 보이는 장면을 추출했다.

Chrome 320·375·960px에서 8개 동작 선택, 52px 표시, 동작 줄이기 기본 정지와 가로 넘침 여부를 확인했다. 375px에서 재생, 일시정지, 0.35배속, 반복 해제 후 종료와 재생 위치 이동을 확인했다. 휴대폰 실기기는 미확인이다. 위키 검토용이며 게임 변경과 배포는 없다.

<a id="fairy-moods"></a>

## 2026-12-23 · 세 요정의 성격과 표정 도감

[게임 d8fa092fbcb7789682af27a13679afa0f9febb74](https://github.com/crazyjamy/dustgame/commit/d8fa092fbcb7789682af27a13679afa0f9febb74)의 실제 SVG와 표정 함수, CSS를 사용해 [기본 원화](design/fairies-art-history.md#fairy-moods)와 [비교 화면](../docs/design-examples/fairy-moods/index.html)을 만들었다. Chrome 320·375·1080px에서 감정 8종과 52px 보기, 저속 재생, 정지 원화를 확인했다.

첫 `npm test`에서 새 모듈의 버전 누락으로 1,174개 통과, 1개 실패, 건너뜀 0개. 버전 표기 수정 후 최종 `npm test` 1,175개 통과, 실패 0개, 건너뜀 0개. `npm run build:web` 성공. GitHub Vercel success 확인. 공개 73은 유지했다.

[일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 별도 저장 기록과 실제 진입 버튼을 사용했다. Chrome 한국어 375px와 영어 1280px에서 다음 결과를 확인했다.

- 마지막 접속을 2분 전으로 설정한 기록에서 모아는 설렘, 루미는 기쁨, 나리는 수줍음을 보였다. 솔라 두 마리를 끌어서 합친 후 결과 창을 닫으면 각각 놀람·설렘·뿌듯함으로 바뀌었다.
- [모아 골드 수령](../docs/design-examples/fairy-moods/feelingProud375.png) 후 골드가 60에서 63으로 늘었다. 기쁨에서 뿌듯함, 평온, 심심함 순으로 바뀌었고 모션 감소 시 동작은 멈췄다.
- [한국어 루미 귀환 보상](../docs/design-examples/fairy-moods/guide375.png)과 [영어 나리 설치물 임무 보상](../docs/design-examples/fairy-moods/guide1280.png)을 각각 받고 창을 닫자 해당 요정만 뿌듯함을 보였다. 반대 언어 조합과 실제 휴대폰은 미확인이다. 저장 형식과 지급 기준은 변경하지 않았다.

<a id="room347"></a>

## 2026-12-23 · 3-47 보상 위치와 입력 지연 검사

[QA-028](#qa028) 후속 · [배치 및 지연 입력 2b68dcd](https://github.com/crazyjamy/dustgame/commit/2b68dcdbbc129c94b7f1038a6fb504c6441b73fe) · [같은 별의 보상 이동 7738bfd](https://github.com/crazyjamy/dustgame/commit/7738bfdcbb798552bc13012fb58b6df20534f678) · [전후 화면](design/bond-history.md#room347) · [검사 출력](../raw/2026-12-23-room347/checks.txt)

- 자동 배치와 연속 수령 방지는 web/star-directory.mjs, 실제 별·말풍선 배치는 web/dust.mjs에서 변경했다. 저장 형태와 지급량은 유지했다. 처음 로컬 검사에서 초기화 순서와 말풍선 겹침, PC 탐색 범위를 수정했다. npm run build:web 및 npm test 1,173건 통과, 실패·건너뜀 0건.
- node scripts/check-room-touch.mjs --pickups로 9마리 320·390·1280px에서 두 버튼 중심 터치와 말풍선 충돌을 확인했다. [밀집도 검사](../raw/2026-12-23-room347/matrix.jsonl)는 node scripts/check-room-density.mjs matrix로 너비 3종, 별 수 3종, 한영, 동작 설정 3종의 54개 조합을 2b68dcd에서 확인했다. 최종 7738bfd에서 --pickups와 전체 단위 검사를 다시 통과했다.
- Vercel 성공 후 game-660190d33cecd2ef.mjs와 로컬 번들이 일치했다. 첫 브라우저 접속에서 새 번들을 확인하지 못해 다시 접속했다. [테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 일반 골드 60 → 61, DEV 50마리 60·6 → 91·7. 새로고침과 DEV 종료 뒤 일반 기록 유지. 2b68dcd의 [별 수별 배치](../raw/2026-12-23-room347/geometry.jsonl)에서 1마리 390px은 양옆 52px, 나머지 5개 조합은 각각 58px였다. 로컬 PC 첫 검사에서 안내 탭이 시간 초과됐으나 배포된 6개 조합은 모두 통과했다.
- [3-46](#room346)의 증상을 분리하기 위해 9마리 방에서 2번 반짝이 수령 후 1번으로 바뀐 같은 위치에 클릭 이벤트를 만들고 전달을 늦췄다. 이전 빌드에서는 142.5ms에 생성해 504ms에 전달한 클릭으로 6 → 8개가 됐다. 테스트판에서는 약 142ms에 생성해 약 504ms에 전달해도 6 → 7개로 끝났다. 이 실험만으로 지난 병렬 검사 실패의 원인을 확정할 수 없다.
- 첫 테스트판에서 같은 별의 골드 자리에 반짝이가 이동하면서 200ms 간격의 연속 입력에 둘 다 수령됐다. 기존의 같은 별 즉시 수령 검사를 유지하며 이동 전 좌표를 확인하도록 좁혔다. 최종 테스트판에서 버튼을 해당 위치로 옮긴 모의 검사로 약 143ms 간격의 입력을 막고, 이후 약 448ms 간격의 반짝이 입력은 두 건 모두 처리했다. 최종 잔액은 각각 88·7과 88·8이었고 다시 불러와도 일치했다.
- [iPhone 시뮬레이터 Safari](../raw/2026-12-23-room347/safari.jsonl)는 최종 말풍선 여백과 PC 탐색 범위 조정 전 중간 빌드에서 9·24·50마리 방 높이 변경, 답례, 재화 수령을 확인했다. 실제 iPhone은 잠금 상태로 표시됐고 검사 시작 기록을 받지 못했다. 최종 실기기 검증과 공개 게임 배포는 남아 있다.

<a id="play1223"></a>

## 2026-12-23 · 별 교감과 수령, 팝업 재검사

[진행 목록](qa.md#issues) · [변경 기록](log.md#play1223) · 15시 플레이 검사와 오전 정합성 검사, 디자인 run-1319·1400을 대조했다. Chrome 새 프로필에서 실제 공개 73과 [테스트판 2b68dcd](https://github.com/crazyjamy/dustgame/commit/2b68dcd)를 확인했다. 모바일은 터치 에뮬레이션이다.

- QA-026 · 테스트판 한국어 홈에서 솔라 Lv.1을 눌렀다. ‘한 번 더 톡’ 하단이 선택 창보다 [402×690](../raw/2026-12-23-qa/invite402.png)에서 162px, [360×640](../raw/2026-12-23-qa/invite360.png)에서 162px 위에 있었다. 가운데를 누르면 안내가 사라지고 다음 단서가 남았다. iOS Safari 주소창을 펼치고 접는 검사는 남았다.
- QA-027 · 테스트판에서 별 5마리와 골드가 있는 임시 기록을 열었다. 390×844 한국어 터치와 1280×800 영어 마우스로 개별 골드가 붙은 별을 누르고 좌우로 5px씩 움직였다. 두 애니메이션이 같은 시점에 멈췄고 선택을 해제한 뒤 같은 시각으로 진행했다. PC에서는 포인터를 올리고 벗어날 때도 일치했다. [측정값](../raw/2026-12-23-qa/motion.json)은 폭, 별 번호, 입력 단계, 별과 골드의 애니메이션 이름·상태·시각(ms) 순이다.
- QA-028 · 공개 73은 10마리부터 공유 버튼 하나를 표시했다. 테스트판 [0b5cbee 기준 배치](https://github.com/crazyjamy/dustgame/blob/0b5cbee/web/star-directory.mjs)는 개별 배치를 시도하고 가까운 같은 종류를 묶는다. 자리가 없으면 전체 공유 방식으로 돌아간다. 360 한국어·390 영어·1280 한국어에서 별 9·10·24·50마리로 한 번씩 받았을 때 양쪽 모두 수령 가능 수가 하나씩 줄고 골드가 재접속 후 유지됐다. 테스트 전용 동작이며 공개 기준은 유지한다.
- QA-029 · [디자인 측정](#qa029)에 이어 공개 73과 수정 전 테스트판에서 설정 → 라이선스와 출처를 열었다. [공개 73 한국어 390×844](../raw/2026-12-23-qa/public73.png)에서 본문 오른쪽은 374px, × 끝은 362px였다. 영어 1280×800에서도 12px 차이가 났다. 버튼 크기는 44×44px였다.
- [QA-029 수정 46af843](https://github.com/crazyjamy/dustgame/commit/46af843) 배포 후 같은 경로를 양쪽에서 한국어·영어로 320·375·390·430·1280·1920px에서 대조했다. ←는 24개 모두 0px, ×는 공개 12개에서 12px, [테스트 12개에서 0px](../raw/2026-12-23-qa/preview.png)였다. 뒤로가기로 설정에 돌아와 ×로 닫혔다.

<a id="fairy-soft"></a>

## 2026-12-23 · 세 요정 원화와 움직임 테스트판

[게임 276ef20726334aa377267bf7fd8d70d2aca5e1a5](https://github.com/crazyjamy/dustgame/commit/276ef20726334aa377267bf7fd8d70d2aca5e1a5)의 SVG와 모션 스타일을 사용해 [원화](design/fairies-art-history.md#fairy-soft)와 [비교 화면](../docs/design-examples/fairy-motion/index.html)을 만들었다. 이전 원화는 변경 직전 테스트판 0b5cbee 기준이다. Chrome 375·1080px에서 보상 전환, 0.35배속, 일시정지와 재생, 52px 전환을 확인했다.

`npm test` 1,168개 통과, 실패 0개, 건너뜀 0개. `npm run build:web` 성공. GitHub Vercel success 확인. 공개 73 유지.

[일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 별도 저장으로 은하계 진입 후 골드 3개, 탐험 귀환 1건, 임무 보상 4개에 맞춰 세 요정이 웃고 모션 감소 시에도 표정이 유지됐다. 모아를 누르면 골드가 60에서 63으로 늘고 대기로 돌아왔다. 실제 휴대폰과 루미·나리의 수령 후 상태는 미확인이다.

| Chrome | 수령 전 | 모아 수령 후 |
| --- | --- | --- |
| 375px 한국어 | [준비](../docs/design-examples/fairy-motion/softReady375.png) | [대기](../docs/design-examples/fairy-motion/softWait375.png) |
| 1280px 영어 | [준비](../docs/design-examples/fairy-motion/softReady1280.png) | [대기](../docs/design-examples/fairy-motion/softWait1280.png) |

<a id="room346"></a>

## 2026-12-23 · 3-46 공개 73 기반 통합 검사

검사 중 [공개 73](#public73)이 배포되어 [2334638](https://github.com/crazyjamy/dustgame/commit/23346383243fba519d09f9932948647adff50295)에 [3-43 후보](#room343)와 [3-44 수정](https://github.com/crazyjamy/dustgame/commit/81c0602fd313e85caff9e1911cfd0ea318d269bc)을 합쳐 다시 검사했다. 두 파일에서 한 줄에 겹친 변경을 병합했다. dust.mjs는 은하계 이동과 보상 입력 처리를 모두 유지했고 index.html은 공개 73의 상점·지도 CSS 버전과 교감 변경을 유지했다. Git 트리 1c2bd43b9f06a2227e34f2afb3c7d4ba20a7ac61, 번들 game-cfb53b989fe2618c.mjs. 모아 원화 변경은 제외했다. 이번 작업에는 게임 배포가 없다.

- [빌드와 검사 기록](../raw/2026-12-23-room346/checks.txt). npm run build:web 및 npm test 1,151건 통과. 공개 72 예비 검사에서는 누락된 3-43 테스트 파일 6개를 복원해 1,148건 통과했다.
- check-solar-motion.mjs --growth로 50종 × 성장 6단계 × 감정 5종의 시작·정리 및 발광 조건을 확인했다. 기본 검사에서는 320·390·1280px별 모션 30건, 정지 30건을 확인했다. check-room-touch.mjs 기본·--friends·--resize와 check-dev-room-toolbar.mjs 통과. [check-room-density.mjs matrix](../raw/2026-12-23-room346/matrix.jsonl) 54개 조합 통과.
- Chrome 임시 주소에서 공개 73 → 후보 → 후보 새로고침 → 공개 73 순으로 저장을 확인했다. 1마리 390px, 9마리 320·390px, 24마리 390px, 50마리 390·1280px에서 보상 수령 후 재화, 별별 경험치, 방 단계, 재료, 설치물, 도감, 탐험 등 비교 항목이 유지됐다. 솔라 31골드, 움브라 28골드를 구분해 측정했다. 상세 → 선물 → 뒤로가기와 교감 정리도 세 너비에서 확인했다.
- 병렬 실행 중 저장 왕복 검사 6건 중 4건에서 예상보다 재화가 더 들어왔다. 첫 검사에서 실제 입력 간격을 기록하지 않아 300ms 안에 발생했는지 확정할 수 없다. 교감 단계 확인과 친구 응답 대기, 두 화면의 다시 불러오기도 실패했다. 순차 재검사에서는 저장 왕복 6건이 통과했고, 같은 위치에 수령 버튼이 있어 두 번 클릭된 경우 간격은 165~208ms였다. 9마리 방에서 반짝이 버튼을 같은 자리에서 두 번 누르는 별도 검사도 진행했다. 실제 간격 151ms에서는 2번만 수령해 6개에서 7개로, 450ms에서는 2번과 1번을 수령해 8개로 바뀌었다. 두 경우 모두 재접속과 공개 73 복귀 결과가 일치했다. 세 화면씩 병렬로 재검사한 6건도 통과했다. 두 번 입력된 경우의 간격은 약 166~195ms였다. 첫 병렬 실행과 기기 부하가 동일했는지는 확인하지 못했다.
- [iPhone Safari 자동 입력](../raw/2026-12-23-room346/iphone.jsonl). 402×714, 임시 주소와 모의 저장 사용. 9마리 10회, 24·50마리 각 2회 모두 답례까지 완료했다. 안내 확인은 1.704~1.764초였다. 세 방에서 방 높이 변경, 반짝이 연속 입력, 별도 새로고침 후 별 수와 재화 유지도 통과했다. 9마리 안내 중 시계 앱 전환과 Safari 복귀 뒤 새 교감도 통과했다. 실제 도구 막대 접힘, 손가락 입력과 장시간 성능은 이번 범위에 포함하지 않았다.
- [보상 거리](../raw/2026-12-23-room346/distance.jsonl)와 [화면 비교](design/bond-history.md#room346). denseRewards에서 1번 솔라를 누르기 전과 답례 후 화면 높이 변경을 거쳐 원래 크기로 복귀한 상태를 비교했다. 100px를 넘긴 버튼에 별 이름이 있고 중심을 누를 수 있었다. 공개 72 예비 검사 중 50마리 1280px에서 세로만 비교하면 실패하는 사례가 있었다. 좌우 간격은 176.66px였다. 공개 73 검사에서는 두 축을 함께 확인했다. 모바일 초기 보상 거리는 다음 단계에서 개선을 권장한다.

<a id="public73"></a>

## 2026-12-23 · 공개 73 · 은하계 성장과 이야기

[공개 게임](https://crazyjamy.github.io/dustgame/) · [공개 73 배포 커밋](https://github.com/crazyjamy/dustgame/commit/23346383243fba519d09f9932948647adff50295) · [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51252859608)

[공개 화면 9장](../docs/design-examples/galaxy-ux/public73/index.html) · [검증 로그와 커밋 대응표](https://github.com/crazyjamy/lmmwiki/tree/main/raw/2026-12-23-galaxy-public73)

공개 후보 npm test 1,131건 통과, 실패와 건너뜀 0건. npm run build:web 성공. npm run test:design:browser 한영 10건 통과. 첫 로컬 동시 실행에서 연결이 초기화되어 서버 대기열을 늘리고 동시 실행 수를 줄였다. 재검사 78건 통과. 공개 72에서 만든 독립 Lv.9 저장 기록을 공개 73으로 불러온 뒤 9,720골드로 확장했다. 새로고침 후 Lv.10, 280골드, 반짝이 2,050개와 10화 보상 수령·장식 유지 확인.

공개 주소에서 버전 파일, game-56afcebe54623598.mjs와 변경한 스타일 두 파일이 후보와 일치했다. 새 게임 1건, 레벨·재화·경로 66건, 이야기와 보상 3건, 확장 완료와 동작 설정 6건, WebKit 터치 8건으로 총 84건 통과. 실제 휴대폰에서 공개 73을 다시 검사하지 않았다. 테스트판 병합 후 npm test 1,167건 통과, 실패와 건너뜀 0건.

<a id="moa-comet"></a>

## 2026-12-23 · 혜성 정령 모아 테스트판

프로젝트 담당자가 선택한 [생성 원화](../docs/design-examples/assets/moa-comet/concept.png)를 바탕으로 그린 [게임용 SVG와 표정](design/fairies-art-history.md#moa-comet). [게임 a014c6911ca8f6f212f9e60e2b88c2303bc13baa](https://github.com/crazyjamy/dustgame/commit/a014c6911ca8f6f212f9e60e2b88c2303bc13baa)의 SVG와 모션 스타일을 사용해 정지 장면을 추출했다.

`npm test` 1,167개 통과, 실패 0개, 건너뜀 0개. `npm run build:web` 성공. GitHub Vercel success 확인. [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)에서 별도 저장으로 진입 버튼을 누르고 확인했다. 공개판은 72 유지.

| Chrome 화면 | 은하계 → 모아 누르기 | 모아가 없는 저장 → 상점 |
| --- | --- | --- |
| 한국어 375px | [수령 전](../docs/design-examples/assets/moa-comet/moaReady375.png) · [수령 후](../docs/design-examples/assets/moa-comet/moaWait375.png) | [상점](../docs/design-examples/assets/moa-comet/moaShop375.png) |
| 영어 1280px | [수령 전](../docs/design-examples/assets/moa-comet/moaReady1280.png) · [수령 후](../docs/design-examples/assets/moa-comet/moaWait1280.png) | [상점](../docs/design-examples/assets/moa-comet/moaShop1280.png) |

두 화면 모두 모션 감소 시 웃는 표정은 남고 동작이 멈췄다. 모아를 누르면 예상대로 골드가 60에서 63으로 늘고 대기 상태로 돌아왔다. 상점에서 혜성 정령과 반짝이 80개 가격을 확인했다. 실제 구매와 휴대폰 실기기 확인은 하지 않았다.

<a id="room345"></a>

## 2026-12-23 · 3-45 별 교감 실기기 검사

[테스트판 81c0602](https://github.com/crazyjamy/dustgame/commit/81c0602fd313e85caff9e1911cfd0ea318d269bc) · [모션 결과](design/bond-history.md#room345) · [실기기 기록](../raw/2026-12-23-room345/iphone.jsonl)

iPhone Safari 402×714, 화면 배율 3. 배포된 game-2970792892913ca2.mjs와 로컬 번들을 cmp로 비교해 일치함을 확인했다. 기기에서 별도의 임시 주소로 빌드를 열고 denseRewards 모의 저장과 자동 입력을 사용했다. 공개판과 테스트판의 실제 사용자 저장에는 접근하지 않았다. 게임 코드 변경과 배포는 없었다.

- init에서 9마리 답례 뒤 검사 코드가 잔액을 읽을 때 저장 조회 결과가 null이었다. 초기 저장 유무가 기록되지 않아 원인과 유실 여부는 알 수 없다. second부터 시작 잔액을 확인했다. repeat 첫 실행은 시작 보고가 없어 집계에서 제외했다.
- second에서 9·24·50마리 각각 인사, 안내, 답례 중 resize 이벤트를 보냈다. 세 경우 모두 패널과 안내의 간격은 10.52px였다. saved는 같은 검사 후 페이지를 새로 열어 별 수와 골드 60, 반짝이 6 유지 및 교감 화면 정리를 확인했다.
- rounds에서 별 2번에 자동 입력 후 안내 버튼 중앙이 실제로 눌리는지 확인하고 답례를 실행했다. 14회 모두 잔액 변화, 화면 숨김, 잔여 가림막, 기록된 실행 오류가 없었다. 표시 시간은 입력부터 검사 코드가 안내를 확인할 때까지이며 화면 프레임 측정값과는 다르다.
- sizes에서 방 높이를 직접 바꿨다. 골드와 반짝이 중심은 복귀한 별 중심에서 각각 약 58px 떨어져 있었다. 골드 수령 후 반짝이를 누르고 133~135ms 뒤 같은 위치의 버튼을 다시 실행했다. 2번만 수령해 88·7이 됐다. 이후 1번을 따로 누르자 반짝이가 8이 됐다.
- bg는 안내가 끝난 뒤 앱 전환이 발생했다. bg2에서는 안내 중 시계 앱으로 넘어간 시점과 Safari에 복귀한 시점을 visibilitychange로 확인했다. 두 경우 모두 복귀 후 새 교감과 잔액 검사를 통과했다.
- Safari 도구 막대의 실제 접힘은 관측하지 못했다. 이 기록으로 [3-43](#room343)의 누락 원인을 확정하거나 공개판 적용을 승인하지 않는다.

<a id="room344"></a>

## 2026-12-23 · 3-44 화면 변경과 별 교감

[변경 81c0602](https://github.com/crazyjamy/dustgame/commit/81c0602fd313e85caff9e1911cfd0ea318d269bc) · [모션 기준](design/bond-history.md#room344) · [Vercel 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

- [빌드 및 자동 검사](../raw/2026-12-23-room344/checks.txt). npm run build:web 및 npm test 통과. 테스트판 1,166건, 공개 72에 3-43 후보와 이번 차이를 적용한 로컬 조합 1,148건. 공개 게임 배포 없음.
- node scripts/check-room-touch.mjs --resize 실행. 수정 전 Chrome에서 인사 중 resize를 보내자 단계가 즉시 해제됐다. 수정 후 390·320·1280px에서 인사·안내·답례 도중 화면 크기를 바꿔도 중앙 위치, 패널 간격, 답례와 수령을 확인했다. 390px에서 pagehide와 visibilitychange 모의 이벤트로 정리 확인. 기본 검사와 --friends, check-solar-motion.mjs --growth 50종 × 6단계 × 감정 5종도 통과했다.
- [check-room-density.mjs matrix](../raw/2026-12-23-room344/matrix.jsonl) 54개 통과. 9·24·50마리, 320·390·1280px, 한영, 기본·동작 줄이기·효과 끔 조합.
- [배포 확인](../raw/2026-12-23-room344/preview.txt). Vercel 성공 후 game-2970792892913ca2.mjs가 로컬과 일치했다. 일반 골드 60 → 61, DEV 50마리 골드·반짝이 60·6 → 91·7, 재접속과 DEV 종료 후 일반 기록 유지. 임시 저장 5개 조합에서도 높이를 바꾸며 두 보상을 각각 같은 위치에서 연속 탭했다. 최종 88·7 및 재접속 상태 일치. 안내와 패널 간격 최소 43.5px.
- [iPhone 16 Pro 시뮬레이터 Safari](../raw/2026-12-23-room344/safari.jsonl). iOS 27.2, 402×714, 로컬 빌드, 임시 저장과 자동 입력. b97f557은 9마리 인사 중 resize 이벤트를 보내자 화면이 보이는 상태에서 안내 대기 8초 초과. 수정 후 9·24·50마리 인사·안내·답례에 같은 이벤트를 보냈으며 모두 통과했다. 패널 간격 약 10.5px. 앱 전환 첫 시도에서 8초 안에 숨김을 관찰하지 못했다. 대기 한도를 18초로 늘려 재검사했다. 별이 돌아가는 도중과 안내 표시 중 각각 설정 앱으로 이동한 뒤 복귀했다. 두 경우 모두 숨김과 복귀가 기록됐고 복귀 시 남은 안내·가림막·보상 입력 잠금과 잔액 변화가 없었다.
- 실제 iPhone은 잠금으로 Safari 실행이 거절됐다. 합성 이벤트는 실제 도구 막대 변화를 재현하는 데 한계가 있다. [3-43](#room343)의 누락 원인 확정과 공개 전환은 보류한다.

<a id="fairy-review"></a>

## 2026-12-23 · 요정 원화와 모션 검토안

프로젝트 담당자의 요청에 따라 [테스트판의 기존 원화](#fairy-originals)를 기준으로 [우주 모티브 검토안](design/fairies-art-history.md#fairy-review)을 제작했다. [비교 화면](../docs/design-examples/fairies/index.html)에서 평온·기쁨·설렘·놀람·수줍음·졸림·뿌듯함을 직접 선택한다. Chrome 320·375·1080px에서 감정 전환, 가로 넘침, 정지 원화와 재생을 확인했다. 실제 게임 화면과 실기기에서의 동작은 미확인이다.

## 2026-12-23 · 은하계 iPhone Safari 8차 점검

[은하계 성장 UX](design/galaxy-growth-ux.md) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [iPhone 및 WebKit 화면 12장](../docs/design-examples/galaxy-ux/phase8/index.html) · [변경 코드 b97f557](https://github.com/crazyjamy/dustgame/commit/b97f5573cae4551814ca2dbcf9d88bfe52a781fe) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/H77gjiGGi837hNANgFcJWp8ELd9H)

첫 이야기와 보상 버튼을 공통 44px 높이로 맞췄다. iPhone Safari 화면 검사 4건, WebKit 터치 검사 75건을 통과했다. 실기기 직접 탭은 미확인이다. 검증 자료는 raw/2026-12-23-galaxy-ux/phase8에 보관했다.

## 2026-12-23 · 은하계 종합 점검 7차 테스트판

[은하계 성장 UX](design/galaxy-growth-ux.md) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [변경 전후와 실제 화면 15장](../docs/design-examples/galaxy-ux/phase7/index.html) · [변경 코드 9b1933a](https://github.com/crazyjamy/dustgame/commit/9b1933a29532f6ba283b5895ec4773dfe37fcfe7) · [상점 배포](https://vercel.com/star-1fcf/dustgame-web/5dmf5GDFyKjR7QLcT263XqwT1cqV) · [탭 수정 0160b08](https://github.com/crazyjamy/dustgame/commit/0160b087e390b60eb4794be7948e16003b4cfa38) · [최종 Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/4cxXfyyp8YE6NQa5AX5wmBpwsAqd)

상점에서 반짝이만 충분한 경우의 요약 가격과 펼쳤을 때의 중복 표시를 수정했다. Lv.99 목록을 누를 때 화면이 움직이는 현상도 수정했다. 전체 1,164건, 디자인 10건, 배포판 70건을 확인했다. 검증 자료는 raw/2026-12-23-galaxy-ux/phase7에 보관했다.

## 2026-12-23 · 은하계 확장 완료 6차 테스트판

[은하계 성장 UX](design/galaxy-growth-ux.md) · [일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [변경 전후와 실제 화면 9장](../docs/design-examples/galaxy-ux/phase6/index.html) · [변경 코드 1f3a1d5](https://github.com/crazyjamy/dustgame/commit/1f3a1d507a0e6a658ebda3a4ac0f680dc0f5a86a) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/CZX5g161uTkfC98PxF2FtGuViyj8)

증가량과 새 이야기를 다음 비용 앞에 배치했다. 전체 1,154건, 디자인 10건, 배포판 새 게임과 레벨별 경로 7건을 확인했다. 검증 자료는 raw/2026-12-23-galaxy-ux/phase6에 보관했다.

## 2026-12-23 · 성장 지도와 뒤로가기 5차 테스트판

[경로별 검증](design/galaxy-growth-ux.md) · [버튼과 화살표 전후 비교](../docs/design-examples/galaxy-ux/phase5/index.html) · 테스트판 7181a75, 공개판 미반영.

## 2026-12-23 · 은하계 이야기와 보상 4차 테스트판

[회차 목록과 보상 검증](design/galaxy-growth-ux.md) · [실제 화면](../docs/design-examples/galaxy-ux/phase4/index.html) · 테스트판 a757aa7, 공개판 미반영.

## 2026-12-23 · 은하계 확장 카드 3차 테스트판

[공통 확장 카드와 검증 결과](design/galaxy-growth-ux.md) · [실제 화면](../docs/design-examples/galaxy-ux/phase3/index.html) · 테스트판 50ce9e8, 공개판 미반영.

## 2026-12-23 · 은하계 성장 UX 2차 시안

[나리의 성장 탭 전후 비교](../docs/design-examples/galaxy-ux/phase2/index.html) · [측정 결과](design/galaxy-growth-ux.md). 로컬 시안이며 게임 미반영.

## 2026-12-23 · 은하계 성장 UX

[점검 근거](design/galaxy-growth-ux.md) · [Chrome 화면 12장](../docs/design-examples/galaxy-ux/index.html) · 테스트 브랜치 f808fcf 로컬 실행

<a id="room343"></a>

## 2026-12-23 · 3-43 별 교감 공개 후보와 공개 72 호환성

[공개 72 기준 9c8588d](https://github.com/crazyjamy/dustgame/commit/9c8588d0664e446f91dfd14903cae52fc84a8b72) · [테스트판 비교 시점 47967d4](https://github.com/crazyjamy/dustgame/commit/47967d40f29a38b15e65ba7676bf78eb40dde9c8) · [포함 범위와 판단](design/bond-history.md#room343). 실서버 VERSION.json에서 1.13.81-000fbc06-public.72를 확인했다. 아래 결과는 별도 로컬 후보에 한정한다.

- [변경 파일](../raw/2026-12-23-room343/scope.txt). 웹 16개, 검사 도구 6개, 테스트 6개. 선택한 10개 커밋의 차이를 순서대로 적용했다. 공개판의 모듈 캐시와 팝업 이동을 유지하고 교감 취소, 직접 선택, 수령 처리 및 공용 함수 가져오기를 맞췄다. DEV 검사에서 공개 72에 없는 devOpenScene 선택자는 해당 폼의 제출 버튼으로 바꿨다. 로컬 후보 번들은 game-7d31c278f461212e.mjs다.
- npm test 1,148건 통과, 실패 0, 건너뜀 0. npm run build:web 통과. 후보 변경분을 원래 공개 72에 적용할 수 있는지 git apply --check로 확인했다. 최종 공개 버전과 배포용 캐시는 만들지 않았다.
- [기능별 검사](../raw/2026-12-23-room343/checks.txt). check-solar-motion.mjs --growth로 50종 × 6단계 × 대표 감정 5종의 시작·정리 및 발광 조건을 검사했다. Lv.1~2는 성숙 단계의 감정 연출이 시작되지 않는지 확인했다. 기본 실행, check-room-touch.mjs 및 --friends, DEV 도구 위치와 팝업 복귀를 320·390·1280px에서 확인했다. 교감 중 별 상세를 열면 배경 흐림과 안내가 사라지고 선물 → 브라우저 뒤로가기 → 별 상세 → 뒤로가기 → 방에서 재교감이 가능했다.
- [54개 조합](../raw/2026-12-23-room343/matrix.jsonl). Chrome 320·390·1280px, 9·24·50마리, 한국어·영어, 기본·동작 줄이기·효과 끔. 교감 중 보상 숨김, 취소, 수령 및 이탈 모두 통과했다.
- [공개 72 → 후보 → 공개 72](../raw/2026-12-23-room343/compatibility.txt). 분리된 브라우저의 동일 임시 주소에서 모의 저장으로 검사했다. 1마리 390px, 9마리 320·390px, 24마리 390px, 50마리 390·1280px. 기존 진행도, 별 목록, 재료, 설치물, 도감, 탐험 및 보상 상태를 비교했다. 수령 후 후보에서 새로고침하고 공개 72로 복귀해도 비교 항목이 일치했다. 첫 실행에서 솔라 1마리에 움브라의 잔액 88을 적용해 실패했다. 솔라의 31골드를 반영한 91로 기대값을 바로잡고 1마리 경로를 다시 검사했다. 반짝이는 모두 7이었다.
- [iPhone Safari 402×714 자동 입력](../raw/2026-12-23-room343/safari.txt). 9마리 최초 두 번과 추가 한 번에서 안내 대기 8초를 넘겼다. 상태 기록을 켠 9·24·50마리와 9마리 연속 4회는 답례, 연속 수령 보호 및 이후 수령을 통과했다. 이때 화면 크기 관찰 알림 지연 경고가 있었다. 별도 시도에서 페이지가 숨겨진 상태를 확인했고 일부 비교 실행은 결과 보고가 중단돼 판정에서 제외했다. 시간 초과와 경고의 인과관계, 실기기에서 주소창 높이 변화, Android 실기기 및 네이티브 앱은 미확인이다.

<a id="fairy-originals"></a>

## 2026-12-23 · 요정 원화 보관

[테스트판 c193aec](https://github.com/crazyjamy/dustgame/blob/c193aec0d41956a15c309ca96141e40e3870d456/web/icons.mjs)과 [공개 72 9c8588d](https://github.com/crazyjamy/dustgame/blob/9c8588d/web/icons.mjs)의 `fairyArt()`에서 [요정 원화](design/fairies-art-history.md#fairy-originals)를 추출했다. 기본 좌표계 56×52와 색상, 그라데이션을 유지하고 [홈의 표정 규칙](https://github.com/crazyjamy/dustgame/blob/c193aec/web/dust-growth.css)에 맞춰 눈과 홍조를 표시했다. 비교 그림의 배경과 글자는 위키에서 추가했다.

<a id="fairy-bell"></a>

## 2026-12-23 · 요정 원화와 반응 테스트판

[게임 c193aec](https://github.com/crazyjamy/dustgame/commit/c193aec0d41956a15c309ca96141e40e3870d456)에서 npm test 1,165개 통과, 실패와 건너뜀 각 0개. GitHub Vercel success 및 [일반 테스트판](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) 확인. 공개판은 유지했다.

Chrome에서 별도 테스트 저장으로 은하계에 진입했다. [한국어 375px](../raw/2026-12-23-fairies/home375.png)와 [영어 1280px](../raw/2026-12-23-fairies/home1280.png) 모두 골드 3개, 귀환 1건, 임무 보상 4개에 맞춰 [세 요정의 웃는 표정과 동작](design/fairies-art-history.md#fairy-bell)이 적용됐다. 모션 감소 시 웃는 표정은 유지되고 동작은 멈췄다. 모아를 누르면 골드가 모이는 중으로 돌아왔다. 루미와 나리 보상 수령 후 동작과 실기기는 미확인이다.

<a id="room342"></a>

## 2026-12-23 · QA-028 연속 수령 방지 · 3-42

[게임 변경 b211458](https://github.com/crazyjamy/dustgame/commit/b2114583fdeb8437267d11b2754e3e1e3aef2e58) · [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [동작 기준](design/bond-history.md#room342). Vercel success 후 배포 스크립트와 로컬 빌드 일치를 확인했다. 공개 게임은 변경하지 않았다.

| 확인 조건 | 결과 |
| --- | --- |
| [Chrome 같은 자리](../raw/2026-12-23-room342/same-spot.txt) | [3-41](#room341)과 같은 5개 장면에서 움브라 답례 후 골드와 반짝이를 각각 받고 같은 좌표를 140ms 대기 후 다시 눌렀다. 4개 장면에서 다음 별의 반짝이가 나타났지만 추가 수령은 0건이었다. 나머지 1개는 빈자리였다. 모두 새로고침 후 골드 88, 반짝이 7을 유지했다. |
| [Chrome 다른 자리](../raw/2026-12-23-room342/separate-spots.txt) | 390px의 9·24·50마리 장면에서 서로 다른 별의 반짝이를 132~139ms 간격으로 눌렀다. 모두 6 → 8로 증가했고, 지정한 두 별의 반짝이만 사라졌다. |
| iPhone Safari 402×714 [반짝이 연속 입력](../raw/2026-12-23-room342/iphone-sparkle.jsonl) · [골드 연속 입력](../raw/2026-12-23-room342/iphone-gold.jsonl) | 같은 빌드의 임시 주소에서 9·24·50마리로 자동 입력했다. 130~133ms 후 같은 위치에 솔라의 버튼이 나타나 다시 눌렀다. 6건 모두 88·7을 유지했다. 650ms 뒤 다시 누르면 반짝이는 8, 골드는 119가 됐다. |

npm test 1,163건 통과, 실패 0, 건너뜀 0. npm run build:web, node scripts/check-room-touch.mjs 기본·--friends, [화면과 설정 54개 조합](../raw/2026-12-23-room342/matrix.jsonl) 통과. 단위 검사에서 299ms까지의 입력 무시, 300ms 경계, 수령 실패 후 재시도와 버튼 재사용도 확인했다.

일반 테스트에서 솔라와 교감하고 골드 60 → 61 및 새로고침 유지를 확인했다. DEV 50마리에서 수령 후 91·7, 종료 후 일반 기록 61·6을 확인했다. 친구 답례와 영문 320·1280px 정적 교감도 통과했다.

<a id="room341"></a>

## 2026-12-23 · 3-41 교감과 수령 통합 검증

[테스트판 9edb5e2](https://github.com/crazyjamy/dustgame/commit/9edb5e2d1d25ce672071c64b28cb03c53b6f7df3) · [일반 진입](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [결론과 성능 표](design/bond-history.md#room341). GitHub Vercel success와 게임 스크립트 일치를 확인했다. 공개판 e88f9ec과 테스트판 모두 새 배포는 없다.

- npm test 1,156건 통과, 실패 0, 건너뜀 0. npm run build:web 통과. node scripts/check-room-touch.mjs 기본과 --friends 통과. [화면 조건 54개](../raw/2026-12-23-room341/matrix.jsonl)는 320·390·1280px, 9·24·50마리, 한국어·영어, 일반·동작 줄이기·효과 끔을 조합했다. 인사 중 보상 숨김, 취소 후 잔액 유지, 수령과 화면 이탈을 검사했다.
- 배포된 일반 테스트에서 솔라와 교감하고 골드 60 → 61, 새로고침 유지 확인. DEV 50마리에서 60·6 → 91·7, 종료 후 일반 잔액 61·6 확인. 친구 답례, 영문 320·1280px 정적 교감도 통과했다.
- [한 번씩 누른 기록](../raw/2026-12-23-room341/single-tap.txt). Chrome에서 9마리 320·390·402px와 24·50마리 390px를 검사했다. 움브라 답례 후 화면 높이를 세 번 바꾼 15개 상태에서 창과 별 터치 영역 간격은 최소 24px였다. 두 보상의 중심 30곳 모두 해당 버튼에 닿았다. 다섯 장면 모두 골드와 반짝이 수령 후 88·7을 새로고침까지 유지했다. 높이 변경은 브라우저 창 크기 모의 검사였다. iOS 주소창을 직접 접고 펼치는 동작은 미확인이다.
- [iPhone Safari 402×714](../raw/2026-12-23-room341/iphone-4.jsonl). 동일 빌드를 임시 로컬 주소에서 자동 입력으로 검사했다. 9·24·50마리 모두 두 보상은 별 중심에서 각각 58px, 별 터치 영역과 패널 간격은 각각 36·60·77px였다. 위치 복귀와 저장 배치 불변, 수령 후 새로고침 시 잔액 88·7과 움브라 반짝이 제거를 확인했다.
- [연속 입력](../raw/2026-12-23-room341/double-tap.txt). 위 다섯 장면에서 골드를 받은 뒤 반짝이 중심을 누르고 140ms 대기 후 같은 좌표를 다시 눌렀다. 9마리 세 화면과 24마리에서 움브라 외에 솔라의 반짝이까지 제거돼 단일 수령 기대값과 달랐다. 50마리 390px에서는 움브라 몫만 받았다.
- iPhone에서 [반짝이 먼저](../raw/2026-12-23-room341/iphone-5.jsonl)와 [골드 먼저](../raw/2026-12-23-room341/iphone-6.jsonl)를 비교했다. 반짝이를 받은 뒤 같은 좌표의 버튼을 다시 찾고 반짝이일 때만 눌렀다. 전자는 124~127ms 후 세 조건 모두 대상이 없었다. 후자는 133ms 후 모두 솔라가 나타났고 잔액은 88·8이었다. 사라진 반짝이의 별 번호는 1번과 2번이었다.
- [첫 순서](../raw/2026-12-23-room341/perf-a.jsonl) · [반대 순서](../raw/2026-12-23-room341/perf-b.jsonl). scripts/check-room-density.mjs perf에서 old는 1f3a1d5, 비교 대상은 9edb5e2다. 한국어 기본 효과, 대기 2.4초와 교감 6.8초씩 측정했다. 화면 이탈 후 모든 회차에서 남은 모션과 방 요소가 없었다.

<a id="dock340"></a>

## 2026-12-23 · QA-028 선택 창과 별의 위치 · 3-40

[테스트판 커밋 9edb5e2](https://github.com/crazyjamy/dustgame/commit/9edb5e2d1d25ce672071c64b28cb03c53b6f7df3) · [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/) · [배치 기준](design/bond-history.md#dock340). GitHub Vercel success, 배포 스크립트와 모션 CSS 일치. 공개 게임은 변경하지 않았다.

**같은 9마리 장면에서 움브라 답례 후 선택 창을 연 상태**로 별과 각 버튼 중심 사이의 거리를 측정했다. 단위는 CSS px이다.

| 화면 폭 | 3-39 골드 / 반짝이 | 3-40 골드 / 반짝이 | 배치 |
| --- | --- | --- | --- |
| 320px | [325 / 329](../raw/2026-12-23-qa028-fix/9-320.png) | [52 / 52](../raw/2026-12-23-qa028-dock/9-320.png) | 양옆 |
| 390px | [197 / 210](../raw/2026-12-23-qa028-fix/9-390.png) | [58 / 58](../raw/2026-12-23-qa028-dock/9-390.png) | 위쪽 |

- iPhone Safari 실기기 402×714. 동일 빌드를 일회용 로컬 주소에서 실행했다. [자동 입력 및 중심 좌표 측정](../raw/2026-12-23-qa028-dock/safari.jsonl) 결과 9·50마리 모두 보상 거리는 각각 58px, 별 터치 영역과 창 사이 간격은 36·77px였다. 수령 후 원위치 복귀와 배치 데이터 불변, 새로고침 후 골드 88·반짝이 7 및 수령한 반짝이 제거를 확인했다. 초기 시도에서 임시 주소의 저장값을 읽지 못해 메모리 조건을 따로 확인하고 일반 저장으로 다시 검사했다.
- 배포된 테스트판 Chrome의 모의 저장에서 9마리 320·390px, 50마리 390px로 확인했다. 움브라 선택 → 한 번 더 톡 → 답례 → 창이 열린 채 골드 수령 → 반짝이 수령 → 새로고침 순서로 검사했다. 세 장면 모두 별과 창이 겹치지 않았고 표시된 수령 버튼의 중심을 가린 요소가 없었다. 골드 60 → 88, 반짝이 6 → 7이 유지됐다.
- npm test 1,156건 통과, 실패 0, 건너뜀 0. npm run build:web 통과. node scripts/check-room-touch.mjs 기본 및 --friends에서 320·390·1280px 통과. 로컬 1·9·24·50마리 수령과 다시 불러오기를 확인했다.
- 일반 진입 → 솔라 교감 → 골드 수령 → 새로고침에서 60 → 61을 확인했다. DEV 50마리에서 두 보상을 받은 뒤 91·7, 종료 후 일반 기록 61·6을 확인했다. 친구 답례와 320·1280px 영문 정적 교감 검사도 통과했다.

<a id="star-review338-source"></a>

## 2026-12-23 · 별 교감 공개 전 점검 3-38

[요청](../raw/2026-12-23-star-review/request.md) · [검증 결과](../raw/2026-12-23-star-review/checks.txt) · [판정](design/bond-history.md#star-review338)

- 공개 71(e88f9ec)과 테스트판 50ce9e8을 대조했다. 테스트판 npm test 1,151건 통과, npm run build:web 성공, Vercel success, 게임 JS game-940356192f52b342.mjs 일치. 실제 테스트판 일반 모드 골드 60 → 61, DEV 50마리 골드 60 → 91과 반짝이 6 → 7, 종료 후 일반 모드 재접속 유지. 영어 320·1280px 및 친구 반응 확인.
- 로컬에서 공개 71 위에 53222aa, 76508e9, 29198be, d265216, 22baf68, f808fcf 변경만 조합했다. 가져오기 경로의 캐시 문자열과 CSS 버전 충돌을 분리해 npm test 1,134건과 웹 빌드를 통과했다. 밀집 보상 재배치와 확장 안내 변경은 분리했다. 실제 공개 시 최종 조합과 버전으로 재검사해야 한다.
- 기존 공개 빌드에서 생성한 1·9·24·50마리 모의 저장을 같은 임시 주소의 두 빌드로 각각 전환했다. 각 5건에서 저장 항목 대조와 교감 후 잔액 보존을 확인했다. 첫 반짝이 수령과 재접속까지 각 4건 통과, 320px 9마리의 중첩 반짝이 수령 대상 불일치 각 1건. 실제 사용자의 저장은 사용하지 않았다.

<a id="qa029"></a>

## 2026-12-23 · 팝업 헤더 × 아이콘 정렬

프로젝트 담당자 직접 제보 요청. 12-23 정기 디자인 QA(design run-1319·run-1400)가 임시 키로 보고한 건을 등록했다. [측정 기록](../raw/2026-12-23-qa029/measurements.txt)

- **기준** · [팝업 헤더의 ←와 ×](design/components.md#dialog-navigation): 두 버튼은 44×44px, 아이콘 20px이며 아이콘을 본문 좌우 끝에 맞춘다.
- **현상** · 공개 72 실서버와 테스트판에서 ← 아이콘은 본문 왼쪽 끝과 0px이다. × 아이콘은 본문 오른쪽 끝보다 모바일 12px, PC 12~13px 안쪽이다. [ko 390 라이선스](../raw/2026-12-23-qa029/ko390-licenses-before.png) · [en 1280](../raw/2026-12-23-qa029/en1280-licenses-before.png)
- **범위** · 설정과 하위 7종, 생활 수첩, 나리, 루미 수첩, 별빛 창가, 새 별 만나기와 그 하위 화면, DEV 장면의 마지막 관측·공방·성장 지도·합치기 결과 등 22종이다. 헤더가 flex인 [별 상세](../raw/2026-12-23-qa029/ko390-star-detail-aligned.png)만 0px이다.
- **원인** · [galaxy-theme-1.css 612행](https://github.com/crazyjamy/dustgame/blob/9c8588d/web/galaxy-theme-1.css#L612)의 `margin-inline-end` 음수 여백이 적용됐지만 `.modal-heading`이 grid라 버튼 위치가 바뀌지 않는다. 공개 70에서는 [배경 상자](../raw/2026-12-23-qa029/ko390-settings-public70.jpg)의 끝이 본문 끝에 맞았다. 공개 72에서 배경을 없애며 드러났다.
- **조작** · 44px 터치 영역과 ←·Esc·브라우저 뒤로가기·× 동작은 24개 환경에서 정상이다.

**테스트판 수정 검증** · [커밋 46af843](https://github.com/crazyjamy/dustgame/commit/46af843f8623c6bc70901fcab1774d351e47b342) · [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). 닫기 버튼을 grid 칸 끝에 정렬(`justify-self: end`)해 음수 여백이 바깥으로 작동하게 했다. 정본과 배포 조각에 같은 한 줄만 넣고 조각 경계를 유지했다. `npm test` 1,172개 통과, 실패·건너뜀 0개. 새 회귀 테스트는 수정 전 코드에서 실패한다. Vercel success, GitHub test success, 배포된 테마 CSS가 커밋과 일치했다.

- 설정과 설정 밖 팝업 20개 화면 × 24개 환경에서 ← 0px, × 모바일 0px·PC 0~1px(반올림). Esc·브라우저 뒤로가기·× 동작과 44px 영역 유지. [ko 390 수정 후](../raw/2026-12-23-qa029/ko390-licenses-after.png) · [en 1280 수정 후](../raw/2026-12-23-qa029/en1280-licenses-after.png)
- DEV 포함 552화면에서 헤더 정렬 어긋남 0종. 수정 전 배포 대비 새로 잡힌 화면 문제 0건. [측정 기록](../raw/2026-12-23-qa029/measurements.txt)
- 미확인: 공개판 반영, 실기기, RTL. 공개 73 실서버는 수정 전 상태다.

<a id="qa028"></a>

## 2026-12-23 · 골드와 반짝이 위치

프로젝트 담당자 직접 제보 요약. 골드와 반짝이가 별 위에 보이지 않고 누를 때 엉뚱한 곳에 보인다. 개별 골드의 부유 동기화(QA-027), 감지기 가림(QA-022)과 구분해 두 재화의 배치 및 선택 전후 수령 대상 변경을 확인한다. [검사 기준 코드](https://github.com/crazyjamy/dustgame/blob/50ce9e8/web/star-directory.mjs).

**재현** · 테스트판 50ce9e8과 동일한 로컬 웹 빌드에서 공개 71용 모의 저장을 불러왔다. Chrome에서 게임이 직접 반짝이를 생성하도록 했다. 좌표는 화면 왼쪽 위 기준 CSS px이며 별 터치 영역과 수령 버튼의 중심을 비교했다. [측정값](../raw/2026-12-23-qa028/measurements.txt)

- 390px · 50마리. [솔라 선택](../raw/2026-12-23-qa028/realprev33850-390-before.png)에서 [움브라 답례 후](../raw/2026-12-23-qa028/realprev33850-390-after.png)까지 골드는 (163, 388), 반짝이는 (227, 388)로 고정됐다. 지급 대상은 1번에서 2번으로 바뀌었다. 움브라와 각각 180px·217px 떨어졌다. 교감 중에는 두 버튼이 숨었다. 창을 닫고 수령한 뒤 골드 60 → 88, 반짝이 6 → 7이 저장됐다.
- 9마리. [320px](../raw/2026-12-23-qa028/realprev3389-320-before.png)에서 선택 전 18개 버튼 중 3개는 중심을 눌러도 해당 버튼에 닿지 않는다. [390px](../raw/2026-12-23-qa028/realprev3389-390-after.png)에서는 답례 후 열린 패널이 움브라의 두 버튼 중심을 가렸다.
- 390px · 1마리. 골드는 별 위 35px, 반짝이는 오른쪽 20px·아래 51px였다. 누르는 동안 둘 다 좌표가 유지됐다. 개별 반짝이는 생성 좌표를 사용한다. 밀집 화면은 근처 배치가 불가능할 때 공용 위치로 돌아간다. 두 경우를 나눠 수정하고 아이콘 중심과 실제 수령 대상이 일치하는지 확인해야 한다.

**3-39 수정 검증** · [배치 기준](design/bond-history.md#pickup339) · [테스트판 커밋 6cae355](https://github.com/crazyjamy/dustgame/commit/6cae355245102d00e42b7bf4ea9c83bef585a144) · [Vercel 일반 테스트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/). GitHub의 Vercel 상태 success. 배포된 게임 스크립트와 모션 CSS가 로컬 빌드와 일치했다. 공개 게임은 변경하지 않았다.

- 로컬 Chrome에서 공개 71 형식의 모의 저장을 불러와 게임이 생성한 반짝이를 확인했다. [50마리 교감 중](../raw/2026-12-23-qa028-fix/invite.png)에는 버튼이 숨었다. [답례 후](../raw/2026-12-23-qa028-fix/50-390.png) 움브라와 골드·반짝이의 중심 거리는 각각 180 → 83px, 217 → 65px였다. [1마리](../raw/2026-12-23-qa028-fix/1-390.png)는 위쪽 공간이 부족해 양옆 52px에 놓였다.
- [9마리 320px](../raw/2026-12-23-qa028-fix/9-320.png)에서 선택 전 중심이 가려진 버튼은 3개에서 0개로 줄었다. 공유 배치로 노출 버튼 수도 18개에서 4개로 줄었다. [9마리 390px](../raw/2026-12-23-qa028-fix/9-390.png)에서도 선택 창이 열린 뒤 두 보상을 누를 수 있었다. 다만 별 자체가 창 뒤에 있으면 320px에서 최대 329px, 390px에서 210px까지 떨어져 이름표로 대상을 구분한다.
- 배포된 테스트판의 별도 브라우저 세션에서 9마리(320·390px), 50마리(390px) 모의 저장으로 움브라를 선택했다. 답례 후 창을 연 채 표시한 버튼의 중심 가림은 세 조건 모두 0개였다. 움브라의 두 버튼을 눌러 골드 60 → 88, 반짝이 6 → 7, 해당 반짝이 제거 및 새로고침 후 잔액 유지를 확인했다.
- npm test 1,154건 통과, 실패 0, 건너뜀 0. npm run build:web 통과. node scripts/check-room-touch.mjs 기본 및 --friends 실행에서 320·390·1280px 통과. 초기 검사에서 고정 CSS 값과 버튼 순서에 의존한 비교가 실패해 공통 토큰을 적용하고 선택한 별의 식별자로 비교했다. 로컬 1·9·24·50마리 장면에서 수령과 다시 불러오기를 확인했다.
- 일반 진입 후 솔라와 교감하고 골드 60 → 61 및 새로고침을 확인했다. DEV 50마리에서 두 보상 수령 후 91·7, 종료 후 일반 잔액 61·6을 확인했다. 친구 답례와 영문 320·1280px 동작 줄이기도 통과했다. iPhone Safari 실기기에서 선택 창 전후의 거리와 터치 대상 확인은 남았다.

<a id="star-soak337-source"></a>

## 2026-12-23 · 별 교감 장시간 검사 3-37C

[요청](../raw/2026-12-23-star-soak/request.md) · [회차별 수치](../raw/2026-12-23-star-soak/rounds.csv) · [저장·중단·측정 기록](../raw/2026-12-23-star-soak/checks.txt) · [결과](design/bond-history.md#star-soak337)

- [3-37B 빌드](https://github.com/crazyjamy/dustgame/commit/f808fcfc7927573e2026140a91398d5ebe0feca1)의 game-a37b4871596e4895.mjs를 테스트판 응답과 바이트 단위로 대조했다. 임시 로컬 주소에서 각각 새 검사 데이터를 썼다. 실제 서비스 주소의 저장 기록은 사용하지 않았다.
- [기존 검사](https://github.com/crazyjamy/dustgame/blob/f808fcfc7927573e2026140a91398d5ebe0feca1/scripts/room-device-probe.js)의 반복 수를 270회로 늘리고 잔여 발광·별 수·화면 요소 수를 확인했다. 직접 수령 장면에서 2.1초 간격으로 선택과 재선택을 모사하고 4.6초 대기했다. 실사용자의 손가락 입력 지연과 다를 수 있다. 저장 검사는 별도 세션에서 재화 수령 후 페이지를 새로고침했다.
- iPhone 18 Pro iOS 27.2.1 Safari와 시뮬레이터는 402×714, Chrome 159는 390×844로 실행했다. 실기기는 자동 잠금 전 8회를 집계에서 제외하고 새 세션으로 시작했다. Chrome 메모리는 첫 교감 완료와 도감 이동 사이 121개 표본을 집계했다.
- 실제 기기에서 Safari에 연결한 Xcode Power Profiler로 열 상태를 확인했다. 원본 기기 식별자와 추적 파일은 위키에 포함하지 않았다.

<a id="qa027"></a>

## 2026-12-23 · QA 번호 관리와 개별 골드 동기화

- 프로젝트 담당자의 [적용 요청 요약](../raw/2026-12-23-qa-number/request.md). 직접 제보는 접수 즉시, 정기 검사는 15시 통합 시 등록한다. 위키 원격 등록을 확인하기 전까지 임시 키를 쓴다. 충돌 시 중복 확인과 번호 계산을 다시 한다.
- [테스트판 수정](https://github.com/crazyjamy/dustgame/commit/22baf68)과 [회귀 검사](https://github.com/crazyjamy/dustgame/blob/f808fcf/tests/room-pickup-clear.test.mjs#L60-L65)에서 QA-027을 참조했다. 기존 위키에는 등록되지 않았다. 별과 개별 골드 아이콘의 애니메이션 정지 조건을 맞춘 변경이다. 공유 수령 버튼이 감지기를 덮던 QA-022와 구별한다. 수정 전 기기와 화면 원본은 미확인이다.
- [번호 검사](../scripts/check_qa_refs.py)는 최신 위키 기준점과 게임 양쪽 원격 브랜치의 미등록 참조를 검사한다. 위키 빌드에서는 재개와 재해결 시 직전 해결 링크를 확인한다. 같은 원인인지는 등록자가 근거를 대조한다.

<a id="star-render337-source"></a>

## 2026-12-23 · 교감 SVG 갱신 최적화 3-37B

[요청](../raw/2026-12-23-star-render/request.md) · [회차별 수치](../raw/2026-12-23-star-render/ab.txt) · [검증 기록](../raw/2026-12-23-star-render/checks.txt) · [비교표](design/bond-history.md#star-render337)

- [변경 전 bad59f0](https://github.com/crazyjamy/dustgame/commit/bad59f0)과 [변경 후 f808fcf](https://github.com/crazyjamy/dustgame/commit/f808fcfc7927573e2026140a91398d5ebe0feca1)를 로컬에서 비교했다. [3-37A](#star-perf337-source)의 기본 설정과 같은 조건으로 실행했다. MutationObserver로 방 안 SVG의 속성 변경을 세고, 솔라의 답례와 발광, 배경 흐림 2px 적용을 확인했다. 관측 작업 자체의 비용도 포함된다.
- Chrome에서 두 버전의 표정과 발광을 같은 SVG 바탕에 그렸다. 50종 × Lv.3~6 × 감정 5개 × 11개 시점에서 불투명도 0인 요소를 제외한 SVG 마크업 11,000쌍이 일치했다. 완성 화면의 픽셀 비교나 실제 기기 성능 검사는 별도다.
- npm test 1,151건 통과, 실패·건너뜀 0건. npm run build:web 성공. 로컬 320·390·1280px에서 교감 종료와 보상 복귀, 친구 한 마리의 반응과 기록 보존을 확인했다.
- Vercel success. 배포 JS와 빌드가 일치했다. 일반 모드에서 솔라를 선택해 답례 후 골드를 60에서 61로 늘리고 새로고침했다. DEV 50마리에서 골드 60 → 91, 반짝이 6 → 7을 확인했다. 종료 후 일반 기록은 61과 6으로 유지됐다. 영어 320px 동작 줄이기와 1280px 효과 끄기에서 설정 복귀와 정지 답례를 확인했다. 게임 공개판에는 반영하지 않았다.

<a id="star-perf337-source"></a>

## 2026-12-23 · 교감 성능 측정 3-37A

[요청 원문](../raw/2026-12-23-star-performance/request.md) · [재현 스크립트](../scripts/measure-star-337.mjs) · [회차별 측정값](../raw/2026-12-23-star-performance/measurements.txt) · [비교표](design/bond-history.md#star-perf337)

- [테스트판 소스](https://github.com/crazyjamy/dustgame/commit/bad59f069fb51415056515330988edcdc7acaa0a)로 만든 game-cfdbad59d65b47d2.mjs와 Vercel 응답이 바이트 단위로 일치했다. 성능 측정은 로컬 모듈을 사용했다.
- [밀집도 검사](https://github.com/crazyjamy/dustgame/blob/bad59f069fb51415056515330988edcdc7acaa0a/scripts/check-room-density.mjs)의 denseRewards 장면에서 첫 9·24·50마리를 남기고 반짝이 1개와 친구 쌍 1개를 설정했다. 매회 새 Chrome 세션에서 1초 준비 후 2.4초 대기, 솔라 선택과 2.1초 뒤 재선택을 포함한 6.8초를 기록했다. 입력은 pointerdown·pointerup과 프로그램 클릭으로 모사했다.
- normal은 기본 설정이다. clear는 배경 흐림만 CSS로 해제하고 dark는 mountRoomLight 호출만 생략했다. off는 게임의 효과 끄기 설정이다. 두 단일 효과 비교는 검사 중에만 적용했다. 측정 순서는 표 위에서 아래로 한 번, 역순으로 한 번이다.
- 각 구간의 첫 간격을 제외했다. clicks는 클릭부터 두 번째 화면 갱신 콜백까지의 시간이다. cpu는 Chrome DevTools Protocol의 Performance.getMetrics 차이를 ms로 변환했다. TaskDuration에 다른 하위 항목이 포함되므로 합산하지 않는다.

<a id="public72"></a>

## 2026-12-23 · 공개 72 팝업 뒤로가기와 닫기 대조

| 항목 | 결과 |
| --- | --- |
| 배포 전 | 공개판 코드를 Chrome 390px 한국어로 실행. 설정, 별 상세, 선물, 좋아하는 설치물, 별명, 합치기, 설치물 획득 조건, 성장 지도, 별자리, 별빛 창가, 생활 수첩, 쉼터의 기억, 재료 가방에서 ×와 브라우저 뒤로가기를 확인했다. 하위 화면에서는 Esc도 확인했다 |
| 실서버 | `VERSION.json` = `1.13.81-000fbc06-public.72`. `dust.css`, `galaxy-looks.css`, `galaxy-theme-1.css`, `galaxy-theme-3.css`가 커밋과 바이트 단위로 같음 |
| 실서버 조작 | 새 브라우저에 모의 저장을 넣고 설정, 별 상세, 선물, 좋아하는 설치물, 설치물 획득 조건에서 뒤로가기, Esc, ×가 기준대로 동작. 새로고침 후 별 2마리 유지 |
| 미확인 | iPhone·Android 실기기, Android 앱의 뒤로가기, 첫 엽서에서 귀환 결과로 이어지는 화면, iOS 앱 안의 팝업 조작 |
| iOS 시뮬레이터 | iPhone 18 Pro에 Debug 빌드를 덮어 설치. 설치본 `VERSION.json` public.72, 홈 화면과 하단 탭 바 표시 확인 |

<a id="public71"></a>

## 2026-12-22 · 공개 71 앱 상태 표시줄 상점 탭 대조

| 항목 | 결과 |
| --- | --- |
| 보고 화면 | 담당자 실기기 iOS 앱 스크린샷. 고정된 상점 분류 탭 이름이 시간·LTE 표시와 겹치고 탭 위로 설치물 이름이 비침 |
| 공개판 커밋 | 공개 70(`09ca687`) 다음 커밋 3개. 2개는 테스트판 cherry-pick(`-x` 표기 있음), 1개는 빌드 값 |
| 자동 검사 | 공개판 `npm test` 1124/1124, 테스트판 1138/1138(병합 후 1146/1146), 디자인 브라우저 검사 한영 × 390·430·1280 등 10환경 통과 |
| 안전 영역 흉내 | 로컬 Chrome 390px에서 위쪽 안전 영역을 47px로 두고 스크롤: 탭 `top` 47px·고정 표시, 위 47px 영역 불투명(`rgb(from … / 1)`), 맨 위로 돌아오면 고정 해제 |
| 실서버 | `VERSION.json` = `1.13.81-7c45bbae-public.71`, `shop-compact.css?v=ux14-3-sky70-safetop` 연결. 390px 상점 스크롤 시 탭 `top` 0px·고정, 위쪽 그림자 0px |
| iOS 시뮬레이터 | 담당자 작업 폴더 `ios:sync` 후 설치본 `VERSION.json` public.71, `shop-compact.css`에 안전 영역 규칙 포함 |
| 미확인 | 실기기 재확인(담당자가 수정본을 시뮬레이터에서 확인함), Android |

<a id="shop-story-keep"></a>

## 2026-12-22 · 설치물 이야기 버튼 유지

[프로젝트 담당자 결정](../raw/2026-12-22-public70/story-button.md) · [상점 가이드](design/components.md#shop-tab-states) · [공개 70 검증](#public70)

본문과 화살표는 획득 퀘스트를 열고 책 버튼은 작은 이야기를 바로 연다. 퀘스트 화면에 이야기를 통합하는 제안은 채택하지 않았다.

<a id="public70"></a>

## 2026-12-22 · 공개 70 검증

[승인 원문](../raw/2026-12-22-public70/request.md) · [공개 이력](release-history.md#public70) · [실제 공방 입구](../raw/2026-12-22-public70/public70-390ko.png) · [모바일 탭](../raw/2026-12-22-public70/shop-pub70320en.png)

- 공개판 첫 `npm test`에서 CSS 파일 검사 1건이 새 캐시 키를 인식하지 못했다. 검사식을 고치고 세 번째 스타일 키 검증을 추가했다. 최종 1,124건 통과, 실패와 건너뜀 0건. `npm run test:design:browser` 5개 너비 한영 통과, `npm run build:web` 성공.
- [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/51009898620) 후 공개 서버에서 VERSION.json, index.html, game-2429339c5312e1c5.mjs, galaxy-looks.css, galaxy-theme-3.css, shop-compact.css를 로컬 결과와 바이트 단위로 대조해 일치했다.
- 공개 Chrome 320px 영어, 390px 한국어, 1280px 한영에서 첫 진입 → 별 선택 → 상점 → 홈 복귀와 새로고침을 확인했다. 공방 테두리는 지평선 위 1px, 불투명도 5%, 반경 16px이었다. DEV 주소로도 연습 모드가 열리지 않았다.
- 상점 배치는 320·375·390·430·480·481·581·768·1280px 한영, 탭 고정과 키보드 전환은 7개 너비 한영, 퀘스트·이야기·잠긴 공방의 성장 지도 이동은 4개 너비 한영에서 확인했다.
- 병합 후 테스트판 `npm test` 1,138건 통과, 실패·건너뜀 0건. 일반 및 DEV에서 공방 배경 장착, 10단계 지평선, 공간 이동과 재접속을 확인했다. DEV 종료 후 일반 기록은 Lv.1, 별 1개, 골드 60을 유지했다. 공개판의 해금 후 장착과 실제 모바일 기기 검증은 미실시했다.

<a id="shop-cover-edge"></a>

## 2026-12-22 · 별빛 공방 입구 테두리

[요청 원문](../raw/2026-12-22-shop-horizon/edge.md) · [수정 전](../raw/2026-12-22-shop-horizon/edge-before.png) · [수정 후](../raw/2026-12-22-shop-horizon/edge-after.png) · [테스트판 변경](https://github.com/crazyjamy/dustgame/commit/fb2faff50cc8aae7dd21d590393b84c4f8594385)

- 공통 안쪽 테두리가 지평선 캔버스 뒤에 가려졌다. 캔버스가 있을 때 위쪽 레이어가 카드의 그림자와 반경을 상속하게 했다. 버튼 크기와 동작은 유지했다.
- 최초 `npm test`에서 이전 CSS 버전명을 검사하던 1건 실패. 검사값 수정 후 1,138건 통과, 실패·건너뜀 0건. `npm run build:web` 및 `npm run test:design:browser` 5개 너비, 한영 통과.
- `codex/vercel-preview` fb2faff Vercel 성공. 배포 CSS와 게임 번들이 로컬과 일치했다. 일반 진입 후 작은 상점에서 한영 7개 너비의 탭과 배치를 확인하고 4개 너비에서 퀘스트·이야기·성장 지도 이동을 확인했다. DEV 390px에서 기본 배경과 장착 배경 4종의 전후 화면을 비교해 네 변에 선이 보이는 것을 확인했다. 저장·보상 변경 없음. 실제 기기와 공개판은 확인하지 않았다.

<a id="shop-guide-check"></a>

## 2026-12-22 · 상점 디자인 가이드와 통합 점검

[요청 원문](../raw/2026-12-22-shop-horizon/guide.md) · [컴포넌트 가이드](design/components.md#shop-tab-states) · [게임 가이드와 검사 변경](https://github.com/crazyjamy/dustgame/commit/d2603fecd312d5f0733e29cb93ced20721c2fa4f)

- 이전 [배경](#shop-tabs-clear-source)과 [버튼](#shop-horizon-source) 변경을 포함한 `codex/vercel-preview` d2603fe에서 Vercel 성공. 이번 변경은 문서와 검사에 한정했다. 테스트판의 `game-afcd87877d263b4a.mjs`, `shop-compact.css`, `galaxy-looks.css`가 로컬 빌드와 일치했다.
- 저장·보상 중복 회귀 검사 포함 전체 1,138건 통과, 실패·건너뜀 0건. 디자인 브라우저 자동 검사 5개 너비 × 2개 언어 통과.
- 로컬과 테스트판 Chrome에서 320·390·480·481·581·768·1280px 한국어와 영어로 탭 너비, 고정·해제, 키보드 전환과 버튼 배치를 확인했다. 320·390·581·1280px에서는 행성 고리 퀘스트, 이야기, 공방 잠금 안내의 이동 대상도 확인했다. 테스트판 390·1280px에서는 투명도 줄이기를 모의 적용해 고정 시 흐림 없는 불투명 배경과 해제 후 투명 복귀를 확인했다.
- 일반 모드 홈과 별 선택, DEV에서 공방 배경 4종과 기본 배경, 새로고침, 공간 이동, 별 50개, 레벨 배경 10단계를 확인했다. DEV 종료 후 일반 저장은 Lv.1, 별 1개, 골드 60을 유지했다. 실제 기기와 공개판은 이번 점검 범위에서 제외했다.

<a id="public70-crosscheck"></a>

## 2026-12-22 · 공개 70 배포 대조

공유 QA 결과 `DG-QA-results/2026-12-22/design/run-1524`(`pub70-live/`)에 원자료가 있다.

| 항목 | 결과 |
| --- | --- |
| 공개판 커밋 | 공개 69(`1f6dc73`) 다음 커밋 8개. 7개는 테스트판 cherry-pick(`-x` 표기 있음), 1개는 빌드 값 |
| 실서버 파일 | 공개 70 커밋을 `npm run build:web`으로 빌드한 결과와 바뀐 파일 8개가 바이트 단위로 같음 |
| `npm test` | 1124/1124 |
| 화면 | 실서버 일반 경로 한영 × 320·375·390·430·1280·1920, 96화면. 측정 v2에서 잘림·가림·작은 버튼·안전 영역 침범·한영 혼용 0, 열기 실패 0 |
| QA-025 | 실서버 상점 분류 탭 한영 × 모바일 4개 폭, 테스트판 수정 배포와 측정값 같음 |
| 지평선 레벨별 대기 | 실서버에 은하계 Lv.1·10·20…100 저장을 주입해 한영 × 390·1280에서 확인. 레벨 구간 10단계마다 하늘 색이 다르게 그려지고(Lv.90과 100은 같은 구간), 지평선은 화면 57% 높이에 있다. 페이지 오류 0. [Lv.70 홈 390](../raw/2026-12-22-design-public70/home-L70-ko-390.jpg) |
| 공방 배경 선택 후 레벨 빛 | Lv.10 이상에서 상점 별빛 공방 미리보기가 같은 하늘을 쓴다. 배경 4종(라일락 성운·청록빛 물결·푸른 일식·여명의 은하수)을 고르면 모든 레벨 구간에서 레벨 빛이 0.3배로 약해지고, 배경은 지평선 위에만 보인다. 배경을 적용한 홈도 같다. Lv.1은 공방이 잠겨 있다. [기본 미리보기](../raw/2026-12-22-design-public70/studio-L30-ko-390.jpg) · [라일락 성운](../raw/2026-12-22-design-public70/studio-lilac-L30-ko-390.jpg) · [여명의 은하수 PC](../raw/2026-12-22-design-public70/studio-dawn-L100-en-1280.jpg) · [적용한 홈](../raw/2026-12-22-design-public70/home-lilac-L70-ko-390.jpg) · [원자료](../raw/2026-12-22-design-public70/horizon.jsonl) |
| 미확인 | 실기기, 이전 테마를 유지하는 저장(legacyTheme)의 하늘 |

<a id="qa025-20261222"></a>

## 2026-12-22 · QA-025 모바일 상점 분류 탭 · 남은 디자인 항목 재측정

공유 QA 결과 `DG-QA-results/2026-12-22/design/run-1524`에 원자료와 스크립트가 있다. 기준은 테스트판 `1abb429`(로컬 트리), 수정은 `9082f1c`(Vercel 배포)이다. 측정 조건은 Chrome 터치 에뮬레이션, 시각 고정 2026-12-18T09:00Z, 새 저장, 한영 × 320·375·390·430·1280·1920이다. 390·430은 안전 영역 위 59px, 아래 34px를 주었다.

| 항목 | 결과 |
| --- | --- |
| QA-025 상점 분류 탭(480px 이하) | 수정 전: 두 줄 탭의 아이콘이 탭 왼쪽 끝(여백 0). 수정 후: 8개 환경 모두 아이콘이 이름 위 가운데. 탭 높이 ko 65px, en 86px |
| DEV 38장면 전체 측정 552화면(수정 전후) | 새로 잡힌 값 6, 사라진 값 9. 모두 상점 화면에서 탭 높이 변화로 스크롤 위치에 따라 하단 메뉴·고정 탭 아래를 지나는 항목이다 |
| 상점·모은 별·보관함 끝까지 스크롤 | 12개 환경 모두 하단 메뉴에 가린 조작 대상 0. 12-19부터 기록한 ‘상점 하단 메뉴가 필터 칩·탭을 덮음’은 떠 있는 메뉴 아래로 내용이 지나가는 정상 동작으로 정리 |
| 430 안전 영역 아래 7건(skyEnd·farewellReady) | 측정 오탐. 접힌 `details` 안의 숨은 행이 잡혔다. 펼쳐서 끝까지 스크롤하면 마지막 행 아래 끝 858·874px로 안전 영역(898px) 안 |
| 밀집 공간에서 별 누름 영역이 설치물을 가림 | **현행 유지(2026-12-22 프로젝트 담당자 결정)**. 설치물은 배치 모드로 옮기거나 상점의 이야기 보기로 연다. 별 배치 변경은 하지 않는다. 지속(QA-014 남은 관찰). 별 50마리 장면에서 설치물마다 직접 누를 수 있는 가장 큰 정사각형이 320에서 2~26px이다. 별을 그린 모양에서만 누르게 바꾸는 방법은 그림이 누름 영역과 크기가 비슷해(PC는 52px 대 44px) 효과가 작거나 오히려 줄어 적용하지 않았다 |
| 밀집 공간 연속 수령 누락(12-21 1280 무간격 25회 중 1회 관측) | 사람 속도에서는 재현되지 않음. 테스트판 `9082f1c` 배포본 denseRewards, 수령 버튼 위치를 매번 다시 읽어 25회 클릭: 1280 마우스 간격 0ms는 3회 모두 누락(골드 60→355·163·135), 20·40·60·80·100ms는 25/25(60→730). 390 터치는 0ms·100ms 모두 25/25. 버튼 자리는 25회 동안 바뀌지 않았다. 클릭 사이 20ms 미만은 사람이 낼 수 없는 속도라 자동화 타이밍 현상으로 판단한다 |
| QA-025 공개 70 실서버 | 한영 × 320·375·390·430 탭 측정값이 테스트판 수정 배포와 같다. 일반 경로 96화면(측정 v2) 잘림·가림·작은 버튼·안전 영역 침범 0, 스크롤로 풀리는 겹침 40종은 별도 분류 |
| 측정 스크립트 v2 | 접힌 `details` 안 요소 제외, 고정·sticky 요소 아래 겹침 중 스크롤로 풀리는 것은 별도 분류, 설치물 `::after` 누름 영역을 크기에 반영. 같은 552화면에서 covered 71종 → 23종(남은 것은 밀집 공간 설치물과 320 ‘달 착륙 포드’), small 4종 → 0, unsafe 7종 → 0 |
| 320 ‘달 착륙 포드’가 나리(별빛 임무지기)에 일부 가림 | 관찰(P3 후보). 손님 장면 320에서 포드 가운데가 나리 그림에 가리지만 직접 누를 수 있는 정사각형 34px이 남는다(375 이상 44px 이상). 배치 모드로 옮길 수 있다 |

<a id="star-preview-live-source"></a>

## 2026-12-22 · 별 교감 테스트판 적용 3-36단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/preview336-request.md) · [디자인 위키](design/bond-history.md#star-preview-live) · [검사 로그](../raw/2026-12-22-star-glow/preview336-checks.txt)

- [게임 변경 53222aa](https://github.com/crazyjamy/dustgame/commit/53222aa)와 [검사 도구 76508e9](https://github.com/crazyjamy/dustgame/commit/76508e9)를 테스트판에 반영했다. 첫 브라우저 검사에서는 부유하는 별이 멈추기를 기다리다 시간 초과가 나서 현재 화면 좌표를 터치했다. 이어 DEV 장면 선택을 하단 메뉴가 가리는 문제를 확인했다.
- [DEV 전용 배치 수정 29198be](https://github.com/crazyjamy/dustgame/commit/29198be) 후 전체 테스트 1,146개 통과, 실패·건너뜀 0개, 웹 빌드와 장면 선택 회귀 검사 통과. 공개 71의 상점 작업을 병합한 [최종 테스트판 d1a2f3f](https://github.com/crazyjamy/dustgame/commit/d1a2f3f)도 동일한 트리이며 전체 검사와 빌드를 다시 통과했다. 두 커밋 모두 GitHub의 Vercel 상태가 success였다.
- 테스트 주소에서 게임 번들과 교감·DEV 스타일 두 파일이 로컬 빌드와 바이트 단위로 일치했다. 일반 모드는 새 세션에서 진입해 수령·재접속을 확인했다. 밀집 장면과 친구 기억은 DEV에서 확인했다. 공개 71에는 이 단계의 게임 변경이 들어가지 않았다.

<a id="star-device-live-source"></a>

## 2026-12-22 · iPhone 실측과 적용 검토 3-35단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/device335-request.md) · [디자인 위키](design/bond-history.md#star-device-live) · [실기기와 시뮬레이터 측정 원자료](../raw/2026-12-22-star-glow/device335-checks.txt)

- 기존 <code>0067849</code>와 개선 <code>c07fecd</code>의 웹 빌드를 비교했다. 검사 도구는 로컬 <code>5c72394</code>의 scripts/check-room-device.mjs와 scripts/room-device-probe.js에 있다. 전체 테스트 1,146건 통과, 실패·건너뜀 0건. 실측 후 상점 고정 탭 변경을 통합한 로컬 b516f2c에서도 1,146개 테스트와 빌드가 통과했다. 이 변경은 iPhone 비교에 포함하지 않았다.
- 각 장면은 테스트 전용 저장에서 두 번 클릭하고 약 6.8초간 프레임 간격을 기록한다. 기존판의 두 번째 클릭은 패널을 유지한다. 개선판은 초대 후 답례와 복귀를 재생한다. 임시 주소와 기기 식별 정보는 저장하지 않는다.
- 별도 시뮬레이터의 최초 50마리 개선판에서는 고정 시점에 초대를 찾지 못했고 재시도 중 804ms 간격도 나타났다. 초대 표시 여부를 기다리도록 검사기를 조정했다. 이후 50마리의 최장 간격은 일반 129·46ms, 배경 흐림 끔 118·23ms, 추가 발광 끔 36·50ms였다. 각 2회로 편차가 크며 실기기 수치와 합산하지 않았다.

<a id="star-density-live-source"></a>

## 2026-12-22 · 밀집도와 반복 교감 검사 3-34단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/density334-request.md) · [디자인 위키](design/bond-history.md#star-density-live) · [측정 원자료와 실행 기록](../raw/2026-12-22-star-glow/density334-checks.txt)

- 공개 기준 <code>09ca687</code>. 테스트 브랜치 <code>0067849</code>의 web 폴더를 따로 추출해 로컬 개선판 <code>799b2b6</code>과 비교했다. 게임 검사 스크립트 <code>c07fecd</code>의 scripts/check-room-density.mjs를 사용한다. npm test 1,146건 통과, 건너뜀 0건, 웹 빌드 성공.
- Mac의 헤드리스 Chrome에서 임시 저장으로 실행했다. 같은 밀집 보상 장면에서 별 수를 조절하고 반짝이는 한 개만 두었다. perf는 한 화면씩 순차 측정하며 matrix는 너비별로 병렬 실행해 기능만 검사한다. soak는 개선판 한 화면에서 연속 재생한다.
- 원자료의 left는 개선판에서 교감 진행 여부, 친구 대기 여부, 감정 재생 여부, 잔여 요소 수 순이다. 기존판은 마지막 두 항목만 확인한다. after는 매 회차 임시 요소에 발광 정의까지 포함한다. 페이지 전체 타이머나 메모리 사용량을 세지는 않았다.
- 최초 반복 검사에서 클릭만 보내자 4회차에 표정 하나가 관측됐다. trace로 재현한 결과 27.149초에 시작한 일반 생활 표정이 28.643초에 종료됐다. 이때 교감과 친구 대기는 이미 끝나 있었다. 실제 입력에서 자동 표정을 잠시 쉬게 하는 경로를 반영해 soak에서 포인터 누름과 뗌을 클릭 전에 보냈다. 게임 동작은 변경하지 않았다.
- 연결된 휴대폰이 없어 실측은 미완료다. 테스트판 및 공개판 미배포.

<a id="star-neighbor-live-source"></a>

## 2026-12-22 · 생활과 가까운 친구의 반응 3-33단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/neighbor333-request.md) · [디자인 위키](design/bond-history.md#star-neighbor-live) · [검사 기록](../raw/2026-12-22-star-glow/neighbor333-checks.txt)

- 공개 70 기준 <code>09ca687</code>, 테스트 브랜치 <code>0067849</code> 통합. 로컬 <code>codex/solar-329</code> 게임 커밋 <code>799b2b6</code>.
- 전체 테스트 1,146건 통과. 친구 없음, 같은 종류의 별, 거리 경계, 설치물, 공간 분리와 탐험 출발·보상 수령 후 복귀는 게임 상태를 이용한 자동 검사다. 50종 Lv.3~6의 양방향 시선과 몸짓 시작·종료를 확인했다.
- 로컬 Chrome 임시 저장에서 솔라의 두 번째 손길 뒤 루나 한 마리만 반응했다. 390px에서는 도중에 움브라로 전환했고 320px 동작 줄이기와 1280px에서는 종료까지 확인했다. 첫 320px 실행에서 장면을 줄이며 루나가 빠져 친구 검사 장면을 분리했다. 첫 만남 목록, 생활 일지 번호, 경험치, 골드와 반짝이 잔액은 전후 동일했다.
- 실기기 장시간 성능, 모든 조합의 육안 평가와 배포 환경은 미검증이다.

<a id="star-touch-live-source"></a>

## 2026-12-22 · 선택과 직접 교감 3-32단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/touch332-request.md) · [디자인 위키](design/bond-history.md#star-touch-live) · [검사 기록](../raw/2026-12-22-star-glow/touch332-checks.txt)

- 로컬 <code>codex/solar-329</code> 커밋 <code>75a5e95</code>, 테스트 브랜치 <code>fb2faff</code> 통합. 첫 실행에서 디자인 고정값, 모션과 모서리 검사 3건이 실패해 공통 토큰으로 교체했다. 320px의 축소된 장면에 남은 50개 반짝이가 겹쳐 테스트용 데이터를 정리했다.
- 로컬 Chrome 임시 저장으로 <code>node scripts/check-room-touch.mjs</code> 실행. 390px에서 솔라를 터치하고 재터치, 무응답, 다른 별 선택, 길게 누르기와 드래그 취소를 확인했다. 320px에서는 동작 줄이기와 Lv.1 안내 버튼, 1280px에서는 Lv.6 Enter 입력으로 답례했다. 세 화면 모두 교감 전후 잔액과 골드 안내 수량이 같았으며 복귀 후 골드와 반짝이를 각각 눌러 잔액 증가를 확인했다.
- 휴대폰 실기기, 장시간 성능, 모든 캐릭터별 직접 교감, 배포 환경은 미검증이다.

<a id="star-growth-live-source"></a>

## 2026-12-22 · 50종 성장 비교 3-31단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/growth331-request.md) · [디자인 위키](design/bond-history.md#star-growth-live) · [생성 스크립트](../scripts/build-room-comparison.mjs) · [검사 기록](../raw/2026-12-22-star-glow/growth331-checks.txt)

- 로컬 게임 <code>codex/solar-329</code>의 <code>eb568e5</code>. 기존 위키 nursery.js, profiles.js, profile-data.js의 조합을 web/room-star-growth.mjs에 옮겼다. 비교 페이지는 게임 경로 뒤에 <code>--growth</code>를 붙여 생성한다.
- 웹 빌드와 단위 검사, 로컬 Chrome 390px에서 50종 × 6단계 × 5감정의 시작 조건과 즉시 중단을 확인했다. 320·390·1280px 재생 및 정지 표정 검사는 대표 6종 Lv.5 대상이다. 위키에서 250가지 선택 조합의 여섯 단계 표시와 SVG 식별자를 검사했다.
- 휴대폰 실기기 성능, 모든 조합의 완주 및 육안 평가, 배포 환경은 미검증이다.

<a id="star-room-live-source"></a>

## 2026-12-22 · 여섯 별의 표정과 빛 3-30단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/room330-request.md) · [디자인 위키](design/bond-history.md#star-room-live) · [비교 화면 생성](../scripts/build-room-comparison.mjs) · [검사 기록](../raw/2026-12-22-star-glow/room330-checks.txt) · [로컬 게임 화면](../raw/2026-12-22-star-glow/room330-live.png)

- 공개 기준 <code>44b5d9c</code>, 테스트 브랜치 <code>d2603fe</code>까지 통합한 로컬 <code>codex/solar-329</code> 커밋 <code>e97af1be735b4901f6365f375c172a54e14d5739</code>. 기존 솔라 모듈을 web/room-expression.mjs로 확장했다. 위키 생성 스크립트에 게임 작업 폴더 경로를 넘기면 같은 코드와 원화로 독립 문서를 만든다.
- <code>npm test</code> 1,142개 통과, 실패·건너뜀 0개. <code>npm run build:web</code> 성공. 로컬 Chrome에서 <code>node scripts/check-solar-motion.mjs</code>로 320·390·1280px 구성마다 선택 상태와 감정을 직접 지정해 30가지 재생과 정지 자세를 검사했다. 320px에서는 SVG 폭을 34px로 지정하고 390px에서는 50마리 배치의 실제 표시 너비 28.56px를 확인했다. 임시 표정 제거, 셀레네의 원화 경로와 추가 선 제거, 기본 경로 복귀 및 저장된 골드·반짝이·개체별 경험치 일치를 검사했다.
- 별도의 390px 로컬 웹 빌드에서는 9마리 중 로제타를 먼저 선택한 상태로 솔라 곁에 배치했다. 직접 감정을 호출하지 않아도 친구 놀이로 기쁨이 재생되고 종료 후 임시 표정이 제거됐다. Vercel 일반·DEV 플레이, 휴대폰 실기기, 재접속과 보상 수령 전 과정은 미검증이다.

<a id="star-solar-live-source"></a>

## 2026-12-22 · 선택한 Lv.5 솔라의 다섯 감정 3-29단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/solar329-request.md) · [적용 범위](design/bond-history.md#star-solar-live) · [명령과 결과](../raw/2026-12-22-star-glow/solar329-checks.txt) · [자동 재생 화면](../raw/2026-12-22-star-glow/solar329-live.png)

- 게임 공개 기준 <code>44b5d9c</code>, 테스트 브랜치 기준 <code>9ed0a60</code>. 해당 테스트 버전에서 분리한 로컬 <code>codex/solar-329</code> 커밋 <code>2015546193fe6c3096f7d482bd5d8d4d8872620c</code>에서 web/solar-motion.mjs와 web/live-star-motion.mjs를 연결했다. 비교 화면은 같은 로컬 코드의 감정 계획, 얼굴 보간과 발광을 담은 독립 문서다.
- <code>npm test</code> 1,140개 통과, 실패·건너뜀 0개. <code>npm run build:web</code> 성공. tests/solar-motion.test.mjs에서 대상 범위, 시작과 끝, 빛의 순서를 검사했다.
- <code>node scripts/check-solar-motion.mjs</code>로 로컬 Chrome 390px 한국어와 1280px 영어 설정의 임시 장면에서 감정 다섯 개를 직접 호출했다. 얼굴 한 벌, 선택 해제, 정지 표정, 기존 경로와 정상 종료를 확인했다. 실행 전후 저장본의 골드·반짝이·개체별 경험치가 일치했다.
- 별도 로컬 빌드에서는 denseLife를 9마리로 줄이고 솔라와 로제타를 가까이 배치했다. 390px에서 별도 감정 호출 없이 친구 놀이로 기쁨이 재생되고 임시 얼굴이 사라지는 것을 확인했다. Vercel 일반·DEV 플레이, 실기기, 저장 재접속과 보상 수령 전 과정은 미검증이다. 원격 업로드와 배포는 진행하지 않았다.

<a id="star-integration-source"></a>

## 2026-12-22 · 별의 표정과 생활 모션 통합 설계 3-28단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/integration-request.md) · [설계와 검증 순서](design/bond-study-history.md#star-integration) · [프로필 대조 절차](../raw/2026-12-22-star-glow/integration-check.mjs) · [실행 결과](../raw/2026-12-22-star-glow/integration-checks.txt)

[공개 69](https://github.com/crazyjamy/dustgame/commit/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4)와 [테스트 브랜치](https://github.com/crazyjamy/dustgame/commit/9479c26c3b292e33300e53353a21bb7f86b44a4f)의 web 폴더를 각각 임시 경로에 추출했다. 위 대조 절차를 Node로 실행할 때 두 경로를 공개판, 테스트판 순으로 전달했다. 위키의 [50종 원본](../docs/design-examples/solar/profile-data.js)과 종류 ID별 이름, 기본색, 고유 행동, 기본 표정, 모션, 성격을 대조해 두 버전 모두 차이가 없었다. 감정 32개와 레벨별 원화 단계, 보관하지 않은 별의 생활 감정 자격도 확인했다. 디자인 제안값이나 배포 상태를 검증한 결과는 아니다.

| 공개 69 기준 연결 지점 | 유지할 동작 |
|---|---|
| [원화 생성](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/dust.mjs#L136-L169) · [레벨과 단계](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/dust-engine.mjs#L19-L20) | dustArt가 그리는 원화, 반사광, 실루엣을 보존한다. 시안의 전용 SVG를 덧붙이지 않는다. |
| [얼굴과 몸 동기화](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/live-star-motion.mjs#L6-L25) · [선물과 감정](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/gift-motion.mjs#L28-L46) | playLiveMotion의 애니메이션 시각을 sampleGiftFace와 빛에 공유한다. 종료와 취소는 같은 정리 경로에서 처리한다. |
| [입력과 우선순위](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/star-emotion-policy.mjs#L2-L43) · [자동 감정](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/dust.mjs#L3110-L3148) | motionGate의 중복 차단과 tickStarEmotion의 개체 순번, 귀환 우선과 입력 후 대기를 보존한다. |
| [선택창](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/dust.mjs#L1957-L1972) · [친구·설치물](https://github.com/crazyjamy/dustgame/blob/1f6dc73a1e0cb98afbaa9ceccbdef57005ff4bf4/web/dust-life.mjs#L79-L113) | focusRoomDust의 재선택 처리와 lifeScene의 pair를 사용한다. 후일담에 기록된 친구는 별도의 개체 일치 조건을 유지한다. |

<a id="public69"></a>

## 2026-12-22 · 공개 69 검증

[공개 69](release-history.md#public69) · 1.13.81-20776f43-public.69 · `game-da461eae1121930e.mjs`. `npm test` 공개 후보 1,121건, 테스트판 병합 결과 1,135건 통과, 각각 실패·건너뜀 0건. 공개 후보 `npm run build:web` 성공, `npm run test:design:browser` 통과.

실서버 실측은 새 Chrome 프로필에 Lv.20 공간 장면 저장을 넣어 했다. 실제 사용자 기록은 건드리지 않았다.
- [통합 10개 환경](../raw/2026-12-22-ux14-review/public69/live69-integration.jsonl) · 한영 × 320·375·390·430·1280. 페이지 높이는 테스트판 14-6과 같다(390 한국어 도감 2,011·상점 2,138px). 수첩 자동 열림 없음, 700px 이하 메뉴 아이콘만, 가로 넘침·화면 오류 없음, 새로고침 뒤 저장 유지. 신규 사용자 390 한영 오류 없음.
- [확장 구매 저장](../raw/2026-12-22-ux14-review/public69/live69-save-write.jsonl) · 한국어 390·영어 390·한국어 1280. 200,000 → 175,310, Lv.21, 새로고침 뒤 유지.
- [재방문](../raw/2026-12-22-ux14-review/public69/live69-return.jsonl) · 하루 뒤 복귀 때 토스트를 확인했고, 수첩에서 받은 반짝이가 6 → 12로 늘었다. 같은 알림은 30초 뒤 다시 뜨지 않았다.
- [보상 점](../raw/2026-12-22-ux14-review/public69/live69-reward-dot.json) · 받기 전에는 점이 있었고, 받은 뒤와 새로고침 뒤에는 없었다.
- 캡처: [홈 390](../raw/2026-12-22-ux14-review/public69/live69-ko-390-room.jpg) · [도감 390](../raw/2026-12-22-ux14-review/public69/live69-ko-390-collection.jpg) · [상점 390](../raw/2026-12-22-ux14-review/public69/live69-ko-390-shop.jpg) · [영어 상점 320](../raw/2026-12-22-ux14-review/public69/live69-en-320-shop.jpg) · [PC 상점](../raw/2026-12-22-ux14-review/public69/live69-ko-1280-shop.jpg)
- 실기기는 미확인이다.

<a id="public68"></a>

## 2026-12-22 · 공개 68 검증

[공개 68](release-history.md#public68) · 1.13.81-92a2cdb4-public.68 · `game-444b58fe5df73204.mjs`. `npm test` 공개 후보 1,113건, 테스트판 병합 결과 1,135건 통과, 각각 실패·건너뜀 0건. 공개 후보 `npm run build:web` 성공.

[공개 웹 실측](../raw/2026-12-22-qa/live68.json) · Chrome 새 프로필에 Lv.20 공간 장면 저장을 넣고 일반 진입 → 생활 수첩 닫기 → 상단 골드와 설정 안내 확인 → 상점 비교. 마우스는 한국어 320·390·1280과 영어 390·1280, 터치 에뮬레이션은 한국어 390과 영어 320이다. after와 hover 배열은 골드, 안내 숨김, 문서 폭 정상, 골드 폭 정상 순서다. 실기기는 미확인이다.

<a id="balance1221-extra"></a>

## 2026-12-22 · 부탁 보상과 원정 출발 화면

[기획 제안 목록](open-questions.md#proposals)의 12월 21일 밸런스 보고서 수정분이다. 원본은 공유 폴더의 `2026-12-21/balance/run-103203/report.md` 추가 실행 4~6에 있다.

- **최고 레벨 이후 잔액** · `followup-1510`에서 매일 별 20마리 이상을 옮겨 부탁 보상을 받는 조건으로 계산하면 180일간 반짝이가 약 2.1만~2.6만 개 더 쌓인다. 실제 이용자 평균으로 해석할 수 없는 모의 계산이다.
- **반복 탐험** · 선물 화면에서는 감람석을 안내하지만 랜덤·먼 하늘 출발 화면에는 재료 안내가 없었다. `followup-1545`와 `followup-1720`은 공개 64와 테스트판 `f64914f`에서 서울·먼 하늘 원정을 각각 320·390px 한영으로 대조했다. 두 판 모두 선택된 별로 바로 출발하고 서울 원정에는 소요 시간이 표시되지 않았다. 각 판 8회에서 동작 차이는 없었다.

<a id="shop-tabs-clear-source"></a>

## 2026-12-22 · 작은 상점 분류 탭 배경

[요청](../raw/2026-12-22-shop-horizon/tabs.md) · [화면 비교](design/screens-history.md#shop-tabs-clear) · [테스트판 변경](https://github.com/crazyjamy/dustgame/commit/8e5ebf7b69e4d20ee48b0ed39369905a91b10933) · [검사 기록](../raw/2026-12-22-shop-horizon/tabs-checks.txt)

npm test 첫 실행은 확장 카드 이벤트 코드 형태 검사 1건이 실패했다. 변경된 호출 순서와 상단 고정 동작을 검사해 최종 1,138건 통과, 실패·건너뜀 각 0건. npm run test:design:browser 한영 10개 환경 통과. Vercel success와 배포 파일 일치를 확인했다. 일반 진입 → 상점 → 아래로 스크롤 → 방향키·End·Home → 맨 위 복귀를 Chrome 320·390·480·481·581·768·1280px 한영에서 확인했다. 네이티브 앱과 기기 투명도 설정은 미검증이다.

<a id="shop-horizon-source"></a>

## 2026-12-22 · 상점 디자인 점검과 공방 입구

[요청](../raw/2026-12-22-shop-horizon/request.md) · [화면 기준](design/screens-history.md#shop-horizon) · [테스트판 f91a89ae55c95d00d8a0627f040b8b585b3b37dc](https://github.com/crazyjamy/dustgame/commit/f91a89ae55c95d00d8a0627f040b8b585b3b37dc) · [측정값](../raw/2026-12-22-shop-horizon/checks.txt)

- npm test 초회 미정의 색상 토큰 1건 실패 후 공통 중립 버튼 토큰을 적용했다. 최종 1,138건 통과, 실패·건너뜀 각 0건. npm run test:design:browser 5개 폭 한영 통과. GitHub의 Vercel success 확인 후 배포 JS와 CSS 2개를 로컬 빌드와 대조했다.
- 일반 테스트판 진입 → 상점 → 세 탭 이동을 Chrome 320·390·480·481·581·768·1280px 한영으로 확인했다. 방향키·End·Home 전환과 가로 넘침, 8px 버튼 간격을 확인했다. 320·390·581·1280px 한영에서 퀘스트·이야기·잠긴 공방 버튼을 눌러 서로 다른 창이 열리는지 확인했다.
- 390px 한국어 DEV 공방에서 연습 골드로 네 배경을 차례로 적용한 뒤 기본 배경으로 복귀했다. 각 단계의 배너와 소장 수를 확인했다. 실제 계정 구매, 네이티브 앱과 공개판은 검증 대상에서 제외했다.

<a id="sky-live-source"></a>

## 2026-12-22 · 우주 배경 6단계

[요청](../raw/2026-12-22-horizon/preview.md) · [적용 화면과 플레이 경로](design/color-history.md#sky-live) · [검사 결과](../raw/2026-12-22-horizon/preview-checks.txt) · [회귀 검사](https://github.com/crazyjamy/dustgame/blob/9ed0a601972ecdf88a4ecb7b77b2b2799c61868a/tests/level-horizon.test.mjs)

- codex/vercel-preview의 9082f1c 위에 9ed0a601972ecdf88a4ecb7b77b2b2799c61868a를 반영했다. GitHub Vercel success와 일반 테스트 주소를 대조했다. npm run build:web의 game-79cb6ee01dccb3be.mjs와 galaxy-looks.css가 배포 파일과 바이트 단위로 일치했다.
- npm test 초기 실행에서 모듈 URL 버전과 CSS 캐시 키 위치 검사 2건, 다음 실행에서 CSS 캐시 키 접미사 검사 1건이 실패했다. 기존 버전 형식을 복원한 뒤 최종 1,137건 통과, 실패 0건, 건너뜀 0건. npm run test:design:browser는 320·375·390·430·1280px 한영 10개 환경에서 통과했다.
- 로컬 동시 접속에서 정적 파일 로딩 지연이 있었고 움직이는 별과 DEV 장면 선택 조작에 자동 검사 시간 초과가 있었다. 로컬 빌드 파일을 직접 제공하고 별의 현재 좌표를 눌러 확인했다. 배포판은 일반 테스트 주소에서 실제 진입 버튼부터 별 선택·탭 이동·새로고침, DEV 공방과 공간 전환, 50마리와 레벨 구간, 일반 기록 복귀를 별도로 확인했다. 테스트용 브라우저 프로필만 사용했다.

<a id="sky-studio-source"></a>

## 2026-12-22 · 우주 배경 5단계

[요청](../raw/2026-12-22-horizon/studio.md) · [설계](design/color-history.md#sky-studio) · [공개 69 공방 목록과 장식](https://github.com/crazyjamy/dustgame/blob/1f6dc73/web/galaxy-looks.mjs) · [공방 스타일](https://github.com/crazyjamy/dustgame/blob/1f6dc73/web/galaxy-looks.css) · [조합 코드](../docs/design-examples/solar/sky-studio.js) · [검사 코드](../scripts/verify-sky-studio.mjs) · [결과](../raw/2026-12-22-horizon/studio-checks.txt)

- 공개 69에서 공방의 상품 목록과 정지 장식, 별빛 SVG를 가져왔다. 테스트판 b10d012와 대조한 공방 장식 함수와 정지 스타일은 일치한다. [공개 68의 정지 장면](#sky-room-source)과 [4단계 레벨별 빛](#sky-tiers-source)을 사용했다.
- Chrome 320·390·768·1200px에서 각 36조합의 배경 선택과 레벨 빛 연결을 검사했다. 레벨 빛 3단계, 기본 배경, 추가 장식 7종, 마릿수와 화면 구성, 초기화는 별도로 확인했다. 공통 코드를 나눈 뒤 4단계도 네 폭에서 재검사했다. 구매·저장·동작 중 가림과 게임 배포는 검사 범위에 포함하지 않았다.

<a id="sky-tiers-source"></a>

## 2026-12-22 · 우주 배경 4단계

[요청](../raw/2026-12-22-horizon/tiers.md) · [설계](design/color-history.md#sky-tiers) · [공개 68의 구간과 색](https://github.com/crazyjamy/dustgame/blob/43ba8a4/web/rooms.mjs) · [왼쪽 빛](https://github.com/crazyjamy/dustgame/blob/43ba8a4/web/dust-growth.css#L273-L279) · [시안 코드](../docs/design-examples/solar/sky-tiers.js) · [검사](../scripts/verify-sky-tiers.mjs) · [결과](../raw/2026-12-22-horizon/tiers-checks.txt)

- 원본 테마 이름과 강조색 10쌍을 대조했다. Chrome 320·390·768·1200px에서 이전 구간 연결, 테마 전환, 왼쪽 빛 표시, 네 가지 마릿수와 화면 구성, 가로 넘침을 검사했다. 질감 함수를 공유하는 3단계도 네 폭에서 다시 검사했다.
- [3단계 측정 방식](#sky-depth-source)으로 각 구간의 캔버스만 비교했다. 화면에 따로 겹치는 기존 왼쪽 빛과 캐릭터·메뉴는 측정에서 제외했다. 실제 레벨업과 배포판 플레이는 검사하지 않았다.

<a id="sky-depth-source"></a>

## 2026-12-22 · 우주 배경 3단계

[요청](../raw/2026-12-22-horizon/depth.md) · [설계와 시안](design/color-history.md#sky-depth) · [2단계 캡처](#sky-room-source) · [배경 코드](../docs/design-examples/solar/sky-depth.js) · [검사 코드](../scripts/verify-sky-depth.mjs) · [검사 결과](../raw/2026-12-22-horizon/depth-checks.txt)

- Chrome에서 320·390·768·1200px의 이미지 로딩과 가로 넘침, 효과별 차이와 복원, 마릿수 4종과 화면 구성 4종을 확인했다. 2단계도 320·390·1200px에서 재검사했다.
- 780 × 1688 배경 캔버스 상단 962행의 RGB에 각각 0.2126·0.7152·0.0722 가중치를 적용해 픽셀 평균을 구했다. 캐릭터와 UI를 제외한 색상 값 비교이며 화면 장치의 실제 휘도와 게임 성능은 측정하지 않았다.

<a id="sky-room-source"></a>

## 2026-12-22 · 지평선과 별의 자리

[요청과 재현 방법](../raw/2026-12-22-horizon/room.md) · [공개 68](https://github.com/crazyjamy/dustgame/commit/43ba8a4) · [캡처 코드](../raw/2026-12-22-horizon/room-capture.mjs) · [시안](design/color-history.md#sky-room) · [검사 코드](../scripts/verify-sky-room.mjs)

- Chrome에서 320·390·1200px 폭으로 마릿수 4종, 화면 구성 3종, 원본 전환, 레벨 금빛, 하늘 5종과 높이 3종, 가로 넘침과 로딩 오류를 확인했다. [검사 기록](../raw/2026-12-22-horizon/room-checks.txt)
- 실제 게임의 화면은 로컬에서 390 × 844로 캡처했다. 위키의 다른 폭에서는 같은 장면을 축소한다. 배포판 플레이, 저장과 터치 동작은 검사 범위에서 제외했다.

<a id="sky-horizon-source"></a>

## 2026-12-22 · 우주 배경 1단계

[검토 요청](../raw/2026-12-22-horizon/request.md) · [빛 조정 요청](../raw/2026-12-22-horizon/light.md) · [디자인 제안](design/color-history.md#sky-horizon) · [비교 코드](../docs/design-examples/solar/horizon.js)

- 프로젝트 담당자가 공유한 이미지 5장은 첨부 순서대로 보관한다. 시안은 기존 여섯 별과 직접 그린 대기·행성으로 구성했다.
- 테스트판 1554e12의 [성장 구간과 이전 저장](https://github.com/crazyjamy/dustgame/blob/1554e12/web/rooms.mjs#L52-L70), [공방](https://github.com/crazyjamy/dustgame/blob/1554e12/web/galaxy-looks.mjs), [배치 좌표](https://github.com/crazyjamy/dustgame/blob/1554e12/web/room-layout.mjs), [배경](https://github.com/crazyjamy/dustgame/blob/1554e12/web/galaxy-theme.css#L1419-L1469)을 읽었다. 게임 플레이와 레벨별 실화면은 미검증이다.

<a id="star-habitat-source"></a>

## 2026-12-22 · 밀집도별 생활 모션 검증 3-27단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/habitat-request.md) · [위키 시안](design/bond-study-history.md#star-habitat) · [배치 좌표](../docs/design-examples/solar/habitat.js) · [동작 검사](../scripts/verify-star-habitat.mjs) · [측정 절차](../scripts/measure-star-habitat.mjs) · [원시 결과](../raw/2026-12-22-star-glow/habitat-checks.txt)

- 공개 68 커밋 <code>43ba8a4</code>의 <code>denseRewards</code> 장면에서 별을 9·24·50마리로 제한한 후, 동작 줄이기를 켜고 390×844에서 각 원화의 중심 좌표와 폭을 읽었다. 같은 외형이 반복되어도 화면 번호로 구분한다.
- Chrome에서 320px와 860px로 입력과 교감 순서, 동작 줄이기를 확인했다. 독립 페이지의 성능 측정은 한 번에 한 조건만 실행했다. 9마리는 두 방식 모두 전원 호흡하므로 한 조건만 측정했다. 24·50마리는 두 번째 측정에서 순서를 바꿨다.
- 메인 스레드 작업 비율은 Chrome의 TaskDuration 증가량을 Timestamp 증가량으로 나눴다. 별 모션은 초당 최대 약 30회 갱신한다. 별도로 측정한 브라우저 애니메이션 콜백 간격은 실제 화면 표시 프레임률과 다르다.

<a id="star-life-source"></a>

## 2026-12-22 · 생활 모션 통합 3-26단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/life-request.md) · [위키 시안](design/bond-study-history.md#star-life) · [통합 장면](../docs/design-examples/solar/life.js) · [검사 절차](../scripts/verify-star-life.mjs) · [검사 결과](../raw/2026-12-22-star-glow/life-checks.txt)

- 3-24의 기지개와 3-25의 친구 반응을 재사용한다. 모드 비교를 위해 행동 순서와 간격을 고정하고 교감 시작 시 화면에서 중심 사이 거리가 가장 짧은 친구를 고른다. 화면 밖에서는 재생을 멈춘다.
- 로컬 Chrome 320px와 860px에서 모드마다 가상 시계로 약 62.8초를 확인했다. 동시 행동 상한, 여섯 별의 직접 입력과 친구 선택, 재입력, 정지와 복귀, 동작 줄이기를 확인했다. 3-24와 3-25도 다시 검사했다. 실기기 성능, 9·24·50마리 장면의 부하는 측정하지 않았다.

<a id="star-neighbor-source"></a>

## 2026-12-22 · 주변 별의 공감 3-25단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/neighbor-request.md) · [위키 시안](design/bond-study-history.md#star-neighbor) · [거리와 반응](../docs/design-examples/solar/neighbor.js) · [검사 절차](../scripts/verify-star-neighbor.mjs) · [검사 결과](../raw/2026-12-22-star-glow/neighbor-checks.txt)

- 6.2초 동안 가운데 별의 3초 답례와 미소, 한 친구의 반응을 비교한다. 중심 간 가로 간격은 화면 폭의 26% 또는 39%로 두고 30% 이내만 반응한다. 실제 게임의 거리 판정은 미정이다.
- 로컬 Chrome 320px와 860px에서 각각 6종 × 상대 5종 × 거리 배치 3개를 확인했다. 세 별의 독립 비교 장면이며 실제 친구 판정, 다수 동시 구동 성능, 실기기 검증은 범위 밖이다.

<a id="star-rest-source"></a>

## 2026-12-22 · 자연 행동과 감정의 여운 3-24단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/rest-request.md) · [위키 시안](design/bond-study-history.md#star-rest) · [자연 행동](../docs/design-examples/solar/rest.js) · [직접 교감](../docs/design-examples/solar/focus.js) · [검사 절차](../scripts/verify-star-rest.mjs) · [검사 결과](../raw/2026-12-22-star-glow/rest-checks.txt)

- 3-3의 호흡과 고유 행동, 3-22의 답례를 연결했다. 시안의 휴식 시간은 2초에 호흡 주기의 65%와 무작위 0~3초를 더한다. 여운은 1.2초에 호흡 주기의 30%를 더한다.
- 로컬 Chrome에서 320px 터치와 860px 클릭, 각 폭에서 여섯 별과 세 배경을 조합해 고유 행동, 멈춤, 복귀, 미응답, 미소의 소멸을 검사했다. 공개 67의 고정 화면을 사용했으며 여러 별의 동시 구동 성능은 측정하지 않았다.

<a id="star-age-source"></a>

## 2026-12-22 · 자라면서 달라지는 답례 3-23단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/age-request.md) · [위키 시안](design/bond-study-history.md#star-age) · [비교와 어린 별의 반응](../docs/design-examples/solar/age.js) · [교감 흐름](../docs/design-examples/solar/focus.js) · [검사 코드](../scripts/verify-star-age.mjs) · [검사 결과](../raw/2026-12-22-star-glow/age-checks.txt)

- [성장 연결 시안](design/bond-study-history.md#star-continuity)에서 어린 별의 얼굴과 재질을 가져오고 [3-22의 답례](#star-reply-source)에 연결했다. Lv.1~4의 추가 몸짓은 단계별 각도 3·5·8·11도, 이동 2·3·5·7px 이내에서 제안했다. 화면에서 패널을 피하는 이동은 별도다. Lv.6의 두 번째 반응은 기존 1.25배 주기를 적용했다.
- 로컬 Chrome에서 <code>node scripts/verify-star-age.mjs</code>를 실행했다. 320px와 860px에서 각각 성장 비교 2,736개(6종 × 6단계 × 76시점), 은하계 5,058개(6종 × 3장면 × 단계별 45시점 5개와 56시점 1개)를 50ms 간격으로 확인했다. 경계 상자와 얼굴 경로를 표본 검사하고 단계 선택, 두 번째 손길, 복귀, 동작 줄이기도 확인했다.
- 공개 67의 고정 배경과 위키용 원화를 합성한 검토안이다. 임의 배치, 실기기 성능, 수령과 저장 결과는 검사 범위 밖이다.

<a id="star-reply-source"></a>

## 2026-12-22 · 여섯 별의 답례 3-22단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/reply-request.md) · [위키 시안](design/bond-study-history.md#star-reply) · [별별 동작](../docs/design-examples/solar/reply.js) · [직접 교감](../docs/design-examples/solar/focus.js) · [검사 코드](../scripts/verify-star-touch.mjs) · [검사 결과](../raw/2026-12-22-star-glow/reply-checks.txt)

- [3-21의 입력과 배경](#star-touch-source), [첫인사와 답인사](design/bond-study-history.md#star-encounter), [고유 모션](design/bond-study-history.md#star-shapes)을 바탕으로 두 번째 손길의 눈, 기울기, 도약과 착지, 윤곽을 다듬었다. 성격별 반응과 밀집도에 따른 조정 폭은 시안 제안값이다.
- 로컬 Chrome에서 <code>node scripts/verify-star-touch.mjs --reply</code>를 실행했다. 폭 320·860px × 3장면 × 6종 × 2안 × 89시점(0~2.2초, 25ms 간격)으로 총 6,408개 표본의 몸과 패널, 눈과 입의 윤곽 이탈, 보상과 중복 초상 표시를 검사했다. 같은 시점으로 전환되는지와 0.9초에 여섯 자세의 변환값이 구별되는지도 확인했다.
- 두 번째 입력 유무를 포함한 72개 경로, 실제 시간에 맞춘 브라우저 입력, 키보드, 동작 줄이기와 초기화도 확인했다. 고정 배경의 검사로 임의 배치, 실기기 성능, 사용자 감정 인지율은 다루지 않는다.

<a id="star-touch-source"></a>

## 2026-12-22 · 두 번의 손길 3-21단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/touch-request.md) · [직접 교감](design/bond-study-history.md#star-touch) · [화면 구성](../docs/design-examples/solar/focus.js) · [직접 입력 검사](../scripts/verify-star-touch.mjs) · [자동 재생 검사](../scripts/verify-star-focus.mjs) · [결과 원문](../raw/2026-12-22-star-glow/touch-checks.txt)

- [공개 67의 로컬 장면](#star-room-source)에서 골드와 반짝이를 숨긴 배경을 다시 캡처했다. 기존 배경에서 보상 영역을 분리해 선택한 별 아래에 배치했다. 초대 2.6초와 동작 줄이기 답례 850ms는 [교감 모션 가이드](design/bond.md)를 참고했다. 나머지 시간은 비교용 제안값이다.
- Chrome 폭 320·860px에서 각각 6종 × 3장면 × 두 번째 입력 유무를 가상 시계로 검사했다. 총 72개 경로에서 초상 중복, 초대 시 터치 영역과 패널의 겹침, 보상 숨김과 복귀를 확인했다. 실시간 터치 에뮬레이션·마우스, 키보드 및 동작 줄이기 전환도 검사했다.
- 자동 재생은 같은 두 폭에서 총 8,712개 표본을 다시 확인했다. 교감 중 보상 레이어의 불투명도와 시작·종료 표시를 포함했다. 실제 게임의 수령 처리, 기기별 터치 판정, 성능은 검증 범위 밖이다.

<a id="star-focus-source"></a>

## 2026-12-22 · 한 별에 집중하기 3-20단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/focus-request.md) · [위키 시안](design/bond-study-history.md#star-focus) · [교감 화면](../docs/design-examples/solar/focus.js) · [검사 코드](../scripts/verify-star-focus.mjs) · [검사 원문](../raw/2026-12-22-star-glow/focus-checks.txt)

- [공개 67 배경](#star-lift-source)과 [성격별 이동](#star-tempo-source)을 재사용했다. 선택한 별과 패널의 이름을 바꿔 비교한다. 나머지 패널 정보와 주변 게임 화면은 솔라를 선택한 정지 화면 기준이다. 초상과 배경 흐림은 독립적으로 비교할 수 있다. 흐림 강도와 크기 조정은 검토용 수치다.
- 로컬 Chrome에서 <code>node scripts/verify-star-focus.mjs</code>를 실행했다. 두 화면 폭(320·860px) × 3장면 × 6종 × 초상 2상태 × 121시점(0~6초, 50ms 간격)으로 총 8,712개 표본을 확인했다. 패널과 몸, 9마리 장면의 머리 위 골드와 얼굴 경계 상자가 겹친 표본은 없었다.
- 초상 수, 기본 위치와 복귀 시의 패널·배경 상태, 단계 선택, 흐림 전환 중 시간 유지, 재생·정지와 동작 줄이기도 확인했다. 모바일 실기기 성능이나 플레이어 인지율을 측정한 결과는 아니다.

<a id="star-tempo-source"></a>

## 2026-12-22 · 여섯 별의 떠오르기 3-19단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/tempo-request.md) · [위키 시안](design/bond-study-history.md#star-tempo) · [공통 이동과 성격별 연출](../docs/design-examples/solar/lift.js) · [검사 코드](../scripts/verify-star-lift.mjs) · [결과 원문](../raw/2026-12-22-star-glow/tempo-checks.txt)

- [공통 B안의 장면과 경로](#star-lift-source)에 [별별 인사](design/bond-study-history.md#star-encounter)의 몸짓을 응용했다. 시간과 움직임은 검토용 제안이며 게임 정책을 변경하지 않았다.
- 로컬 Chrome에서 <code>node scripts/verify-star-lift.mjs --tempo</code>로 확인했다. 기본 1,818개 표본은 3장면 × 6종 × 101지점이다. 감정 21,960개 표본은 3장면 × 6종 × 5감정 × 61시점 × 시작 간격 2종 × 열기·닫기다. 감정 시작과 동시에 또는 400ms 후에 이동하는 조건을 50ms 간격으로 확인했다.
- 패널과 몸·표정, 9마리의 머리 위 골드 아이콘과 표정의 겹침을 검사했다. 기본 표정에서는 이웃 얼굴 추정 영역도 대조했다. 공통·성격별 전환, 절반 속도, 도중 반전, 320px 초상, 동작 줄이기도 확인했다. 공개 67의 고정 배경 위에서 실시한 검사로 실제 터치와 기기 성능은 포함하지 않았다.

<a id="star-lift-source"></a>

## 2026-12-22 · 패널 위로 떠오르는 별 3-18단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/lift-request.md) · [위키 시안](design/bond-study-history.md#star-lift) · [이동과 패널](../docs/design-examples/solar/lift.js) · [검사 코드](../scripts/verify-star-lift.mjs) · [검사 결과](../raw/2026-12-22-star-glow/lift-checks.txt)

- [3-17의 공개 67 장면](#star-room-source)에서 선택한 솔라 전체를 숨겨 다시 캡처한 배경과 기존 패널을 합성했다. 여섯 별을 같은 자리에 놓았다. 이동량과 시간은 세 화면을 위한 제안값이다.
- 로컬 Chrome에서 <code>node scripts/verify-star-lift.mjs</code>를 실행했다. 기본 1,818개 표본(3장면 × 6종 × 101지점)에서 패널과 몸·표정, 가까운 별의 얼굴 추정 영역과 눈·입을 대조했다. 9마리에서는 가까운 골드 아이콘도 확인했다.
- 감정 10,980개 표본(3장면 × 6종 × 5감정 × 61시점 × 2조건)에서 패널과 몸·표정, 9마리의 머리 위 골드와 표정을 확인했다. 감정 시작과 동시에 열거나 400ms 뒤 열었다. 후자에서 움브라의 놀람 550ms 지점에 겹침이 있어 초반 수평 이동을 늘린 후 재검사했다.
- 왕복과 도중 반전, 320px에서 초상 노출과 동작 줄이기를 확인했다. 아이콘 경계와 얼굴 경계 상자의 표본 검사이며 전체 터치 영역, 임의 배치, 실기기 성능은 미검증이다.

<a id="star-room-source"></a>

## 2026-12-22 · 은하계와 교감 패널 3-17단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/room-request.md) · [위키 시안](design/bond-study-history.md#star-room) · [화면 구성](../docs/design-examples/solar/room.js) · [검사 코드](../scripts/verify-star-room.mjs) · [검사 결과](../raw/2026-12-22-star-glow/room-checks.txt)

- [공개 67 소스](https://github.com/crazyjamy/dustgame/tree/4959058/web)를 임시 폴더에서 로컬 실행했다. Chrome 390 × 844, 동작 줄이기, 테스트 데이터 denseRewards에서 별을 9·24·50마리로 조절했다. 9마리는 반짝이 드롭을 비우고 개별 골드를 남겼다.
- 솔라 그림, 패널 초상과 이름, 말풍선을 숨기고 패널 개폐 전후를 캡처했다. 장면의 위쪽 290px를 제외하고 선택 위치에 시안 SVG를 합성했다. 고정 배경의 등급과 문구는 솔라 기준이다. 다른 별의 실제 배치와 저장 상태를 재현한 화면은 아니다.
- 위키 루트에서 <code>node scripts/verify-star-room.mjs</code>를 실행한다. 각 장면·개폐 상태·안별 6종 × 5감정 × 61시점(0~3초, 50ms 간격)으로 총 21,960개 표본을 검사했다. 패널을 닫으면 보상, 열면 패널과 얼굴·몸의 겹침을 검사한다. 두 상태 모두 배치 버튼과 몸을 대조한다. 경계 상자 기준이며 후광, 실제 터치 판정, 실기기 성능은 포함하지 않는다.

<a id="star-compact-source"></a>

## 2026-12-22 · 작은 별의 표정 비교 3-16단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/compact-request.md) · [위키 시안](design/bond-study-history.md#star-compact) · [비교 화면](../docs/design-examples/solar/compact.js) · [표정과 시간](../docs/design-examples/solar/shape-motion.js) · [검사 코드](../scripts/verify-star-motion.mjs)

[검사 원문](../raw/2026-12-22-star-glow/compact-checks.txt) · 로컬 Chrome에서 폭 320px와 1280px로 검사했다. 독립 시안 21개가 통과했고 새 비교 화면의 총 7,320개 표본에서 얼굴 경로 이탈은 발견되지 않았다. 각 폭에서 6종 × 2안 × 5감정 × 61시점(0~3초, 50ms 간격)으로 얼굴 경로를 표본 검사한다. 34px와 102px의 표시 폭, 공통·개별 시점, 동작 줄이기도 확인한다. 경로 표본으로 선 가장자리의 모든 픽셀이나 실기기 가독성을 보장할 수는 없다.

<a id="star-audit-source"></a>

## 2026-12-22 · 모션 종합 검증 3-15단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/audit-request.md) · [결과와 적용 순서](design/bond-study-history.md#star-audit) · [자동 검사 결과](../raw/2026-12-22-star-glow/audit-checks.txt) · [밀집 측정 원문](../raw/2026-12-22-star-glow/audit-density.txt) · [크기 측정 출력](../raw/2026-12-22-star-glow/audit-sizes.txt)

고양이 개발자 제니가 로컬 위키의 3-14까지의 시안을 검토했다. 인접한 게임 저장소의 로컬 작업본은 86e5909였다. [공개 67의 소스 4959058](https://github.com/crazyjamy/dustgame/tree/4959058/web)을 임시 폴더에 추출하고 [측정 스크립트](../scripts/solar-sizes.mjs)의 입력과 출력만 임시 경로로 바꿔 실행했다. 4개 화면 × 6단계 × 4개 위치의 크기 측정 파일이 [기존 자료](../docs/design-examples/solar/sizes.js)와 바이트 단위로 일치했다. 실제 배포 서버에서 신규 모션을 실행한 것은 아니다.

위키 루트에서 인접한 dustgame의 Playwright와 로컬 Chrome을 사용한다. 밀집 측정은 다른 검사와 분리한다.

- [기능 검사](../scripts/verify-star-motion.mjs) · `node scripts/verify-star-motion.mjs`로 320px 터치 에뮬레이션과 1280px를 검사한다. 감정은 50ms, 성장 연결은 75ms, 인사는 200ms 간격으로 경로를 표본 검사한다. 성운은 최단 거리의 대표 순간과 양 방향을 검사한다.
- [비교표 생성](../scripts/capture-star-audit.mjs) · `node scripts/capture-star-audit.mjs`로 6종 × 기본 포함 6표정 × 2크기를 DPR 1에서 [캡처](../docs/design-examples/solar/motion-audit.png)한다.
- [밀집 재측정](../scripts/measure-star-density.mjs) · `node scripts/measure-star-density.mjs`로 화면에 보이는 3초 구간의 프레임 요청 간격과 Chrome TaskDuration 비율을 확인한다. 최초 생성, 실제 게임의 이동·설치물·보상, 물리 기기의 발열과 배터리 소모는 측정하지 않는다.

<a id="public67"></a>

## 2026-12-22 · 공개 67 실서버 검증

공유 QA 결과 `DG-QA-results/2026-12-22/design/run-1305`의 `pub67-cand/`(공개 후보 로컬)와 `pub67-live/`(실서버)에 원자료와 스크립트가 있다. 조건은 [QA-022 측정](#qa022-20261222)과 같다.

| 항목 | 공개 후보 로컬 | 공개 67 실서버 |
| --- | --- | --- |
| 전체 화면 | DEV 26장면 포함 420화면. 공개 66 트리 대비 새로 잡힌 값은 denseLife 표기 변경 3과 신규 denseRewards뿐(기존 설치물 가림과 같은 종류) | 일반 경로 96화면. 공개 66 실서버 대비 차이 0 |
| 변경 화면 108단계 | 문제 0 | 문제 0 |
| 감지기 누름(모바일/PC) | 682/0 · 1247/0 | 682/0 · 1247/0 |
| 수령·저장(ko390·en320·ko1280·en1920) | 골드 60→91, 반짝이 6→7, 새로고침 유지, 다음 별로 넘어감, 별 찾기 선택 후 은하계 선택 | 같음 |

[보관함 별 찾기 버튼](../raw/2026-12-22-design-qa022/pub67-en-320-storage.jpg) · [별 찾기 팝업](../raw/2026-12-22-design-qa022/pub67-ko-390-finder.jpg) · [수령 기록](../raw/2026-12-22-design-qa022/pub67-reward-save.jsonl) · [감지기 측정](../raw/2026-12-22-design-qa022/probe-after-pub67.jsonl)
<a id="ux14-20261222"></a>

## 2026-12-22 · 14단계 화면 정보량 검토

테스트판 cc64abe 배포를 Chrome 모바일 에뮬레이션 390×844 한국어로 열고, 테스트판 dev-scenes.mjs로 만든 저장 5종(new·shelterStart·zones·guest·skyEnd)을 새 프로필에 주입해 하단 탭 4개의 글자 수·높이·버튼 수를 측정했다. 원자료와 캡처: [측정](../raw/2026-12-22-ux14-review/measurements.md) · [재방문 진입](../raw/2026-12-22-ux14-review/return-journal-390.jpg) · [홈 안내 말풍선](../raw/2026-12-22-ux14-review/home-tooltip-after-journal-390.jpg) · [별 선택 창](../raw/2026-12-22-ux14-review/home-star-popup-390.jpg) · [별 상세](../raw/2026-12-22-ux14-review/star-detail-390.jpg) · [작은 상점](../raw/2026-12-22-ux14-review/shop-top-390.jpg) · [별 도감](../raw/2026-12-22-ux14-review/collection-top-390.jpg). PC·영어·실기기는 미확인이다.

14-0 추가 측정(같은 날): 한국어 320·375·390·430·1280과 영어 320·390·1280(설정 `tiny-dust-settings-v1`의 language를 en으로 주입)에서 같은 방식으로 측정했다. 재방문은 Playwright 시계를 고정한 새 프로필에서 진입 → 창 닫기 → 탭 닫기 → 30초·2분·1시간 뒤 새 탭으로 열어 확인했다. [한국어 기준값](../raw/2026-12-22-ux14-review/b0/baseline-ko.json) · [영어 기준값](../raw/2026-12-22-ux14-review/b0/baseline-en.json) · [재방문 확인 스크립트](../raw/2026-12-22-ux14-review/b0/return-journal-check.mjs) · 캡처: [PC 홈](../raw/2026-12-22-ux14-review/b0/ko-1280-room.jpg) · [PC 상점](../raw/2026-12-22-ux14-review/b0/ko-1280-shop.jpg) · [PC 도감](../raw/2026-12-22-ux14-review/b0/ko-1280-collection.jpg) · [영어 상점](../raw/2026-12-22-ux14-review/b0/en2-390-shop.jpg) · [영어 도감](../raw/2026-12-22-ux14-review/b0/en2-390-collection.jpg) · [설정](../raw/2026-12-22-ux14-review/b0/settings-390-full.jpg) · [별자리](../raw/2026-12-22-ux14-review/b0/album-tab1.jpg) · [추억 앨범](../raw/2026-12-22-ux14-review/b0/album-tab2.jpg). 실기기는 미확인이다.

<a id="star-encounter-source"></a>

## 2026-12-22 · 먼저 건네는 인사 3-14단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/encounter-request.md) · [위키 시안](design/bond-study-history.md#star-encounter) · [두 별의 인사](../docs/design-examples/solar/encounter.js) · [기존 얼굴과 몸짓](../docs/design-examples/solar/shape-motion.js) · [생활 모션 충돌 정책](design/bond-history.md#life-priority)

고양이 개발자 제니가 [별별 고유 행동](#star-profiles-source)과 [가까운 별의 빛](#star-nebula-source)을 연결했다. 8초 인사 순서, 이동 거리, 눈맞춤과 답인사 시점은 검토용 제안이다.

Chrome 320px 터치 에뮬레이션과 1280px에서 각각 30가지 순서를 0~8초까지 0.2초 간격으로 검사했다. 화면당 1,230개 시점에서 몸의 경계 상자가 겹치지 않고 눈과 입의 경로 표본이 윤곽 안에 있음을 확인했다. 별 교체와 단계 이동, 직접 교감 중 연속 입력 차단, 기본 자세 복귀, 동작 줄이기도 확인했다. 실기기 검사와 게임 통합 검사는 별도다.

<a id="star-nebula-source"></a>

## 2026-12-22 · 성운 속 두 별 3-13단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/nebula-request.md) · [위키 시안](design/bond-study-history.md#star-nebula) · [성운 반응](../docs/design-examples/solar/nebula.js) · [고유 재질](../docs/design-examples/solar/materials.js) · [호흡 주기](../docs/design-examples/solar/idle.js)

고양이 개발자 제니가 기존 여섯 별의 원화와 호흡, 재질을 연결했다. 성운별 선호와 강도, 거리, 반응 시점은 시안용 제안이다. Chrome 320px 터치 에뮬레이션과 1280px에서 좌우 배치 30가지 × 성운 6종 × 양 끝 광원 2방향을 비교했다. 가장 가까운 거리의 대표 순간에서 몸의 경계 상자와 눈·입 경로를 표본 검사했다. 실기기 성능과 실제 게임의 이동 충돌은 검사 범위에 포함되지 않는다.

<a id="star-profiles-source"></a>

## 2026-12-22 · 별 50종의 색과 표정 3-12단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/profiles-request.md) · [위키 비교](design/bond-study-history.md#star-profiles) · [게임 정보 추출](../scripts/star-profiles.mjs) · [50종 제안](../docs/design-examples/solar/profiles.js)

고양이 개발자 제니가 [게임 원본 86e5909](https://github.com/crazyjamy/dustgame/tree/86e5909/web)의 dust-data, dust-character, dust-life, gift-motion-art에서 이름·색·고유 행동·표정·성격·Lv.5 원화를 추출했다. [어린 별](#star-density-source)의 눈과 몸, [색상 통합안](#star-palette-source), [성장 비교](#star-continuity-source)를 재사용했다. Chrome 320px 터치 에뮬레이션과 1280px 화면에서 50종을 차례로 선택하고 원본 정보 표시, SVG 색 참조, 필터별 개수, 색 검색과 빈 결과 복귀, 기쁨 재생, 동작 줄이기를 확인했다.

<a id="qa022-20261222"></a>

## 2026-12-22 · QA-022 밀집 공간 공유 수령 버튼과 태양풍 감지기

공유 QA 결과 `DG-QA-results/2026-12-22/design/run-1305`에 원자료와 스크립트가 있다(`windchime/`, `qa022-local/`, `qa022-deploy/`). 측정 조건은 Chrome 터치 에뮬레이션, 시각 고정 2026-12-18T09:00Z, 테스트판 DEV ‘직접 수령 · 별 50마리’(denseRewards) 저장을 새 프로필에 주입, 한영 × 320·375·390·430·1280·1920이다. 감지기 박스 좌우 12px 확장 영역을 2px 간격으로 눌러 본 결과다.

| 항목 | 수정 전 (테스트 4728f80 배포) | 수정 후 (테스트 cc64abe 배포) |
| --- | --- | --- |
| 감지기 가운데를 누르면 | 모바일 8개 환경 골드 버튼 | 24개 환경 모두 감지기 |
| 감지기를 누르는 점 / 골드 버튼 점(ko·en 같음) | 320 331/452 · 375 300/468 · 390 287/475 · 430 262/476 · 1280 1179/204 | 모바일 682/0 · PC 1247/0(공유 버튼 없는 denseLife와 같음) |
| 공유 버튼이 다른 조작 대상·별을 가림 | 감지기 8건 | 0(변경 화면 108단계, 9마리 이하 밀집 장면 4종 × 12환경) |
| DEV 38장면 전체 측정 552화면 | — | 수정 전 배포 대비 새로 잡힌 값 0, 사라진 값 8(감지기 덮임), 열기 실패 0 |

수정 뒤 공유 버튼 자리는 화면 크기에 따라 다르다(예: 320·375 오른쪽 위 74%·22%, 430 50%·46%, 1280 62%·38%, 1920 원래 자리). 원자료 [수정 전](../raw/2026-12-22-design-qa022/probe-before-4728f80.jsonl) · [수정 후](../raw/2026-12-22-design-qa022/probe-after-cc64abe.jsonl) · [PC 1280 수정 후](../raw/2026-12-22-design-qa022/qa022-after-cc64abe-ko-1280.jpg)

<a id="star-continuity-source"></a>

## 2026-12-22 · 여섯 별의 성장 기록 3-11단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/continuity-request.md) · [위키 비교](design/bond-study-history.md#star-continuity) · [중간 단계 윤곽 추출](../scripts/star-continuity.mjs) · [성장 비교 구현](../docs/design-examples/solar/continuity.js)

고양이 개발자 제니가 [게임 원본 86e5909](https://github.com/crazyjamy/dustgame/tree/86e5909/web)의 starAppearance, starLevelScale, crescentFaceInset에서 Lv.3·4의 윤곽과 크기, 얼굴 이동량을 가져왔다. [어린 별 색상](#star-palette-source)과 [성체의 감정 반응](#star-reactions-source) 사이에서 눈과 입의 비율, 색, 반동을 조절한 값은 비교용 제안이다.

<a id="star-palette-source"></a>

## 2026-12-22 · 어린 별 색상 참고 비교

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/palette-request.md) · [위키 비교](design/bond-study-history.md#star-palette) · [여섯 종의 색 배치](../docs/design-examples/solar/palette.js)

고양이 개발자 제니가 대화에 첨부된 세 이미지의 색 번짐과 명암, 색 대비 방식을 참고했다. 색상값과 위치는 [기존 어린 별](#star-density-source)에 맞춰 새로 정한 제안이다. 이미지 파일은 시안에 포함하지 않았다.

[후속 요청](../raw/2026-12-22-star-glow/blend-request.md)에 따라 여섯 종에 두 가지 표현을 결합했다. 기쁨은 0.88~1.57초 동안 각 별의 기존 어린 표정 속도를 따른다. 보색의 위치와 농도, 노출 시간은 시안용 제안이다.

<a id="star-density-source"></a>

## 2026-12-22 · 은하계 밀집도와 어린 별 50종 3-10단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/density-request.md) · [어린 별 비교](design/bond-study-history.md#star-nursery) · [밀집 비교](design/bond-study-history.md#star-density) · [측정 원문](../raw/2026-12-22-star-glow/density-results.txt)

고양이 개발자 제니가 [게임 원본 86e5909](https://github.com/crazyjamy/dustgame/tree/86e5909/web)의 dust-data, dust-character, gift-motion-art에서 [어린 별의 이름과 원화](../scripts/young-stars.mjs)를 추출했다. 대화에서 받은 두 이미지의 웃는 눈과 긴 타원 눈을 참고했다. [눈과 몸의 조합](../docs/design-examples/solar/nursery.js)은 위키 제안이며 원화의 기본 표정은 비교용으로 다시 그렸다.

[기존 크기 측정](../scripts/solar-sizes.mjs)을 다시 실행해 네 화면의 저장값과 일치함을 확인했다. [밀집 시안](../docs/design-examples/solar/density.js)은 3-8의 성체 여섯 종을 사용한다. [측정 스크립트](../scripts/measure-star-density.mjs)로 독립 화면에서 별이 전부 보이게 한 뒤 애정 반응을 측정했다. 메인 스레드 작업 비율은 Chrome의 TaskDuration 증가량을 측정 경과 시간으로 나눈 값이다.

<a id="solar-radiance-source"></a>

## 2026-12-22 · 솔라 성장별 발광 비교 3-9단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/growth-request.md) · [성장 정책](dust-growth.md) · [위키 시안](design/bond-study-history.md#solar-radiance) · [어린 솔라](../docs/design-examples/solar/growth.js) · [성장별 발광](../docs/design-examples/solar/radiance.js) · [성체의 감정 반응](../docs/design-examples/solar/reactions.js)

고양이 개발자 제니가 기존 성장 원화와 3-8의 솔라를 연결했다. Chrome 데스크톱과 320px 터치 에뮬레이션에서 다섯 감정의 재생, 대표 순간, 표시 전환, 초기화와 동작 줄이기를 확인했다. 50ms 간격으로 눈과 입의 경계가 몸 안에 있는지 검사했다. 실제 기기 성능과 게임 적용 수치는 확정하지 않았다.

<a id="star-reactions-source"></a>

## 2026-12-22 · 셀레네 윤곽과 감정별 발광 통합 3-8단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/reactions-request.md) · [위키 시안](design/bond-study-history.md#star-reactions) · [감정별 발광](../docs/design-examples/solar/reactions.js) · [재질 표현](../docs/design-examples/solar/materials.js)

[고유 동작](#star-rhythm-source)의 별별 시각과 박동을 [고유 재질](#star-material-source)과 [눈 표정](#star-eyes-source)에 연결했다. 여섯 별과 다섯 감정의 조합에서 50ms 간격으로 눈·입·눈썹·볼의 위치를 확인했다.

로컬 Chrome 390×844, 기기 배율 2에서 독립 시안의 감정 5종을 각각 3초씩 한 번 재생했다. 화면 갱신 콜백 간격의 95백분위는 모두 약 17ms였으며 기쁨에서만 25ms 초과가 한 번 있었다. [같은 측정 방식](#solar-depth-source)으로 본 메인 스레드 작업 시간 비율은 14~21%였다. 실제 기기와 장시간 재생, 50마리 동시 적용은 미확인이다.

<a id="star-eyes-source"></a>

## 2026-12-22 · 눈 표정 12종 비교 3-7-5단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/eyes-request.md) · [위키 시안](design/bond-study-history.md#star-eyes) · [표정 전환 코드](../docs/design-examples/solar/eyes.js)

[고유 재질](#star-material-source)과 [별마다 다른 반응 속도](#star-rhythm-source)를 사용했다. 제공된 참고 이미지에서 둥근 선 끝, 기호 모양 눈과 비대칭 눈썹을 참고했다. 원본 이미지는 게시하지 않았다. 로컬 Chrome에서 여섯 별과 표정 12종의 조합을 확인했다. 데스크톱 크기에서는 30ms 간격으로 눈 경계가 몸 안에 있는지 검사했고 320px 화면에서는 터치 전환과 화면 너비를 확인했다. 실제 기기에서 감정을 구별하는 사용자 평가는 진행하지 않았다.

<a id="star-material-source"></a>

## 2026-12-22 · 여섯 별의 고유 재질 비교 3-7-4단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/materials-request.md) · [위키 시안](design/bond-study-history.md#star-materials) · [재질 표현](../docs/design-examples/solar/materials.js) · [공통 조작](../docs/design-examples/solar/depth.js)

[기존 발광](#star-light-source)과 [솔라의 원근감](#solar-depth-source)을 바탕으로 재질마다 반사광과 음영을 달리했다. 재질은 연출 제안이며 실제 광학 계산은 하지 않는다.

[3-7-3과 같은 측정 방식](#solar-depth-source)으로 로컬 Chrome 390×844, 기기 배율 2에서 독립 화면을 5초씩 두 번 관찰했다. 3-7-4 자동 회전과 3-7-2 대기 모션 모두 화면 갱신 콜백 간격의 95백분위는 약 17ms이고 25ms 초과는 없었다. 메인 스레드 작업 시간 비율은 3-7-4에서 11%와 11%, 3-7-2에서 12%와 15%였다. 두 화면의 동작이 달라 재질만의 비용은 분리하지 못했다. 실기기와 밀집 공간의 성능은 미확인이다.

<a id="solar-depth-source"></a>

## 2026-12-22 · 솔라 원근감과 그림자 비교 3-7-3단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/depth-request.md) · [위키 시안](design/bond-study-history.md#solar-depth) · [곡면 투영과 그림자](../docs/design-examples/solar/depth.js) · [공통 발광 표현](../docs/design-examples/solar/star-light.js)

로컬 Chrome의 격리된 브라우저에서 390×844 CSS 픽셀, 기기 배율 2로 측정했다. 게임은 [공개 66 소스](https://github.com/crazyjamy/dustgame/commit/86e5909685d071acaf941538a554fb4c8ed6d4bf)를 사용했다. 은하계 Lv.100 한 공간에 Lv.5 별을 배치한 임시 기록으로 대기 상태를 관찰했다. 위키는 독립 비교 화면에서 3-7-2의 대기 모션과 3-7-3의 자동 회전을 각각 재생했다.

| 화면 | 측정 시간 | 화면 갱신 콜백 간격 95백분위 | 25ms 초과 | 메인 스레드 작업 시간 비율 |
|---|---|---|---|---|
| 게임 9 / 24 / 50마리 | 각 5초 1회 | 모두 약 17ms | 모두 0회 | 각각 20% / 17% / 21% |
| 3-7-2 여섯 별 | 5초씩 2회 | 약 17ms | 모두 0회 | 12% / 12% |
| 3-7-3 솔라 네 칸 | 5초씩 2회 | 약 17ms | 모두 0회 | 10% / 10% |

위키 두 화면은 최종 조정 후 3-7-3, 3-7-2, 3-7-2, 3-7-3 순으로 측정했다. 조정 전 예비 측정에서는 3-7-2에서 25ms 초과가 1회 있었다. 간격은 브라우저의 `requestAnimationFrame` 호출 시각에서 구하고 시간 비율은 Chrome의 `TaskDuration` 증가량을 경과 시간으로 나눠 반올림했다. 이 비율은 기기 전체 CPU 사용률을 뜻하지 않는다.

화면마다 별 수와 동작이 다르다. 입체 효과 한 개의 추가 비용, 50마리에 새 효과를 동시에 적용한 상황, 실제 표시 프레임, 보상 수령 중 지연, 실기기 발열과 배터리는 미확인이다.

<a id="star-light-source"></a>

## 2026-12-22 · 여섯 별의 빛과 표정 3-7-2단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/character-request.md) · [위키 시안](design/bond-study-history.md#star-light) · [발광과 얼굴 비교 코드](../docs/design-examples/solar/star-light.js)

[외형별 원화](#shape-motion-source)와 [고유 얼굴](#individual-faces-source), [대기 모션](#star-idle-source)을 사용했다. 대화의 참고 이미지 3장에서 눈의 두께와 명도 대비, 입 없이 표현하는 방식을 참고했다. 원본 이미지는 게시하지 않았다. 색 배합과 입을 생략할 대상은 검토용 제안이다.

<a id="solar-opal-source"></a>

## 2026-12-22 · 솔라 색감과 눈 모양 비교 3-7-1단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/opal-request.md) · [위키 시안](design/bond-study-history.md#solar-glow) · [색상과 호흡 표현](../docs/design-examples/solar/glow.js)

대화에서 제공한 참고 이미지 5장의 밝은 중심, 부드러운 색 전환, 둥근 눈과 가장자리 반사광을 참고했다. 참고 이미지 원본은 게시하지 않았다. 색 배합과 0.18초의 시차는 위키 비교용 제안이다. [기존 비교](#solar-glow-source)의 금빛은 남기고 시간대 구분은 제거했다.

<a id="solar-glow-source"></a>

## 2026-12-22 · 솔라 자체 발광 비교 3-7단계

[프로젝트 담당자 요청](../raw/2026-12-22-star-glow/request.md) · [위키 시안](design/bond-study-history.md#solar-glow) · [발광 비교 코드](../docs/design-examples/solar/glow.js)

[고유 얼굴](#individual-faces-source)과 [대기 모션](#star-idle-source)의 솔라 호흡 곡선, [Lv.5 화면별 크기](../docs/design-examples/solar/sizes.js)를 사용한다. 눈 깜빡임과 두리번거림은 비교에서 제외했다. 40%는 제안 강도이며 실제 광량이나 게임 설정값이 아니다.

<a id="star-idle-source"></a>

## 2026-12-21 · 여섯 별의 대기 모션 비교 3-3단계

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/idle-request.md) · [위키 시안](design/bond-study-history.md#star-idle) · [행동 시간표와 재생 코드](../docs/design-examples/solar/idle.js)

[3-1단계 고유 얼굴](#individual-faces-source)과 [3-2단계 성격별 몸짓](#star-rhythm-source)을 바탕으로 만든 검토안이다. 호흡 주기와 행동 시점은 시안에서 비교하기 위해 정한 값이다. 데스크톱과 모바일 크기의 브라우저에서 40ms 간격으로 눈과 입의 위치를 확인했다. 실기기 성능과 캐릭터 구별 여부는 미확인이다.

<a id="star-rhythm-source"></a>

## 2026-12-21 · 캐릭터별 모션 비교 3-2단계

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/rhythm-request.md) · [비교 화면](design/bond-study-history.md#star-shapes) · [별별 시간과 몸짓](../docs/design-examples/solar/shape-motion.js) · [재생과 비교](../docs/design-examples/solar/compare.js)

게임의 `web/dust-character.mjs`와 `web/dust-life.mjs`에서 성격과 교감 동작을 참고했다. 대기 시간과 속도는 위키 비교용 제안이다. [3-1단계](#individual-faces-source)의 공통 모션을 유지했다.

<a id="individual-faces-source"></a>

## 2026-12-21 · 캐릭터별 얼굴 비교 3-1단계

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/individual-request.md) · [비교 화면](design/bond-study-history.md#star-shapes) · [표정별 차이](design/art-icons-history.md#individual-faces)

[3단계 위키 시안](#shape-motion-source)의 몸짓과 시간을 공통으로 사용하고 [별마다 다른 눈과 입](../docs/design-examples/solar/shape-motion.js)을 선택할 수 있게 했다. 6종 × 기본 표정과 감정 5종을 비교한다. 새 비율은 위키 검토용이다. 얼굴만 보고 캐릭터를 구별하는 사용자 평가는 진행하지 않았다.

<a id="shape-motion-source"></a>

## 2026-12-21 · 대표 별 외형별 비교 3단계

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/shape-request.md) · [위키 비교](design/bond-study-history.md#star-shapes) · [독립 화면](../docs/design-examples/solar/shapes.html)

- 공개 64의 [별 데이터](https://github.com/crazyjamy/dustgame/blob/52bd0bb5716efac051ffbdebf10d977d696ddfa3/web/dust-data.mjs)와 [원화 렌더러](https://github.com/crazyjamy/dustgame/blob/52bd0bb5716efac051ffbdebf10d977d696ddfa3/web/gift-motion-art.mjs)에서 [다섯 별의 Lv.5 원화를 추출](../scripts/star-shapes.mjs)했다. 형태, 바탕색, 기본 표정이 다른 다섯 별은 비교를 위해 선정했다. [외형별 변형 코드](../docs/design-examples/solar/shape-motion.js)는 검토용이다.
- 로컬 Chrome에서 6종 × 5감정을 0~3초 동안 50ms 간격으로 확인했다. 눈·입·표시 중인 눈썹과 볼의 경계 상자 모서리가 몸통 안에 들어오는지 SVG 좌표를 대조했다. 해왕성의 오른쪽 볼이 안쪽 곡선을 벗어나 크기와 위치를 보정했다. 모바일은 터치 에뮬레이션으로 확인했다. 실제 기기와 나머지 별은 미검증이다.

<a id="solar-sizes-source"></a>

## 2026-12-21 · 솔라 실제 표시 크기 비교

[2단계 요청](../raw/2026-12-21-star-expression/size-request.md) · [위키 비교](design/bond-study-history.md#solar-sizes) · [독립 화면](../docs/design-examples/solar/size.html) · [측정 코드](../scripts/solar-sizes.mjs) · [96개 조건의 측정값](../docs/design-examples/solar/sizes.js)

- [공개 64 웹 원본](https://github.com/crazyjamy/dustgame/tree/52bd0bb5716efac051ffbdebf10d977d696ddfa3/web)을 로컬 Chrome에서 실행했다. 한국어, 기본 설정, 동작 줄이기, 은하계 Lv.30, 솔라 한 마리의 격리된 테스트 기록을 사용했다. 측정 화면은 320×568, 390×844, 430×932, 1280×800이다.
- 각 Lv.1~6 기록으로 ‘은하계로 가기’ → 솔라 선택 → 교감 패널 → 별 상세 → 닫기 → 모은 기록 → 별 도감 순서로 이동했다. SVG와 몸통 첫 경로의 표시 폭과 높이를 CSS px로 측정했다. 위키 루트에서 옆 폴더에 같은 게임 버전을 두고 `node scripts/solar-sizes.mjs`로 다시 측정할 수 있다.
- [비교 코드](../docs/design-examples/solar/size-preview.js)는 [1단계 모션](#solar-growth-source)에 측정 크기를 적용한다. 로컬 Chrome에서 위키 기본 자세와 측정값 차이는 최대 0.015 CSS px였다. 모바일은 화면 크기와 터치를 에뮬레이션했다. 실제 기기 및 사용자 대상 감정 식별 검사는 미실시다.

<a id="qa002-1221"></a>

## 2026-12-21 · QA-002 재화와 보상 10개 항목 점검

[공개 64](https://github.com/crazyjamy/dustgame/commit/52bd0bb) 격리본에서 게임 함수로 저장을 만들고 시계를 조작해 경계값, 차감·지급량, 다른 재화 유지, 한국 날짜 초기화, 저장 복원 후 중복 수령 거절을 검사했다. 실서버는 격리 Chrome 프로필에 모의 저장을 넣어 390×844 한영으로 확인했고 사용자 저장에는 접근하지 않았다. 기준은 각 문서의 현재 기준과 확정 절이며 초안·옛 가격표·보류안은 제외했다. 원자료와 스크립트는 공유 QA 폴더 `2026-12-21/design/qa002`에 있다.

| 범위 | 로직 검사 | 실서버 | 결과 |
| --- | ---: | --- | --- |
| [설치물 강화·장식·선물·공방 (4·8·10)](../raw/2026-12-21-qa002/g1-README.md) | 1,241건 통과 | [1 부족 강화](../raw/2026-12-21-qa002/upgrade-short-ko.png), 장식 제작, 공방 구매 | 정상 |
| [조합 재료·나리 보상·반짝이 경로 (5·9·2)](../raw/2026-12-21-qa002/g2-README.md) | 716/717 | [일괄 구매](../raw/2026-12-21-qa002/bundle-ko-quote.png), [부탁 수령](../raw/2026-12-21-qa002/nari-wish-ko-after.png) | 코드 정상, 실패 1건은 문서 수치 [QA-021](qa-2026-12.md#closed-qa-021-2026-12-21) |
| [탐험·별자리·골드 실서버 (6·7·1)](../raw/2026-12-21-qa002/g3-README.md) | 192건 통과 | 골드 저장 8개 수령 10회, [모아 25%](../raw/2026-12-21-qa002/gold-8h-moa-ko-after.png), [완성 엽서](../raw/2026-12-21-qa002/final-ko-step4.png) | 경제 정상, 영어 버튼 [QA-020](qa-2026-12.md#closed-qa-020-2026-12-21) |

- 강화비 100~16,000골드와 필요 은하계 Lv.3~80, 일반 총액 39,350·제작 900, 공방 11종 221,000골드, 장식 120·240골드, 상점 단가와 실험실 2% 할인, 모아 할인 20(한국 0시 초기화), 지정 탐험 20·45·90초와 5·8·10골드, 먼 하늘 1.5배·최소 90초, 귀환 시각부터 생산 재개가 위키와 같았다.
- 미검사: 선물 확정·도안 제작·지정·서울 귀환·합치기 결과의 실서버 화면, 320 폭·PC·실기기, 저장 실패 시 되돌림, 과거 저장의 직접 탐사 반짝이 실행. 테스트판은 대조하지 않았다.
- 결함 아님: `en-interface.mjs:745`에 화면에 쓰이지 않는 옛 강화 총액 문장, 영어 일괄 구매 줄에 ‘discount’ 표기 없음, 감지기 배치 시 출발 전 시간의 소수 표기(90–130.95초).

<a id="solar-growth-source"></a>

## 2026-12-21 · 솔라 성장 단계별 감정 비교

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/growth-request.md) · [위키 시안](design/bond-study-history.md#solar-growth) · [독립 화면](../docs/design-examples/solar/growth.html)

[성장 비교 확장 요청](../raw/2026-12-21-star-expression/all-levels-request.md)의 1단계는 Lv.3·4·6 추가다. [원화별 크기](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/star-art.mjs)와 [솔라의 고유 몸짓](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/dust-character.mjs)을 참고했다. [시안 재생 코드](../docs/design-examples/solar/compare.js)의 3.75초 및 감정별 강도는 검토용이다.

대화의 참고 그림은 점눈과 몸짓을 검토하는 데 사용했다. 제작자와 배포 조건은 미확인으로 원본은 로컬에만 보관한다. [원화 렌더러](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/gift-motion-art.mjs)에서 [Lv.1~4 원화 추출](../scripts/solar-data.mjs) 후 [어린 별의 동작](../docs/design-examples/solar/growth.js)을 별도로 설계했다. Lv.5는 [기존 개선안](#solar-five-source)을 함께 쓴다.

<a id="solar-five-source"></a>

## 2026-12-21 · 대표 감정 5종 모션 비교

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/five-request.md) · [위키에서 비교](design/bond-study-history.md#solar-five) · [독립 화면](../docs/design-examples/solar/compare.html)

[후속 요청](../raw/2026-12-21-star-expression/refine-request.md)에 따라 오른쪽 얼굴 비율과 마무리 호흡을 다듬었다. 세부 수치와 3초 비교 길이는 위키 시안용이다.

[눈동자 비교 요청](../raw/2026-12-21-star-expression/plain-eye-request.md)에 따라 다섯 감정 비교 화면의 오른쪽 시안에만 흰 하이라이트를 없애고 시선 이동 폭을 줄였다.

[기존 표정과 원화](#solar-demo-source)를 공통으로 사용한다. 듀오링고의 [변신 장면 제작 과정](https://blog.duolingo.com/streak-milestone-design-animation/)에서 동작의 리듬과 강도를 여러 번 비교하는 방식을 참고했다. 솔라의 중간 표정과 구간별 타이밍, 꼭짓점 변형은 [위키용 시안](../docs/design-examples/solar/compare.js)에서 따로 설계했다. 외부 캐릭터나 Lottie 파일은 포함하지 않았다.

<a id="solar-light-source"></a>

## 2026-12-21 · 솔라 시선과 감정색 예시

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/light-request.md) · [표정 재생](design/bond-study-history.md#solar-demo) · [색상 비교](design/art-icons-history.md#solar-light)

프로젝트 담당자가 만든 Lottie 5종의 키프레임에서 wow의 시선 이동, sad의 눈물 시차, love의 박동, fun의 웃음 반동, angry의 색 변화를 참고했다. 원본 파일은 위키에 복사하지 않았다. [솔라 예시 코드](../docs/design-examples/solar/sheet.js)에서 시선 방향과 색, 타이밍을 별도로 정했다.

<a id="solar-demo-source"></a>

## 2026-12-21 · 솔라 표정별 모션 예시

[프로젝트 담당자 요청](../raw/2026-12-21-star-expression/solar-request.md) · [위키에서 재생](design/bond-study-history.md#solar-demo) · [독립 예시](../docs/design-examples/solar/index.html)

[눈 모양 수정 요청](../raw/2026-12-21-star-expression/eye-request.md)에 따라 위키 솔라 예시의 눈웃음과 감은 눈을 둥근 선으로 조정했다.

[입 모양 수정 요청](../raw/2026-12-21-star-expression/mouth-request.md)과 두 번째 참고 그림의 짧은 미소, 크게 벌린 웃음을 참고했다. 그림의 제작자와 재배포 조건은 미확인으로 원본은 로컬에만 보관한다.

[공개판 원화 렌더러](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/gift-motion-art.mjs)와 [표정 좌표](#star-expression-21)에서 조용한 관찰자 솔라의 Lv.5 원화와 32종 값을 [추출](../scripts/solar-data.mjs)했다. 일부 눈·입 모양, 몸짓, 표정 유지와 복귀는 위키용 [시안 코드](../docs/design-examples/solar/sheet.js)에서 따로 조정한다.

<a id="star-expression-21"></a>

## 2026-12-21 · 별의 표정과 움직임 개선안

- 기준일·최종 수정일 2026-12-21. [프로젝트 담당자 요청](../raw/2026-12-21-star-expression/request.md)과 대화에 첨부한 표정 28개 참고 그림. 그림의 작가와 제작일, 재배포 조건은 미확인으로 원본은 로컬에만 보관한다.
- 공개판 소스 6630268의 [동작과 시간](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/gift-motion.mjs), [표정 보간](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/gift-face-tween.mjs), [재생과 복귀](https://github.com/crazyjamy/dustgame/blob/6630268bf49d0ed94e7465763304f9654519bc01/web/live-star-motion.mjs). 코드 대조 범위이며 실제 플레이는 미확인이다.
- [표정 6쌍](design/art-icons-history.md#face-variants-21)과 [반응 시간표](design/bond-study-history.md#star-timing-21)는 고양이 개발자 제니의 검토안이다. 적용 여부는 미정이다.

<a id="play1221"></a>

## 2026-12-21 · 배포판 플레이와 루미 키보드 검사

[공개 63](https://github.com/crazyjamy/dustgame/commit/6630268) 번들 43cc8980a34cd620과 [테스트판](https://github.com/crazyjamy/dustgame/commit/30f56bd) 번들 1afa0d457fdbd941의 SHA-256이 각 브랜치 빌드와 일치했다. Chrome 격리 프로필에서 한영 모바일 터치 320×568·375×667·390×844·430×932와 PC 1280×800·1920×1080을 에뮬레이션했다.

- [QA-019](qa-2026-12.md#closed-qa-019-2026-12-21) · 새 기록으로 진입해 루미의 탐험 수첩 → 별자리를 선택하고 포커스를 맞춘 뒤 End, Home, ←, → 순서로 눌렀다. PC 8개 조합 모두 별자리에 머물렀다. Tab과 Enter로 기록 탭을 열 수 있다. [공통 처리](https://github.com/crazyjamy/dustgame/blob/6630268/web/dust.mjs#L343-L351)는 role=tab을 찾지만 [루미 버튼](https://github.com/crazyjamy/dustgame/blob/6630268/web/dust.mjs#L4752)은 aria-pressed를 쓴다. [공개 End 직후](../raw/2026-12-21-qa/pub-ko-1280-fresh-end.png) · [테스트 End 직후](../raw/2026-12-21-qa/pre-en-1280-fresh-end.png) · [키별 포커스와 선택값](../raw/2026-12-21-qa/keys.json)
- [QA-002](qa.md#qa002) · 일반 진입 24개 조합에서 솔라 교감으로 반짝이 6 → 7, 무료 관측 후 첫 랜덤 탐험 귀환으로 골드 60 → 65를 확인했다. 새로고침 뒤 별 2마리와 잔액이 유지되고 수령 버튼이 사라졌다.
- 390×844 한영 양쪽 배포판에서 전날 생성한 상태를 모의했다. [생활 수첩](../raw/2026-12-21-qa/pub-ko-390-dropBook-book.png)과 바닥 중 어느 쪽에서 먼저 받아도 1개만 늘고 [재접속](../raw/2026-12-21-qa/pub-ko-390-dropBook-restored.png) 후 양쪽에서 다시 받을 수 없었다. 상점·성장 지도 Lv.4 → 5는 [각각 1 부족](../raw/2026-12-21-qa/pre-en-390-map-low-cost.png)하면 비활성화됐다. 두 잔액을 3,600골드와 반짝이 900개로 맞춘 뒤 선택한 재화만 전액 차감되고 [새로고침](../raw/2026-12-21-qa/pub-ko-390-shop-gold-restored.png) 뒤 Lv.5와 잔액이 유지됐다.

<a id="play1221-input"></a>

### 인계 보고서와 기획 제안

공유 결과 폴더 기준 원본 경로다. [기획 제안 4건](open-questions.md#proposals)은 정책 결정과 구분한다.

- `2026-12-19/design/run-2012/report.md` · 테스트판 최고 레벨 안내 중복
- `2026-12-21/balance/run-103203/report.md` · 저빈도 접속 시 확장 대기, 최고 레벨 이후 잔액, 수집 완료 후 반복 파견
- `2026-12-21/spec/run-091438/report.md` · 반짝이 날짜 경계와 Lv.2~100 확장 비용 로컬 검사
- `2026-12-21/play/150137-kst/report.md` · 일반 진입, 격리 저장, DEV 장면별 검사

<a id="qa007"></a>

## 2026-12-21 · QA-007 확정 기획 대조

공개 63 코드([main 6630268](https://github.com/crazyjamy/dustgame/tree/6630268/web))를 기준으로 기획 문서 8개의 ‘현재 기준’ 절을 규칙 120개로 나눠 대조했다. 테스트판([c4cc9de](https://github.com/crazyjamy/dustgame/tree/c4cc9de/web))은 [QA-005](#qa005)에서 게임 로직이 같다고 확인했다. 수치는 공개 모듈을 node로 계산했고 브라우저 확인은 하지 않았다. [문서별 표와 근거](../raw/2026-12-21-qa-007/audit.md)

| 판정 | 건수 | 내용 |
| --- | --- | --- |
| 일치 | 103 | 가격·상한·해금 레벨·보상 규칙 |
| 누락 | 0 | 확정됐는데 코드에 없는 기능 없음. 새 QA 번호 없음 |
| 문서 낡음 | 10 | 공방 Lv.10, 먼 하늘 1.5배·90초, 달력 순서, 10-8 다른 항목, 이야기 지정 감정, 친구 판정, 나리 3탭 표, 쉼터·보관 별 기록의 테스트판 표기. 해당 문서를 고쳤다 |
| 미확정 | 4 | 은하계 이야기 검토안, 원고 문장 대조, Lv.85·95 단서, 10-7 수급안 |
| 확인 불가 | 3 | Lv.5~24 가격 ‘완화’ 비교, 개요의 서술형 설명, 쉼터 완료 뒤 포커스 |

- 10-8 경제 변경은 [공개 48](release-history.md#public48)(ad51fff)로 배포됐다. 위키 배포 기록에 공개 48 절이 없어 이번에 추가했다. 재화 문서는 이미 공개 기준으로 적혀 있었고, 별자리 문서의 먼 하늘 시간만 테스트판 한정으로 남아 있었다.
- 성장 이야기 지정 감정(슬픔·두려움 포함, 분노 없음)이 생활 감정 정책의 ‘강한 감정’ 범위에 드는지는 프로젝트 담당자 판단으로 남겼다.

<a id="public63"></a>

## 2026-12-21 · 공개 63 모은 별 탭·튜토리얼 안내 검증

같은 저장(태양풍 감지기 배치, 별 1마리)을 새 Chrome 프로필에 넣고 [실서버](https://crazyjamy.github.io/dustgame/)와 테스트판을 한국어·영어, 320×568·390×844 터치와 1280×800으로 열었다. 모은 별의 별 도감·수집·별자리·추억 앨범 탭마다 구역 제목의 `data-section-title` 여부, 글자 크기·굵기·아래 여백, 수량의 크기·색, 안내 문구, 가로 넘침, 패널 높이를 비교했다. 24화면 모두 같았다. 첫 실행에서 한국어 320 세 화면이 달랐지만, 스타일을 다 불러오기 전에 찍힌 것이었다. 네트워크가 멈출 때까지 기다리게 고친 뒤에는 모두 같았다. [비교 스크립트](../raw/2026-12-21-public63/collection-tabs-compare.mjs) · [실서버 320 별자리](../raw/2026-12-21-public63/live-ko-320-sky.png) · [테스트판 320 별자리](../raw/2026-12-21-public63/preview-ko-320-sky.png) · [실서버 영어 390 수집](../raw/2026-12-21-public63/live-en-390-themes.png)

공개 코드로 만든 저장(프롤로그만 읽고 첫 무료 관측 전)에서 나리 오늘 탭의 튜토리얼 카드는 ‘다음 할 일’을 띄우지 않았다. 바로 아래 지금 할 일의 ‘무료로 별 만나기’와 겹치기 때문이다. 기억 목록의 버튼은 한국어 ‘무료로 별 만나기’, 영어 ‘Meet a star for free’였고, 누르면 새 별 만나기 화면(‘작은 빛에서 태어나는 친구.’)이 열렸다. 페이지 오류는 없었다. [스크립트](../raw/2026-12-21-public63/tutorial-free-meet.mjs) · [한국어 기억 목록](../raw/2026-12-21-public63/live-memory-free-meet-ko.png) · [영어](../raw/2026-12-21-public63/live-memory-free-meet-en.png)

실서버 게임 파일에는 ‘별의 첫 성장 이야기가 열렸어요’, ‘은하계 성장 이야기 · ’, 영어 ‘Your star’s first growth story is ready’가 들어 있다. 옛 이름 ‘새 성역의 기록’은 테스트판과 같이 영어 번역표에만 남아 있다. 새 이름 안내는 화면에서 열어 보지 않았고 자동 테스트로만 확인했다.

<a id="qa005"></a>

## 2026-12-21 · QA-005 공개판·테스트판 차이 분류

공개 61 main [ec3c790](https://github.com/crazyjamy/dustgame/commit/ec3c790)과 테스트판 [044f621](https://github.com/crazyjamy/dustgame/commit/044f621)의 `web`·`tests`·`scripts`를 내려받아 비교했다. 테스트판에만 있는 커밋은 275개지만, 공개판이 대부분을 골라 옮겼으므로 커밋 수가 아니라 파일 내용을 비교했다. 모듈 주소의 캐시 문자열(`?v=…`)을 지운 뒤 비교하자 다른 파일은 36개였다. 그중 게임 화면에 쓰이는 `web` 파일은 약 600줄이고, 나머지는 테스트와 디자인 기준선이다. 차이마다 처음 들여온 테스트판 커밋을 찾아 위키의 승인·공개 기록과 대조했다.

| 묶음 | 내용 | 테스트판 커밋 | 위키 기록 | 판정 |
| --- | --- | --- | --- | --- |
| 1 | 이야기 이름 분리(‘별의 첫 성장 이야기’, ‘은하계 성장 이야기 · …’), 튜토리얼 상세의 ‘무료로 별 만나기’ 버튼과 무료 관측 연결, 나리의 은하계 이야기 보상 문구 번역 처리 | [efc9ff2](https://github.com/crazyjamy/dustgame/commit/efc9ff2) (12-13) | 테스트판 PC 한국어 검증, 공개 미반영. Lv.80 NASA 주소만 공개 42, 추천 중복 제외는 공개 61 | 승인 대기 |
| 2 | 모은 별 네 탭의 제목·보조 글자·간격 통일(`data-section-title`), 별자리 빈 목록 안내 축약 | [1cbcdb2](https://github.com/crazyjamy/dustgame/commit/1cbcdb2) (12-17) | ‘공개 배포는 별도 승인 대상’. 영어 ‘Next’ 라벨 한 줄만 공개 | 승인 대기 |
| 3 | 선택한 별 이름이 배지에 밀려 사라지지 않게(QA-016), 창가 옆 말풍선을 가장자리로 이동(QA-015 재발) | [044f621](https://github.com/crazyjamy/dustgame/commit/044f621) (12-21 13:43) | 아직 없음. 다른 세션이 작업 중(원본 폴더 `raw/2026-12-21-design-qa016`만 있고 커밋 전) | 진행 중 · 다른 세션 |
| 4 | DEV 은하계 레벨 비교, 영어 DEV 장면 이름, DEV 장면 추가(성장 목표·귀환·재고 등), `qa-nari.html`, `vercel.json` | [b2ff60f](https://github.com/crazyjamy/dustgame/commit/b2ff60f) · [432d723](https://github.com/crazyjamy/dustgame/commit/432d723) · [9217505](https://github.com/crazyjamy/dustgame/commit/9217505) · [e2df19f](https://github.com/crazyjamy/dustgame/commit/e2df19f) 등 | ‘DEV 장면은 테스트판 전용이라 공개 배포 대상이 아니다’ | DEV 전용 · 공개 대상 아님 |
| 5 | 같은 기능을 공개판에서 다른 방식으로 적용: 별 대사 명조(테스트판은 `data-star-speech`, 공개판은 선택자), 별자리 기록 행 간격, 공개판 캐시 갱신용 모듈 이름, 캐시 키·가져오기 순서·번역표 순서 | [3c965ce](https://github.com/crazyjamy/dustgame/commit/3c965ce) ↔ 공개 · [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2d) · [4c60304](https://github.com/crazyjamy/dustgame/commit/4c60304) | 각각 공개 검증 기록 있음 | 의도한 차이 |
| 6 | 공개판에만 있는 것: 앨범에서 이야기를 읽고 돌아올 때 행 포커스 우선(`albumEntry`), 어디서도 불러오지 않는 `desktop-layout.css` | [210be98](https://github.com/crazyjamy/dustgame/commit/210be98) · [0017797](https://github.com/crazyjamy/dustgame/commit/0017797) | 공개 7-5~7-8 기록 | 테스트판 역반영 후보 · 영향 경미 |

승인됐는데 공개되지 않은 기능(공개 누락)은 찾지 못했다. 묶음 1·2는 테스트판 검증만 있고 공개 승인 기록이 없었다. 같은 날 프로젝트 담당자 승인으로 [공개 63](release-history.md#public63)에 반영했다. 묶음 3은 다른 세션이 [공개 62](release-history.md#public62)로 배포했다. 묶음 1의 보상 문구는 공개판에서도 화면 전체 번역(`language.mjs`)이 처리할 수 있어 실제 영어 화면 결함인지는 확인하지 않았다.

<a id="public61"></a>

## 2026-12-21 · 공개 61 작은 쉼터의 기억·DEV 원고 미리보기 검증

공개 61 코드의 `createState`와 DEV 장면 `shelterReady`로 저장 3종을 만들었다([만든 방법](../raw/2026-12-21-public61/make-saves.mjs)). 신규(기억 0/3), 진행 중(기억 3조각·4편 읽음·보상 전), 완료(5편 읽음·별모빌 지급)다. 각 저장을 새 Chrome 프로필(playwright-core, 설치된 Chrome)에 넣고 [실서버](https://crazyjamy.github.io/dustgame/)를 한국어·영어, 390×844 터치와 1280×800으로 열었다([검사 스크립트](../raw/2026-12-21-public61/shelter-check.mjs) · [결과](../raw/2026-12-21-public61/shelter-live.jsonl)).

| 저장 | 나리 오늘 탭 | 은하계 성장 탭 | 마지막 기억 읽기 | 다시 읽기(보관함 별모빌) |
| --- | --- | --- | --- | --- |
| 신규 | 튜토리얼 카드 · 기억 0/3 · 다음 할 일 〈아무도 읽지 못한 별무늬〉 읽기 | 카드 없음 | — | — |
| 진행 중 | 기억 3/3 · 다음 할 일 〈다시 돌아오는 길〉 읽기 | 카드 없음 | 별모빌 지급(claimed·placed true), 골드 60·반짝이 6 그대로. 새로고침 뒤 유지, 오늘 탭 카드 사라짐 | 버튼 있음 · 마지막 기억을 다시 읽어도 저장 변화 없음 |
| 완료 | 카드 없음 | 카드 없음 | — | 버튼 있음 · 다시 읽어도 저장 변화 없음 |

12조합 모두 같은 결과였고 페이지 오류는 없었다. [신규 오늘 탭](../raw/2026-12-21-public61/live-fresh-today-ko-390.png) · [영어 마지막 기억](../raw/2026-12-21-public61/live-ready-read-en-390.png) · [완료 후 오늘 탭](../raw/2026-12-21-public61/live-done-today-en-1280.png) · [다시 읽기](../raw/2026-12-21-public61/live-ready-reread-ko-390.png)

DEV 모드는 공개 주소에서 켜지지 않는다(허용 주소: 테스트판·localhost). 그래서 QA-004는 실서버 게임 파일의 문구를 확인했다. 같은 파일을 localhost에서 `?dev=1`로 열어 화면도 확인했다. 한국어는 ‘별자리 원고와 엽서 미리보기’·‘별자리’·‘별자리 원고 읽기’, 영어는 ‘Preview constellation stories and postcards’·‘Constellation’·‘Read constellation story’로 나왔고, 팝업에 월간·monthly는 없었다. [검사 스크립트](../raw/2026-12-21-public61/dev-library-check.mjs) · [한국어](../raw/2026-12-21-public61/qa004-devlib-ko-390.png) · [영어](../raw/2026-12-21-public61/qa004-devlib-en-390.png)

<a id="qa006"></a>

## 2026-12-21 · QA-006 키보드 조작 확인

[공개 게임](https://crazyjamy.github.io/dustgame/)(1.13.81-c5befc2e-public.60)을 새 Chrome 프로필(playwright-core, 설치된 Chrome) 1280×800 한국어·영어로 열었다. 공개 코드로 만든 태양풍 감지기 배치 저장을 넣고, 자리를 비운 동안 생활 수첩은 Esc로 닫았다. 감지기에 포커스를 두고 Alt+→ 3회, Alt+↑ 1회를 누르자 화면 좌표가 (44, 37.2)→(50, 35.1), 저장 좌표가 `{x:50, y:-26.9}`로 바뀌었다. Alt 없는 →는 위치를 바꾸지 않았고 새로고침 뒤에도 (50, 35.1)이었다. 작은 상점 탭에서 은하계 꾸미기에 포커스를 두고 End→탐험 재료, Home→은하계 꾸미기, ←→탐험 재료, →→은하계 꾸미기로 선택과 포커스가 함께 움직였다. 두 언어 결과가 같았다. [검사 스크립트](../raw/2026-12-21-qa-006/keyboard-check.mjs) · [Alt+방향키 이동 후](../raw/2026-12-21-qa-006/alt-arrow-ko.png) · [영어 상점 탭](../raw/2026-12-21-qa-006/shop-tabs-en.png)

<a id="qa-public57-1220"></a>

## 2026-12-20 · 공개 57·58 영어 번역 검증과 DEV 장면 이름

공개 57(1.13.81-02463142-public.57) 실서버를 새 Chrome 프로필(playwright-core, 설치된 Chrome)로 열어 영어 터치 320×568·390×844, PC 1280×800에서 새 별을 만나 첫 인사를 확인했다. 성장과 골드 안내의 공백은 이어서 배포된 공개 58(1.13.81-8f107d53-public.58)에서 영어 6개 화면 크기로 다시 확인했다. 사용자의 기존 기록은 쓰지 않았다. 테스트판 DEV 장면 이름은 [432d723](https://github.com/crazyjamy/dustgame/commit/432d723)을 로컬에서 빌드해 390 영어로 37개 장면을 모두 열고 도구 막대의 이름을 확인했다. [첫 인사 검사](../raw/2026-12-20-public57/greet.mjs) · [안내 검사](../raw/2026-12-20-public55/check55.mjs) · [DEV 이름 검사](../raw/2026-12-20-public57/devlabels.mjs) · [화면](../raw/2026-12-20-public57/) · [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20) · [QA-011](qa-2026-12.md#closed-qa-011-2026-12-20)

<a id="qa-public55-1220"></a>

## 2026-12-20 · 공개 55와 테스트판 번역 수정 검증

[공개 게임](https://crazyjamy.github.io/dustgame/)이 1.13.81-3227a24a-public.55를 제공하는 동안 새 Chrome 프로필(playwright-core, 설치된 Chrome)로 영어 터치 320×568·375×667·390×844·430×932, PC 1280×800·1920×1080을 열었다. 보관함 탭 이름과 성장과 골드 안내의 한국어 줄 수, 강조 뒤 단어 붙음을 셌다. 테스트판은 인증 보호로 열리지 않아 [5008630](https://github.com/crazyjamy/dustgame/commit/5008630)을 로컬에서 빌드해 DEV ‘story’·‘growthPair’·‘growthObserve’와 안내를 320·390·1280으로 열었다. 사용자의 기존 기록은 쓰지 않았다. 디자인 브라우저 검사는 수정 전후 모두 320 한영 2건이 말풍선 대기 시간 초과로 실패하고 나머지 8건은 통과했다. [검사 스크립트](../raw/2026-12-20-public55/check55.mjs) · [DEV 검사 스크립트](../raw/2026-12-20-public55/checkdev.mjs) · [화면](../raw/2026-12-20-public55/) · [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20) · [QA-010](qa-2026-12.md#closed-qa-010-2026-12-20) · [QA-011](qa-2026-12.md#closed-qa-011-2026-12-20)

<a id="public62"></a>

## 2026-12-21 · 공개 62 검증

[VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json)은 1.13.81-5f743b76-public.62다. 원자료는 공유 QA 결과 `DG-QA-results/2026-12-21/design/public62`에 있다.

| 확인 | 대상 | 결과 |
| --- | --- | --- |
| 선택한 별 이름(기본 Helia 주입) | 공개 62 실서버, 한영 6개 크기 | 잘림 0. 공개 61 트리는 en390 5/36px, 상세 en320 35/43px |
| 12자 별명 | 실서버 | 모바일 40~110px, PC 잘림 없음 |
| 말풍선 | 공개 62 후보 로컬 DEV 24장면 | 444개 중 겹침·방 밖·단어 분리 0. 공개 61 트리는 en320 6건 |
| 전체 화면 | 후보 로컬 408화면 / 실서버 96화면 | 공개 61 트리·공개 60 실서버 대비 새 측정값 0, 열기 실패·페이지 오류 0 |

<a id="qa016-20261221"></a>

## 2026-12-21 · QA-015 재개·QA-016·QA-017 디자인 검사와 테스트판 검증

공유 QA 결과 `DG-QA-results/2026-12-21/design/run-1300`(발견)과 `qa016-fix`(검증)에 원자료와 스크립트가 있다. 측정 조건은 다음과 같다: Chrome 터치 에뮬레이션, 시각 고정 2026-12-18T09:00Z, 신규 저장 또는 DEV 장면 저장 주입, 한영 × 320·375·390·430·1280·1920.

| 항목 | 수정 전 (공개 60 실서버 / 테스트 1572952 배포) | 수정 후 (테스트 044f621 배포) |
| --- | --- | --- |
| 선택한 별 이름 보이는 너비, 기본 이름 Helia | en375 0px · en390 5/36px · 별 상세 en320 35/43px | 24개 환경 모두 전부 보임 |
| 같은 항목, 12자 별명 | 모바일 0~110px | 모바일 40~110px · PC 잘림 없음 |
| 영어 320 말풍선이 별빛 창가를 덮음 | DEV 4장면(공개 코드 2장면) | 0 / 말풍선 552개 |
| 전체 화면 측정(DEV 37장면 포함 540화면) | — | 오전 배포본 대비 새로 생긴 값 0, 열기 실패 0 |

테스트판 `npm test` 1115/1115 통과. Vercel success. QA-017은 공개판 로컬 DEV album에서 `#postcard-tab-growth` 41×44px로 측정했다. 같은 장면의 테스트판은 44px다.

<a id="public60"></a>

## 2026-12-21 · 공개 60 검증

[VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json)이 1.13.81-c5befc2e-public.60이다. 공개 코드의 `createState`로 혼자 있는 Lv.5·6 별의 저장을 만들었다. 문구가 긴 라벤더·무지개·버섯·불꽃·물결 5종이다. 이 저장을 새 Chrome 프로필에 넣고 실서버를 한영 6개 화면 크기로 열었다.

| 날짜(UID 1) | 4일 순환 | 말풍선 | 방 밖 | 별빛 창가·새 별 만나기·탭 바와 겹침 |
| --- | --- | --- | --- | --- |
| 12-20 | 기본 성장 날 | 60/60 | 0 | 0 |
| 12-21 | 일상 날 | 60/60 | 0 | 0 |

공개 59에서는 기본 성장 날 0/60이었고, 일상 날 21/60이 별빛 창가와 겹쳤다. 공개 60 실서버를 새 Chrome 프로필로 한영 6개 화면 크기에서 열었다(일반 화면 96). 잘림·넘침·작은 버튼·안전 영역·단어 분리 0건, 페이지 오류도 없었다. 공개 58 실서버 측정과 비교해 새로 생긴 겹침은 없다.

<a id="public59"></a>

## 2026-12-20 · 공개 59 검증

[VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json)은 1.13.81-7a91bc2b-public.59이고, 배포 번들 `game-d47336bc7ed10c1e.mjs`에 감지기 자리 `windchime:{x:44,y:-24}`가 들어 있다. 실서버를 한영 6개 화면 크기로 열었다(일반 화면 96). 잘림·넘침·작은 버튼·안전 영역·단어 분리 0건, 페이지 오류도 없었다.

실서버 공개판에서는 DEV 장면이 열리지 않는다. 그래서 감지기 누름 대상은 배포와 같은 공개 59 트리를 로컬 Chrome으로 열어 측정했다. 손님·별 50마리 장면, 320·375·390·430에서 감지기 중앙과 좌우 ±20·21px가 모두 감지기를 눌렀다. 공개 57 트리에서는 320·375 중앙이 새 별 만나기를 눌렀다.

같은 이유로 QA-013 ‘마지막 관측 완료하기’도 실서버 화면에서는 확인하지 못했다.

<a id="public58"></a>

## 2026-12-20 · 공개 58 검증

[VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json)이 1.13.81-8f107d53-public.58이고 `mobile-dialog.css?v=accordion-qa-1-notebook-bottom-inset58`이 로드됐다. 새 Chrome 프로필에서 실서버를 한영 6개 화면 크기로 열었다(일반 화면 96). 가로 넘침·잘림·화면 밖 요소·44px 미만 버튼·안전 영역 침범·단어 분리·한영 혼용 모두 0건이고 페이지 오류도 없었다.

나리·루미 노트북은 390·430(하단 안전 영역 34px)과 375에서 열어 끝까지 스크롤했다. 탭 패널 아래 여백은 16px에서 74px(안전 영역 없는 375는 40px)로 바뀌었다. 마지막 내용은 화면 아래에서 74px 위에 남아 홈 표시줄에 가리지 않는다. 공개 57에서도 마지막 내용 위치는 같았다. 여백이 모달 본문에서 탭 패널 안으로 옮겨져, 패널 배경이 화면 끝까지 이어진다.

iOS 앱 탭 바는 앱 빌드가 필요해 확인하지 않았다.

[공개 57 나리](../raw/2026-12-20-public58/public57-nari-390.jpg) · [공개 58 나리](../raw/2026-12-20-public58/public58-nari-390.jpg) · [공개 58 루미](../raw/2026-12-20-public58/public58-lumi-390.jpg)

<a id="public56"></a>

## 2026-12-20 · 공개 56 검증

[공개 게임](https://crazyjamy.github.io/dustgame/)의 [VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json)이 1.13.81-d7d6ae7d-public.56, sourceCommit d7d6ae7인 것을 확인했다. 새 Chrome 프로필에서 실서버를 한영, 모바일 터치 320×568·375×667·390×844·430×932와 PC 1280×800·1920×1080으로 열었다(일반 화면 96). 단어 중간 분리 0건(공개 54는 20종), 가로 넘침·잘림·화면 밖 요소·44px 미만 버튼·안전 영역 침범 0건, 페이지 오류 0이다. 영어 화면의 한국어 혼용도 0건이었다(공개 55 번역 수정 포함). 새 저장에서 솔라를 보관한 뒤 나타나는 ‘보관함에서 꺼내기 →’는 320·390·1280에서 높이 48px(`action-large`)이었다. ‘마지막 관측 완료하기’는 공개판에 DEV 장면이 없어 실화면에서 확인하지 못했다. [줄바꿈 화면 320](../raw/2026-12-20-public56/public56-ko-320-collection.jpg) · [1920](../raw/2026-12-20-public56/public56-ko-1920-collection.jpg) · [꺼내기 버튼 320](../raw/2026-12-20-public56/public56-ko-320-stored.jpg)

<a id="qa-design-1219"></a>

## 2026-12-19 · 디자인·공통 컴포넌트 검사

공개 54([실서버](https://crazyjamy.github.io/dustgame/), 빌드 1.13.81-933093c6-public.54, main 810dd63)와 테스트판 1cb07af를 검사했다. 테스트 배포판은 인증 보호로 열리지 않아 같은 커밋을 로컬에서 실행했다. 새 Chrome 프로필에서 모바일 터치 320×568·375×667·390×844·430×932(390·430은 안전 영역 위 59·아래 34px)와 PC 1280×800·1920×1080을 한영으로 열었다. 동작 줄이기를 켜고 시각을 2026-12-18 18:00(한국)에 고정했다. 일반 화면 7종과 테스트판 DEV 장면 37종, 총 612화면이다. 글자 굵기는 공개 53(7298f15)과 계산값 1,072건이 모두 같았다. 가로 넘침·잘림은 없었다. [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20) · [QA-010](qa-2026-12.md#closed-qa-010-2026-12-20) · [QA-011](qa-2026-12.md#closed-qa-011-2026-12-20) · [QA-012](qa-2026-12.md#closed-qa-012-2026-12-20) · [QA-013](qa-2026-12.md#closed-qa-013-2026-12-20) · [QA-014](qa-2026-12.md#closed-qa-014-2026-12-20) · [화면](../raw/2026-12-19-qa-design/)

<a id="qa-play-1219"></a>

## 2026-12-19 · 공개 54 플레이 검사

[공개 게임](https://crazyjamy.github.io/dustgame/) · [빌드 정보](https://crazyjamy.github.io/dustgame/VERSION.json) 1.13.81-933093c6-public.54. 새 Chrome 프로필에서 모바일 터치와 PC를 에뮬레이션했다. [솔라 골드 수령](qa.md#qa002-1) · [영어 안내](qa-2026-12.md#closed-qa-008-2026-12-20). 테스트 배포판은 로그인 화면으로 이동해 확인하지 못했다.

<a id="qa002-gold"></a>

## 2026-12-19 · QA-002-1 골드 생산과 수령

[공개 54](https://github.com/crazyjamy/dustgame/tree/810dd63/web) · [테스트판](https://github.com/crazyjamy/dustgame/tree/1cb07af/web) · [생산 재개와 모아 혜택 변경](https://github.com/crazyjamy/dustgame/commit/009629f) · [한영 화면](qa-2026-12.md#closed-qa-008-2026-12-20)

각 커밋 루트에서 [시각별 검사 스크립트](../raw/2026-12-19-qa-002/check.mjs)를 Node로 실행하고 `node --test tests/economy-rebalance.test.mjs tests/economy-support.test.mjs tests/trip-gold-clock.test.mjs`를 실행했다. [공개판](../raw/2026-12-19-qa-002/main.txt)과 [테스트판](../raw/2026-12-19-qa-002/vercel-preview.txt) 각각 시각 6개 일치, 관련 테스트 21건 통과, 실패·건너뜀 0건. 화면은 각 커밋의 web 폴더를 로컬에서 열어 확인했다.

<a id="qa001"></a>

## 2026-12-18 · QA-001 모아 영입 가격

[통합 공개](log-2026-12-11.md#public-integrated-20261212) · [공개 54 구매 처리](https://github.com/crazyjamy/dustgame/blob/810dd63/web/economy.mjs#L129) · [테스트판 구매 처리](https://github.com/crazyjamy/dustgame/blob/1cb07af/web/economy.mjs#L129) · [검사 코드](https://github.com/crazyjamy/dustgame/blob/810dd63/tests/moa-price.test.mjs)

두 버전에서 `node --test tests/moa-price.test.mjs`를 실행했다. [공개판 결과](../raw/2026-12-18-qa-001/main.txt)와 [테스트판 결과](../raw/2026-12-18-qa-001/vercel-preview.txt)는 각각 4건 통과, 실패·건너뜀 0건이다. 게임 실화면 검사는 포함하지 않았다.

<a id="qa-history-20261218"></a>

## 2026-12-18 · QA 월별 해결 이력

[프로젝트 담당자 요청 발췌](../raw/2026-12-18-qa-history/request.md) · [개편 전 목록](https://github.com/crazyjamy/lmmwiki/blob/11e8fc8/wiki/qa.md) · [12월 기록](qa-2026-12.md). 구조 변경만 반영했다.

<a id="qa-20261218"></a>

## 2026-12-18 · QA 및 정합성 관리 분리

[프로젝트 담당자 요청 발췌](../raw/2026-12-18-qa/request.md) · [위키 기준본](https://github.com/crazyjamy/lmmwiki/tree/f678d7f/wiki) · [공개 54](https://github.com/crazyjamy/dustgame/tree/810dd63/web) · [테스트판](https://github.com/crazyjamy/dustgame/tree/1cb07af/web). [초기 목록](qa.md#issues)은 문서와 코드 대조 결과 및 점검 계획이다. 우선순위와 금요일 점검은 제안이다.

<a id="weight54"></a>

## 2026-12-18 · 공개 54 · 글자 굵기 여섯 단계

[Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/50263283067) · [배포 값](../raw/2026-12-18-public54/VERSION.json) · [변경 이력](release-history.md#weight54). 공개 사이트의 첫 페이지, 변경된 CSS 12개, 개인정보 페이지, 버전 파일과 게임 모듈이 로컬 빌드와 일치했다.

| 최종 검사 | 통과 | 실패 | 건너뜀 |
| --- | ---: | ---: | ---: |
| 공개 후보 npm test | 1081 | 0 | 0 |
| test:design | 29 | 0 | 0 |
| test:design:browser (320·375·390·430·1280px 한영) | 10 | 0 | 0 |
| build:web | 1 | 0 | 0 |
| 공개 53 대비 실사이트 계산값 (회당) | 28 | 0 | 0 |
| 테스트판 병합 후 npm test | 1102 | 0 | 0 |

375·1280px 한국어와 영어로 첫 안내, 홈, 도감, 보관함, 상점, 개인정보 화면의 요소 3,632개와 전환한 선언 604건을 비교했다. [첫 비교](../raw/2026-12-18-public54/first54.json)에서 375px 한국어 첫 안내부터 상점까지 다섯 화면에 차이가 있었다. 원인은 미확인이다. 스타일시트 로드 여부를 검사하며 같은 경로를 [1회](../raw/2026-12-18-public54/live54-1.json), [2회](../raw/2026-12-18-public54/live54-2.json), [3회](../raw/2026-12-18-public54/live54-3.json) 재검증했고 모두 일치했다. 병합 후 Vercel 배포 상태는 성공이다.

<a id="weight-tokens"></a>

## 2026-12-18 · 글자 굵기 전환 검증

[이전 a6e09dd](https://github.com/crazyjamy/dustgame/commit/a6e09dd) → [테스트판 1780ed2](https://github.com/crazyjamy/dustgame/commit/1780ed250d7dfedeb000ae62c7989f505497f90d) · Vercel success. 실제 CSS 151건, 분할 전 원본 46건, HTML 내부 스타일 5건을 변경했다. 기준선에서 숫자 굵기 151행을 제거했다. 줄 높이 선언과 토큰은 전후 동일하다. 정의 누락은 대체값이 있는 굵기 참조까지 검사한다.

| 최종 검사 | 통과 | 실패 | 건너뜀 |
| --- | ---: | ---: | ---: |
| [npm test](../raw/2026-12-18-font-weight/test-summary.log) | 1,102 | 0 | 0 |
| [test:design](../raw/2026-12-18-font-weight/design2.log) | 29 | 0 | 0 |
| [test:design:browser](../raw/2026-12-18-font-weight/browser2.log) | 10 | 0 | 0 |
| [build:web](../raw/2026-12-18-font-weight/build2.log) | 1 | 0 | 0 |
| [화면별 계산값 비교](../raw/2026-12-18-font-weight/computed.json) | 60 | 0 | 0 |

Chrome 375·1280px 한영에서 첫 안내, 홈, 도감, 보관함, 상점, DEV 8장면, 개인정보 처리방침, 선물 모션 검토 화면을 비교했다. 표시된 HTML 요소 10,100개와 그 앞뒤 가상 요소의 계산 굵기가 같았다. 원본 중복을 제외한 156개 선언도 네 조건에서 개별 대조해 624건 모두 일치했다. 로컬 Chrome 계산값을 비교했고 Vercel 실화면은 인증 제한으로 미확인이다.

첫 검사에서 굵기 이외의 선택적 여백 참조까지 검사한 문제와 성장 지도 스타일 버전 검사의 실패를 확인했다. 대체값 검사를 굵기 참조에 한정하고 기존 버전 표기를 유지한 뒤 다시 검증했다. [공개 53](release-history.md#notice53)의 기존 선언은 공개 브랜치 자체 기준선으로 검사한다.

<a id="notice53"></a>

## 2026-12-18 · 공개 53 재검증

[공개 게임](https://crazyjamy.github.io/dustgame/)에서 [배포 버전](release-history.md#notice53)과 game-4fda6dee66851037.mjs를 확인했다. 서버 모듈과 로컬 빌드의 SHA-256이 일치했다. Chrome 독립 저장에 Gravitational Wave Lv.6을 준비하고 일반 진입 버튼에서 시작했다. 모바일 320×568·375×667·390×844·430×932와 PC 1440×900 한영 10개 환경에서 안내를 열어 둔 채 말풍선 전체 표시, 별빛 창가와 새 별 만나기 버튼 중심의 클릭 대상, 확인 버튼 크기, 가로 넘침 여부를 검사했다. 모두 통과했고 확인 기록 저장 후 새로고침해도 안내가 다시 나타나지 않았다. 휴대전화 실기기는 미확인이다.

공개 후보 npm test 1,078개, npm run test:design:browser 10개 통과. npm run build:web 성공. 테스트판 병합 점검 중 저장 완료 전에 새로고침한 320px 한영 검사 두 건이 실패했다. 저장 완료를 기다리는 최신 테스트판 a6e09dd에서 npm test 1,099개와 브라우저 검사 10개 통과. 최종 실패·생략 0개. Vercel success.

<a id="mature-note"></a>

## 2026-12-18 · Lv.6 첫 안내 검증

[707fcbd](https://github.com/crazyjamy/dustgame/commit/707fcbda04f16d5bc4b278691ae18d7a68656b7f) · Vercel success. [공개 50의 영어 320×568 문제](#bond50)를 기준으로 로컬 Chrome에서 Gravitational Wave Lv.6 독립 저장을 넣어 일반 시작 버튼부터 확인했다. 모바일 320·375·390·430px와 PC 1440px 한영 10개 환경에서 안내를 닫기 전에 말풍선 전체가 은하계 안에 표시되고 별빛 창가와 새 별 만나기 버튼 중심을 누를 수 있었다. 확인 후 새로고침해도 안내가 다시 나오지 않았다.

첫 검사에서 통합 스타일과 분할 파일 불일치 및 재접속 시 시작 버튼을 거치지 않은 검사 오류를 수정했다. 최종 npm test 1,097개, npm run test:design 24개, npm run test:design:browser 10개 통과. 실패·생략 0개. npm run build:web 성공. 인증이 필요한 Vercel 실화면과 실기기는 미확인이다.

<a id="bond50"></a>

## 2026-12-18 · 공개 50 확인

[공개 주소](https://crazyjamy.github.io/dustgame/)에서 VERSION.json과 game-ed6a35625de09507.mjs를 확인했다. 내려받은 모듈의 SHA-256이 로컬 공개 빌드와 같다. npm test 공개 1,075개, 병합한 테스트판 1,096개 통과. 실패·생략 0개. npm run build:web 성공, npm run test:design:browser 10/10 통과. [배포 기록](release-history.md#bond50)

Chrome 독립 저장과 모의 날짜로 일반 시작 버튼부터 [여섯 장면](#bond11)을 320·375·390·430·1440px 한영에서 확인했다. 첫 검사 58개 통과, 영어 320px에서 1개 실패로 다음 1개 미실행. 해당 환경의 여섯 장면을 첫 안내 확인 후 다시 실행해 모두 통과했다. 별 상세는 키보드로 열었다. 실기기는 미확인이다.

영어 320×568에서 Gravitational Wave Lv.6 첫 안내를 열어 두면 방이 좁아져 말풍선 윗부분이 가려지고 새 별 만나기 버튼 중심에 다른 요소가 겹친다. 공개 49 로컬 빌드에서도 재현했다. 공개 50에서 Got it을 누르면 대사와 버튼이 정상으로 돌아온다. 안내가 열린 상태의 문제는 남아 있다.

<a id="line-height-tokens-20261218"></a>

## 2026-12-18 · 줄 높이 토큰 테스트판 검증

- 커밋: 테스트판 [089a707](https://github.com/crazyjamy/dustgame/commit/089a707) (기반 92632fa). Vercel 배포 성공, GitHub `test` 확인 성공.
- `npm test` 1,097개 통과, 실패·건너뜀 0개. `npm run test:design` 24개 통과. `npm run build:web` 성공. `npm run test:design:browser` 10/10 통과.
- 변환 전후 비교: 로컬 Chrome의 375·1280px, 한국어·영어에서 첫 진입과 홈 화면의 모든 요소(총 2,764개)의 계산된 줄 높이가 같았다. 정적 검사에서도 선언 하나하나가 토큰을 풀면 원래 값과 같았다.
- 디자인 기준선: 2,223 → 1,910행. 공개판의 숫자 선언 308행은 공개 반영 전까지 일일 보고 전용 목록으로 옮겼다. 일일 보고 기준 공개판·테스트판 신규 오류 0건.
- 미검증: 홈 외 화면의 실제 표시, 로그인 제한이 있는 Vercel 실화면, 휴대전화 실기기.

<a id="design-check-20261218"></a>

## 2026-12-18 · 디자인 자동 검사

- [테스트판 COMPONENT-GUIDE.md 9f613df 사본](../raw/2026-12-18-design-check/COMPONENT-GUIDE.md): 디자인 자동 검사 절(2026-12-17)의 원문.
- [일일 검사 로그](../raw/2026-12-18-design-check/design-nightly.log): `scripts/design-nightly.sh` 실행 결과. 위키 b158018, 공개판 7fb3172 1,075개, 테스트판 9f613df 1,096개 통과. 실패·건너뜀 0개, 신규 오류 0건, 검토 21건. 브라우저 검사는 두 판 모두 10/10 통과.
- 미검증: 홈 첫 진입과 테스트 화면을 제외한 실제 화면, 인라인 스타일, 휴대전화 실기기.
<a id="bond11"></a>

## 2026-12-18 · 11단계 교감 표현 검증

[테스트 커밋 bbb4c60](https://github.com/crazyjamy/dustgame/commit/bbb4c600c193f829f407e4b6de4fb067ff861bef) · Vercel success. [공개 49](release-history.md#economy1010)와 별 50종 × 6레벨 × 2개 언어를 비교했다. 개별 기억이 없는 별 상세의 나흘간 서로 다른 문장은 기존 599개 조합에서 두 가지, 한 조합에서 한 가지였다. 수정 후 600개 모두 네 가지다. 기존 선호 재료 세 종류의 분포는 20·15·15종이며 한국어 선물 반응 100개는 서로 달랐다.

npm test 1,096개, npm run test:design 23개, npm run test:design:browser 10개 통과. 최종 실패·생략 0개. npm run build:web 성공. 로컬 Chrome에서 일반 시작 후 DEV의 일상과 기억으로 진입했다. 320·375·390·430·1440px 한영 각 6장면에서 친구 대화, 새 일상, 영어 중복 수정, Lv.1과 Lv.6의 기억 없는 날, 선호 선물 기억을 확인했다. 60장면 모두 말풍선과 새 별 만나기 버튼이 겹치지 않았고 버튼 중심이 클릭 대상이었다. 별 상세는 키보드로 열었다. 실기기와 인증이 필요한 Vercel 실화면은 미확인이다.

<a id="economy1010"></a>

## 2026-12-18 · 10-10 공개 검증

[공개 49](release-history.md#economy1010)에서 보관함 → 보유 설치물 → 행성 고리 Lv.2 가구 상세 → 암석 입자 고리 → 제작하고 장착을 확인했다. 솔라의 취향을 발견한 독립 저장에 조각 3개와 1,000골드를 준비했다. 선택 전 차감은 없었다. 선택 후 새로고침해도 선물은 2개·1,000골드와 선호 선물 기록, 제작은 0개·760골드와 새 장식 장착, 취소는 3개·1,000골드로 유지됐다.

공개 주소 Chrome 320·375·390·430·1440px 한영 30경로 통과. 두 버튼의 위아래가 터치 가능한지 검사했다. npm test 공개 1,075개, 병합한 테스트판 1,096개 통과, 실패·건너뜀 각 0개. 공개 후보 npm run build:web 성공, [npm run test:design:browser](https://github.com/crazyjamy/dustgame/blob/7fb3172/scripts/design-browser.mjs) 10/10 통과. 휴대전화 실기기와 로그인 제한이 있는 Vercel 실화면은 미확인이다.

<a id="economy108"></a>

## 2026-12-18 · 10-8 테스트판 검증 근거

테스트 커밋 `771b4018f8ff1761f464d88ea2870f93731fc6c4` · GitHub Vercel success · 공개 47 `da06a96` 유지. Node 24에서 의존성과 디자인 기준 파일을 준비하고 시간 정밀도 검사를 보완한 뒤 npm test 1,096개 통과, 실패·생략 0개. npm run build:web 성공. 감지기 미설치부터 10단계까지 3개 장소, 이전 120초 저장, 분할 수령, 한국 자정, 할인 재시도, 귀환 대기 적립 한도를 포함한다.

- Vercel 일반 화면에서 루미 진입 후 DEV Lv.20으로 전환했다. 날치자리 90초 출발 후 새로고침해 80초 잔여와 목표 보존을 확인했다. 실제 귀환 뒤 골드 생산 안내를 보고 연속 클릭했다. 200,000 → 200,005골드, 암석 조각 1개, 별빛 1/5. 새로고침 후 수령 버튼 없이 재파견 가능했다.
- 별도 DEV 마지막 이야기 장면에서 기린자리 5화를 읽고 뒤로가기로 귀환 결과와 조각 3/3으로 복귀했다. DEV 종료 후 일반 65골드·기린자리 1/8을 확인했다.
- 동일 커밋의 로컬 배포용 빌드에서 Chromium 모바일 터치 360·390px, 독립 저장을 사용했다. 모아 18+4골드, Lv.30 솔라와 감지기 3단계로 고물자리 90–124.2초 안내를 확인했다. 달의 바다가 나오도록 난수를 고정했다. 124.2초 출발 후 탭을 닫고 재접속해 종료 시각을 대조했다. 시험 시계를 190초 앞당겨 두 번 터치한 결과 82 → 92골드, 달 현무암 1개, 고물자리 1점이었다. 다시 탭을 열어 재수령 불가와 저장을 확인했다.
- 같은 두 화면에서 그룹·희귀도·정수 부족분 5개를 연속 터치해 정가 27에서 모아 할인 20을 빼고 7반짝이만 차감했다. 탭 종료 후 재고·잔액·할인일·수령 기록이 유지됐다. 실기기와 원격 모바일 크기 검증, 선물·장식 양쪽 선택의 터치 검증은 미완료다.

[분석](currency-adventure-history.md#economy108) · [실행 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-108.mjs) · [540행](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-108.csv) · [공개 비교 자료](#economy107)

위키 루트에서 해당 테스트 커밋을 둔 경로로 `node scripts/economy-108.mjs ../dustgame 5`를 실행한다. 영입 2조건 × 관측 2방식 × 하루 1·3·6회 × 성장 시도 1·2·4회 × 시드 5개 × 30·90·180일이다. 실제 모아 수령·부족분 결제를 사용하며 저장 복원과 재화 수지를 대조한다. 결과 표는 recipe만 사용한다. 알려진 취향 안내를 수용하고 당일 대상의 마지막 재료를 남기는 모델이다. 장소 지정 후 즉시 귀환 수령하므로 귀환 지연과 먼 하늘 단축 효과를 합산하지 않았다. 실제 사용자 행동 통계가 아니다.

<a id="economy107"></a>

## 2026-12-18 · 10-7 경제 개선 최종 제안 근거

[공개 47 원본](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web) · 1.13.81-523ee6b3-public.47 · [분석과 한계](currency-adventure-history.md#economy107)

Node 24에서 위키 루트를 기준으로 각 스크립트를 node scripts/파일명.mjs ../dustgame 형태로 실행한다. 두 번째 경로는 공개판 저장소 루트다. 헤더 제외 총 4,636행이다.

| 실험 | 스크립트·출력 | 해석 |
| --- | --- | --- |
| 장기 비교 | [economy-107.mjs](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-107.mjs) · [1,890행](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-107.csv) | 현행, 두 혜택, 안내 결합, Lv.80 종료, 할인 20회 제한, 안내와 골드, 안내만 등 7안 |
| 모아 영입 시점 | [moa-107.mjs](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/moa-107.mjs) · [810행](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/moa-107.csv) | 두 혜택 모두 또는 하나만 영입 이후로 연기. 권장안은 helpDelayBoth |
| 귀환 대기 | [resume-107.mjs](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/resume-107.mjs) · [1,296행](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/resume-107.csv) | [10-4](#economy104) 파견·미파견 비교에 예정 귀환 시 생산 시계 재개 모형 추가. 대기 중 구성 고정 |
| 먼 하늘 | [sky-107.mjs](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/sky-107.mjs) · [640행](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/sky-107.csv) | [10-6](#economy106)과 같은 5회·30분, 솔라·타이탄, 강화 전후, 20개 시드에 4개 시간안 적용 |

장기 비교는 안별로 격일 첫 지정과 매번 지정 × 하루 1·3·6회 접속 × 하루 최대 1·2·4회 탄생 × 시드 1~5를 30·90·180일에 집계했다. [10-5](#economy105)처럼 접속마다 교감 3회, 골드 확장 우선, 가능한 설치물 강화, 탐험 1회 즉시 귀환 수령, 도안과 재료가 있으면 설치물 제작, 마지막 접속에 장식 후 선호 선물 1회를 시도한다. 탐험 재료 구매는 없다. 선물 성과는 취향 발견 여부와 무관하게 선호 일치로 측정했다. 안내 수용은 이미 발견한 대상에 한해 마지막 탐험을 필요 장소로 바꾸고 마지막 선호 재료를 쓰는 장식을 미루는 선택이다.

골드는 첫 접속 수령 합계의 25% 내림, 할인은 그날 첫 유료 부족분 구매에 최대 20을 상계했다. 현행 대조군은 10-5의 장식 우선 135행과 먼 하늘 160행을 대조했고, 장기 두 실험은 시드 1, 단기 두 실험은 전체를 재실행했다. 플레이 로그나 실제 지급 내역은 아니다.

<a id="economy106"></a>

## 2026-12-18 · 10-6 별자리 지정 원정과 반복 탐험 검증

기준일·최종 수정일 2026-12-18 · [보상 분석](currency-adventure-history.md#economy106) · [88종 수집](monthly-constellations-history.md#economy106) · [실행 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/sky-106.mjs) · [1,185행 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/sky-106.csv)

[공개 47 웹 원본](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web)과 [출발 처리](https://github.com/crazyjamy/dustgame/blob/da06a9676ac9e71f08af586e8e09e4ca65481c60/web/dust.mjs#L4729-L4748), [수령 처리](https://github.com/crazyjamy/dustgame/blob/da06a9676ac9e71f08af586e8e09e4ca65481c60/web/dust.mjs#L4830-L4851)를 대조했다. Node.js 24.24.0에서 공개판을 옆 폴더 dustgame에 두고 위키 루트에서 `node scripts/sky-106.mjs ../dustgame > scripts/sky-106.csv`로 재실행한다.

- star-trips, constellation, monthly-sky, sky-planning, economy의 게임 함수를 호출했다. 화면 모듈 안에 있는 먼 하늘 시간·해금 검사와 수령 분기는 소스 표식을 확인하고 스크립트에서 재현했다. 실제 브라우저 클릭, 실기기 조작, 사용자 통계는 포함하지 않았다.
- once 24행은 방식 4개 × 장소 3개 × 배치 2개다. 랜덤의 새 엽서 추첨은 성공하도록 고정했다. roster 432행은 파견 가능한 108개 조합 × 4개 방식이며 엽서 추첨을 제외했다. 각 비교는 종료 전 거절, 정상 수령, 중복 수령 거절을 확인했다.
- five와 budget 각 320행은 2027-01-01 솔라 Lv.1·타이탄 Lv.5 × 설치물 유무 × 20개 시드 × 4개 방식이다. 일반·서울·먼 하늘에 같은 회차의 장소 난수를 사용했다. 5회 또는 1,800초 이내 수령을 집계했다. 당일 가능 목록을 순서대로 진행하며 조작 시간은 제외했다. place는 소행성 고정, random은 일반 랜덤, seoul은 서울 지정, far는 먼 하늘 지정이다.
- annual 88행은 2027년 한 저장에서 각 대상 완성 전후의 차액이고 after88은 이후 랜덤 10회의 증분이다. 대상별 출발 중과 완성 뒤 JSON 복원을 확인했다. loss는 해당 구간 시작 때 새 생산 주기를 가정한 미파견 생산량이며 net은 귀환 골드에서 이를 뺀 값이다. 반복 실험의 seconds는 마지막 수령까지의 시간이다. annual의 loss는 대상별 비교용이며 연간 실제 누적 손실이 아니다.
- 별도 검사에서 네 방식의 지연 수령과 첫 귀환 보너스 초기화, 서울·먼 하늘·일반 랜덤의 자정 통과, 먼 하늘 Lv.9·10 조건을 확인했다. 1,185행을 재실행해 일치했다. 관련 자동 테스트 44개 통과, 이를 포함한 게임 저장소 npm test 전체 1,070개 통과, 실패·건너뜀 0개다.

<a id="economy105"></a>

## 2026-12-18 · 10-5 비용과 재료 경쟁 검증 근거

기준일·최종 수정일 2026-12-18 · [결과](currency-adventure-history.md#economy105) · [공개 47 웹 모듈](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web) · [기존 잔량 안내](https://github.com/crazyjamy/dustgame/blob/da06a9676ac9e71f08af586e8e09e4ca65481c60/web/dust.mjs#L4008-L4022)

- [가격 검산 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/price-105.mjs) · [강화 9단계 표](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/price-105.csv)
- [장기 비교 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/costs-105.mjs) · [1,080행 원자료](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/costs-105.csv)

Node.js 24.24.0으로 위키 루트에서 실행한다. 게임 저장소는 옆 폴더 dustgame에 공개 47을 준비한다.

```sh
node scripts/price-105.mjs ../dustgame > scripts/price-105.csv
node scripts/costs-105.mjs ../dustgame > scripts/costs-105.csv
```

1. **비용 전수 검사** · 골드와 반짝이로 각각 99회 확장했다. 별도 모의 저장에 일반 20종과 도안, 정확한 재료·골드를 준비했다. 제작 3종의 최초 제작과 중복 차단, 23종 × 9단계의 은하계 레벨 미달·1골드 부족·정상 결제와 제작 설치물 귀환 골드 증가를 확인했다. Lv.1에서 장식 제작 거절, 최대 강화 후 장식 46종 제작으로 재료·골드가 0이 되는지, 저장 복원 후 무료 재장착을 확인했다. 이론상 전체 비용을 확인하는 설정이다.
2. **장기 비교** · 공개 47 새 저장, [10-4](#economy104)의 기본 관측·장소 순환·즉시 귀환 조건에서 하루 접속 1·3·6회, 관측 상한 1·2·4회, 시드 1~5, 지출 방식 8개를 교차했다. 360개 저장에서 30·90·180일마다 누적치를 기록했다. 매 접속 획득 가능한 일반 설치물 임무를 수령하고 자동 배치 결과를 유지했다. 확장은 골드로 최대 1회, 강화는 대상별 최대 한 단계씩 생산 3종부터 시도했다. 일반 설치물 다음에 제작 설치물을 강화했다. 탐험에서 도안과 재료 3개를 확보하면 해당 설치물을 먼저 제작했다.
3. **전략** · none은 강화 생략, core는 확장 후 생산 3종만, expand는 확장 후 전체, upgrade는 전체 강화 후 확장이다. 이들 네 조건은 장식을 만들지 않는다. 나머지는 expand와 같은 조건에서 하루 마지막 귀환 뒤 기존형부터 신규형 순으로 가능한 장식을 제작했다. before는 선물 전, after는 선물 후, keep1·keep3은 선물 후 해당 재료가 각각 최소 1·3개 남는 경우만 제작했다. 선물은 하루 한 번 가능한 별 중 순환 선택해 취향과 일치하는 재료만 사용했다. 실제 이용자가 이미 취향을 아는지와 관계없이 재료 경쟁을 측정했다.
4. **한계** · 별 이야기 읽기, 작은 쉼터 완성, 랜덤 엽서 수집은 모형에 없어 행성 고리·심우주 송신기·데이터 회수 캡슐을 얻지 않았다. 장기 비교의 최대 범위는 일반 17종과 제작 3종, 장식 40종이다. 수동 재배치, 탐험 재료 구매, 공방 외형 소비, 10-3 가상 할인과 보너스, 실제 이용자 행동과 실기기 화면은 포함하지 않았다.
5. **검산** · 10일마다 JSON 저장·복원 후 지갑·재고·장식 수를 확인했다. 재료별 귀환량은 선물·설치물 제작·장식 제작·남은 재고의 합과 일치했다. 1,080행의 골드 지출, 선물 대상 부재·성공·부족, 장식 비용을 대조하고 시드 1을 재실행해 216행을 대조했다. eligible은 레벨 조건을 충족한 장식 수, old·new는 제작 수, sameDay는 당일 장식 제작으로 직전에 보유한 선호 재료가 0개가 된 선물 기회다. 숫자 접미사 0·1·2는 암석·결정·현무암이다. level100Day의 0은 해당 시점 미도달이다.

<a id="economy104"></a>

## 2026-12-18 · 10-4 탐험과 선호 선물 분석 근거

기준일·최종 수정일 2026-12-18 · [결과](currency-adventure-history.md#economy104) · [공개 47 웹 모듈](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web) · [앞 단계](#economy103)

- [파견 비교 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/trips-104.mjs) · [1,296행 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/trips-104.csv)
- [선물 비교 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/gifts-104.mjs) · [1,620행 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/gifts-104.csv)

Node.js 24.24.0, 위키 루트에서 공개 47 저장소를 옆 폴더 dustgame에 두고 실행한다.

```sh
node scripts/trips-104.mjs ../dustgame > scripts/trips-104.csv
node scripts/gifts-104.mjs ../dustgame > scripts/gifts-104.csv
```

1. star-trips, trip-duration, economy, gold-clock, gold-rates에서 지정 파견·귀환·생산 수령을 실행했다. 별 Lv.5의 소행성 50종·능선 8종·바다 50종에 생산 주기 진행률 0·50%, 은하계 Lv.1·50·100 무설치 및 Lv.100 강화 3종류를 적용했다. 레벨과 배치는 분리 실험용 설정이다. route 0·1·2는 소행성·능선·바다다. loss는 동일 별 미파견 생산량과의 차이, net은 보상에서 그 차이를 뺀 값이다. 출발 시 미수령 생산분은 없고 중간 수령은 하지 않았다. 매 조건에서 종료 직전 수령 거절·정시 또는 지연 수령·중복 차단·재료 1개·30분 상한을 확인했다.
2. [10-2](#economy102)의 하루 접속 1·3·6회, 관측 상한 1·2·4회, 시드 1~5를 유지했다. 현행 기본·현행 매번 지정·10-3 후보 매번 지정의 세 경우에 순환(cycle), 목적지 우선(direct), 마지막 파견 뒤 제작 연기(reserve), 부족분 구매(shop)를 각각 적용했다. 540개 저장에서 30·90·180일 누적치를 기록했다. 순환 405행의 공통 지표가 10-3 원자료와 일치했다. 각 재료는 귀환 + 구매 = 선물 + 제작 3개씩 + 잔량으로 검산했고 10일마다 저장·복원했다.
3. star-gifts의 실제 취향과 선물 처리를 사용했다. 기본 경로는 당일 마지막 귀환과 제작 후 Lv.3 이상 별 중 한 마리를 순환 선택한다. noRecipient는 대상 없음, need는 해당 재료 수요다. 부족 시 파견 가능 별 없음(locked), 가능하나 당일 제작과 겹침(sameCraft), 나머지(open) 순서로 한 번만 분류했다. other는 다른 재료 보유, noStock은 전 종류 0이다. 별도 복제본에서 대체 선물을 시도하고 본 기록을 보존했다. returns·spent·buy는 귀환·선물·상점 구매 수다. 접미사 0·1·2는 암석·결정·현무암이다.
4. [선물 창과 안내 코드](https://github.com/crazyjamy/dustgame/blob/da06a9676ac9e71f08af586e8e09e4ca65481c60/web/dust.mjs#L1379-L1394)를 확인했다. 현행 게임 함수로 수행한 모의 실험이며 공개 주소와 실기기 조작, 실제 이용자 행동, 랜덤·별자리 원정의 추가 가치, 장식 제작에 따른 재료 소비는 이번 분석 범위 밖이다.

<a id="economy103"></a>

## 2026-12-18 · 10-3 경제 조정안 비교 근거

[결과와 제약](currency-adventure-history.md#economy103) · [공개 47](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web) · [실행 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-103.mjs) · [시드별 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-103.csv)

기준일·최종 수정일 2026-12-18. 위키에서 Node.js 24.24.0으로 `node scripts/economy-103.mjs ../dustgame > scripts/economy-103.csv`를 실행한다. [10-2](#economy102)의 초기 상태·행동 순서·시드 1~5를 유지했다. 접속 1·3·6회와 하루 관측 상한 1·2·4회의 9개 조합을 비교했다. 난수 시작점은 같아도 가능한 행동에 따라 이후 별과 탐험 결과가 달라진다.

- control, first10, first20, early20, pair, bridge, combined는 기본·매번 지정 두 방식으로 실행했다. gold25, gold50, weekly100, weekly250은 기본 방식만 실행했다. 총 18개 조건 × 9개 조합 × 5개 시드 = 810개 저장. 30·90·180일마다 기록해 2,430행이다.
- first10·first20은 하루 첫 부족 재료 구매에 최대 10·20개 할인, early20은 첫 30일만 적용한다. gold25·gold50은 Lv.100 전 첫 접속 생산 골드 수령에 25·50% 가산한다. weekly100·weekly250은 Lv.100 이후 주 10만·25만 골드 가상 소비다.
- pair는 gold25와 first20, bridge는 gold25와 결제 잔액 부족분만 최대 20개 지원, combined는 gold25·first10·weekly100의 조합이다. extraGold·saved·paid는 누적 추가 골드·할인 반짝이·가상 지출이다. firstOffer는 첫 실제 모의 구매일이며 0은 미구매다. 할인은 구매비 차감으로 계산해 반짝이 수입에 더하지 않았다.
- 10일마다 저장 복원과 재고를 대조했다. 현행 대조군 270행의 공통 지표가 10-2 원자료와 일치했다. 2,430행에서 두 지갑의 유입·지출·잔액을 검산했다. 주간 소비 단독 조건에서는 소비액을 다시 더한 골드가 현행과 일치했다.
- 추가 보상과 할인·꾸미기 지출은 시뮬레이터의 임시 계산이다. 게임에는 새 지급·구매·저장 기능이 없다. 실제 이용자 행동, UI, 실기기, 신규 혜택의 중복 수령 방지는 검증 범위 밖이다.

<a id="economy102"></a>

## 2026-12-18 · 10-2 장기 수급 시뮬레이션

[분석표](currency-adventure-history.md#economy102) · [공개 원본](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web) · [실행 코드](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-102.mjs) · [675행 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-102.csv)

기준일·최종 수정일 2026-12-18. Node.js 24.24.0에서 공개 47을 옆 폴더 dustgame에 준비하고 위키 루트에서 `node scripts/economy-102.mjs ../dustgame > scripts/economy-102.csv`로 실행한다. 공개 웹 모듈을 그대로 불러온다. 시드 1~5의 관측·임무·목표 난수열을 분리했다.

1. 2026-12-18 한국 시간 07시 직전에 새 저장과 최초 무료 관측 1회를 준비한다. 매일 07시부터 19시까지 균등 간격으로 1·3·6회 접속한다. 1회는 07시만 이용한다. 모든 간격은 생산 누적 한도 30분보다 길다.
2. 접속마다 전 회차 귀환이 있으면 받고 개별 또는 모아로 골드 수령, 하루 드롭 회수, 첫 접속에 Lv.10 이야기 및 Lv.30 손님 보상, 쓰다듬기 3회를 처리한다. 반짝이 80개가 되면 모아를 영입한다. 항법 비콘·달 착륙 포드·펄서 시계를 순서대로 획득하고 접속마다 각각 최대 한 단계씩 강화한 뒤 확장을 한 단계 시도한다.
3. 첫 접속에만 성장 시도를 1·2·4회 반복한다. 매번 첫 합치기 가능 쌍을 합치고 빈자리가 있으면 한 마리 관측한다. 짝수 날 첫 시도는 50종 중 균등 선택한 조합에 모자란 만큼만 구매한다. 전액이 없으면 무료로 바꾼다. 실제 성장 속도는 빈자리·중복·결제 여건에 좌우된다.
4. 매 접속에 작은 소행성부터 순환해 가능한 장소에 파견하고 기본은 시간 종료 즉시 받는다. 도안과 재료가 되면 제작하고 마지막 접속에 가능한 별을 순환해 선호 재료를 한 번 선물한다. 제작용 재고를 미리 잠그지 않는다.
5. base는 기본, hybrid는 확장 대체 결제 허용, shop은 선물 부족분 구매, late는 다음 접속 귀환, recipe는 최초 준비 이후 모든 관측을 지정 우선으로 바꾼다. 각 조건은 독립 실행이다. 접속 횟수가 늘면 수령뿐 아니라 교감·탐험·강화 기회도 늘어난다. 고정 플레이 시간 실험은 아니다.

CSV의 rate는 하루 접속 횟수, pace는 하루 성장 시도 상한이다. 각 재화 이름의 In·Out은 누적 획득·소비, 접미사 없는 값은 잔액이다. 대상별 대응은 [10-1](#economy101)의 단가표 순서다. level100Day와 moaDay의 0은 해당 시점 미도달이다. targetMiss는 지정 관측 대신 무료로 전환한 횟수, noRecipient는 선물 대상 없음, miss는 종류별 선물 부족, short는 도안 보유·미제작 상태에서 해당 재료 3개 미만인 일수다.

225개 저장을 180일씩 진행하고 10일마다 JSON 저장·복원 후 17개 잔액을 대조했다. 675행의 시작량·유입·지출·잔액, 관측 재료와 선물·제작 재고를 검산했다. 작은 부탁, 추가 설치물과 장식·외형 구매, 임의 보관·배웅, 별자리 지정, 활동량에 따른 개인차는 모형에 없다. 실서비스 화면이나 실기기·이용자 로그를 측정하지 않았다.

<a id="economy101"></a>

## 2026-12-18 · 공개 47 재화 경로 검증

[재화와 모험 10-1](currency-adventure-history.md#economy101) · [버전](https://github.com/crazyjamy/dustgame/blob/da06a9676ac9e71f08af586e8e09e4ca65481c60/web/VERSION.json) · [공개 배포 기록](release-history.md#growth98)

기준일·최종 수정일 2026-12-18. 공개 main `da06a9676ac9e71f08af586e8e09e4ca65481c60`, 빌드 `1.13.81-523ee6b3-public.47`. 테스트 브랜치 `64c76e8`는 비교 기준에서 제외했다.

- [공개 웹 원본](https://github.com/crazyjamy/dustgame/tree/da06a9676ac9e71f08af586e8e09e4ca65481c60/web)에서 dust.mjs의 상점·관측·귀환·보상 버튼과 gold, sparkles, materials, starTrips.stock의 증감, 선택 지갑 차감, 선물 재고 참조를 추적했다.
- 초기값·관측·합치기·배웅은 dust-engine, dust-data, star-lifecycle, 생산·확장은 economy, gold-rates, gold-clock, rooms, guest-memories에서 확인했다. 효과와 일일 제한은 furniture, daily-sparkles, receiver, dust-life에서 대조했다.
- 탐험·제작·장식·선물·외형은 star-trips, trip-duration, furniture-designs, ornament-variants, star-gifts, galaxy-looks에서 확인했다. 과거 귀환은 adventures, desk-exploration으로 분리했다. 모두 위 원본의 mjs 모듈이다.
- Node.js 24.24.0에서 의존성 설치 전 postcss와 esbuild 누락으로 두 항목이 실패했다. 잠금 파일 기준 npm ci 후 npm test 전체 1,070개 통과, 실패·건너뜀 0개.
- 별도 로컬 함수 실행에서 새 저장별로 조합 재료 12종과 탐험 재료 3종을 하나씩 구매해 JSON 저장·restore 후 단가와 재고를 확인했다. 50종 조합의 정수 차감량을 확인하고 두 지갑 각각 1천만에서 시작해 Lv.2~100까지 99회 연속 확장한 차액을 대조했다.
- 모의 별 Lv.5, 이슬 속성으로 은하계 Lv.1·50·100, 장소 3곳, 설치물 미적용 및 차폐판·시료 Lv.10, 장소 지정·랜덤·서울 지정, 즉시·8시간 후 수령을 조합한 108건에서 재료와 중복 수령 차단, 반짝이 및 미파견 대비 골드 차이를 확인했다. 같은 날 5회 귀환 시 첫 귀환 효과는 한 번이었다. 먼 하늘 지정은 공통 정산 코드를 확인했다. 이번 점검에서 공개 주소의 실제 클릭, 실기기 및 장기 시뮬레이션은 수행하지 않았다.

<a id="growth95"></a>

## 2026-12-18 · 9-5 보관함 추천 비교

[공개 46 성장 추천](https://github.com/crazyjamy/dustgame/blob/31789a7c623a44fee90b96863ab39286d0dbc5a3/web/progression.mjs#L17-L40) · [보관함 동작](https://github.com/crazyjamy/dustgame/blob/31789a7c623a44fee90b96863ab39286d0dbc5a3/web/dust.mjs#L491-L506) · [분석 스크립트](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/growth-9.mjs) · [480행 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/growth-9-pairs.csv)

[9단계 조건](#growth9)에서 Node 24로 `node scripts/growth-9.mjs ../dustgame --pairs` 실행. 4개 배치 × 4개 이용 방식 × 10개 시드 × 3시점이다. none은 보관한 별 활용 없음, gated는 collectionGrowthGoal이 반환될 때만 주 1회, weekly는 도감 50종 제한 없이 주 1회, daily는 매일 시도다. 31일부터 해당일 첫 방문에 배치 별 합치기가 없고 빈자리 2칸 이상인 경우에만 수행했다. 직접 목표 선택과 튜토리얼 조작은 모형에 없다. used는 누적 수행 수, before50은 그중 50종 발견 전 수행 수, firstDay가 0이면 미실행이다. 첫 화 판정은 매 방문 해금한 종·회차 집합으로 추적했다.

공개 함수로 두 번 꺼내기, 합치기, 다시 보관을 실행하고 배치 수 복원과 보관 수 감소를 검사했다. 옵션 없이 재실행한 CSV는 이전 240행과 바이트 단위로 일치했다. 공개 46 로컬 빌드의 모바일 브라우저 360·390px에서 12마리 조건 시드 1, 90일째 보관 67마리로 기존 동선을 확인했다. 첫 별을 꺼내면 은하계로 이동했고 보관함에 다시 들어가 두 번째를 꺼내야 했다. 배치 수는 12→13→14였다. 신규 화면과 실제 기기 동작은 미검증이다.

<a id="growth9"></a>

## 2026-12-18 · 9단계 장기 성장 분석 근거

- [공개 46 코드](https://github.com/crazyjamy/dustgame/tree/31789a7c623a44fee90b96863ab39286d0dbc5a3/web)에서 dust-engine.mjs의 관측·합치기·보관과 해금, economy.mjs의 생산·확장, rooms.mjs의 정원·보관 용량, galaxy-stories.mjs의 이야기 진행도, personal-sky.mjs의 해금 조건을 실행했다.
- [실행 스크립트](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/growth-9.mjs) · [시드별 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/growth-9.csv) · [이전 5-4 조건](#growth54) · [비교표](dust-growth-history.md#growth9). 게임 저장소를 공개 46 커밋으로 맞추고 위키 루트에서 Node 24로 `node scripts/growth-9.mjs ../dustgame`을 실행한다. CSV는 표준 출력으로 나온다.
- 이전 점검과 같은 2026-12-12 09시 한국 시각부터 시드 1~10으로 시작했다. 8시간 간격 540회 방문, 매번 골드·일일 반짝이 수령, 합치기 최대 1회, 모아 80 반짝이 우선 영입, lamp·cushion·hourglass 순 강화, 골드로 방문당 최대 1단계 확장 후 목표 인원까지 충원한다. 고정 상한 실험의 추가 관측은 여유가 생긴 날의 세 번째 방문에서 일반 합치기 대신 진행한다. 초과 관측을 하는 만석은 충원 후 자동 보관한다.
- 기록별로 매 방문 배치 수와 관측·합치기 수지, 보관 수와 한도, 음수 잔액을 검사했다. 확장 및 10회 방문마다 저장을 다시 불러왔다. 80개 기록 × 3시점 = 240행. 별도 보관 짝 검사를 추가해 재실행한 뒤 원래 26개 열이 모두 일치했다. CSV의 lastStarDay가 0이면 미해금, 도달일 공란은 해당 시점까지 미도달이다.
- 5-4와 고정 상한 30·90일 및 만석 30일의 개별 해금 수가 시드별로 일치했다. 과거 만석 90일 값 174.5편은 Lv.100에서 멈춘 기록을 사용했다. 이번에는 100 이후에도 합치기와 충원을 계속해 90일 234.5편이었다. 수치 차이를 패치 효과로 해석하지 않는다.
- 관측은 무료 무작위 방식이다. 조합 지정, 실제 이야기 읽기와 보상 수령, 마지막 관측·배웅, 보관 별 재활용, 교감·탐험·선물, 나리 추천을 따라가는 행동은 기본 진행에서 제외했다. 사용자 로그나 실제 이탈률을 나타내지 않는다.

2026-12-17 · 서울 지정 관측의 출발·보상·읽기 복귀 기준. [공개 커밋 9666570](https://github.com/crazyjamy/dustgame/commit/9666570e91d1427558077be64d76218cb58531a5) · [서울 지정 원정](monthly-constellations-history.md#seoul-expedition-public43) · [공개판 검증 기록](log-2026-12-11.md#seoul-expedition-public43)


2026-12-17 · 공방·앨범·조합 수첩과 Lv.80 전파 관측 원고 자료 링크 공개. [공개 커밋 fedeee0](https://github.com/crazyjamy/dustgame/commit/fedeee0ffa3a21828f140378cb0f7e9381667651) · [NASA 심우주 통신망](https://www.nasa.gov/communicating-with-missions/dsn/) · [공개 배포·검증](log-2026-12-11.md#album-studio-public42).


2026-12-17 · 프로젝트 담당자의 별자리 수집 목록 공개 승인 · [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2db02455d4160fe7bc8c96911c124f716a6) · `1.13.81-686d70fd-public.40` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49978750943) · [별자리 목록 공개 검증](log-2026-12-11.md#sky-public40)

<a id="sky-row-fit"></a>

2026-12-17 · 프로젝트 담당자의 별자리 목록 두 곳 비교 및 강조 여백 요청 · [게임 변경](https://github.com/crazyjamy/dustgame/commit/65ae1e3b5f88e804df0246836c4cbb7c58c80e09) · [화면 기준](design/screens-history.md#sky-row-fit)

<a id="collection-spacing"></a>

2026-12-17 · [모은 별 화면 변경](https://github.com/crazyjamy/dustgame/commit/1cbcdb2c5c6166cffd4ca60386dc68f9ccc197a9) · [글자와 여백](design/type-spacing.md#current-preview) · [검증 기록](log-2026-12-11.md#collection-spacing)

<a id="album-fit"></a>

2026-12-17 · [도감과 앨범 가독성 수정](https://github.com/crazyjamy/dustgame/commit/c589fd6c740b78af8f9bbd2667fbc75bf20031a0) · [검증](log-2026-12-11.md#album-fit)

<a id="album-1217"></a>

2026-12-17 · 프로젝트 담당자의 도감 바로가기 제거 및 추억 앨범 통합 최종안 테스트 적용 요청. [게임 변경분](https://github.com/crazyjamy/dustgame/commit/5a608d69eb9a1990d67194badaf415dd0372b022) · [테스트 검증](log-2026-12-11.md#album-1217)

2026-12-15 · [5단계 공개 검증](log-2026-12-11.md#public-stage5) · [fbba7c1](https://github.com/crazyjamy/dustgame/commit/fbba7c1816a1db2fb17d6809612b4bd6421efb21) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/49543993138)

2026-12-15 · [5단계 통합 검증](log-2026-12-11.md#integration-56) · [탐험 골드 산정과 지급 코드](https://github.com/crazyjamy/dustgame/blob/5ff4deedb4ec407ad3b15fd05041f4e81d1303c0/web/star-trips.mjs) · 로컬 360px 터치 브라우저에서 귀환 2회 확인

[별 도감 카드 영어 마릿수 공개 배포](log-2026-12-11.md#units-public27)

[별 도감 카드 영어 마릿수 · 테스트판](log-2026-12-11.md#catalog-star-units)

[별 도감 상단·조합 수첩 공개판 한영 확인](log-2026-12-11.md#catalog-public25)

[별 도감 한영 검증과 테스트 커밋](log-2026-12-11.md#catalog-count15)

[명조 적용 범위 공개 배포와 한영 모바일 확인](log-2026-12-11.md#scope-public23)

[이야기·엽서 명조 적용 범위 · 테스트판](log-2026-12-11.md#story-scope15)

[공개 커밋 1d82504](https://github.com/crazyjamy/dustgame/commit/1d8250478c2d70916a2643e881ef83042533e2f9) · [한영 이야기 서체 공개 배포](log-2026-12-11.md#public-fonts21)

<a id="bond-ux-42-source"></a>

## 2026-12-15 · 별 개성·선호 선물 UX 근거

- 프로젝트 담당자 4-1 전수 검토 요청 및 4-2 개선 승인. 이전 저장의 일괄 이관은 요구하지 않으나 기록 삭제는 수행하지 않았다.
- 공개 코드 기준 [18e15ca](https://github.com/crazyjamy/dustgame/commit/18e15ca090b29a7676512296d0b06862ee5feb41): [개성](https://github.com/crazyjamy/dustgame/blob/18e15ca090b29a7676512296d0b06862ee5feb41/web/dust-character.mjs), [생활·친구](https://github.com/crazyjamy/dustgame/blob/18e15ca090b29a7676512296d0b06862ee5feb41/web/dust-life.mjs), [선물](https://github.com/crazyjamy/dustgame/blob/18e15ca090b29a7676512296d0b06862ee5feb41/web/star-gifts.mjs), [반응](https://github.com/crazyjamy/dustgame/blob/18e15ca090b29a7676512296d0b06862ee5feb41/web/portrait-reactions.mjs), [이야기 감정](https://github.com/crazyjamy/dustgame/blob/18e15ca090b29a7676512296d0b06862ee5feb41/web/story-emotions.mjs).
- 테스트 코드 [2dd8868](https://github.com/crazyjamy/dustgame/commit/2dd88685db769df8155c5247b3acbedf78f3271e): [선호 선물 기억](https://github.com/crazyjamy/dustgame/blob/2dd88685db769df8155c5247b3acbedf78f3271e/web/gift-memory.mjs), [50종 회귀 검사](https://github.com/crazyjamy/dustgame/blob/2dd88685db769df8155c5247b3acbedf78f3271e/tests/gift-memory.test.mjs). Vercel success 및 [확인 범위](dust-growth-history.md#bond-ux-42), 테스트 주소 비공개.


2026-12-15 · [게임 변경 4e90536](https://github.com/crazyjamy/dustgame/commit/4e9053638b09023dcaf04d3bed57532777b82fc0) · [한영 서체 검증](log-2026-12-11.md#story-fonts-15)

[친구 기록 안내와 읽기 하단 바 변경](https://github.com/crazyjamy/dustgame/commit/747cd2e7c7eef78c6cc0e5740e9467468ca655b6) · [모바일 검증](log-2026-12-11.md#reader-dock-20261214)

2026-12-14 · [이야기 버튼과 친구 기록 간소화](https://github.com/crazyjamy/dustgame/commit/a75510de16e6a4b90f939607ca54bc0ef5b86436) · [검증](log-2026-12-11.md#reader-controls-20261214)

2026-12-14 · [이야기 하단 버튼 변경](https://github.com/crazyjamy/dustgame/commit/cc63290a19234e6c2793e41509f0f7498c3b20a7) · [검증 기록](log-2026-12-11.md#reader-footer-20261214)

2026-12-14 · [이야기 읽기 공개 배포](https://github.com/crazyjamy/dustgame/actions/runs/49228717484) · [테스트판 및 공개판 플레이 기록](log-2026-12-11.md#reader-public-20261214)

2026-12-14 · [이야기 읽기 테스트 변경](https://github.com/crazyjamy/dustgame/commit/2f457b33a69f8257a905ceb498a726a474903ae1) · [검증 기록](log-2026-12-11.md#reader-position-20261214)

<a id="galaxy-story-copy-20261213"></a>

## 2026-12-13 · 성장 이야기 보완 근거

- 프로젝트 담당자의 전수 검토 후 보완 요청, [공개 기준](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad), [테스트 efc9ff2](https://github.com/crazyjamy/dustgame/commit/efc9ff290ccd463f3a29c38c411e1696bc8e6d44). [rooms 보상 문구](https://github.com/crazyjamy/dustgame/blob/efc9ff290ccd463f3a29c38c411e1696bc8e6d44/web/rooms.mjs), [성장 지도](https://github.com/crazyjamy/dustgame/blob/efc9ff290ccd463f3a29c38c411e1696bc8e6d44/web/galaxy-looks.mjs), [회귀 테스트](https://github.com/crazyjamy/dustgame/blob/efc9ff290ccd463f3a29c38c411e1696bc8e6d44/tests/galaxy-story-copy.test.mjs).
- [NASA 심우주 통신망 현행 공식 링크](https://www.nasa.gov/communicating-with-missions/dsn/) (기존 원본 주소 및 관측 노트 본문 보존). [신규 원고 21편 보완본](galaxy-stories-history.md#revised-stories-20261213) · [보완 및 검증 기록](log-2026-12-11.md#galaxy-story-copy-20261213).

<a id="shelter-qa-20261213"></a>

## 2026-12-13 · 튜토리얼 테스트와 100레벨 검토의 근거

- 프로젝트 담당자 요청 및 기존 원고 보존 승인. [공개 기준 23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad) · [테스트 58424fc](https://github.com/crazyjamy/dustgame/commit/58424fcdf39e4d958ec98c053b8173bdc1815090) · Vercel 배포 success(주소 비공개).
- [Lv.1~100 해금·이야기 전수 검토](galaxy-story-review-20261213.md)에 정책 원본 모듈, 천문학 공식 출처, 개별 레벨의 검토 판단을 연결했다. 실제 웹 확인과 합성 DEV 사전 조건을 구분한다. [테스트 실화면 검증](log-2026-12-11.md#shelter-qa-20261213).

<a id="shelter-story-20261213"></a>

## 2026-12-13 · 튜토리얼과 성장 이야기 원고 출처

- 프로젝트 담당자의 기존 원고 보존 및 별도 문서 정리 요청, 제안 순서 진행 승인(2026-12-13).
- 공개 코드 기준 [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad). [원본 rooms](../raw/2026-12-13-galaxy-story-originals/rooms.mjs), [room-memory](../raw/2026-12-13-galaxy-story-originals/room-memory.mjs), [field-book](../raw/2026-12-13-galaxy-story-originals/field-book.mjs), [star-observations](../raw/2026-12-13-galaxy-story-originals/star-observations.mjs).
- [기존 성장 원고 및 신규 창작 구분](galaxy-stories-history.md) · [기존 튜토리얼 원고](shelter-tutorial.md). 기존 관측 노트가 연결한 천문학 출처는 원문대로 보존했으며 외부 출처의 현재 유효성은 재검증하지 않았다.
- [로컬 후보 작업 및 검증 범위](log-2026-12-11.md#shelter-story-20261213). 공개 코드와 로컬 후보를 혼동하지 않는다.


<a id="growth-map-focus-20261213"></a>

## 2026-12-13 · 은하계 성장 지도 정보 우선순위 근거

- 프로젝트 담당자 2026-12-13 스크린샷 제보(지난 단계·해금 문구·레벨별 비용 반복), 사용자에게 필요한 정보 우선 및 시험/공개 반영 승인.
- 검증된 최종 테스트 [262babc](https://github.com/crazyjamy/dustgame/commit/262babcff5acae1f20073e5d86dda61e404e1093), 공개 [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad), [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49076642997).
- [공개 렌더러](https://github.com/crazyjamy/dustgame/blob/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad/web/dust.mjs) · [지도 CSS](https://github.com/crazyjamy/dustgame/blob/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad/web/galaxy-looks.css) · [회귀 테스트](https://github.com/crazyjamy/dustgame/blob/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad/tests/galaxy-looks.test.mjs) · [공통 컴포넌트 가이드](https://github.com/crazyjamy/dustgame/blob/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad/COMPONENT-GUIDE.md) · [빌드 표기](https://github.com/crazyjamy/dustgame/blob/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad/web/VERSION.json).
- [확정 화면 기준](design/screens-history.md#growth-map-focus-20261213)과 [검증 기록](log-2026-12-11.md#growth-map-focus-public-20261213). 자동 검증, 테스트 브라우저 및 공개 브라우저 실화면, 미확인을 구분한다.

<a id="empty-galaxy-nari-20261213"></a>

## 2026-12-13 · 빈 은하계 나리 추천 비교 근거

프로젝트 담당자의 요청(2026-12-13): 공개 코드의 추천과 [기존 확정 정책](nari-missions-history.md#farewell-missions)을 일치시키고 승인 전에는 원격 반영·배포하지 않는다. 비교 기준 공개 main [f2a0953](https://github.com/crazyjamy/dustgame/commit/f2a095399594e71ba35c7bd67d25835b7668f907), 정책 문서 기준 위키 커밋 64a7cda.

- [추천 로직](https://github.com/crazyjamy/dustgame/blob/f2a095399594e71ba35c7bd67d25835b7668f907/web/progression.mjs): 기존 첫 분기에서 배웅 기록과 보유 0마리만 확인해 재초대를 추천한다.
- [생명주기](https://github.com/crazyjamy/dustgame/blob/f2a095399594e71ba35c7bd67d25835b7668f907/web/star-lifecycle.mjs): 완료 종 및 미완성 종, 같은 UID 재초대.
- [탄생 및 저장 엔진](https://github.com/crazyjamy/dustgame/blob/f2a095399594e71ba35c7bd67d25835b7668f907/web/dust-engine.mjs): 완료 종을 제외한 무료 관측, 50종 완료 시 탄생 제한, 예약/수령.
- [화면 연결](https://github.com/crazyjamy/dustgame/blob/f2a095399594e71ba35c7bd67d25835b7668f907/web/dust.mjs): 나리 오늘의 목표 CTA, 홈 빈 은하계, 관측 팝업과 도감 재초대.
- [테스트 반영 커밋 71c905e](https://github.com/crazyjamy/dustgame/commit/71c905e2bfa6ee1ae76a6965e174483689f96e8c)의 회귀 테스트 `tests/nari-empty-galaxy.test.mjs`. Vercel 상태 success. 새 테스트는 실제 엔진과 화면 함수/마크업을 호출하며 브라우저 실화면 검증과 구분한다.

- [최종 테스트 검증 도구 d8a1f4c](https://github.com/crazyjamy/dustgame/commit/d8a1f4ca3ac73c54244b36d9b0042715a4279922)는 합성 테스트 기록과 반응형 뷰포트로 실제 게임 진입 경로를 확인한다. 공개 브랜치에는 포함하지 않는다.
- [공개 구현 d0c2b71](https://github.com/crazyjamy/dustgame/commit/d0c2b719151e3f05eb8dd1166c2b8a8f377275bd) · [Pages 실행 성공](https://github.com/crazyjamy/dustgame/actions/runs/49075098871). 실제 공개 진입 모듈의 캐시 키와 일반 나리 진입을 확인했다.

[공개 적용 정책](nari-missions-history.md#empty-galaxy-nari-20261213) · [검증 기록](log-2026-12-11.md#empty-galaxy-nari-20261213).

<a id="public-integrated-20261212"></a>

## 2026-12-12 · 5-12 공개 통합 배포 근거

프로젝트 담당자의 공개 승인 및 고양이 개발자 제니의 통합 검증. [2c63413](https://github.com/crazyjamy/dustgame/commit/2c63413be229ecfb7e0f264bf6eb9913c749cec4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48970925406) · [공개 VERSION.json](https://github.com/crazyjamy/dustgame/blob/2c63413be229ecfb7e0f264bf6eb9913c749cec4/web/VERSION.json). 기존 공개 b74f0dc 및 통합 결과의 전체 npm test, 격리 합성 저장 검증과 실제 공개 로딩 기록에 따른다. [검증 결과](log-2026-12-11.md#public-integrated-20261212).

2026-12-13 현행 공개: [f2a0953](https://github.com/crazyjamy/dustgame/commit/f2a095399594e71ba35c7bd67d25835b7668f907) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49064736745) · [VERSION.json](https://github.com/crazyjamy/dustgame/blob/f2a095399594e71ba35c7bd67d25835b7668f907/web/VERSION.json) · [후속 공개 검증](log-2026-12-11.md#farewell-memories-public-20261213). 앱 기본 버전은 1.13.81, 실제 빌드는 별도 식별자로 기록한다.

<a id="perf511"></a>

## 2026-12-12 · 5-11 반복 플레이 검증 근거

[게임 테스트 1e23873](https://github.com/crazyjamy/dustgame/commit/1e238731842642cb6f2b16a10de4c277570b7fcd) · Vercel 배포 (비공개 링크 제거) · [공개 b74f0dc](https://github.com/crazyjamy/dustgame/commit/b74f0dcd884de6f6ab00447781eb52596a9c15a0). 프로젝트 담당자의 다음 단계 요청에 따른 고양이 개발자 제니의 로컬 Chromium/Playwright 반복 검증 및 Vercel DEV 플레이 기록.

재실행 스크립트: [play-session-511.py](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/play-session-511.py). Python Playwright와 Chromium, Node.js를 준비하고 게임 저장소의 테스트 커밋을 체크아웃한 뒤 실행한다. 별도 브라우저 컨텍스트에서 localhost만 연결하며 Lv.30 합성 저장(별 6개, 발견 40/50, 골드 3,210, 반짝이 300)을 생성한다. 일반 저장은 새 컨텍스트에만 존재한다. 아래는 스크립트의 재실행 예시이며 상황에 따라 브라우저 실행 파일을 지정한다.

```sh
python scripts/play-session-511.py --game ../dustgame --input pointer --rounds 4 --idle-seconds 5
python scripts/play-session-511.py --game ../dustgame --input dom --rounds 20 --idle-seconds 35
```

위 스크립트는 같은 검사 절차를 재실행할 수 있게 정리한 것이다. 1회 포인터 실행으로 스크립트 자체의 동작을 확인했다. [검증 기록](log-2026-12-11.md#perf511)

<a id="perf510"></a>

## 2026-12-12 · 5-10 도감 필터와 팝업 비교

[기존 0b90855](https://github.com/crazyjamy/dustgame/commit/0b908551394cfec80a5898c453bb09fa0a240694) · [수정 1e23873](https://github.com/crazyjamy/dustgame/commit/1e238731842642cb6f2b16a10de4c277570b7fcd) · Vercel 배포 (비공개 링크 제거). 회귀 검사 tests/catalog-motion.test.mjs.

<a id="perf59"></a>

## 2026-12-12 · 5-9 스크롤 비교 기준

[이전 5231597](https://github.com/crazyjamy/dustgame/commit/5231597f6c56742e52c858da1f8a66f7aa43dfd4) · [변경 0b90855](https://github.com/crazyjamy/dustgame/commit/0b908551394cfec80a5898c453bb09fa0a240694) · Vercel 배포 (비공개 링크 제거). 회귀 검사는 tests/scroll-performance.test.mjs에 추가했다.

<a id="perf58"></a>

## 2026-12-12 · 5-8 성능 비교 자료

[이전 테스트판 36f6b42](https://github.com/crazyjamy/dustgame/commit/36f6b421a90adc82c25f53fbce385d1aa692c8d0) · [변경 5231597](https://github.com/crazyjamy/dustgame/commit/5231597f6c56742e52c858da1f8a66f7aa43dfd4) · Vercel 배포 (비공개 링크 제거). 기존 저장 생성 기준은 아래 5-7의 공개판 b74f0dc다.

<a id="perf57"></a>

## 2026-12-12 · 5-7 비교 기준

[공개 b74f0dc](https://github.com/crazyjamy/dustgame/commit/b74f0dcd884de6f6ab00447781eb52596a9c15a0) · [테스트 36f6b42](https://github.com/crazyjamy/dustgame/commit/36f6b421a90adc82c25f53fbce385d1aa692c8d0) · 기존 Vercel 성공 (비공개 링크 제거) · [측정 기록](log-2026-12-11.md#perf57)

실험은 공개 작업본에 테스트 web·tests·scripts를 덧씌운 뒤 공개용 테스트 파일을 복원하고 검토용 HTML을 제외했다. 로컬 빌드 식별자를 지정하고 index.html의 모듈 진입점 및 웹 모듈 의존 경로와 dev-scenes의 해당 참조에 동일한 실험용 버전 rc58을 사용했다. 네이티브 전용 동적 모듈은 제외했다. 실험용 버전은 배포 이력이 아니다.

<a id="audit55"></a>

## 2026-12-12 · 5-5 화면 문구 비교 근거

후속 근거는 프로젝트 담당자의 5-5 수정 요청과 [테스트판 변경 및 회귀 테스트](https://github.com/crazyjamy/dustgame/commit/defed1c36bc51b01adb51283dc2bec18a019e044)다.

프로젝트 담당자의 다음 단계 진행 요청에 따라 [5-5 점검](log-2026-12-11.md#audit55)을 진행했다. 기준은 [직전 위키](https://github.com/crazyjamy/lmmwiki/tree/e350e7b294a16bc0a9c3f431f1daaf6542ba8554/wiki)의 [경제·탐험](currency-adventure.md), [나리](nari-missions.md), [화면](design/screens.md) 문서다.

게임 테스트판의 [게임 설명](https://github.com/crazyjamy/dustgame/blob/f5e8463ecdbb101f88c75a780fa534af9bba6dcb/web/dust.mjs#L1318), [성장 안내](https://github.com/crazyjamy/dustgame/blob/f5e8463ecdbb101f88c75a780fa534af9bba6dcb/web/dust.mjs#L3015), [탐험 선택과 출발](https://github.com/crazyjamy/dustgame/blob/f5e8463ecdbb101f88c75a780fa534af9bba6dcb/web/dust.mjs#L3961-L3979), [탐험 상태](https://github.com/crazyjamy/dustgame/blob/f5e8463ecdbb101f88c75a780fa534af9bba6dcb/web/star-trips.mjs#L40-L86), [영문 수량 문구](https://github.com/crazyjamy/dustgame/blob/f5e8463ecdbb101f88c75a780fa534af9bba6dcb/web/en-ui-patterns-b.mjs#L5)를 실제 화면과 대조했다.

<a id="growth54"></a>

## 2026-12-12 · 모아 가격과 5-4 분석 근거

프로젝트 담당자의 모아 영입 비용 80개 확정과 다음 단계 진행 요청 · [변경 전 d5269b4d](https://github.com/crazyjamy/dustgame/tree/d5269b4dbb977e5240d25a03c9e4901404b7a433/web) · [테스트판 f5e8463e](https://github.com/crazyjamy/dustgame/commit/f5e8463ecdbb101f88c75a780fa534af9bba6dcb) · [기준 위키](https://github.com/crazyjamy/lmmwiki/tree/064c4f2563c65ed618ec4e592212350c153f5676/wiki)

[모형](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/content-54.mjs) · [120개 결과](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/content-54-before.csv) · [80개 결과](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/content-54.csv) · [검증](log-2026-12-11.md#growth54)

각 버전의 게임 저장소를 위키와 같은 상위 폴더의 dustgame으로 준비하고 위키 루트에서 Node 24로 `node scripts/content-54.mjs ../dustgame`을 실행한다. 결과는 표준 출력 CSV, 성장 지도는 표준 오류에 기록된다. 9가지 조건에 같은 무작위 시드 1~10을 사용했다. 8시간마다 한 번씩 최대 365일 또는 Lv.100 도달까지 계산했다. 100 도달 시 이후 성장 이야기 수는 종료 시점 값으로 고정한다. 표의 소수 편수는 중앙값이며 시점 단위는 회차다. 빈칸은 미도달이다.

full·half·fixed는 각각 만석·절반·지정 마릿수 상한이다. extra는 90일까지 하루 최대 한 번 여유 자리를 이용한 추가 관측을 포함한다. care는 합치기 없이 5회씩 교감하고 noMerge는 교감과 합치기를 모두 생략한다. 모아를 영입하기 전 반짝이는 다른 곳에 쓰지 않는다. 생산 가구 3종을 우선 강화하고 골드로만 확장한다. 성장 이야기 수는 별 종류와 편 번호별로 한 번이라도 해금한 편수다. 실제 사용자 행동과 이탈률은 측정하지 않았다.


<a id="audit53"></a>

## 2026-12-12 · 5-3 경제 분석 근거

프로젝트 담당자의 다음 단계 진행 요청 · [게임 d5269b4d](https://github.com/crazyjamy/dustgame/tree/d5269b4dbb977e5240d25a03c9e4901404b7a433/web) · [기준 위키](https://github.com/crazyjamy/lmmwiki/tree/97146416989e8cb85335c9bb48e974fdd265ce86/wiki) · [기존 모형](log-2026-12-11.md#balance35) · [재현 스크립트](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-53.mjs) · [시드별 110건 CSV](https://github.com/crazyjamy/lmmwiki/blob/main/scripts/economy-53.csv) · [분석](currency-adventure-history.md#audit53)

게임과 위키 저장소가 같은 상위 폴더에 있을 때 위키 루트에서 Node 24로 `node scripts/economy-53.mjs ../dustgame`을 실행한다. 한 줄에 한 저장의 JSON이 출력된다. CSV의 레벨 도달 회차 공란은 기간 내 미도달, 영입 회차 공란은 미영입이다. Lv.100에 도달하면 이후 레벨은 100으로 집계한다.


<a id="lock52"></a>

## 2026-12-12 · 5-2 저장 오류 수정 근거

프로젝트 담당자의 진단 오류 우선 수정 요청 · [기존 진단](open-questions-history.md#audit52) · [테스트판 변경](https://github.com/crazyjamy/dustgame/commit/d5269b4dbb977e5240d25a03c9e4901404b7a433) · [잠금 구현](https://github.com/crazyjamy/dustgame/blob/d5269b4dbb977e5240d25a03c9e4901404b7a433/web/save-lock.mjs) · [회귀 검사](https://github.com/crazyjamy/dustgame/blob/d5269b4dbb977e5240d25a03c9e4901404b7a433/tests/save-lock.test.mjs) · [검증](log-2026-12-11.md#lock52)


<a id="audit52"></a>

## 2026-12-12 · 5-2 점검 근거

프로젝트 담당자의 5-2 진행 요청 · [기준 위키](https://github.com/crazyjamy/lmmwiki/tree/9d82af1644a2fcc18d910c8b9b6d079bfff99cf8/wiki) · [저장 정책](save-release-history.md#sync52) · [테스트 대상](https://github.com/crazyjamy/dustgame/tree/2df306bb46552d8b0d48a6998ad2dd26a3e7096f/web) · [이전 저장 생성 코드](https://github.com/crazyjamy/dustgame/blob/0896061273b16f7d0932e0e740e7e4565054dd7f/web/dev-scenes.mjs) · 공개 main b74f0dc는 버전만 확인 · [판정](open-questions-history.md#audit52) · [검증](log-2026-12-11.md#audit52)


<a id="sync52"></a>

## 2026-12-12 · 5-1 후속 근거 (테스트판)

프로젝트 담당자의 오류 3건 수정과 검토 4건 추천안 적용 요청 · [진단](open-questions-history.md#audit51) · [게임 변경](https://github.com/crazyjamy/dustgame/commit/2df306bb46552d8b0d48a6998ad2dd26a3e7096f) · [검증](log-2026-12-11.md#sync52)


<a id="audit51"></a>

## 2026-12-12 · 5-1 정책 대조 근거

프로젝트 담당자의 5-1 진단 요청. [위키 기준본](https://github.com/crazyjamy/lmmwiki/tree/8aabc0163b6f37c7b3d055c12da585f18820619e/wiki) · [테스트 08960612](https://github.com/crazyjamy/dustgame/tree/0896061273b16f7d0932e0e740e7e4565054dd7f/web) · [공개 b74f0dc](https://github.com/crazyjamy/dustgame/tree/b74f0dcd884de6f6ab00447781eb52596a9c15a0/web) · [재현 조건과 판정](open-questions-history.md#audit51) · [검증 기록](log-2026-12-11.md#audit51)

<a id="style47"></a>

## 2026-12-12 · 공간별 꾸미기 구현 근거 (4-7 테스트판)

프로젝트 담당자의 4-7 진행 및 이어서 작업 요청 · [테스트 b867cace](https://github.com/crazyjamy/dustgame/commit/b867cace8d705052483c609896dbd62e77f1bf52) · [정책](room-furniture-history.md#style47) · [검증 기록](log-2026-12-11.md#style47)

## 2026-12-11 · 생활 감정/선물/장식 구현 근거

- [테스트 커밋 c181f61](https://github.com/crazyjamy/dustgame/commit/c181f617e00f34a5210691ddf296bb0d620a4c94): web/star-emotion-policy.mjs, web/live-star-motion.mjs, web/star-gifts.mjs, web/star-gift-voices.mjs, web/ornament-variants.mjs, web/dust.mjs, tests/star-life-gifts-variants.test.mjs.
- 프로젝트 담당자 스레드 테스트 적용 승인, 기존 디자인 시트/정책은 이전 기록 유지.

2026-12-10 · [직접 탐사 정책과 루미 기록 공개 동기화](https://github.com/crazyjamy/dustgame/commit/e3538109e9e9a85c7966bfefdab344ffa75a551c) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/48519336134) · [실제 공개 검증 기록](log-2026-12-01.md#public-lumi-survey-sync).

2026-12-10 · 프로젝트 담당자의 루미 개선 승인 및 [테스트 커밋](https://github.com/crazyjamy/dustgame/commit/b71f8031fc753f3e0678b57aa82b16840515d427) · Vercel 배포 (비공개 링크 제거) · [기록 탭 변경](design/screens-history.md#lumi-records-refresh).

2026-12-10 · [기록 탭 표시 순서와 조건](design/screens-history.md#lumi-records-order)은 [공개 게임 구현](https://github.com/crazyjamy/dustgame/blob/cf3dff3/web/dust.mjs#L3275-L3278)을 따른다.

2026-12-10 · [공개 게임 배포](https://github.com/crazyjamy/dustgame/actions/runs/48514753374) · [프로젝트 담당자 요청 발췌](../raw/2026-12-10-collection-expedition/user-request-excerpts.md)와 [미리보기 소스](https://github.com/crazyjamy/dustgame/tree/4fc75bd/web)를 기준으로 수집 카드와 탐험 기록을 정리했다.

2026-12-08 · 프로젝트 담당자의 Vercel 테스트 절차 정식화 요청과 [별빛 창가 테스트 커밋](https://github.com/crazyjamy/dustgame/commit/ac26483cdd611e3365f6ff8c5196cd4a51eae4f6), Vercel 배포 결과 (비공개 링크 제거)를 근거로 [개발·검증 절차](save-release.md#development-workflow)를 확정했다. 자동 검사, 배포 성공과 실제 UI 확인은 별개로 기록한다.

2026-12-08 · [공개 게임 모바일에서 후일담 네 편 역순 읽기](log-2026-12-01.md#public-growth-afterword-fourth-return)로 네 번째 행의 포커스와 목록 펼침·스크롤 복원을 확인했다.

2026-12-08 · [공개 게임 모바일 역순 읽기 검증](log-2026-12-01.md#public-growth-afterword-reverse-return)에서 마지막 열린 후일담의 포커스와 목록 펼침·스크롤 복원을 확인했다.

2026-12-08 · [성장 후일담 연속 읽기 변경](https://github.com/crazyjamy/dustgame/commit/24499e5032576bef796b8878764b2b8967d0ca8c)과 [공개판 모바일 검증](log-2026-12-01.md#public-growth-afterword-sequence) 및 [두 번째 후일담에서 시작한 왕복 검증](log-2026-12-01.md#public-growth-afterword-middle-return)에 열린 후일담 간 이동과 성장 이야기 복귀 결과를 기록했다.

2026-12-08 · [후일담 스크롤 복귀 수정](https://github.com/crazyjamy/dustgame/commit/fee506df7bfc29f3fbc1309fdd9e2c5d96ab1597)과 [공개판 모바일 재검증](log-2026-12-01.md#public-afterword-scroll-return)에 두 시작 위치의 측정값을 기록했다.

2026-12-08 · [이야기 복귀 수정 소스](https://github.com/crazyjamy/dustgame/commit/9b4d652f5789617c074d18884b261e6fe5ad71d0)와 [공개판 모바일 재검증](log-2026-12-01.md#public-story-return-fixed) 및 [세 편 연속 읽기 후 복귀](log-2026-12-01.md#public-story-sequence-return)에 세 목록의 스크롤·포커스·펼침 복원 결과를 기록했다.

2026-12-08 · [이야기 목록 공개 소스](https://github.com/crazyjamy/dustgame/commit/b0f402294ab2da0f2c5c530a77293bb34c371881)와 [테스트 게임 모바일 검증](log-2026-12-01.md#story-list-mobile-check), [공개 게임 모바일 검증](log-2026-12-01.md#public-story-list-mobile-check), [읽기 후 복귀 검증](log-2026-12-01.md#public-story-list-mobile-return)을 근거로 이야기 행과 화면별 행동을 정리했다.

2026-12-08 · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/cfe851f)과 [컴포넌트 가이드](https://github.com/crazyjamy/dustgame/blob/cfe851f/COMPONENT-GUIDE.md)를 기준으로 보유 설치물 카드의 글자, 버튼과 접이식 안내를 정리했다.

2026-12-07 · [별모빌 안내와 명도 변경](https://github.com/crazyjamy/dustgame/commit/63a194af) 및 [복원 보상 판정](https://github.com/crazyjamy/dustgame/blob/63a194af/web/room-memory.mjs)을 기준으로 장식 획득과 표시 방식을 정리했다.

2026-12-07 · [공개 게임의 엽서 빈 상태 변경](https://github.com/crazyjamy/dustgame/commit/684f1263)을 기준으로 네 구역의 안내 표시 방식을 갱신했다.

2026-12-07 · [엽서 탭 개편 공개 코드](https://github.com/crazyjamy/dustgame/blob/b2a4a356/web/dust.mjs)와 [버전 명세](../raw/2026-12-07-story-postcards/VERSION.json)를 근거로 두 탭 구성과 수집 장수 기준을 갱신했다.

<a id="nari-mission-source"></a>


<a id="homecoming-inventory-source"></a>

## 2026-12-07 · 귀가의 별모빌 보유 카드와 귀환

2026-12-08 공개 빌드 **1.13.81-1ace3839**의 카드 문구와 조작 기준은 [게임 컴포넌트 가이드](https://github.com/crazyjamy/dustgame/blob/1ace3839/COMPONENT-GUIDE.md)에서 확인할 수 있다.

공개판에서 확인한 좌표와 두 차례 귀환의 수집 수는 [검증 기록](log-2026-12-01.md#homecoming-inventory-check)에 남겼다. 구현과 대조할 때는 [귀환 연출·기념 엽서 변경](https://github.com/crazyjamy/dustgame/commit/24e19493)과 [보유 설치물 카드 변경](https://github.com/crazyjamy/dustgame/commit/55eeb99f)을 참고한다.

## 2026-12-07 · 별빛 임무지기 나리의 미션 정책

이번 개편의 공개 빌드는 `1.13.81-cb523dae`다. [공개 버전 명세](../raw/2026-12-07-nari-missions/public-release-VERSION.json) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/cb523dae)

개편 전 공개 웹판 [버전 응답 원본](../raw/2026-12-07-nari-missions/live-VERSION.json)이 가리킨 빌드는 `1.13.81-72af99ed`다. [해당 소스 커밋](https://github.com/crazyjamy/dustgame/tree/72af99edef6622dea46f85d7e50c5fb38013593f/web)에서 [목표 추천](../raw/2026-12-07-nari-missions/progression.mjs)과 [설치물 획득 조건](../raw/2026-12-07-nari-missions/furniture-quests.mjs)을 원본으로 보관했다. [미션 정책](nari-missions.md)에 부탁·이야기 수령과 화면 구성의 근거도 연결했다.

2026-12-07 · 프로젝트 담당자가 테스트판 417까지 논의한 은하계·별 정책과 화면의 공개 배포를 승인했다. 변경 범위는 초반 확장, 상점·성장 지도, 개별 성장과 배웅, 설정의 연습 장면이다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/10d7c32d2dda987e4edfd02bdabef898c29309e1)

<a id="galaxy-companion-test"></a>

## 2026-12-07 · 은하계 자리와 남은 별의 테스트 기준

프로젝트 담당자는 이 스레드에서 논의한 은하계 기준을 위키에 보완하고 확정한 별 정책을 테스트판에 반영하도록 요청했다. 자리 수와 재화는 테스트 소스의 은하계 레벨표, 종별 탄생 마감과 개별 배웅은 [앞선 기획 결정](#individual-farewell-source)을 근거로 했다. 성장 6점과 추억을 다시 여는 경로는 테스트판 416에서 시험한 구현값이다. [단계별 확장 비용](room-furniture-history.md#early-expansions) · 테스트 장면 (비공개 링크 제거) · [검증 기록](log-2026-12-01.md#galaxy-companion-test)

<a id="individual-farewell-source"></a>

## 2026-12-07 · 남은 별의 성장과 배웅 결정 근거

프로젝트 담당자가 같은 종류의 별이 서로 다른 수로 남는 상황을 제기하고, 첫 배웅과 이후의 개별 배웅을 구분하는 제안을 승인했다. 승인 요청 원문은 “제안한 정책으로 정리해서 위키에 정리해줘”이다. [확정한 정책](dust-growth-history.md#individual-farewell) · [기존 마지막 관측 공개 변경](https://github.com/crazyjamy/dustgame/commit/1baeeed3da8a8ac2c169c3ccacc1c22e02fbd087)

## 2026-12-06 · 작은 상점의 확장 카드

프로젝트 담당자가 제공한 Lv.3 상점 화면과 기존 진행률·카드 하단 버튼 가이드, 테스트판 415의 브라우저 실측을 기준으로 정리했다. [표시 기준](design/components-history.md#shop-galaxy-card) · [확인 기록](log-2026-12-01.md#shop-galaxy-ui-test)

## 2026-12-06 · 초반 은하계 확장 비용

프로젝트 담당자가 제보한 재화 적립 속도 차이와 첫 두 확장에 대한 테스트 승인, 테스트판 414 소스 `86b79049`, 기존 저장과 DEV 장면의 재접속 확인을 근거로 기록했다. [정책과 가격표](room-furniture-history.md#early-expansions) · [검증 결과](log-2026-12-01.md#early-expansion-test)

## 2026-12-06 · DEV 모드 전용 팝업

프로젝트 담당자가 DEV 켜기·끄기와 원하는 장면 선택을 한 팝업에 배치하고 위키에 정책으로 기록하도록 요청했다. [확정 정책](save-release.md#dev-scenes) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/949f9b02d0b565507783924ef19b8313be38c14d)

## 2026-12-06 · 공개판 DEV 장면 선택 근거

프로젝트 담당자가 공개 게임 설정에 DEV 스위치를 두고 테스트 사이트의 장면 선택을 이용할 수 있도록 요청했다. 테스트판 412의 장면 목록을 기준으로 공개판의 별·재화·엽서 저장 경로와 연습 종료 후 복귀를 확인했다. [정책과 확인 경로](save-release.md#dev-scenes) · [공개 변경](https://github.com/crazyjamy/dustgame/commit/48e282ecc7e8c67274ea4b584cf71e2148acf099) · [장면별 테스트](https://github.com/crazyjamy/dustgame/blob/48f91ccfff475e482ce435d755c6fc229890116e/tests/dev-scenes.test.mjs)

<a id="final-postcard-sources"></a>

## 2026-12-06 · 마지막 관측 정책과 엽서 원고

- 2026-12-06 프로젝트 담당자가 오늘 논의한 성장 정책 전체와 엽서의 5% 빛 반응, 글자 고정을 공개 게임에 반영하도록 확정했다. [공개 변경](https://github.com/crazyjamy/dustgame/commit/1baeeed3da8a8ac2c169c3ccacc1c22e02fbd087) · [성장 완료와 저장 처리](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/web/star-lifecycle.mjs) · [50종 회귀 검증](https://github.com/crazyjamy/dustgame/blob/ef386478adce413d2361d02a2074cdfb4908d668/tests/final-observation.test.mjs)
- 기획 근거는 [전체 50종 공통 정책과 종류별 관측 소재](../raw/2026-12-06-final-observation/policy-ko.md)에 보관했다.
- [한국어 원고](../raw/2026-12-06-final-observation/postcards-ko.md)와 [영어 원고](../raw/2026-12-06-final-observation/postcards-en.md)에 마지막 이야기, 이전 별의 앞면, 새 별의 뒷면, 루미의 천문 노트와 각 출처를 수록했다.
- 게임의 50종 식별자와 양 언어 원고를 대조했다. 테스트판 400 소스에서 솔라의 한국어 엽서 앞뒷면과 관측 노트, 유로파의 영어 엽서 앞뒷면과 출처 링크를 브라우저에서 확인했다. 기존 자동 테스트 202개가 통과했다. [위키 정책](dust-growth-history.md#final-observation) · 테스트판 엽서 (비공개 링크 제거)

<a id="settings-navigation-public"></a>

## 2026-12-04 · 공개판 설정 탐색과 설치물 효과표 확인

공개 빌드 **1.13.81-fa0d4e34**. 360×640·390×844·1280×800 브라우저에서 한국어·영어로 이전 공개판의 설치물 20종과 Lv.1·Lv.10 효과 및 설명을 대조했다. 소리와 설치물 효과 팝업의 크기가 같고 마지막 행까지 스크롤해도 헤더가 유지됐다. 헤더 화살표·브라우저 뒤로가기·Escape로 목록의 스크롤과 포커스를 복원하고, ×로 게임에 복귀하는 동작을 확인했다.

처음 안내 다시 보기, 성장과 골드 안내, 자세한 게임 설명, 라이선스, 성장 지도 안의 이야기, 불러오기·복구 미리보기, 새로 시작 확인을 각각 열고 돌아왔다. 소리·화면 설정은 새로고침 뒤에도 유지됐다. 공개판 자동 테스트 38개 통과. [게임 소스](https://github.com/crazyjamy/dustgame/commit/fa0d4e34f30aff4284da28dfc604f202539d3de4) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47312775517) · [설정 팝업 기준](design/components.md#settings-popup-back)

<a id="furniture-effects-popup-test"></a>

## 2026-12-04 · 테스트판 377 설치물 효과 팝업 검증

소스 `7eab913`. 테스트판 376의 펼침 목록과 새 팝업의 안내 문구 및 설치물 20종의 Lv.1·Lv.10 효과를 한국어·영어에서 대조했다. 360×640, 390×844, 1280×800 화면에서 소리 설정 팝업과 크기가 일치했다. 마지막 행까지 스크롤해도 헤더가 제자리에 있고, 뒤로가면 목록 위치와 선택 항목이 복원됐다. Escape·브라우저 뒤로가기와 ×로 게임 복귀도 확인했다. 자동 테스트 198개 통과. [설정 팝업 기준](design/components.md#settings-popup-back)

<a id="settings-popup-back-test"></a>

## 2026-12-04 · 설정 하위 팝업 탐색 검증

테스트판 376, 소스 `6e11ec8`. 360×640·390×844·1280×800 브라우저에서 한국어·영어로 설정 하위 화면 아홉 곳을 열고 돌아와 항목 포커스와 목록 스크롤 위치가 복원되는지 확인했다. 성장 지도 안의 이야기에서 두 단계 뒤로가기, 안내 네 장 중 페이지 이동과 헤더 뒤로가기 구분, 브라우저 뒤로가기와 Escape, ×로 게임 복귀를 확인했다. 효과음·음량·움직임·반짝이 설정은 새로고침 뒤에도 유지됐다. 첫 방문 안내와 별 상세에서 직접 여는 골드 안내의 헤더도 확인했다. 자동 테스트 198개 통과. [설정 팝업 기준](design/components.md#settings-popup-back)

<a id="settings-ui-public"></a>

## 2026-12-04 · 처음 안내와 설정 공개판 확인

공개 빌드 **1.13.81-24410ed1**. 공개판 코드로 360×640·390×844·1280×800 브라우저에서 나리 임무와 안내 다시 보기의 크기를 비교하고, 네 장의 이전·다음 버튼과 8px 원형 표시를 확인했다. 설정 행의 44px 터치 영역과 16px 항목명, 언어별 버튼 이름, 기록 내보내기, 불러오기·복구 미리보기와 취소를 확인했다. 공개판 자동 테스트 38개 통과.

공개 주소의 버전과 HTML·스타일·게임 및 아이콘 모듈을 릴리스 파일과 대조했다. 공개 게임에서 설정 → 처음 안내 다시 보기로 들어가 원형 점과 페이지 이동을 확인했다. [게임 소스](https://github.com/crazyjamy/dustgame/commit/24410ed11f381bec6e2f1b7de7a324cc0c6d905c) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47308506927)

<a id="settings-ui-test"></a>

## 2026-12-04 · 테스트판 375 설정과 안내 검증

소스 `e7ef2ea`. 360×640·390×844·1280×800 브라우저에서 설정 상하단 행의 글자 크기·아이콘 정렬과 최소 44px 높이를 확인했다. 한국어·영어에서 안내 네 장을 왕복해 점 네 개가 모두 8×8px을 유지하고 현재 장과 화면 읽기용 이름이 함께 바뀌는 것을 확인했다. 소리·효과 펼침, 설치물 표, 기록 파일 내려받기, 키보드로 파일 선택 후 불러오기 미리보기·취소, 새로 시작 확인창에서 돌아가기를 검사했다. 모바일·PC의 은하계·도감·보관함·상점에서 실제 글자 크기를 비교했다. 자동 테스트 198개 통과. [설정과 안내](design/components.md#settings-action-rows) · [글자 크기](design/type-spacing-history.md#settings-guide-type)

<a id="welcome-replay-test"></a>

## 2026-12-04 · 처음 안내 다시 보기 검증

테스트판 374, 소스 `1cd23c3`. 프로젝트 담당자의 팝업 크기 통일과 아이콘 버튼 요청을 반영했다. ‘작은 기록과 설정 → 처음 안내 다시 보기’에서 네 장을 왕복하고 닫았다. 360×640, 390×844, 1280×800 화면에서 팝업 실측 크기는 각각 336×616, 366×700, 500×700px로 나리 임무와 같았다. 한국어·영어의 버튼 이름, 44×44px 터치 영역, 페이지 표시 위치를 확인했다. 새 플레이에서는 첫 안내를 거쳐 은하계에 진입했다. 자동 테스트 198개 통과. [컴포넌트 기준](design/components-history.md#welcome-replay)

<a id="popup-cue-shimmer-test"></a>

## 2026-12-04 · 별·가구 안내 모션 테스트

공개 빌드 **1.13.81-e2b9e94e**. 공개판 자동 테스트 38개 통과. 공개 주소의 버전 정보와 HTML·스타일·모션 모듈을 릴리스 파일과 대조했다. 공개 게임의 기존 솔라 빛방울을 눌러 단서의 색과 재생 시간을 확인했다. 행성 고리를 다시 열어 다음 레벨 → 장식 재료 → 두 줄 모두 정지 순서를 브라우저에서 확인했다. [게임 소스](https://github.com/crazyjamy/dustgame/commit/e2b9e94ed5223eaa4fcbffccb8fb641db236345a) · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/47302733341)

테스트판 373, 소스 `79314d0`. 헬리아와 미세중력 온실을 눌러 쉬머 중심색과 순차 재생을 브라우저에서 확인했다. 자동 테스트 198개 통과.

테스트판 372, 소스 `2fb15f5`. 일반 모드의 유로파 팝업을 닫았다 다시 열어 같은 단서의 재생을 확인했다. DEV 장면에서는 미세중력 온실의 ‘다음 레벨’에서 빛이 이동하는 동안 ‘장식 재료’는 정지했고, 순서가 넘어간 뒤 마지막에는 두 문장 모두 멈췄다. 기존 자동 테스트 198개 통과.

프로젝트 담당자의 동시 재생·속도·색감 수정 요청. 테스트판 371, 소스 `7121a67`. 같은 소스의 브라우저 DEV ‘가구 장식 제작’ 장면에서 솔라와 미세중력 온실을 눌러 안내의 활성 문장, 재생 간격과 정지를 확인했다. 테스트 게임 (비공개 링크 제거) · [디자인 기준](design/motion-history.md#popup-cue-shimmer)

## 2026-12-04 · 공개판 탐험 재료와 이야기

[한국어·영어 원고](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/travel-chapters.mjs) · [탐험 조건과 보상](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/star-trips.mjs) · [공개 원화](https://github.com/crazyjamy/dustgame/blob/0cd592f85b89df412727f007abf876f319c76552/web/space-items.mjs) · [실제 혜성 먼지의 감람석](https://ntrs.nasa.gov/citations/20220009318) · [달 현무암 표본](https://www.lpi.usra.edu/lunar/missions/apollo/apollo_15/samples/)

<a id="ornament-layout-source"></a>

## 2026-12-03 · 가구 장식 단서와 버튼 배치

두 버전 통일 후 테스트판 자동 검사 198개가 통과했다. 가구 23종의 Lv.1 제작 제한, Lv.2의 재료 부족·충족, 최초 제작 비용, 저장 복원과 무료 재장착을 확인했다.

이전 비교 기록 · 테스트판 347의 소스 `458dde38`에서 장식 제작 레벨, 재료 조건, 제작·관리 버튼의 표시 분기를 대조했다. 테스트판에서 검토한 배치를 공개판의 23종 가구에 적용했다. 공개판 소스의 브라우저 검증에서 보관함 → 보유 설치물 → 나무 스툴 Lv.2 → 잎새 발판 제작·장착을 확인했다. 새로고침 뒤 장식 관리에서 장착 상태를 다시 확인했다. 자동 테스트 38개가 통과했다. 장식 테스트는 각 가구의 레벨과 재료 조건, 최초 제작 비용, 저장 복원과 무료 재장착을 확인한다. [공개 소스 변경](https://github.com/crazyjamy/dustgame/commit/f2b7660f7870221474f94ea7593c6c3d2fdd29dd) · [가구 장식 정책](room-furniture-history.md#furniture-customization)

<a id="main-section-motion-source"></a>

## 2026-12-03 · 메인 화면과 탭 전환

비공개 테스트 소스 `0b22fa78` 기준. Chrome 데스크톱과 390px에서 도감·보관함·상점 진입, 월간 엽서 탭, 도감 필터, 상점 재료 바로가기, 은하계 복귀를 확인했다. 같은 상점 화면을 다시 열었을 때와 시스템 동작 줄이기를 켰을 때의 재생 생략도 확인했다. 테스트판 자동 검사 198개 통과. [디자인 가이드](design/motion-history.md#popup-section-motion)

<a id="popup-section-motion-source"></a>

## 2026-12-03 · 팝업 섹션 모션 토큰

비공개 테스트판 소스 `56f5282b`의 토큰과 섹션 선택 코드를 원본으로 보관했다. 테스트판 자동 검사 198개가 통과했다. Chrome 데스크톱·390px에서 첫날 안내, 별·설치물 빠른 팝업, 별 상세, 조합, 수첩, 임무·탐험 탭, 설정과 확인창을 열었다. 기본 지연과 각 섹션의 재생 시간을 확인하고, 간격 30ms·상한 65ms로 바꾸었을 때 계산값도 확인했다. 시스템 동작 줄이기에서 순차 등장이 생략되는 것을 확인했다. 이번 검증은 브라우저에서 수행했다. [토큰 선언](../raw/2026-12-03-popup-section-motion/motion-tokens.css) · [섹션 선택 코드](../raw/2026-12-03-popup-section-motion/interaction-motion.mjs) · [디자인 가이드](design/motion-history.md#popup-section-motion)

## 2026-12-03 · 공개 게임 라이선스

공개 게임 커밋에서 [자체 제작물 이용 조건](../raw/2026-12-03-game-license/LICENSE)과 [라이선스·출처 목록](../raw/2026-12-03-game-license/LICENSES.md)을 원본 그대로 보관했다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/a9fd42e) · [위키 이용 안내](design/art-icons-history.md#game-licenses)

## 2026-12-02 · 탭 스크롤 여백 승인

프로젝트 담당자가 테스트판에서 확인한 스크롤 여백의 공개 게임·가이드 적용을 요청했다. [탭 콘텐츠 여백](design/tokens-history.md#tab-content-spacing) · [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/14fd799e58721e375fa6a146d126d72ef30b9b1c)

## 2026-12-02 · 오늘 밤 별자리 위젯 최종 승인

프로젝트 담당자가 ‘오늘 밤 별자리’ 위젯의 구현을 요청하고, 시뮬레이터 확인 뒤 최종 승인과 위젯 디자인·정책의 위키 정리를 요청했다. [승인 원문](../raw/2026-12-02-widget-ideas/approval.md) · [게임 커밋 d7db51e](https://github.com/crazyjamy/dustgame/commit/d7db51e) · [앱 위젯](widget-ideas.md#widget-policy)

## 2026-12-02 · 앱 위젯 아이디어 요청

프로젝트 담당자가 앱 위젯의 개발 방법을 묻고 아이디어 정리를 요청했다. 위젯 후보는 기존 위키의 탐험·별자리·성장·저장 기록을 근거로 한 AI 제안이다. [요청 원문](../raw/2026-12-02-widget-ideas/request.md) · [앱 위젯 아이디어](widget-ideas.md)

## 2026-12-02 · 가구 꾸미기 요청과 확인 범위

프로젝트 담당자가 적용 대상과 강화 후 이용 방향을 제시했다. 테스트판 312의 도안과 비용 및 검증 범위를 주제 문서에 기록했다. [요청 원문](../raw/2026-12-02-furniture-customization/request.md) · [방과 가구](room-furniture-history.md#furniture-customization)

작업 중 게임 저장소의 로컬 `design-preview/`에 만든 가구 23종의 장식 전후 비교 그림을 옮겨 보관했다. 원문 자료가 아니라 작업 산출물이다. [장식 도안 그림 PNG](../raw/2026-12-02-furniture-customization/furniture-designs.png) · [SVG](../raw/2026-12-02-furniture-customization/furniture-designs.svg)

<a id="grouped-list-surfaces"></a>

## 2026-12-02 · 목록 그룹과 면의 밝기 검토 근거

프로젝트 담당자가 제시한 두 모바일 목록 화면에서 한 그룹의 공통 바탕, 행 배치와 묶음 하단의 행동을 참고했다. 공개 게임 빌드 1.13.81-0508129e의 색상 선언과 목록·완료 상태 스타일을 대조했다. 대비 값은 단색 조합을 계산한 값이다. [색상 토큰](https://github.com/crazyjamy/dustgame/blob/0508129e/web/color-tokens.css) · [나리·생활 수첩·탐험 화면 스타일](https://github.com/crazyjamy/dustgame/blob/0508129e/web/galaxy-theme.css) · [공통 기록 카드](https://github.com/crazyjamy/dustgame/blob/0508129e/web/journal-components.css)

<a id="motion-tokens"></a>

## 2026-12-01 · 공통 모션 토큰

공개 웹 게임 빌드 **1.13.81-79f21877**. 공개 주소에서 버전 파일과 진입 HTML, 관련 CSS 3개·스크립트 2개를 내려받아 배포 소스와 바이트 단위로 일치함을 확인했다. [공개 버전 파일 사본](../raw/2026-12-01-motion-tokens/live-VERSION.json) · [공개 토큰 CSS](https://github.com/crazyjamy/dustgame/blob/79f2187726a9535e7e342be21d86196a562ffa04/web/motion-tokens.css) · [배포 결과](https://github.com/crazyjamy/dustgame/actions/runs/46609142073)

실게임 주소의 임시 브라우저 프로필에서 저장된 모험·별자리 엽서 열기, 320px 터치의 첫 탭과 취소, 기기·게임 동작 줄이기, 화면 효과 끄기를 확인했다. 데스크톱에서는 도감 아이콘의 호버·키보드 포커스·타일 시차·재생 종료를 확인했다. 배포 전 공개 소스 자동 테스트 26개가 통과했다.

프로젝트 담당자가 공유한 [Material 3 모션 명세](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs)와 [Material Web v0.192 웹 토큰](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)에서 시간 16단계와 표준·강조 곡선을 확인했다. 버튼, 엽서, 이야기, 아이콘의 기존 시간은 [게임 스타일](https://github.com/crazyjamy/dustgame/blob/84bca1d/web/galaxy-theme.css)과 [아이콘 재생 코드](https://github.com/crazyjamy/dustgame/blob/84bca1d/web/ui-icons.mjs)를 대조했다.

비공개 테스트 소스 `9649aaf1`의 [토큰 선언 사본](../raw/2026-12-01-motion-tokens/motion-tokens.css)을 보관했다. 해당 버전의 로컬 브라우저 검증에서 320px 터치로 모은 엽서 열기, 터치 취소, 시스템 동작 줄이기와 데스크톱 호버 재생을 확인했다. 테스트판 자동 검사 190개 통과 후 비공개 배포를 확인했다. [선택 기준](design/motion-history.md#motion-tokens)

## 2026-12-01 · 엽서와 아이콘 터치 반응 공개

공개 빌드 **1.13.81-4a17d0e8**. 엽서 터치의 시작·해제·취소, 동작 줄이기, 아이콘 재생과 첫 탭 이동을 브라우저 에뮬레이션에서 확인했다. 자동 검사 26개 통과. 같은 소스를 iOS 앱에 동기화하고 iPhone 18 Pro 시뮬레이터 실행과 Release 아카이브 생성을 확인했다. App Store Connect 업로드는 Xcode 계정 접근 권한 부족으로 중단됐다. [공개 배포 기록](https://github.com/crazyjamy/dustgame/actions/runs/46604782026)

<a id="public-postcards"></a>

## 2026-12-01 · 엽서 개편 공개판

프로젝트 담당자의 최종 배포 요청에 따라 테스트판의 엽서 변경을 공개 게임에 통합했다. [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/5e9dced4b663a685ee858e0fe2f19c16820b9e78) · [배포 빌드 파일](../raw/2026-12-01-public-postcards/live-VERSION.json) · [공통 컴포넌트 기준](https://github.com/crazyjamy/dustgame/blob/5e9dced4b663a685ee858e0fe2f19c16820b9e78/COMPONENT-GUIDE.md)

## 2026-12-01 · 엽서 필터 배치 검토 (비공개 테스트판)

프로젝트 담당자의 615px 엽서 화면 코멘트와 테스트 소스 `3a2ff650`의 엽서 선택기·필터 스타일을 기준으로 기록했다. [디자인 가이드](design/screens-history.md#collection-postcard-tabs)

<a id="storage-postcards"></a>

## 2026-12-01 · 도감의 엽서 탭과 공통 카드

프로젝트 담당자가 보관함 통합 열람을 요청한 뒤 도감의 모험 엽서 아래에 별자리 엽서 탭을 두는 방식으로 위치를 변경했다. 위치를 변경한 테스트 소스는 `57c27c48`이다. 이어 프로젝트 담당자의 명칭·탭 재검토 요청으로 테스트 소스 `365998dc`에서 도감 메뉴는 ‘엽서’, 종류는 ‘모험 / 별자리’로 줄이고 모험 필터를 접었다. 이후 입력 방식 재검토 요청에 따라 테스트 소스 `54cc0659`에서 장소 Select와 미수집 Switch를 직접 표시한다. 테스트판에서 가져온 [공통 카드 소스](../raw/2026-12-01-storage-postcards/star-record-card.mjs)와 [월간 완성 판정 및 앨범 조회 소스](../raw/2026-12-01-storage-postcards/monthly-sky.mjs)를 보관했다. [디자인 기준](design/screens-history.md#storage-postcard-album)

<a id="share-preview"></a>

## 2026-12-01 · 링크 공유 미리보기 공개 빌드

S41 · 공개 주소에서 받은 [버전 파일](../raw/2026-12-01-share-preview/live-VERSION.json)이 빌드 **1.13.81-5bcf25d8**의 저장소 파일과 바이트 단위로 일치한다. [게임 변경](https://github.com/crazyjamy/dustgame/commit/5bcf25d887df1f32a28cc8a1f75033f91db7a12f) · [배포 기록](save-release-history.md#share-preview)

<a id="public-549dfa07"></a>

## 2026-12-01 · 공개 빌드 1.13.81-549dfa07 버전 파일

S40 · 공개 주소에서 받은 [버전 파일](../raw/2026-12-01-public-549dfa07/live-VERSION.json)을 보관했다. 게임 저장소 `main`의 `web/VERSION.json`(커밋 `9678085`)과 바이트 단위로 일치한다. 복사 방지 기록의 근거는 [게임 커밋 f72b469](https://github.com/crazyjamy/dustgame/commit/f72b46961782044ea803013257304e38845eab29)의 `web/dust.mjs`·`web/galaxy-theme.css` 변경이다. [배포 확인](save-release-history.md#public-549dfa07) · [복사 방지](design/principles.md#copy-guard)

## 2026-12-01 · 탐험 수첩과 별빛 임무

프로젝트 담당자가 같은 날 테스트한 루미·나리 변경의 공개 반영을 승인했다. [공개 게임 변경](https://github.com/crazyjamy/dustgame/commit/549dfa07486d912c70d301c12c1ae09fb104f082) · [검증 기록](log.md) · [공개 게임](https://crazyjamy.github.io/dustgame/)

<a id="postcard-titles"></a>

## 2026-11-30 · 모험 엽서 제목과 공통 UI

S39 · 게임에서 가져온 [한·영 제목 원본](../raw/2026-11-30-postcard-titles/postcard-titles.mjs), [컴포넌트 가이드 원본](../raw/2026-11-30-postcard-titles/COMPONENT-GUIDE.md), 공개 주소에서 받은 [버전 파일](../raw/2026-11-30-postcard-titles/live-VERSION.json)을 보관했다. 위키의 제목 표는 별 ID와 항로 ID를 기준으로 원본과 대조했다. [게임 소스 커밋](https://github.com/crazyjamy/dustgame/commit/434e6564328c004b331f3bf77ba6dfb16444ef1c) · [배포 검증](save-release-history.md#postcard-release)

## 2026-11-30 · 디자인·라이선스 공개 빌드

S38 · 공개 게임에서 받은 [버전 파일](../raw/2026-11-30-public-game-design/live-VERSION.json)이 빌드 **1.13.81-db864d7d**의 저장소 파일과 바이트 단위로 일치한다. [배포 실행](https://github.com/crazyjamy/dustgame/actions/runs/46360603478) · [확인 범위](save-release-history.md#public-game-design)

<a id="local-game-licenses"></a>

## 2026-11-30 · 로컬 테스트판 라이선스와 출처

S37 · 게임 작업본에서 [전체 목록](../raw/2026-11-30-game-licenses/LICENSES.md), [아이콘 가이드](../raw/2026-11-30-game-licenses/ICON-GUIDE.md), 목록에서 연결한 배포용 라이선스 원문을 보관했다. 모바일 범위는 npm 잠금 파일, Swift 패키지 고정 버전과 Android 릴리스 실행 의존성을 기준으로 확인했다. [설정 메뉴와 디자인 가이드](design/art-icons-history.md#game-licenses)

## 2026-11-30 · 게임 조작 아이콘

S36 · 로컬 웹 테스트판의 [아이콘 가이드 사본](../raw/2026-11-30-icon-motion/ICON-GUIDE.md)과 [useAnimations 3.1.1 배포본 라이선스](../raw/2026-11-30-icon-motion/web/assets/useanimations-LICENSE.txt). [적용 규칙](design/art-icons-history.md#game-icon-motion)

<a id="local-growth-spacing"></a>

## 2026-11-30 · 로컬 테스트판의 화면 간격과 별 성장 원화

S35 · 프로젝트 담당자의 요청에 따라 게임 작업본의 [간격과 성장 디자인 기준](../raw/2026-11-30-growth-spacing/COLOR-TOKENS.md)과 [별 윤곽 원본](../raw/2026-11-30-growth-spacing/star-art.mjs)을 보관했다. 두 파일은 게임 기준 커밋 `f31c42a` 위에서 수정한 로컬 테스트판의 사본이다. [디자인 가이드](design/art-icons-history.md#star-growth-shapes)

## 2026-11-30 · 화면 코멘트 반영 공개 배포

S34 · `crazyjamy/dustgame` `main` `f31c42a`(소스 `40e8e83`) 공개 배포 후 공개 주소에서 받은 `VERSION.json` 원본. 저장소 파일과 바이트 단위로 같다. [라이브 버전 파일](../raw/2026-11-30-comment-release/live-VERSION.json) · [배포 결과](save-release-history.md#public-comment-release)

## 2026-11-30 · 로컬 화면 코멘트

S33 · 프로젝트 담당자가 로컬 테스트 화면에 단 코멘트 원본(`feedback.json`, 2026-11-30 01:13 UTC 시점 사본). 각 코멘트의 요청 문장, 대상 요소, 화면 상태, 처리 답변을 담는다. 저장 도구는 게임 저장소 밖의 로컬 코멘트 서버다. [코멘트 원본](../raw/2026-11-30-screen-comments/feedback.json) · 같은 날 이후 코멘트까지 담은 사본 [feedback-2.json](../raw/2026-11-30-screen-comments/feedback-2.json)

## 2026-11-30 · 별자리 달력 공개 배포

S32 · 달력의 가독성과 다음 행동 안내를 개선하고 공개 게임에 배포해 달라는 프로젝트 담당자의 요청을 근거로 기록했다. 320px 로컬 플레이와 공개 게임에서 확인한 범위는 배포 문서에 구분해 남겼다. 버전 JSON은 공개 주소에서 받은 원본이다. [게임 커밋](https://github.com/crazyjamy/dustgame/commit/048cca41bae3a05b69bb12f029effacb570ea262) · [GitHub Actions](https://github.com/crazyjamy/dustgame/actions/runs/46335050737) · [1.13.81-a2af2a36 버전 파일](../raw/2026-11-30-sky-calendar/live-VERSION.json) · [검증 범위](save-release-history.md#public-sky-calendar)

## 2026-11-29 · 공개 빌드 표기

S31 · 공개 주소에서 받은 `VERSION.json` 원본. 빌드 `1.13.81-88f9a59f`, 게임 커밋 `117de80` 배포 후. [라이브 버전 파일](../raw/2026-11-29-build-88f9a59f/live-VERSION.json)

## 2026-11-29 · 게임 공개 배포

S30 · `crazyjamy/dustgame` `main` `88f9a59` 공개 배포. `live-VERSION.json`은 공개 주소에서 받은 원본이다. `deploy-record.json`은 push·Actions·라이브 확인 결과를 전사한 기록이다. [공개 결과](save-release-history.md#platform-structure)

근거 · [라이브 버전 파일](../raw/2026-11-29-public-release/live-VERSION.json) · [배포 기록 전사](../raw/2026-11-29-public-release/deploy-record.json)

## 2026-11-29 · 게임 저장소 구조 정리

S29 · 게임 저장소 `main` 커밋 `baa9c7c`·`96081e7`(작성 시점 미업로드, 이후 S30에서 공개)의 설정 파일과 안내 문서 사본. 빌드 1.13.81-notes-dec01. `verification.json`은 원본 파일이 아니라 이 작업의 도구 실행 결과를 전사한 기록이다. [구조와 확인 범위](save-release-history.md#platform-structure)

근거 · [패키지 설정](../raw/2026-11-29-platform-structure/package.json) · [Pages 워크플로](../raw/2026-11-29-platform-structure/pages.yml) · [모바일 개발 안내](../raw/2026-11-29-platform-structure/mobile-README.md) · [배포 안내](../raw/2026-11-29-platform-structure/DEPLOY.md) · [빌드 기록](../raw/2026-11-29-platform-structure/VERSION.json) · [검증 기록 전사](../raw/2026-11-29-platform-structure/verification.json)

## 2026-11-29 · 두 필자의 이야기 노트

프로젝트 담당자가 루미와 나리의 노트를 분리하고 이야기 전반의 접이식 표시를 점검해 달라고 요청했다. 테스트판 262 소스 `52265e5a`의 이야기 화면, 별·별자리·설치물 원고, 일반 플레이와 DEV 장면을 대조했다. [표시 기준](design/principles.md#story-notes) · [검증 기록](log.md)

## 2026-11-29 · 문구와 행동 대조

프로젝트 담당자의 플레이 문구 점검 요청, 테스트판의 재료 구매·설치물 퀘스트·보관함·월간 별빛 처리 코드와 한국어·영어 플레이 화면을 대조했다. 원고 집계에는 테스트판의 별 성장, 월간 별자리, 나리의 설치물 데이터를 사용했다. [디자인 점검 결과](design/principles.md#review) · [검증 기록](log.md)

## 2026-11-29 · 화면 위계 점검

프로젝트 담당자가 요청한 디자인 가이드 전체 점검과 테스트판 256의 화면을 근거로 글자 역할, 화면별 읽는 순서와 행동 강조 기준을 정리했다. [적용 기준](design/type-spacing-history.md#hierarchy)

## 2026-11-28 · 작은 상점의 혜택과 배경

프로젝트 담당자의 작은 상점 코멘트 5건. 설치물 목록의 반복 문구, 은하계 카드 배경, 모아와 설치물의 공통 혜택 표기를 요청했다. [디자인 가이드](design/color-history.md#shop-benefits)

## 2026-11-28 · 정보 카드와 추천 별

프로젝트 담당자의 테스트판 화면 코멘트 7건. 생활 수첩, 조합 기록, 별자리 달력의 외곽선과 도감 한 줄 표기, 나리의 테마별 추천 안내를 요청했다. [반영 기준](design/screens-history.md#theme-clues)

## 2026-11-28 · 귀환 알림과 수집 날짜

프로젝트 담당자가 테스트 화면에 남긴 코멘트 11건과 테스트판 250의 플레이 경로를 근거로 기록했다. [확인할 항목의 표시](design/color-history.md#review-surfaces) · [별자리 이야기 수집일](monthly-constellations-history.md#collected-dates) · [검증 기록](log.md)

## 2026-11-28 · 보상 색상과 이야기 목록

프로젝트 담당자가 테스트 화면에 남긴 코멘트 다섯 건과 기존 단서 카드·함께 쓴 이야기·나리의 탐험 보상 화면을 근거로 정리했다. [색상과 화면 기준](design/color-history.md#action-and-reward-colors) · 테스트 사이트 (비공개 링크 제거)

## 2026-11-27 · 공개 은하계 반복 배경

프로젝트 담당자의 최종 승인과 공개 저장소·GitHub Pages 조회를 근거로 빌드 **1.13.81-bd316faf**의 반영 범위를 확인했다. 반복 배경의 소스는 장식 연결선 4개를 제거한 근거이며, 브라우저에서 확인한 경로는 저장과 배포에 정리했다.

[보관한 버전 파일](../raw/build-bd316faf/VERSION.json) · [반복 배경 SVG 소스](https://github.com/crazyjamy/dustgame/blob/bd316fafd4ae84c795132ca4522c1d631fefa9ea/assets/galaxy-stars.svg) · [라이브 버전](https://crazyjamy.github.io/dustgame/VERSION.json) · [검증 기록](save-release-history.md#public-background-lines)

## 제니의 캐릭터 설정

2026-11-27 · 제니의 사진과 개발 위키 반영 요청을 바탕으로 공개 작성자명과 캐릭터 설정을 확정했다.

- 기준 날짜: 2026-11-24 · v1.13.75
- 최종 수정일: 2026-12-24
- 출처: 아래 원본 자료. 문서에 날짜가 없으면 보관일과 작성일을 구분합니다.

| ID | 자료 | 자료 작성일 | 보관일 | 성격과 확인 범위 |
| --- | --- | --- | --- | --- |
| S1 | [기존 기획 README](../raw/earlier-plan/README.md) | 미상 | 2026-11-18 | 이전에 생성한 기획 문서. 목표·계획을 포함하므로 확정된 결정이나 구현 완료의 근거로 취급하지 않음 |
| S2 | [v1.4.1 ZIP](../raw/v1.4.1/dustgame-github-pages-v1.4.1.zip) | 미상 | 2026-11-18 | 전달받은 게임 파일. 실제 서비스의 최신 버전인지는 미확인 |
| S2-R | [ZIP 내부 README](../raw/v1.4.1/source/README.md) | 미상 | 2026-11-18 | v1.4.1 설명 문서. S2를 바이트 변경 없이 압축 해제 |
| S2-C | [ZIP 내부 코드](../raw/v1.4.1/source/) | 미상 | 2026-11-18 | 기능의 구현 근거. 실제 플레이 검증과 구분 |
| S2-V | [VERSION.json](../raw/v1.4.1/source/VERSION.json) | 미상 | 2026-11-18 | version 1.4.1, build 1.4.1-1d15f0c9 |
| S3 | [위키 구성 요청 발췌](../raw/2026-11-18-wiki-request.md) | 2026-11-18 | 2026-11-18 | 이번 대화의 사용자 메시지 |
| S4 | [가구 확장 요청 맥락 발췌](../raw/2026-11-18-context-excerpt.md) | 미상 | 2026-11-18 | 별도 대화 요약에서 전달된 요청. 전체 원문·이후 답변·반영 코드 미확보 |
| S5 | [v1.9.4 릴리스 노트 발췌](../raw/v1.9.4/release-notes-excerpt.md) | 2026-11-19 기준 | 2026-11-19 | 게임 배포 소스의 `release-docs/README.md` 중 v1.5.1~v1.9.4 변경 이력을 원문 그대로 발췌. [색상·글자 크기 토큰 문서](../raw/v1.9.4/COLOR-TOKENS.md)도 함께 보관 |
| S6 | 비공개 테스트 사이트 배포 소스 및 배포 기록 | 2026-11-19 조회 | 2026-11-19 | 사이트 배포 성공 55건 및 소스 버전 상수 대조. 최신 코드의 별·이야기·가구·파견 수치 확인 |
| S7 | [공개 게임 저장소 버전 파일](https://github.com/crazyjamy/dustgame/blob/b82ecef95cccbb7289069ddd18ecfdd92406b/VERSION.json) | 2026-11-19 조회 | 2026-11-19 | 공개 저장소 `main`의 v1.7.1 표기. 라이브 Pages 버전은 미확인 |
| S8 | GitHub Pages용 v1.9.4 ZIP 생성 로그 | 2026-11-19 | 2026-11-19 | 생성 및 압축 무결성 검사 성공. [저장과 배포](save-release.md)에 요약 |
| S9 | 비공개 테스트 사이트 배포 기록과 해당 소스 | 2026-11-19 조회 | 2026-11-19 | 사이트 56~75번 배포 성공 및 소스의 앱 버전 확인. 최신 v1.13.12 |
| S10 | [공개 저장소 버전 파일](https://github.com/crazyjamy/dustgame/blob/b940e28fc44a8c5bda2b2c8c17a007111b053a50/VERSION.json), [서비스 버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json) | 2026-11-19 조회 | 2026-11-19 | 두 채널 모두 v1.11.0 확인 |
| S11 | [v1.13.12 버전 파일](../raw/v1.13.12/VERSION.json), [디자인 가이드](../raw/v1.13.12/COLOR-TOKENS.md) | 2026-11-19 | 2026-11-19 | GitHub Pages 업로드용 패키지의 버전 파일과 배포 소스의 원본 디자인 가이드. ZIP 압축 검사 및 소스 테스트 122개 통과 |
| S12 | 비공개 테스트 사이트 배포 기록과 해당 소스 | 2026-11-19 조회 | 2026-11-19 | 사이트 버전 76~80번 배포 성공과 앱 버전 확인. 최신 v1.13.17 |
| S13 | [공개 저장소 버전 파일](https://github.com/crazyjamy/dustgame/blob/4641c1ccd1c5eea623206b4ed6e5cbe610e0b868/VERSION.json), [서비스 버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json) | 2026-11-19 조회 | 2026-11-19 | 두 채널에서 v1.13.12 확인 |
| S14 | [v1.13.17 버전 파일](../raw/v1.13.17/VERSION.json), [디자인 가이드](../raw/v1.13.17/COLOR-TOKENS.md) | 2026-11-19 | 2026-11-19 | GitHub Pages 업로드용 패키지의 버전 및 디자인 가이드 원본. 압축 검사와 소스 테스트 122개 통과 |
| S15 | 비공개 사이트 배포 기록 81~87 및 각 소스 버전 | 2026-11-20 조회 | 2026-11-20 | 배포 성공 7건을 확인. 최신 소스 커밋은 `19494e89bedb1ba58d35f19cbab05a38ac1e9d28` |
| S16 | [아이콘 가이드](../raw/v1.13.24/ICON-GUIDE.md), [패키지 버전 파일](../raw/v1.13.24/VERSION.json) | 2026-11-20 | 2026-11-20 | 가이드와 버전 파일을 원본 그대로 보관. 소스 자동 테스트 123개와 Chrome 모바일 너비 점검 확인 |
| S17 | [공개 저장소 버전 파일](https://github.com/crazyjamy/dustgame/blob/558d2ad37bd7fefbac694e690d037898eded65d7/VERSION.json), [라이브 Pages 버전](https://crazyjamy.github.io/dustgame/VERSION.json) | 2026-11-20 조회 | 2026-11-20 | 업데이트 전 두 채널은 v1.13.12 |
| S18 | [공개 저장소 버전](https://github.com/crazyjamy/dustgame/blob/7c80480e3f8519a4b72e81032a6d96644fd96686/VERSION.json), [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/44656398886), [운영 버전 파일](https://crazyjamy.github.io/dustgame/VERSION.json) | 2026-11-20 조회 | 2026-11-20 | 공개 main 및 Pages v1.13.24 확인 |
| S19 | [v1.13.27 패키지 버전](../raw/v1.13.27/VERSION.json), 비공개 사이트 88~90번 배포 기록 및 해당 소스 | 2026-11-23 조회 | 2026-11-23 | v1.13.25~27 비공개 배포 성공, 자동 테스트 125개 통과 및 ZIP 검사 확인. 2026-11-23 공개 `main` 재조회 결과 v1.13.24 |
| S20 | [사용자 요청 발췌](../raw/v1.13.35/user-request-excerpts.md) | 2026-11-23 | 2026-11-23 | 이번 대화의 명시적 이름 변경·이야기·기록·산출물 요청과 사용자 제공 프로젝트 목표. 전체 대화 원문과 구분 |
| S21 | [v1.13.35 릴리스 노트](../raw/v1.13.35/RELEASE-NOTES.md), [버전 파일](../raw/v1.13.35/VERSION.json), [패키지 명세](../raw/v1.13.35/package-manifest.json) | 2026-11-23 | 2026-11-23 | 전달용 ZIP의 버전·체크섬과 변경 내용. ZIP·전체 게임 소스는 공개 위키에 추가하지 않으며 사용자에게 별도 다운로드 제공 |
| S22 | [검증·배포 결과 전사](../raw/v1.13.35/verification.json) | 2026-11-23 | 2026-11-23 | 도구 결과를 필드별로 전사한 검증 기록. 자동 테스트 155개, Chrome 미리보기와 비공개 배포 성공. 게임 저장소 버전 파일 v1.13.27. iPhone Safari 실기기·이번 ZIP의 Pages 배포는 미확인 |
| S23 | [v1.13.63 패키지 버전 파일](../raw/v1.13.63/VERSION.json), [패키지 명세](../raw/v1.13.63/package-manifest.json), [검증 기록](../raw/v1.13.63/verification.json) | 2026-11-23 | 2026-11-23 | v1.13.36~63 소스 변경 이력과 최신 비공개 배포, 자동 테스트 156개, 공개 저장소 및 성공한 Pages 실행의 소스 확인 |
| S24 | [별 캐릭터 이야기 개정본](../raw/2026-11-24-story-review/star-stories-revised.html) | 2026-11-24 | 2026-11-24 | 검토용 HTML 원본. 별 50종 · 성장 이야기 250편 · 후일담 200편 |
| S25 | [v1.13.75 버전 파일](../raw/v1.13.75/VERSION.json), [색상과 인터랙션 가이드](../raw/v1.13.75/COLOR-TOKENS.md) | 2026-11-24 | 2026-11-24 | 배포 버전 및 표·골드 안내·공통 토큰 원문 |
| S26 | [v1.13.81 버전 파일](../raw/v1.13.81/VERSION.json) | 2026-11-24 | 2026-11-24 | 성장 단계·도감·별 카드 변경의 배포 버전 |

S1은 기존 파일 등록일이 2026-11-17로 전달됐지만, 문서 자체의 작성 날짜는 없어 ‘미상’으로 기록합니다.
S2도 파일 등록일과 실제 코드 작성·배포 날짜를 동일시하지 않습니다.

## 2026-11-26 · 88개 별자리 월간 이야기

[월간 이야기 원본 통합문서](../raw/2026-11-26-monthly-constellations/monthly-stories.xlsx)와 [별자리별 원고 및 관측 자료](monthly-constellations.md)를 연결했습니다. 본문과 별의 엽서는 게임용 창작이며 루미의 노트에서 관측 기록과 전승을 설명합니다.

## 2026-11-25 · 랜덤 탐험 엽서와 가구 도안

이 빌드의 버전 파일과 랜덤 탐험 모듈 원본을 보관했습니다.

근거 · [빌드 기록](../raw/build-d7b619b5/VERSION.json) · [탐험 구현](../raw/build-d7b619b5/star-trips.mjs)

## 2026-11-25 · 나리의 수집 단서

나리의 ‘다음 수집 단서’에서 위성 온실 바로가기를 제거했습니다. 정수의 필요 수량과 보유 수량은 이 카드에서 확인하고, ‘단서 살펴보기’로 별의 단서를 읽을 수 있습니다.

근거 · [빌드 1.13.81-3dfe0d36](../raw/build-3dfe0d36/VERSION.json)

## 2026-11-25 · 랜덤 탐험과 제작 가구

S27 · 2026-11-25 게임 빌드 1.13.81-1974fe9c. 빌드 식별자와 아이콘 가이드를 같은 폴더에 보존했습니다.

근거 · [빌드 기록](../raw/build-1974fe9c/VERSION.json) · [아이콘 가이드](../raw/build-1974fe9c/ICON-GUIDE.md)

## 원본 무결성

| 자료 | SHA-256 |
| --- | --- |
| S21 전달용 v1.13.35 ZIP (위키 미포함) | `a7c4933624c94bacb1fec01c5da61f9c81f8e5c6488630c503cb95d2d5bbd0f4` |
| S1 README | `cbc3775912923d350fb22be2fd603d411b3ff5ade18acb6cd98c5a4f2ee5c320` |
| S14 v1.13.17 배포용 ZIP | `58b2c2d0e6787aff4326108e18a92592db69064f718827ef447f9b368b1fbb72` |
| S2 ZIP | `8aa9caf10af2bf99ce3337518ddee0ec4fc9890297a08b91b6ff6ae1f079a6b8` |

기존 S1·S2의 ZIP과 README를 그대로 보관했습니다. S21의 새 ZIP은 체크섬을 기록하고 사용자에게 다운로드로 제공하며, 전체 게임 소스와 ZIP을 이 공개 위키에 추가하지 않습니다. raw/v1.4.1/source/는 S2의 압축 해제본이며 별도 구현 수정은 하지 않았습니다.
대화 발췌는 출처와 발췌 범위를 표시한 신규 자료로, 전체 대화 원문을 대신하지 않습니다.

## 상태 표기

| 표기 | 의미 |
| --- | --- |
| 확정 | 명시적인 사용자 결정·승인 근거가 있음 |
| 코드 확인 | 제공된 버전의 코드에서 근거를 확인함 |
| 변경 요청 | 변경을 요청한 근거는 있으나 구현·반영은 별도로 확인해야 함 |
| 검토 중 | 선택이나 구체적인 설계가 남아 있음 |
| 미확인 | 자료 부족 또는 실제 동작·배포 상태를 확인하지 못함 |
| AI 해석 | 자료를 연결한 설명. 승인된 기획과 구분 |

문서에서 현재 배포본은 표기된 채널과 버전을 기준으로 해석합니다. v1.4.1 항목은 초기 스냅샷에 해당합니다.

관련 문서: [목차](index.md), [확인이 필요한 사항](open-questions.md), [변경 기록](log.md)


## 2026-11-26 · 루미·나리·모아

테스트 게임 (비공개 링크 제거) 소스 `cfa66303`의 `dist/dust.mjs`, `dist/field-book.mjs`, `dist/economy.mjs`를 확인했습니다. 세 요정의 화면 명칭, 행성 고리 부탁, 관측 이야기, 모아 구매와 일괄 수령 조건의 근거입니다. [정체성 정리](overview.md#루미나리모아의-정체성)

## 디자인 가이드 출처

- 2026-11-27 · 프로젝트 담당자의 행성 고리 및 가구 이야기 회차 주석. 별빛 창가의 밝기·선 두께, 숫자 왼쪽·제목 오른쪽 정렬의 근거. 테스트판 229 (비공개 링크 제거) 소스 `3e539c16`.

- 2026-11-27 · 프로젝트 담당자가 작은 상점의 항법 비콘과 꾸미기 재료에 같은 원화 기준을 요청했다. 테스트판 228 (비공개 링크 제거) 소스 `d53c8ed3`. [상점 원화 기준](design/art-icons-history.md#작은-상점의-가구와-재료)

- 2026-11-27 · 프로젝트 담당자의 화면 주석 2건. 언어 선택의 시각적 무게와 가구 전체의 채도·윤곽 기준을 조정했다. 테스트판 227 (비공개 링크 제거) 소스 `734c5e98`. [가구 원화와 언어 선택](design/art-icons-history.md#가구-원화와-언어-선택--테스트판-227)

- 2026-11-26 프로젝트 담당자가 첫 번째 캡처인 별 선택 카드의 디자인을 기준으로 지정했습니다. 테스트 사이트 소스 `ade256fb`. [공개 게임 커밋](https://github.com/crazyjamy/dustgame/commit/b97408eff078c0323c56d015deee8badf2c74b2f).

- 2026-11-26 확인 · [Dustgame 공개 `main` 커밋 `1c4270d`](https://github.com/crazyjamy/dustgame/commit/1c4270da10a3fc41dfb3204d2d14a50c515b4c35), [버전 파일](https://github.com/crazyjamy/dustgame/blob/1c4270da10a3fc41dfb3204d2d14a50c515b4c35/VERSION.json). 디자인 가이드의 토큰과 상태 예시의 근거입니다.
- 2026-11-26 제공 · Next Samsung+ 디자인 위키 HTML. 분류와 목차의 구조를 참고했습니다.
- 2026-11-26 적용 · [상태별 시각 예시](../docs/design-examples/index.html)의 색상 토큰, 별 배경과 글래스 표면을 웹 위키 공통 디자인에 적용했습니다.

## 2026-11-26 · 일반 테스트와 DEV 장면

프로젝트 담당자의 DEV 장면 개발·테스트 사이트 반영 요청과 테스트 소스 `339ab8fc`. 자동 테스트 171개 통과. 테스트 사이트 배포 성공. [검증 범위](save-release.md#dev-scenes)

- 2026-11-26 · 프로젝트 담당자의 상시 개발 절차 기록 요청에 따라 [개발 변경의 테스트·공개 절차](save-release.md#development-workflow)를 확정했다.
