---
분류: 운영과 기록
순서: 2.01
메뉴: 12월 배포 기록
목차: 이력
---

# 2026년 12월 배포 기록

공개판에 올린 변경의 커밋, 빌드, 검사, 테스트판 병합을 배포별로 적는다. 무엇이 언제 바뀌었는지는 [배포 이력](release-history.md)의 목록에서 먼저 찾는다. 제목을 누르면 본문이 열린다.

- 기준 날짜: 항목별 표기. ‘현재’, ‘최신 공개’, ‘미확인’은 기록 당시의 상태다.
- 최종 수정일: 2026-12-31
- 출처: 각 항목의 커밋과 배포 링크. 2026-12-25에 [배포 이력](release-history.md)에서 본문을 바꾸지 않고 옮겼다. 본문의 ‘아래에 보존’한 11월 이력은 [11월 배포 기록](release-history-2026-11.md)에 있다.

## 12월 21일부터

<a id="public145"></a>

### 2026-12-31 · 공개 145 · 별 수집과 감정 표현

고양이 개발자 제니 · 프로젝트 담당자 승인으로 골드와 반짝이를 준 별의 반응, 조합과 보관함 안내, 첫 발견과 다시 만난 별, 수집 목표, 도감·테마 완성 안내와 성장 이야기 목차를 [정식 웹 게임](https://crazyjamy.github.io/dustgame/)에 배포했다. dev 저장 통합과 초기화, 배포 작업 도중 추가된 테마 장식 수령 안내는 제외했다.

- dev에서 main으로 옮긴 기능 9건은 dc3a0a8 → 2e462f6, dc34439 → 71a1298, c639cb4 → d21f56e, 50fe5e5 → 0e9b854, 9cc44d4 → 557a2b1, 3277750 → a0c4979, 9ffb39d → 06e3c66, 68962e8 → 10cdaba, d7f4b6e → 0e62a6a.
- [기능 0e62a6a](https://github.com/crazyjamy/dustgame/commit/0e62a6a9b4b53f10f92823f9e4c9ab7d0123840d) · [배포 2ef72ff](https://github.com/crazyjamy/dustgame/commit/2ef72ff5f3bcf29f6d2678bed23b490e96d3ab68) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52953984893) · [검사 결과](sources-2026-12-21.md#public145).
- [dev 병합 47fd1d8](https://github.com/crazyjamy/dustgame/commit/47fd1d86b01d4d4e8c624b4e3e259b31e83c1ec7) 전후 파일 차이 없음. dev의 장식 수령 안내와 저장 정책은 유지했다.

<a id="public144"></a>

### 2026-12-31 · 공개 144 · 별 도감과 책장

고양이 개발자 제니 · 프로젝트 담당자가 도감·책장·엽서·개인 기록과 별 상세 A안 공개를 승인했다. 다른 배포로 공개 143이 먼저 반영돼 그 저장 방식과 주소를 유지했다. 웹 게임만 배포했다.

- dev → main 순서로 19개 커밋을 옮겼다. c2903a1 → ec7f0de, eb54c7a → 87204ee, 0e943ff → 4609d5e, aeb05cc → 5e91e1c, b4d3b0a → 4f949bb, 2607713 → b38cdc7, d3ba6b9 → 33d47f0, fc2f3fa → 6991440, 79ed3ec → fbfce39, fa042d7 → 079c9f8, cc436ce → c317582, 279f1d8 → 931d271, 9aa822c → 172e30a, 94fb466 → 5d5c1aa, cf8c75c → eceee1e, bea5818 → bf6f8d9, 4ddc606 → ed394ce, 3c94e3f → 2526472, e80a4e5 → 7f09393.
- [기능 7f09393](https://github.com/crazyjamy/dustgame/commit/7f09393909077bb9b4fe536908ed68421102a2b1) · [배포 94a7278](https://github.com/crazyjamy/dustgame/commit/94a7278bd3d6069ab2daebbc4b075c51e26e015f) · 1.13.81-7f093939-public.144 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52943622269) · [검증](sources-2026-12-21.md#public144).
- [dev 병합 1175a6f](https://github.com/crazyjamy/dustgame/commit/1175a6fbb301d8fa35f30e18d369afb280a23ab1) 전후 파일 차이 없음. 공개판의 별자리 모듈 이름과 캐시 설정은 공개판에서 유지하고 dev에서는 기존 파일 구조를 유지했다.

<a id="public143"></a>

### 2026-12-31 · 공개 143 · 기본 주소 통합과 한 번의 새 출발

고양이 개발자 제니 · 프로젝트 담당자가 정식 적용과 업데이트 후 새 출발을 승인했다. [정식판](https://crazyjamy.github.io/dustgame/)에서 별별 탄생·생산과 긴 탐험을 바로 이용한다. 기존 두 공개 기록은 브라우저에 두고 새 저장을 쓴다. 옛 북마크는 기본 주소로 정리된다.

- dev 66420c0 → main de07216, e795b8c → 94ff432. 공개판 모듈 버전을 유지했다.
- [공개 a5e6f19](https://github.com/crazyjamy/dustgame/commit/a5e6f19c3b1e34937f0789b4b6dce689f8a1025a) · 1.13.81-94ff4324-public.143 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52943029246) · [검증 결과](sources-2026-12-21.md#public143).
- [dev 병합 b0fff31](https://github.com/crazyjamy/dustgame/commit/b0fff31cc533177e5eba221d2d0e586234e67270) 전후 파일 차이 없음. dev 책장·개인 기록 개편과 iOS·itch.io는 이번 공개 범위에서 제외했다.

<a id="public142"></a>

### 2026-12-31 · 공개 142 · E 전용 링크와 긴 탐험

고양이 개발자 제니 · 프로젝트 담당자의 공개 승인으로 [공개 E판](https://crazyjamy.github.io/dustgame/?tempo=E)을 열었다. 기본 주소는 기존 게임과 저장을 유지한다. dev 책장 개편, iOS, itch.io는 이번 범위에 없다.

- dev → main 순서로 6e96b9c → 235f9df, 68a9f5a → 8d1f4d6, 998ef44 → ed01ee1, 43a351e → 2214b4a, 57db9bb → aef2cea, db5af38 → fb81453, abb0942 → b14411c, a50e957 → 853eec5. 공개판의 모듈 버전과 앨범 이름을 유지했다.
- [공개 e6f2e13](https://github.com/crazyjamy/dustgame/commit/e6f2e13201ae82b0cd0212f6378acca4c7fc5584) · 1.13.81-853eec5c-public.142 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52941040217) · [저장과 플레이 검사](sources-2026-12-21.md#public142).
- [dev 병합 984a2fa](https://github.com/crazyjamy/dustgame/commit/984a2fadd7eb63726599014d71225f019e4841b7) 전후 파일 차이 없음. [저장 구분](save-release.md#save-data).

<a id="public141"></a>

### 2026-12-31 · 공개 141 · 첫 성장 안내와 조작 영역

고양이 개발자 제니 · 프로젝트 담당자가 승인한 QA-052~055 네 건을 [공개 게임](https://crazyjamy.github.io/dustgame/)에 반영했다. dev의 책장 개편과 E 저장은 공개 범위에 포함하지 않았다.

- [첫 성장 안내 8898127](https://github.com/crazyjamy/dustgame/commit/8898127fcabc1089b40bf745433ba8449bd2bcb6) → [943f536](https://github.com/crazyjamy/dustgame/commit/943f53661e16e29ef4bc6c8ce6dff945848d5354), [탭·필터·배지 e2f8539](https://github.com/crazyjamy/dustgame/commit/e2f8539d3dcd6a9a69451c2ba61f4f6584a2425f) → [279d602](https://github.com/crazyjamy/dustgame/commit/279d6027f681d925cbc2a2d218318f3a8123eefb). 공개판의 모듈 경로를 유지했다.
- [공개 e25e25b](https://github.com/crazyjamy/dustgame/commit/e25e25b36d604326614de8fce20ec5dbd8fda105) · 1.13.81-279d6027-public.141 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52923821620) · [실제 배포 확인](sources-2026-12-21.md#public141).
- [개발 브랜치 병합 89aeaaa](https://github.com/crazyjamy/dustgame/commit/89aeaaa3968ebad1c558b274fa42538ddefc76d9) 전후의 파일은 같다. dev 배포 값과 모듈 경로를 유지했다.

<a id="public140"></a>

### 2026-12-31 · 공개 140 · 귀환 화면과 쿠폰

고양이 개발자 제니 · 프로젝트 담당자 승인으로 [공개 게임](https://crazyjamy.github.io/dustgame/)에 귀환 결과 정리와 [쿠폰](design/components.md#comp-ticket)을 적용했다. 재료 소모량, 지급 조건과 저장 형식은 유지했다.

- 개발 브랜치의 d948ec8, 734431a, b48610b, 27656da, 220ad79, 1bfea8a를 차례로 옮겼다. 공개판의 수집 목표 문구와 도감, 엽서 화면은 유지했다.
- [공개 df9993f](https://github.com/crazyjamy/dustgame/commit/df9993fad26cd11abf2c32752b217bacd1e9f341) · 1.13.81-8a0319f8-public.140 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52894311286) · [버전](https://crazyjamy.github.io/dustgame/VERSION.json)
- [개발 브랜치 병합 1889245](https://github.com/crazyjamy/dustgame/commit/188924591bb4d4f529eb59bae3c50edf93cda0c7) 전후의 파일은 동일하다. dev 배포 값과 목표 설정 문구는 유지했다.

[검사 결과](sources-2026-12-21.md#public140)

<a id="public139"></a>

### 2026-12-30 · 공개 139 · 루미의 출발 카드와 별자리 일정

고양이 개발자 제니 · 프로젝트 담당자 승인으로 [루미의 출발 카드](sources-2026-12-21.md#sky23), [별자리 일정과 관측 기록](sources-2026-12-21.md#sky24), [목록 간격](sources-2026-12-21.md#sky25), [글자와 아이콘 대비](sources-2026-12-21.md#contrast1230)를 [공개 게임](https://crazyjamy.github.io/dustgame/)에 반영했다. 저장 형식과 재화·보상 규칙은 바뀌지 않았다.

- 개발 브랜치의 b0610ea, 554b3cf, 5638ecd, c8606c2와 개발 지침 문서 22606fb를 순서대로 옮겼다.
- [공개 6512737dc8e5a2369f66a5487ef5f5e8e9c077e5](https://github.com/crazyjamy/dustgame/commit/6512737dc8e5a2369f66a5487ef5f5e8e9c077e5) · 1.13.81-036cc040-public.139 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52737125706) · [변경 비교](https://github.com/crazyjamy/dustgame/compare/a85b4d9...6512737dc8e5a2369f66a5487ef5f5e8e9c077e5)
- [개발 브랜치 병합 f5cea76c00a4827f92a2d1e1a69c35408158f7b8](https://github.com/crazyjamy/dustgame/commit/f5cea76c00a4827f92a2d1e1a69c35408158f7b8). 파일은 그대로 두고 이력만 합쳤다. 게임 파일이 같아 [dev](https://crazyjamy.github.io/playground/dustgame/)는 22606fb 배포를 유지했다.

[검사 결과와 화면](sources-2026-12-21.md#public139)

<a id="public138"></a>

### 2026-12-30 · 공개 138 · 화면 통일과 탐험·별자리 정리

고양이 개발자 제니 · 프로젝트 담당자 승인으로 공개 137 뒤 테스트판에 쌓인 변경을 a1e2f1c까지 [공개 게임](https://crazyjamy.github.io/dustgame/)에 반영했다. DEV 연습 모드의 은하계 비교 도구와, 승인 뒤에 올라온 [루미 출발 카드 통합](sources-2026-12-21.md#sky23)은 제외했다.

- 테스트판 커밋 29개를 순서대로 옮겼다. 공개 137에서 빠졌던 가격 표시 세 곳(부족한 재료 묶음 구매, 모아 영입, 장식 제작)은 050df58에서 가져와 [dc3df31](https://github.com/crazyjamy/dustgame/commit/dc3df31)로 넣었다.
- [공개 a85b4d994a8777784331f913f50f86c0e0a185bc](https://github.com/crazyjamy/dustgame/commit/a85b4d994a8777784331f913f50f86c0e0a185bc) · 1.13.81-dc3df31f-public.138 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52731472625) · [변경 비교](https://github.com/crazyjamy/dustgame/compare/8e1951a...a85b4d994a8777784331f913f50f86c0e0a185bc)
- [테스트판 병합 6c60d37abdd8f48a28279882ebe245cf555e5cb3](https://github.com/crazyjamy/dustgame/commit/6c60d37abdd8f48a28279882ebe245cf555e5cb3) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/4E5NaVKSLR2p3jFL81gvtdBT7fAU). 테스트판 파일은 그대로 두고 이력만 합쳤다.

[검사 결과와 화면](sources-2026-12-21.md#public138)

<a id="public137"></a>

### 2026-12-30 · 공개 137 · 나리와 은하계 성장 목표

고양이 개발자 제니 · 프로젝트 담당자 승인으로 [나리 2-2부터 2-10](sources-2026-12-21.md#nari-final210)을 [공개 게임](https://crazyjamy.github.io/dustgame/)에 반영했다. 공개 136 위에 검증한 변경을 선별했다. 별도 합치기, 관측 일정, 도감과 탐험 후속 변경은 제외했다.

- [공개 8e1951a23e019d305bf6919129c5f9f6d51639c4](https://github.com/crazyjamy/dustgame/commit/8e1951a23e019d305bf6919129c5f9f6d51639c4) · 1.13.81-7adebb23-public.137 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52711706612) · [변경 비교](https://github.com/crazyjamy/dustgame/compare/780d90a...8e1951a23e019d305bf6919129c5f9f6d51639c4)
- [테스트판 병합 fd19030565150bfaf4dd0d5a0148d96fed715274](https://github.com/crazyjamy/dustgame/commit/fd19030565150bfaf4dd0d5a0148d96fed715274) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/5qX34VGht1Z5ALGFhozEQBkmWU8Y) · [테스트 주소](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)

[검사 결과와 화면](sources-2026-12-21.md#public137)

<a id="public136"></a>

### 2026-12-30 · 공개 136 · 은하계 성장과 추억 앨범

고양이 개발자 제니 · 프로젝트 담당자 승인으로 [성장 지도](design/screens.md#screen-galaxy)와 [추억 앨범](design/screens.md#screen-collection)을 공개했다. 탐험 귀환 개편과 다음 단계인 나리의 성장 퀘스트 연결은 제외했다. [공개 검사](sources-2026-12-21.md#public136)

- 성장 17ab393, 3131f5f, c7b383a, f930ad0, dd3c250, 4bee0c9와 앨범 41aecac, a17ab6b, d836b7e, 8dc2c69, 68e5f12의 남은 변경을 순서대로 옮겼다. [변경 비교](https://github.com/crazyjamy/dustgame/compare/0f48435...780d90a)
- [가이드 90f728a](https://github.com/crazyjamy/dustgame/commit/90f728a) · [배포 780d90a](https://github.com/crazyjamy/dustgame/commit/780d90a65a1177649e49d5bbe70d3ea7bba3974e) · 1.13.81-90f728ad-public.136 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52686087465)
- [테스트판 병합 84b2213](https://github.com/crazyjamy/dustgame/commit/84b2213)에서 가이드만 갱신했다. 기존 게임 파일은 그대로 유지했다.

<a id="public135"></a>

### 2026-12-30 · 공개 135 · 나리의 목표 카드

고양이 개발자 제니 · 프로젝트 담당자 승인으로 [나리의 목표 카드](design/screens.md#screen-nari)와 준비물·완료 표시를 공개했다. 앨범, 은하계 성장 화면 개편, 탐험 귀환 변경은 제외했다. [검증 기록](sources-2026-12-21.md#public135)

- 테스트판 9e9639d, 8da0807, db89bd9, 5b9e8e0, 68e5f12의 나리 부분, d51f347, e5e8c57을 순서대로 옮겼다. [공개 변경 비교](https://github.com/crazyjamy/dustgame/compare/2ea5324...0f48435)
- [가이드 194b5c2](https://github.com/crazyjamy/dustgame/commit/194b5c2) · [배포 0f48435](https://github.com/crazyjamy/dustgame/commit/0f48435d16be5af9941567431e4006e9471fbae9) · 1.13.81-194b5c24-public.135 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52684681270)
- [테스트판 병합 c3d488b](https://github.com/crazyjamy/dustgame/commit/c3d488b)에서 가이드만 갱신하고 게임 파일은 유지했다.

<a id="public134"></a>

### 2026-12-30 · 공개 134 · 비켜 선 별이 설치물을 덮지 않게

프로젝트 담당자 승인 후 Claude가 배포했다. [QA-051](qa-2026-12.md#closed-qa-051-2026-12-30)의 수정을 공개했다. [검사](sources-2026-12-21.md#public134)

- **별 자리** · 나리 등 고정 버튼에 가려져 옮겨지는 별이 새 자리를 고를 때 설치물 가운데 절반을 비운다. 가려지지 않은 별과 좋아하는 설치물 곁 자리는 그대로다.
- 테스트판 [57bfe95](https://github.com/crazyjamy/dustgame/commit/57bfe95)를 [2281615](https://github.com/crazyjamy/dustgame/commit/2281615)로 옮겼다. 모듈 주소의 캐시 키가 달라 공개판 값을 두고 같은 수정만 얹었다.
- [공개 버전과 캐시 2ea5324](https://github.com/crazyjamy/dustgame/commit/2ea5324) · 1.13.81-22816156-public.134 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52679370860)
- [c7af3a1](https://github.com/crazyjamy/dustgame/commit/c7af3a1)으로 공개 134의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public133"></a>

### 2026-12-29 · 공개 133 · 합치기 창과 은하계 성장 정리, 넓은 알림

프로젝트 담당자 승인으로 [QA-043](qa-2026-12.md#closed-qa-043-2026-12-29) 재발과 [QA-049](qa-2026-12.md#closed-qa-049-2026-12-29)의 수정, 휴대폰 알림의 폭 변경을 공개했다. [검사](sources-2026-12-21.md#public133)

- **합치기 창** · iOS 앱에서도 창이 열린 동안 하단 메뉴를 숨긴다. ‘보관함 살펴보기’와 ‘탄생 재료 고르기’를 나란히 두고 공통 버튼 색과 크기를 쓴다.
- **은하계 성장** · 접히는 행도 다른 행과 같은 올림과 누름 반응을 쓴다. 여백, 구분선, 화살표를 통일하고 카드 안의 이중 카드를 없앴다.
- **알림** · 700px 이하에서는 화면 폭을 쓰고 나리와 배치 버튼 줄 위에 뜬다. 넓은 화면은 글 길이에 맞추는 [공개 111](#public111) 기준 그대로다.
- 테스트판 [c3d7796](https://github.com/crazyjamy/dustgame/commit/c3d7796)을 [121e9a2](https://github.com/crazyjamy/dustgame/commit/121e9a2)로 옮겼다. 스타일 파일을 불러오는 줄이 겹쳐 공개판 값에 새 표시만 더했다.
- [공개 버전과 캐시 24afc97](https://github.com/crazyjamy/dustgame/commit/24afc97) · 1.13.81-121e9a26-public.133 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52501222072)
- [ef7cb43](https://github.com/crazyjamy/dustgame/commit/ef7cb43)으로 공개 133의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public132"></a>

### 2026-12-29 · 공개 132 · 나리의 고마움 연속 수령

프로젝트 담당자 승인 후 Claude가 배포했다. [별의 부탁](nari-missions.md)에서 고마움을 받으면 반짝이 수량을 작은 알림으로 보여 준다. 개별 수령, 지급액, 저장 형식과 다른 보상 메달은 유지한다. [공개판 독립 검사](sources-2026-12-21.md#public132) · [13단계 종료](stellar-life-roadmap.md#life-13-7)

- 테스트판에서 [알림 4c733ab](https://github.com/crazyjamy/dustgame/commit/4c733ab), [다른 행 터치 0ce0c82](https://github.com/crazyjamy/dustgame/commit/0ce0c82), [검사 ef5c2f7](https://github.com/crazyjamy/dustgame/commit/ef5c2f7)을 옮겼다.
- [버전과 공개 캐시 6014a09](https://github.com/crazyjamy/dustgame/commit/6014a09) · 1.13.81-ef5c2f73-public.132 · [Pages 실행](https://github.com/crazyjamy/dustgame/actions/runs/52495794255)
- [df25e97](https://github.com/crazyjamy/dustgame/commit/df25e97)로 테스트판에 공개 이력을 병합했다. bf57aa8과 파일 차이는 없다.

<a id="public131"></a>

### 2026-12-29 · 공개 131 · 화면 정리 4~6과 첫 만남 안내

프로젝트 담당자 승인으로 별과 은하계가 먼저 보이게 홈을 정리하고, 처음 하는 사람을 위한 안내를 공개했다. [검사](sources-2026-12-21.md#public131)

- **나리** · 받을 보상이 있으면 숫자 대신 노란 점으로 알린다. 개수는 화면 읽기 이름에 남는다.
- **별 선택 창** · 보관 버튼을 빼고 별 상세의 ‘보관하기’로 모았다. 합칠 짝이 없으면 합치기를 강조하지 않는다. [기준](design/screens.md#screen-home)
- **홈의 별** · 별 그림을 1.25배로 키우고 탄생 빛은 약하게 했다. 만날 별이 정해졌거나 나리가 부를 때는 원래 밝기다.
- **‘랜덤으로 만나기’ 글자** · 홈에서 빼고 빛만 둔다. 화면 읽기 이름과 도움말은 그대로다.
- **첫 만남 안내** · 첫 별을 만나기 전에만 빛을 밝히고 ‘빛을 눌러 새 별 만나기’를 보인다. 첫날 안내 2쪽 문구도 지금 화면에 맞췄다. [기준](design/components.md#first-visit-guide)
- 테스트판 [6e2c844](https://github.com/crazyjamy/dustgame/commit/6e2c844), [58f0220](https://github.com/crazyjamy/dustgame/commit/58f0220), [d53b9d7](https://github.com/crazyjamy/dustgame/commit/d53b9d7)를 옮겼다([3a5e557](https://github.com/crazyjamy/dustgame/commit/3a5e557)까지 4건, 마지막은 검사 스크립트). 먼저 올라간 공개 130 위에 얹었고 저장 형식은 바꾸지 않았다.
- [공개 버전과 캐시 b14db76](https://github.com/crazyjamy/dustgame/commit/b14db76) · 1.13.81-3a5e5576-public.131 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52476055863)
- [99a5c05](https://github.com/crazyjamy/dustgame/commit/99a5c05)로 공개 131의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public130"></a>

### 2026-12-29 · 공개 130 · 휴대폰에서 계속 움직이는 별과 안내 문구 수정

프로젝트 담당자 승인으로 [13-2 비교](stellar-life-roadmap.md#life-13-2)의 새 기준과 [QA-047](qa-2026-12.md#closed-qa-047-2026-12-29), [QA-048](qa-2026-12.md#closed-qa-048-2026-12-29)의 수정을 공개했다. [검사](sources-2026-12-21.md#public130)

- **별의 움직임** · 폭 600px 미만에서는 은하계 전체가 아니라 한 구역의 별 수로 멈춤을 정한다. 한 구역에 12마리까지 계속 움직인다. 넓은 화면은 전체 9마리까지로 그대로다. [기준](design/bond.md#bond-quiet)
- **나리의 첫 탐험 안내** · 별 자리가 차 있어도 버튼이 ‘탐험 소식 보기’, ‘귀환 보상 보기’로 단계에 맞게 나온다.
- **생활 수첩** · 두 별의 첫 만남이 “프리즘성과 중력파”처럼 바르게 나온다. 예전 기록도 바르게 보인다.
- 테스트판 [073575d](https://github.com/crazyjamy/dustgame/commit/073575d), [76d91e9](https://github.com/crazyjamy/dustgame/commit/76d91e9), [4899154](https://github.com/crazyjamy/dustgame/commit/4899154)를 옮겼다([0459e2f](https://github.com/crazyjamy/dustgame/commit/0459e2f)까지 3건). 스타일 파일을 불러오는 줄이 겹쳐 공개판 값에 새 표시만 더했다. 테스트판의 화면 정리 4~6과 첫날 안내는 넣지 않았다.
- [공개 버전과 캐시 c4a33be](https://github.com/crazyjamy/dustgame/commit/c4a33be) · 1.13.81-0459e2f9-public.130 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52474381095)
- [3c0b66d](https://github.com/crazyjamy/dustgame/commit/3c0b66d)로 공개 130의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public129"></a>

### 2026-12-29 · 공개 129 · 버튼에 가리는 별과 회색 보상 버튼 수정

프로젝트 담당자 승인으로 [QA-045](qa-2026-12.md#closed-qa-045-2026-12-29)와 [QA-046](qa-2026-12.md#closed-qa-046-2026-12-29)의 수정을 공개했다. [검사](sources-2026-12-21.md#public129)

- **별 자리** · 자동으로 선 별이 나리·모아·루미·배치 버튼이나 탄생 자리에 가리면 가장 가까운 빈자리에 보인다. 저장된 자리와 직접 놓은 별은 그대로다.
- **보상 버튼** · 지금 받는 보상 버튼이 정한 대로 노랑으로 나온다.
- 테스트판 [8c6dccc](https://github.com/crazyjamy/dustgame/commit/8c6dccc)를 옮겼다([daa506e](https://github.com/crazyjamy/dustgame/commit/daa506e)). 파일을 불러오는 줄이 겹쳐 공개판 값을 유지하고 새 파일 한 줄만 더했다.
- [공개 버전과 캐시 9a8e3fe](https://github.com/crazyjamy/dustgame/commit/9a8e3fe) · 1.13.81-daa506e6-public.129 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52465526583)
- [2f13981](https://github.com/crazyjamy/dustgame/commit/2f13981)로 공개 129의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public128"></a>

### 2026-12-29 · 공개 128 · 돌아온 별을 반기는 친구

프로젝트 담당자 승인으로 [T-14](stellar-life-backlog-released-history.md#done-t-14)를 공개했다. [검사](sources-2026-12-21.md#public128)

- 탐험 보상을 받으면 처음 인사를 나눈 별이 결과 화면에 함께 나와 답인사한다. 보상과 버튼의 순서, 저장은 바꾸지 않았다. [규칙](currency-adventure.md#return-friend)
- 테스트판 [5a2fc1f](https://github.com/crazyjamy/dustgame/commit/5a2fc1f)를 옮겼다([8761e83](https://github.com/crazyjamy/dustgame/commit/8761e83)). 파일을 불러오는 줄과 DEV 장면 목록이 겹쳐 공개판 값을 유지하고 T-14 항목만 더했다.
- [공개 버전과 캐시 a0196e7](https://github.com/crazyjamy/dustgame/commit/a0196e7) · 1.13.81-8761e83f-public.128 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52462423516)
- [726a1d2](https://github.com/crazyjamy/dustgame/commit/726a1d2)로 공개 128의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public127"></a>

### 2026-12-29 · 공개 127 · 겹치는 버튼과 정보 팝업 정리

프로젝트 담당자 승인으로 화면 정리 세 가지를 공개했다. [검사](sources-2026-12-21.md#public127)

- **별빛 창가** · 관측한 별자리와 이야기만 남겼다. 루미의 탐험 수첩과 겹치던 먼 하늘 원정과 별자리 달력을 뺐다. 은하계 Lv.10 전에는 팝업 대신 짧은 알림으로 열리는 때를 알린다.
- **골드 대기 시간** · 별 선택 창에서 누를 수 없는 표시로 바꿨다. ‘성장과 골드 안내’는 설정에 있다.
- **상점의 얻지 않은 설치물** · 줄에 획득 조건을 적고, 조건을 채웠을 때만 ‘받기’를 둔다. 받은 뒤에도 상점에 머문다. 줄을 눌러 획득 퀘스트를 열던 길은 없앴다.
- 저장, 가격, 획득 조건은 바꾸지 않았다.
- 테스트판 [1b7d3b5](https://github.com/crazyjamy/dustgame/commit/1b7d3b5)를 옮겼다([9aabc9f](https://github.com/crazyjamy/dustgame/commit/9aabc9f)). 캐시 문자열만 공개판 값을 썼다.
- [공개 버전과 캐시 bd70ddb](https://github.com/crazyjamy/dustgame/commit/bd70ddb) · 1.13.81-9aabc9f3-public.127 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52460982308)
- [160116b](https://github.com/crazyjamy/dustgame/commit/160116b)로 공개 127의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public126"></a>

### 2026-12-29 · 공개 126 · 처음 인사한 두 별의 재회

프로젝트 담당자 승인으로 [T-13](stellar-life-backlog-released-history.md#done-t-13)을 공개했다. [검사](sources-2026-12-21.md#public126)

- 태어난 날 처음 반겨 준 별과 같은 화면에 있으면 둘이 다가가 한마디씩 나누고 제자리로 돌아간다. 빛 주고받기와 설치물 놀이는 그대로다. 저장과 보상은 바꾸지 않았다. [규칙](dust-growth.md#growth-reunion)
- 테스트판 [cecd667](https://github.com/crazyjamy/dustgame/commit/cecd667)을 옮겼다([e6df02f](https://github.com/crazyjamy/dustgame/commit/e6df02f)). 파일을 불러오는 줄과 DEV 장면 목록이 겹쳐 공개판 값을 유지하고 T-13 항목만 더했다. 테스트판의 다른 기능은 넣지 않았다.
- [공개 버전과 캐시 3a55f4d](https://github.com/crazyjamy/dustgame/commit/3a55f4d) · 1.13.81-e6df02f0-public.126 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52460501408)
- [35fcbf8](https://github.com/crazyjamy/dustgame/commit/35fcbf8)로 공개 126의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public125"></a>

### 2026-12-29 · 공개 125 · 합치기 ‘취소’ 크기와 탄생 슬롯 비켜 서기

프로젝트 담당자 승인으로 [QA-043](qa-2026-12.md#closed-qa-043-2026-12-29)과 [QA-044](qa-2026-12.md#closed-qa-044-2026-12-29)의 수정을 공개했다. [검사](sources-2026-12-21.md#public125)

- 은하계 합치기 창의 ‘취소’가 44×44px이 되고, 창이 열린 동안 하단 메뉴가 숨는다. 은하계 탄생 슬롯은 놓인 설치물이나 다른 슬롯과 겹치면 가까운 빈자리로 비켜 선다. 저장과 보상은 바꾸지 않았다.
- 테스트판 [f49b5e4](https://github.com/crazyjamy/dustgame/commit/f49b5e4)를 `git cherry-pick -x`로 옮겼다([007bac8](https://github.com/crazyjamy/dustgame/commit/007bac8)). 파일을 불러오는 줄이 겹쳐 공개판 값을 유지하고, 새 모듈은 공개판 주소 문자열로 불렀다.
- [공개 버전과 캐시 c086f49](https://github.com/crazyjamy/dustgame/commit/c086f49) · 1.13.81-007bac8f-public.125 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52455267997)
- [1aaab52](https://github.com/crazyjamy/dustgame/commit/1aaab52)로 공개 125의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public124"></a>

### 2026-12-29 · 공개 124 · 엽서를 보낸 별 기억하기

프로젝트 담당자 승인으로 [T-18](stellar-life-backlog-released-history.md#done-t-18)을 공개했다. 새 모험 엽서에 [보낸 별의 이름과 번호](currency-adventure.md#postcard-sender)를 남긴다. [검사](sources-2026-12-21.md#public124)

- 저장의 엽서마다 보낸 별의 번호와 별명이 더해진다. 옛 저장과 옛 엽서는 그대로 열린다. 엽서가 나올 확률과 보상은 바꾸지 않았다.
- 테스트판 [3abb758](https://github.com/crazyjamy/dustgame/commit/3abb758)을 `git cherry-pick -x`로 옮겼다([6eb6bc2](https://github.com/crazyjamy/dustgame/commit/6eb6bc2)). 파일을 불러오는 줄이 겹쳐 공개판 값을 유지했다.
- [공개 버전과 캐시 0c0837f](https://github.com/crazyjamy/dustgame/commit/0c0837f) · 1.13.81-6eb6bc2a-public.124 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52453803510)
- [e526af8](https://github.com/crazyjamy/dustgame/commit/e526af8)으로 공개 124의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public123"></a>

### 2026-12-29 · 공개 123 · 별의 부탁과 자동 놀이

프로젝트 담당자 승인으로 [나리의 오늘의 부탁](nari-missions.md#nari-wishes)과 [자동 놀이](dust-growth.md#growth-auto-play) 1~3단계를 공개했다. [공개 검사](sources-2026-12-21.md#public123)

- `git cherry-pick -x`로 [c48edd6](https://github.com/crazyjamy/dustgame/commit/c48edd6) → [45eebf3](https://github.com/crazyjamy/dustgame/commit/45eebf3), [c02aa1c](https://github.com/crazyjamy/dustgame/commit/c02aa1c) → [d458dd3](https://github.com/crazyjamy/dustgame/commit/d458dd3) 순서로 옮겼다. 공개 122의 나리 목표 유지와 공개판 모듈 주소를 보존했다.
- [329644a](https://github.com/crazyjamy/dustgame/commit/329644a2df1955b10e5477428ca775e461938dfb) · 1.13.81-d458dd33-public.123 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52452664274)
- [5e6906d](https://github.com/crazyjamy/dustgame/commit/5e6906d56126b42baceca3447f47273365a8c164)에서 공개 이력을 테스트판에 병합했다. 테스트판 엽서를 포함해 기존 테스트판 파일은 유지했다.

<a id="public122"></a>

### 2026-12-29 · 공개 122 · 나리에서 목표 이어 보기와 귀환 뒤 별 선택

프로젝트 담당자 승인으로 [나리의 목표](nari-missions.md#nari-order)와 [귀환 뒤 선택](currency-adventure.md#return-selection)을 공개했다. [공개 검사](sources-2026-12-21.md#public122)

- `git cherry-pick -x`로 T-07 [f0466dd](https://github.com/crazyjamy/dustgame/commit/f0466dd) → [bef1155](https://github.com/crazyjamy/dustgame/commit/bef1155), T-05 [5a5c9b2](https://github.com/crazyjamy/dustgame/commit/5a5c9b2) → [4cf730a](https://github.com/crazyjamy/dustgame/commit/4cf730a) 순서로 옮겼다. 테스트판 전용 장면과 부탁 변경은 제외하고 공개판용 회귀 검사에 필요한 상태를 직접 구성했다.
- [0dacf8a](https://github.com/crazyjamy/dustgame/commit/0dacf8a) · 1.13.81-4cf730a8-public.122 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52452391514) · `npm test` 1,352건 통과, 실패와 건너뜀 0건.
- [e5fb3e0](https://github.com/crazyjamy/dustgame/commit/e5fb3e0)에서 공개 이력을 테스트판에 병합했다. 웹 파일은 유지하고 귀환 검사 두 건을 더했다.

<a id="public121"></a>

### 2026-12-29 · 공개 121 · 합치기 전에 첫 마중 보기

프로젝트 담당자 승인으로 [T-12](stellar-life-backlog-released-history.md#done-t-12)를 공개했다. 합치기 확인 화면에서 두 별이 차례로 인사하고, 인사 이름과 처음 반겨 준 별을 보여 준다. 합치기 창의 버튼 높이도 기준인 44px로 맞췄다. [검사](sources-2026-12-21.md#public121)

- 저장 형식, 합치기 규칙과 보상은 그대로다.
- 테스트판 [851d823](https://github.com/crazyjamy/dustgame/commit/851d823)을 `git cherry-pick -x`로 옮겼다([069e4ac](https://github.com/crazyjamy/dustgame/commit/069e4ac)). 파일을 불러오는 줄이 겹쳐 공개판 값을 유지하고 필요한 이름 두 개만 더했다. 테스트판의 자동 놀이와 오늘의 부탁 변경은 넣지 않았다.
- [공개 버전과 캐시 f4819b3](https://github.com/crazyjamy/dustgame/commit/f4819b3) · 1.13.81-069e4ac6-public.121 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52452174164)
- 공개 121의 이력은 [e5fb3e0](https://github.com/crazyjamy/dustgame/commit/e5fb3e0)에서 공개 122와 함께 테스트판에 병합됐다.

<a id="public120"></a>

### 2026-12-29 · 공개 120 · 떨어져 지내는 별도 빛 주고받기

프로젝트 담당자 승인으로 [빛 주고받기](dust-growth.md#growth-light)가 나오지 않던 [QA-042](qa-2026-12.md#closed-qa-042-2026-12-29)를 공개판에서 고쳤다. 가까운 이웃이 없으면 화면 안의 가장 가까운 별과 거리 30까지 빛을 주고받는다. [검사](sources-2026-12-21.md#public120)

- 약 10초 뒤 시작, 2분 쉼, 설치물 놀이와 번갈아 나오는 규칙은 그대로다. 저장 형식과 친구 기록도 바꾸지 않았다.
- 테스트판 [78b7c43](https://github.com/crazyjamy/dustgame/commit/78b7c43)을 `git cherry-pick -x`로 옮겼다([7040cbd](https://github.com/crazyjamy/dustgame/commit/7040cbd)). 충돌은 없었다.
- [공개 버전과 캐시 71bbb19](https://github.com/crazyjamy/dustgame/commit/71bbb19) · 1.13.81-7040cbd1-public.120 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52439025385)
- [679b252](https://github.com/crazyjamy/dustgame/commit/679b252)으로 공개 120의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public119"></a>

### 2026-12-29 · 공개 119 · 은하계만 찼을 때 나리의 안내

프로젝트 담당자 승인으로 나리가 보관함 자리까지 보고 안내하게 했다. 수집 목표가 있고 은하계만 찼으면 ‘새 별은 보관함에서 지내요.’와 ‘○○ 만나러 가기’를 보여 준다. 전에는 자리를 먼저 준비하라고 했다. [검사](sources-2026-12-21.md#public119)

- 모자란 재료가 있으면 그 수를 먼저 알린다. 은하계와 보관함이 모두 찼을 때만 자리를 먼저 준비하라고 한다. 저장 형식, 재료, 확률은 그대로다.
- 테스트판 [3c39b68](https://github.com/crazyjamy/dustgame/commit/3c39b68)을 `git cherry-pick -x`로 옮겼다([903600e](https://github.com/crazyjamy/dustgame/commit/903600e)). 캐시 문자열만 겹쳐 공개판 값을 유지했다.
- [공개 버전과 캐시 0f6e122](https://github.com/crazyjamy/dustgame/commit/0f6e122) · 1.13.81-903600ee-public.119 · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/52437587685)
- [0363316](https://github.com/crazyjamy/dustgame/commit/0363316)으로 공개 119의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public118"></a>

### 2026-12-29 · 공개 118 · 수첩과 탐험 일지의 날짜를 가볍게

프로젝트 담당자 요청과 승인으로 [생활 수첩](design/screens.md#screen-journal)과 루미의 탐험 수첩에 있는 탐험 일지의 날짜 굵기를 700에서 400으로 낮췄다. 날짜가 제목과 같은 굵기라 내용보다 먼저 읽혔다. [검사](sources-2026-12-21.md#public118)

- 글자 크기 12px과 보조 글자색은 그대로다. 탐험 일지 날짜의 줄 높이는 1.6에서 기준값 1.5로 맞췄다.
- 테스트판 [ffcf58c](https://github.com/crazyjamy/dustgame/commit/ffcf58c), [aa9a111](https://github.com/crazyjamy/dustgame/commit/aa9a111)을 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 스타일만 바뀌어 게임 파일은 공개 117과 같다.
- [공개 버전과 캐시 02b5ab8](https://github.com/crazyjamy/dustgame/commit/02b5ab8) · 1.13.81-bddb859e-public.118 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52430258586)
- [64efb5d](https://github.com/crazyjamy/dustgame/commit/64efb5d)로 공개 118의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public117"></a>

### 2026-12-29 · 공개 117 · 작은 화면의 별 말풍선 위치

프로젝트 담당자 요청과 승인으로 [별 말풍선](design/screens.md)의 위치를 고쳤다. 320×568px에서 다 자란 별 안내가 떠 있으면 말풍선이 위로 올라가 재료 칸을 가렸다. 이제 별 그림 아래에 자리가 있으면 별 바로 아래에 띄운다. [검사](sources-2026-12-21.md#public117)

- 테스트판 [83cc546](https://github.com/crazyjamy/dustgame/commit/83cc546)을 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 말풍선 문구, 표시 시간, 저장 형식은 그대로다.
- 디자인 자동 검사를 새 대사 규칙에 맞춘 [c97cf51](https://github.com/crazyjamy/dustgame/commit/c97cf51)도 함께 옮겼다. 게임에는 영향이 없다.
- [공개 버전과 캐시 831f82e](https://github.com/crazyjamy/dustgame/commit/831f82e) · 1.13.81-4ffccc50-public.117 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52430096498)
- [49fd347](https://github.com/crazyjamy/dustgame/commit/49fd347)로 공개 117의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public116"></a>

### 2026-12-28 · 공개 116 · 생활 수첩을 별 옆 설명으로

프로젝트 담당자 요청과 승인으로 [생활 수첩](design/screens.md#screen-journal)의 세 카드를 별 그림과 설명 한 줄로 맞췄다. ‘자리를 비운 동안’은 별마다 가장 최근 소식 한 줄씩 최대 세 줄만 먼저 보이고, 나머지는 ‘이야기 n개 더 보기’로 접는다. 전에는 수첩을 열지 않고 다시 들어올 때마다 소식이 한 카드에 끝없이 쌓였다. [검사](sources-2026-12-21.md#public116)

- 같은 종류의 별 둘이 함께 있으면 “솔라는 다른 솔라 곁에서 나란히 잠을 잤어요.”로 적는다. 새로 쓰는 기록부터이고, 이미 저장된 문장은 바꾸지 않는다.
- 테스트판 [76ef69e](https://github.com/crazyjamy/dustgame/commit/76ef69e), [1f6129e](https://github.com/crazyjamy/dustgame/commit/1f6129e), [1edd230](https://github.com/crazyjamy/dustgame/commit/1edd230), [46e8c67](https://github.com/crazyjamy/dustgame/commit/46e8c67)을 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 기록의 저장 형식과 보관 개수는 그대로다.
- [공개 버전과 캐시 53a637e](https://github.com/crazyjamy/dustgame/commit/53a637e) · 1.13.81-042111a3-public.116 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52291620312)
- [0b3541d](https://github.com/crazyjamy/dustgame/commit/0b3541d)로 공개 116의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public115"></a>

### 2026-12-28 · 공개 115 · 접속 알림 문구를 짧게

프로젝트 담당자 승인으로 1분 넘게 비운 뒤 접속했을 때 뜨는 [알림](design/components.md#comp-feedback)을 “생활 수첩에 새 소식이 있어요.”로 줄였다. 영어는 “New entries in your journal.”이다. 이전 문구는 “자리를 비운 동안의 소식이 생활 수첩에 적혔어요.”였다. 반짝이가 모였을 때 뜨는 알림은 그대로다. [검사](sources-2026-12-21.md#public115)

- 테스트판 [d09647b](https://github.com/crazyjamy/dustgame/commit/d09647b)를 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 표시 시간과 저장 형식은 그대로다.
- [공개 버전과 캐시 e2bac63](https://github.com/crazyjamy/dustgame/commit/e2bac63) · 1.13.81-54fcd1f0-public.115 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52290126437)
- [860fff0](https://github.com/crazyjamy/dustgame/commit/860fff0)로 공개 114와 115의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public114"></a>

### 2026-12-28 · 공개 114 · 모은 별 탭 정리와 엽서 앨범

프로젝트 담당자 요청과 승인으로 [모은 별](design/screens.md#screen-collection)의 네 탭을 정리했다. 추억 앨범은 도감처럼 번호순으로 늘어놓은 작은 엽서가 됐고 ‘전체·수집·미수집’으로 고른다. 못 모은 엽서는 누를 수 없다. 별 도감의 만난 수 줄, 별자리의 겹치는 안내, 긴 테마 안내를 뺐다. [검사](sources-2026-12-21.md#public114)

- 테스트판 [0484a4f](https://github.com/crazyjamy/dustgame/commit/0484a4f), [6445140](https://github.com/crazyjamy/dustgame/commit/6445140), [22ce0f6](https://github.com/crazyjamy/dustgame/commit/22ce0f6), [5e22fe1](https://github.com/crazyjamy/dustgame/commit/5e22fe1), [8247ed0](https://github.com/crazyjamy/dustgame/commit/8247ed0)의 변경을 [1d6a0ca](https://github.com/crazyjamy/dustgame/commit/1d6a0ca) 하나로 옮겼다. 엽서를 받는 조건과 저장 형식은 그대로다.
- [공개 버전과 캐시 09fb5a1](https://github.com/crazyjamy/dustgame/commit/09fb5a1) · 1.13.81-1d6a0cae-public.114 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52289820268)
- [860fff0](https://github.com/crazyjamy/dustgame/commit/860fff0)로 공개 114와 115의 이력을 테스트판에 병합했다.
- 배포 뒤 [T-24 저장 재확인](sources-2026-12-21.md#public114-sky)도 통과했다.

<a id="public113"></a>

### 2026-12-28 · 공개 113 · 한 은하계

프로젝트 담당자의 승인으로 [은하계 합치기](stellar-life-backlog-released-history.md#merge-sky)와 [T-24](stellar-life-backlog.md#t-24)를 함께 공개했다. 모바일에서 좌우로 이어진 하늘을 이동하고 보관한 짝도 은하계에서 합친다. 기존 저장의 자리 한도와 별을 보존한다.

- 테스트판 0416bbb와 36f620c를 공개 112 위에 각각 a1a578b와 cc13b0a로 적용했다. 합치기 안내 세 곳은 테스트판 문구로 맞췄다. [기능 기준 060e693](https://github.com/crazyjamy/dustgame/commit/060e693)
- [공개 d729e82](https://github.com/crazyjamy/dustgame/commit/d729e82) · 1.13.81-060e6931-public.113 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52289421304) · [검사 기록](sources-2026-12-21.md#public113)
- [테스트판 병합 ac74265](https://github.com/crazyjamy/dustgame/commit/ac74265) · 기존 d09647b 파일 유지, Vercel 성공. 테스트판의 추억 앨범 변경과 접속 알림 문구 변경은 공개에 포함하지 않았다.

<a id="public112"></a>

### 2026-12-28 · 공개 112 · 작은 화면 토스트와 말풍선 겹침 해소

프로젝트 담당자 요청과 승인으로 공개 111 검사에서 남은 겹침 두 가지를 고쳤다. [토스트](design/components.md#comp-feedback)가 [별 말풍선](design/screens.md)을 덮는 동안에는 말풍선을 숨기고, 토스트가 닫히면 다시 보인다. 별 아래에 뜬 말풍선이 하단 메뉴에 걸리면 별 쪽으로 올린다. [검사](sources-2026-12-21.md#public112)

- 테스트판 [815ca2c](https://github.com/crazyjamy/dustgame/commit/815ca2c)를 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 알림 문구, 표시 시간, 저장 형식은 그대로다.
- [공개 버전과 캐시 deec319](https://github.com/crazyjamy/dustgame/commit/deec319) · 1.13.81-3dbe0fd8-public.112 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52287902555)
- [573fc57](https://github.com/crazyjamy/dustgame/commit/573fc57)로 공개 112의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public111"></a>

### 2026-12-28 · 공개 111 · 토스트와 말풍선을 글 길이에 맞춤

프로젝트 담당자 요청과 승인으로 [토스트](design/components.md#comp-feedback)를 모든 화면에서 하단 메뉴 위 가운데에 띄운다. PC에서는 오른쪽 아래 구석에, 모바일 은하계에서는 왼쪽으로 치우쳐 떴고 짧은 글에도 폭이 길었다. 토스트와 [별 말풍선](design/screens.md)의 폭을 글 길이에 맞췄다. [검사](sources-2026-12-21.md#public111)

- 테스트판 [568e41e](https://github.com/crazyjamy/dustgame/commit/568e41e)와 [ed02ca8](https://github.com/crazyjamy/dustgame/commit/ed02ca8)을 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 알림 문구, 표시 시간, 저장 형식은 그대로다.
- [공개 버전과 캐시 014634a](https://github.com/crazyjamy/dustgame/commit/014634a) · 1.13.81-b5d2aeb4-public.111 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52263356804)
- [a3d2b24](https://github.com/crazyjamy/dustgame/commit/a3d2b24)로 공개 111의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public110"></a>

### 2026-12-28 · 공개 110 · 보유 설치물 문구 정리

프로젝트 담당자 요청과 승인으로 [보관함](design/screens.md#screen-storage)의 ‘보유 설치물’을 ‘쉬고 있는 별’과 같은 형태로 맞췄다. 위쪽에는 설치물 자리와 ‘설치물 획득 조건’ 링크만 한 줄로 두었다. 구역 제목과 겹치는 개수와 상태, 자리 안내, 효과 앞의 ‘설치 시’·‘적용 중’, 별모빌의 소개 문장을 뺐다. [검사](sources-2026-12-21.md#public110)

- 테스트판 [98130f2](https://github.com/crazyjamy/dustgame/commit/98130f2)를 `git cherry-pick -x`로 옮겼다. import 줄과 캐시 문자열만 겹쳐 공개판 값을 유지했다. 효과, 강화, 설치 규칙과 저장 형식은 그대로다.
- [공개 버전과 캐시 600d205](https://github.com/crazyjamy/dustgame/commit/600d205) · 1.13.81-70492464-public.110 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52257472978)
- [3043afd](https://github.com/crazyjamy/dustgame/commit/3043afd)로 공개 109와 110의 이력을 테스트판에 병합했다. 테스트판 파일은 그대로다.

<a id="public109"></a>

### 2026-12-28 · 공개 109 · 게임 파일을 못 받으면 한 번 자동 새로고침

프로젝트 담당자 승인으로 공개했다. 배포 전후로 첫 화면과 게임 파일의 판이 달라 시작 화면에서 멈추면, 새 파일이 준비됐는지 확인한 뒤 한 번 새로고침한다. [동작과 검사](sources-2026-12-21.md#public109)

- 테스트판 eea5a63을 [공개 108 위에 옮겼다](https://github.com/crazyjamy/dustgame/commit/1d431d2587d6163753787042eab66238d8fc3b94). 시작 화면만 바뀌고 게임 파일과 저장 형식은 그대로다.
- [공개 버전 7651e3d](https://github.com/crazyjamy/dustgame/commit/7651e3d) · 1.13.81-1d431d25-public.109 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52257348630)

<a id="public108"></a>

### 2026-12-28 · 공개 108 · 보관함 위쪽 한 줄 정리

프로젝트 담당자 요청과 승인으로 [보관함](design/screens.md#screen-storage) 위쪽을 정리했다. ‘보관한 별’ 이름과 ‘꺼내면 이어서 키울 수 있어요.’ 문장을 빼고, 보관 수를 은하계 빈자리 앞에 두었다. 11·14·18px이 섞여 있던 글자는 모두 14px이다. [검사](sources-2026-12-21.md#public108)

- 테스트판 [1d16f4a](https://github.com/crazyjamy/dustgame/commit/1d16f4a) · [41bf06d](https://github.com/crazyjamy/dustgame/commit/41bf06d) · [8e99788](https://github.com/crazyjamy/dustgame/commit/8e99788)을 `git cherry-pick -x`로 옮겼다. 캐시 문자열만 겹쳐 공개판 값을 유지했다. 기능과 저장 형식은 그대로다.
- [공개 버전과 캐시 5cb2182](https://github.com/crazyjamy/dustgame/commit/5cb2182) · 1.13.81-58af56db-public.108 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52256466595)
- [9d2a46f](https://github.com/crazyjamy/dustgame/commit/9d2a46f)로 테스트판에 이력을 병합했다. 테스트판 파일은 그대로다.

<a id="public107"></a>

### 2026-12-28 · 공개 107 · 별 도감과 은하계 탄생

프로젝트 담당자 승인으로 [T-23](stellar-life-backlog.md#t-23)을 공개했다. 별 도감은 번호순 네 칸이 되고, 새 별은 팝업 없이 은하계의 빛에서 태어난다. 재료를 한두 가지만 놓아도 맞는 별 중 하나를 만난다. 도감 칸은 모두 같은 정사각형이다. [공개 규칙](dust-growth.md#growth-meet) · [검사](sources-2026-12-21.md#public107)

- 테스트판 커밋 10개를 [공개 106 위에 한 커밋으로 옮겼다](https://github.com/crazyjamy/dustgame/commit/90ceff9f8e62630fd69b996676a3f742559b475d). 문구는 공개 106의 표현을 유지했다. 테스트 중인 은하계 합치기는 넣지 않았다. 저장 형식은 그대로다.
- [공개 버전과 캐시 5640e17](https://github.com/crazyjamy/dustgame/commit/5640e17) · 1.13.81-90ceff9f-public.107 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52254450931)
- [ceba2e5](https://github.com/crazyjamy/dustgame/commit/ceba2e5)로 테스트판에 이력을 병합했다. 테스트판 파일은 그대로다.

<a id="public106"></a>

### 2026-12-28 · 공개 106 · 게임 문구 전체 점검

프로젝트 담당자 요청과 승인으로 한국어와 영어 [문구 전체를 정리](https://github.com/crazyjamy/dustgame/commit/1e015897ac6cc8b7cf73ca3a75dc064864424267)했다. 영어 화면에 섞이던 한글, 별자리·은하계·성장 이야기의 어색한 영어, 띄어쓰기와 이름을 고쳤다. [고친 문장과 검사](sources-2026-12-21.md#public106) · [앞으로 쓰는 기준](design/principles.md#copy-one)

- 문구만 바뀌고 저장 형식, 보상, 화면 구성은 그대로다. 테스트 중인 은하계 합치기와 T-23은 넣지 않았다.
- [공개 버전과 캐시 80975cc](https://github.com/crazyjamy/dustgame/commit/80975cc3a09827f6fdcc700f4c5a4474ef085b5a) · 1.13.81-1e015897-public.106 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52247473828)
- 테스트판에는 같은 문구가 먼저 들어가 있어 [7b142af](https://github.com/crazyjamy/dustgame/commit/7b142af)로 이력만 병합했다.

<a id="public105"></a>

### 2026-12-28 · 공개 105 · 영어 문구 고침

프로젝트 담당자 승인으로 [영어 문구 24곳](https://github.com/crazyjamy/dustgame/commit/b18eb973d8af340370fc51f64598eef5000cac31)을 고쳤다. 비켜서기 대사 9개, 엽서 9곳, 별명 3개, 루미의 한 줄 1개, 화면 문구 2개다. [고친 문장과 검사](sources-2026-12-21.md#english-review)

- 한국어 문구, 저장 형식, 보상은 그대로다. 테스트 중인 은하계 합치기와 T-23은 넣지 않았다.
- [공개 버전과 캐시 ee1ad49](https://github.com/crazyjamy/dustgame/commit/ee1ad49d23306c3ca18b5b7de81878fe95ff4aa3) · 1.13.81-b18eb973-public.105 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52237248463)
- 테스트판에도 같은 문구를 넣고 [5d8f8c1](https://github.com/crazyjamy/dustgame/commit/5d8f8c109a9b3e5597949f9a34c651e6a9f9e502)로 이력을 병합했다.

<a id="public104"></a>

### 2026-12-28 · 공개 104 · 원정 보낼 별과 별자리 고르기

프로젝트 담당자 승인으로 [T-22](stellar-life-backlog.md#t-22)를 공개했다. 서울·먼 하늘 원정을 보내기 전에 보낼 별을 보고 바꾼다. 먼 하늘 별자리는 글자 버튼 대신 그림으로 고른 뒤 보낸다. [공개 규칙](currency-adventure.md#economy-send) · [검사](sources-2026-12-21.md#public104)

- 테스트판 078a0d6, 904a6f5, 5791e6b를 [공개 103 위에 한 커밋으로 옮겼다](https://github.com/crazyjamy/dustgame/commit/468c61f9599de30240e8b7b39bee98848350491f). 테스트 중인 은하계 합치기와 T-23은 넣지 않았다. 저장 형식, 보상, 원정 시간은 그대로다.
- [공개 버전과 캐시 111686e](https://github.com/crazyjamy/dustgame/commit/111686e92581d6f5649e719f6025e631b8446506) · 1.13.81-468c61f9-public.104 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52235423747)
- [a999417](https://github.com/crazyjamy/dustgame/commit/a999417)로 테스트판에 병합했다. 검사 스크립트만 바뀌고 게임 파일은 그대로다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/BkuLR7Q985o4x2WrTyPgavtMWgiP)

<a id="public103"></a>

### 2026-12-28 · 공개 103 · 별명 팝업과 설치물 카드 디자인 수정

프로젝트 담당자 승인으로 [QA-032·QA-037~040](qa-2026-12.md) 수정을 공개했다. 별명 팝업 버튼 크기, 영어 화면의 골드·반짝이 이름표, 좁은 화면 설치물 카드의 줄바꿈과 책 아이콘 크기를 고쳤다. 화면 표시만 바뀌고 저장 형식은 그대로다. [검사](sources-2026-12-21.md#public103)

- 테스트판 8126dc4를 [공개 102 위에 옮겼다](https://github.com/crazyjamy/dustgame/commit/deb943c89063aa0f1e2ae8d7bfbd73c0c0bf3073). `dust-growth.css`의 별명 입력 규칙은 공개판에 이미 있어 QA-039 한 줄만 더했다.
- [공개 버전과 캐시 9b6551e](https://github.com/crazyjamy/dustgame/commit/9b6551ee49acb41d5e65b4827598dc20c6ab2af8) · 1.13.81-deb943c8-public.103 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52227687342). `galaxy-theme-4.css`·`dust-growth.css`·진입 모듈 주소를 바꿨다.
- [e42a7cc](https://github.com/crazyjamy/dustgame/commit/e42a7cc)로 테스트판에 병합했다. 테스트판 파일은 그대로다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/HXM2K8gpV7cqR5idcXA2aZ4g3LdX)

<a id="public102"></a>

### 2026-12-28 · 공개 102 · 별마다 다른 인사

프로젝트 담당자 승인으로 [T-11](stellar-life-backlog.md#t-11)을 공개했다. 같은 종도 별마다 다르게 인사하고, 처음 반겨 준 별이 상세에 남는다. [공개 규칙](dust-growth.md#growth-greeting) · [검사](sources-2026-12-21.md#public102)

- 테스트판 01bc116을 [공개 101 위에 옮겼다](https://github.com/crazyjamy/dustgame/compare/103a3ee...e0d3cd414e01db9870fcdd9794ee3b3521c70920). 테스트 중이던 QA-032·037~040 수정은 넣지 않고 [공개 103](#public103)에 따로 올렸다. 별 저장에 인사(`greeting`)와 첫 마중(`metBy`)이 더해진다. 옛 저장도 그대로 불러온다.
- [공개 버전과 캐시 a00de43](https://github.com/crazyjamy/dustgame/commit/a00de43d6286f44b7ecc62b8352ca4c24b6a2def) · 1.13.81-e0d3cd41-public.102 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52227162640)
- [505187e](https://github.com/crazyjamy/dustgame/commit/505187e)로 테스트판에 병합했다. 50종 검사 스크립트만 더했고 게임 파일은 그대로다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/CF25qycc62ZuBxixzF7Efki5ujtC)

<a id="public101"></a>

### 2026-12-28 · 공개 101 · 두 별이 빛 주고받기

프로젝트 담당자 승인으로 [T-10](stellar-life-backlog.md#t-10)을 공개했다. 같은 공간에서 가까운 두 별이 빛을 보내고 표정으로 답한다. [공개 규칙](dust-growth.md#growth-light) · [검사](sources-2026-12-21.md#public101)

- 테스트판 9fd8092, 2cb2baf, 7306a84를 차례로 [공개 100 위에 옮겼다](https://github.com/crazyjamy/dustgame/compare/d29c4bb...1873e318fee4abfcbd5e854d34bc049026ee0f84). 로컬 검사 버튼을 찾는 방식은 [f168d0f](https://github.com/crazyjamy/dustgame/commit/f168d0f)에서 조정했다.
- [공개 버전과 캐시 103a3ee](https://github.com/crazyjamy/dustgame/commit/103a3eea6a4ccf299730f73da2220ef4dec8aa7b) · 1.13.81-1873e318-public.101 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52226265598)
- [1d895cc](https://github.com/crazyjamy/dustgame/commit/1d895cc9cf94bfac3471297925021c98e60fad8d)으로 테스트판에 병합했다. 직전 01bc116에서 검사 스크립트만 바뀌었다. T-11 인사와 QA-032·037~040 수정은 테스트판에만 유지했다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/TDYrnb5BTeTxkg4ZLG8Bkg6pu29T)

<a id="public100"></a>

### 2026-12-28 · 공개 100 · 설치물에서 놀기

프로젝트 담당자가 [T-09](stellar-life-backlog.md#t-09)를 승인했다. 같은 공간의 별 한 마리가 설치물에 맞춰 논다. [공개 규칙](dust-growth.md#growth-play) · [검사](sources-2026-12-21.md#public100)

- 테스트판 e4ce9b6, 1be3afd, 044fb25, 2c64778, c034574를 차례로 옮겼다. [기능 변경](https://github.com/crazyjamy/dustgame/compare/450d2d5...fc87052666d77956808efea13015a82b0f4e90b3)에는 연습 장면과 보류한 T-04를 넣지 않았다.
- [버전과 공개 캐시 d29c4bb](https://github.com/crazyjamy/dustgame/commit/d29c4bbcfb9edab2f5eab4ba9928dacbc8ab9157) · 1.13.81-fc870526-public.100 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52210328405)
- [40ae496](https://github.com/crazyjamy/dustgame/commit/40ae496f4554c2bc797344feecbef50560f22882)으로 테스트판에 병합했다. 기존 9a000d2와 파일 차이가 없다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/6Kbc64bTrgWhWvPNWPSzDfhU7TD8) · 이후 T-10은 테스트판에만 올렸다.

<a id="public99"></a>

### 2026-12-28 · 공개 99 · 별명 추천받기

프로젝트 담당자가 [T-03](stellar-life-backlog.md#t-03)을 확인하고 공개를 승인했다. 별명 창에서 별에게 어울리는 이름을 추천받는다. 저장 형식과 별명이 열리는 Lv.5는 그대로다. 같은 테스트판에 있던 [T-09](stellar-life-backlog.md#t-09)는 승인 범위가 아니라 넣지 않았다.

- 테스트판 [385537c](https://github.com/crazyjamy/dustgame/commit/385537c)를 [0a63c7d](https://github.com/crazyjamy/dustgame/commit/0a63c7d)로 옮겼다. 기능 코드의 변경 내용은 테스트판과 같다. 공개 전용 모듈 주소와 캐시, 버전은 [450d2d5](https://github.com/crazyjamy/dustgame/commit/450d2d585fc69284e3ae756bf1f4fc457be7922f)로 분리했다.
- [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52206688995) · 1.13.81-0a63c7d1-public.99 · [공개 화면 검사](sources-2026-12-21.md#public99)
- 테스트판에 [08e5366](https://github.com/crazyjamy/dustgame/commit/08e5366)으로 병합했다. 직전 테스트판 044fb25와 파일 차이가 없고 T-09도 그대로다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/CZvau1m1bGsAWA8nD3A7TUnXefRs)

<a id="public98"></a>

### 2026-12-28 · 공개 98 · 겹친 별 비켜서기

프로젝트 담당자가 [T-20](stellar-life-backlog.md#t-20)의 공개를 승인했다. 겹친 별이 성향에 맞는 한마디를 하고 옆으로 비켜선다. 저장 형식, 저장된 자리와 보상은 그대로다. 같은 테스트판에 있던 [T-09](stellar-life-backlog.md#t-09)는 승인 범위가 아니라 넣지 않았다.

- 테스트판 [20de699](https://github.com/crazyjamy/dustgame/commit/20de699)와 [8c58d3f](https://github.com/crazyjamy/dustgame/commit/8c58d3f)를 [019a825](https://github.com/crazyjamy/dustgame/commit/019a825)와 [0796d7d](https://github.com/crazyjamy/dustgame/commit/0796d7d)로 옮겼다. 기능 코드의 변경 내용은 테스트판과 같다. 공개 전용 모듈 주소와 캐시, 버전은 [b3bf990](https://github.com/crazyjamy/dustgame/commit/b3bf99003ce67cfa8b20de93a07ff14a4e6e02b0)으로 분리했다.
- [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52204244707) · 1.13.81-0796d7de-public.98 · [공개 화면 검사](sources-2026-12-21.md#public98)
- 테스트판에 [09051c0](https://github.com/crazyjamy/dustgame/commit/09051c0)으로 병합했다. 직전 테스트판 e4ce9b6과 파일 차이가 없고 T-09도 그대로다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/H82p7cW4s14yey6GqBVGbpKeH1VM)

<a id="public97"></a>

### 2026-12-28 · 공개 97 · 보관함에서 별 찾기

프로젝트 담당자가 [T-02](stellar-life-backlog.md#t-02)를 테스트판에서 확인하고 공개를 승인했다. 보관한 별이 다섯 마리 이상이면 이름·별명·번호로 찾을 수 있다. 저장 형식, 보상과 별의 순서는 유지했다.

- 테스트판 [71ee17b](https://github.com/crazyjamy/dustgame/commit/71ee17b)을 [a44fce3](https://github.com/crazyjamy/dustgame/commit/a44fce3)으로 옮겼다. 공개 전용 모듈 주소와 캐시, 버전은 [fe23e13](https://github.com/crazyjamy/dustgame/commit/fe23e1379edc3feeefc049780657ea7c18a06dcf)으로 분리했다.
- [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52202506403) · 1.13.81-a44fce31-public.97 · [공개 화면 검사](sources-2026-12-21.md#public97)
- 테스트판에 [9b9610b](https://github.com/crazyjamy/dustgame/commit/9b9610b)으로 병합했다. 71ee17b과 파일 차이가 없다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/EhrHRmwCFeVpATEaRyeueR1ra9r3)

<a id="public96"></a>

### 2026-12-28 · 공개 96 · 방금 보관한 별로 이동

프로젝트 담당자가 [T-01](stellar-life-backlog.md#t-01) 테스트판의 링크와 배경을 확인하고 공개를 승인했다. 환영 안내에서 같은 종의 별도 번호로 찾아간다. 새 소식은 [디자인 활용 예](design/components.md#arrival)로 남겼다. 저장과 보상은 그대로다.

- 테스트판 [8a9a845](https://github.com/crazyjamy/dustgame/commit/8a9a845)와 [94c7d11](https://github.com/crazyjamy/dustgame/commit/94c7d11)을 각각 [1b693c8](https://github.com/crazyjamy/dustgame/commit/1b693c8)과 [08426e4](https://github.com/crazyjamy/dustgame/commit/08426e4)로 옮겼다. 공개 캐시와 버전은 [ccadbbd](https://github.com/crazyjamy/dustgame/commit/ccadbbd7d2a772cc8a4a13f0362ae6049892cbf3)에 분리했다.
- [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52200437687) · 1.13.81-08426e4d-public.96 · [공개 화면 검사](sources-2026-12-21.md#public96)
- 테스트판에 [bb9bcb0](https://github.com/crazyjamy/dustgame/commit/bb9bcb0)으로 병합했다. 테스트판 캐시와 버전을 유지했고 94c7d11과 파일 차이가 없다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/8PeyUz4KAdJ9vJVFJha3hRJwMygy)

<a id="public95"></a>

### 2026-12-27 · 공개 95 · 은하계에서 함께 맞이하는 새 별

프로젝트 담당자가 테스트판을 확인한 뒤 전체 환영 연출의 공개를 승인했다. [공개 94](#public94)에서 두 별을 중앙에 확대해 보여 주던 장면을 바꿨다. [별 만나기](dust-growth.md#growth-meet)에서 같은 공간의 친구들이 각자 반응하고 최대 두 마리가 다가온다. 발견·보관 안내, 성장, 보상과 저장 형식은 유지했다.

- 테스트 [8296b98](https://github.com/crazyjamy/dustgame/commit/8296b982c9ae8c3c81ad6223aba533b9e78d8b12) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/ADEEpqzvF7iyPLfXURb9GkPzvMfQ). 검증한 변경만 git cherry-pick -x로 [c447f18](https://github.com/crazyjamy/dustgame/commit/c447f181a687402b53fec94f1009e1c988b7e788)에 옮겼다. 공개판 캐시와 빌드는 [44d0180](https://github.com/crazyjamy/dustgame/commit/44d0180a1d114e69a7380b34a88acbf347a3866f)로 분리했다.
- [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52103429142) · [1.13.81-c447f181-public.95](../raw/2026-12-27-public95/source/VERSION.json) · [공개 화면과 저장 검사](sources-2026-12-21.md#public95).
- 테스트판 병합 [4f151a9](https://github.com/crazyjamy/dustgame/commit/4f151a937803c44c58b6622ca47bf23961c41e56) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/nnjqZSuAFEe2qsaSqaur5cqmBiWF). 테스트판의 빌드와 캐시를 유지했고 병합 전후 파일이 같다.

<a id="public94"></a>

### 2026-12-27 · 공개 94 · 은하계에서 맞이하는 새 별

프로젝트 담당자가 이번 기획에서 테스트판에 적용한 부분의 공개를 승인했다. 탄생 결과 팝업을 은하계 안의 [환영 인사](dust-growth.md#growth-meet)로 교체했다. 같은 종의 마릿수, 첫 발견과 도감 진척, 보관 여부를 보여 준다. 저장 형식과 성장, 보상은 유지했다.

- 테스트판 5546518과 62e290d를 git cherry-pick -x로 옮긴 [3df7007](https://github.com/crazyjamy/dustgame/commit/3df70078a902a8a9f294fbc098daa0dbc82019a1) · [6dd6216](https://github.com/crazyjamy/dustgame/commit/6dd62162ec656fb96cda4e8dceefaeb8d410ae92). 공개판의 모듈·화면 캐시와 빌드를 별도 커밋 [6d7beb8](https://github.com/crazyjamy/dustgame/commit/6d7beb8f961ee5bcd05b17abb2afdf46a70db5fe)에 반영했다. 빌드 1.13.81-6dd62162-public.94 · [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/52100897530).
- 테스트판 병합 [2f61d1d](https://github.com/crazyjamy/dustgame/commit/2f61d1db934d0ab5200e811f9b1ba3cf8165bbd0) · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/DGfoditZhvNtEbFSVxAf92xUgMdv). 병합 전후 파일은 같다. [실제 배포 검사](sources-2026-12-21.md#public94) · [다음 기획](stellar-life-backlog.md#release94).

<a id="public93"></a>

### 2026-12-26 · 공개 93 · 한 번 더 만나기 안내

프로젝트 담당자가 테스트판을 써 본 뒤 공개를 승인했다. 나리의 ‘지금 할 일’과 별 단서에 [이미 만난 별을 한 번 더 만나는 안내](dust-growth-history.md#story-gap-1226)가 나온다. 보상, 성장 속도, 재료값, 이야기, 저장은 바뀌지 않는다.

- 테스트 [c9a1433](https://github.com/crazyjamy/dustgame/commit/c9a1433285cc8aa4631aa6ca22798e7cca265a1a)과 [6765e3f](https://github.com/crazyjamy/dustgame/commit/6765e3f715da385d605fdebf891e522c972d612a)를 git cherry-pick -x로 옮겼다. 캐시 표기가 달라 생긴 충돌은 공개판 쪽을 유지했다. 표기를 뺀 `repeat-star.mjs`와 `nari-growth.mjs`는 테스트판과 같다. [기능 ed73651](https://github.com/crazyjamy/dustgame/commit/ed73651f439d54397e3c0eafbef19daf3772d1e1) · [배포 897a7c4](https://github.com/crazyjamy/dustgame/commit/897a7c49310eed6d0098ec14d476310579c6646e) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51923910276) · 빌드 `1.13.81-ed73651f-public.93` · 화면 진입점 캐시에 `repeat93` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public93) · [테스트판 이력 병합 d85372d](https://github.com/crazyjamy/dustgame/commit/d85372d107692aebabdea2a19a46da497c92f602). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public92"></a>

### 2026-12-26 · 공개 92 · 세 요정의 몸짓 24종

[게임 열기](https://crazyjamy.github.io/dustgame/) · [동작별 보기](../docs/design-examples/fairy-cycle/index.html) · [적용 기준](design/fairies.md) · [공개 검증](sources-2026-12-21.md#public92)

- 모아·루미·나리가 방에서 각자 여덟 가지 몸짓을 쓴다. 쓰다듬기와 선물, 친해진 요정의 보상 뒤에도 반응한다. 방과 상점, 안내에서 같은 모아를 쓴다. 표정 교체 때 불필요한 화면 전체 스타일 계산을 줄였다.
- 공개 91에 테스트판의 afb61f0, 5512392, 9df3385, 93c5872, 21d5a38, 88a0cf6, e60144f를 순서대로 cherry-pick -x로 옮겼다. 연습 장면과 캐시 충돌은 공개판 기준으로 해결했고 테스트판 전용 장면은 제외했다.
- 검사 버튼 조정까지 [b139488](https://github.com/crazyjamy/dustgame/commit/b1394884024a27c65fe87bbe43c7cbea8e8a3895) · 빌드와 캐시 [964c233](https://github.com/crazyjamy/dustgame/commit/964c2337a6b29923e8e14574e21d2d8770ecc667) · 1.13.81-b1394884-public.92 · [Pages 배포](https://github.com/crazyjamy/dustgame/actions/runs/51917867644). 웹 공개판에만 반영했다.
- 테스트판 이력 병합 [dbe9aa2](https://github.com/crazyjamy/dustgame/commit/dbe9aa2b45fce55a7f8f383cbed62800692ee955) · 파일 변경 없음 · [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/FxAoXwUFqqUFZ1g4FfLofanRRL7A).

<a id="public91"></a>

### 2026-12-26 · 공개 91 · 루미의 관측 한 줄 50종

프로젝트 담당자 승인으로 [루미의 관측 한 줄](dust-growth-history.md#lumi-lines-47)을 공개판에 올렸다. 솔라, 유로파, 리라에만 있던 5화 뒤의 한 줄이 50종 모두에 나온다. 한국어와 영어를 동화책처럼 읽기 편한 말투로 맞추면서 기존 세 문장도 고쳤다. 이야기를 여는 조건, 배웅, 보상, 저장은 바뀌지 않는다.

- [테스트 6835296](https://github.com/crazyjamy/dustgame/commit/68352968a1e83ab82c661adc803e60edb9752e66)만 git cherry-pick -x로 옮겼다. 캐시 표기가 달라 생긴 충돌은 공개판 쪽을 유지했다. 테스트판의 요정 몸짓 변경은 넣지 않았다. [기능 5eea012](https://github.com/crazyjamy/dustgame/commit/5eea01240f593bdabb072342f6659c9433053085) · [배포 de151e4](https://github.com/crazyjamy/dustgame/commit/de151e406ac84e324f485ef2fdac5ae95af65653) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51915884818) · 빌드 `1.13.81-5eea0124-public.91` · 화면 진입점 캐시에 `lumi91` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public91) · [테스트판 이력 병합 e8ee09e](https://github.com/crazyjamy/dustgame/commit/e8ee09ed65d9053c606aee5e1ccd8aeb44dc9a96). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public90"></a>

### 2026-12-26 · 공개 90 · 마지막 관측 엽서 문구

프로젝트 담당자 승인으로 [엽서 문구 수정](open-questions-history.md#proposals-decided)을 공개판에 올렸다. 2026-12-11부터 받은 엽서의 앞면에 별마다 써 둔 한마디가 나온다. 구상성단의 한국어 노트, 소행성의 영어 제목, 출처 네 곳도 고쳤다. 엽서를 받는 조건, 뒷면, 저장은 바뀌지 않는다. [바뀐 범위](sources-2026-12-21.md#farewell-copy-test)

- [테스트 2f65edd](https://github.com/crazyjamy/dustgame/commit/2f65edd52ca7b062258e2d98853fac328a38b8e2)만 git cherry-pick -x로 옮겼다. 테스트판의 요정 몸짓 변경은 넣지 않았다. [기능 d963ae5](https://github.com/crazyjamy/dustgame/commit/d963ae5dab9f57452558677358b9d5c15a3bc2eb) · [배포 f8baacc](https://github.com/crazyjamy/dustgame/commit/f8baacc2669ae83223f3ec7e67c9ac001077a1f5) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51906180502) · 빌드 `1.13.81-d963ae5d-public.90` · 화면 진입점 캐시에 `letter90` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public90) · [테스트판 이력 병합 4fc519d](https://github.com/crazyjamy/dustgame/commit/4fc519d93348142bb8e70caa47565f83fe7aab05). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public89"></a>

### 2026-12-26 · 공개 89 · 탐험 출발 안내

프로젝트 담당자 승인으로 [탐험 1회 추천](open-questions-history.md#proposals-decided)을 공개판에 올렸다. 발견을 마친 목적지를 직접 고르면 오늘 선물에 필요한 탐험은 한 번이고, 다 전했으면 쉬어도 된다고 알린다. 랜덤 탐험, 귀환 화면 문구, 보상, 저장은 바뀌지 않는다. [바뀐 문구](sources-2026-12-21.md#trip-rest)

- [테스트 f004b6f](https://github.com/crazyjamy/dustgame/commit/f004b6f8e5348b80afdd8f1abd64f982a6309838)만 옮겼다. 공개판에 DEV 선물 장면이 없어 회귀 테스트는 상태를 직접 만들게 고쳤다. 테스트판의 모아 원화 변경은 넣지 않았다. [기능 0abece6](https://github.com/crazyjamy/dustgame/commit/0abece6599ceb4de932d6227df3346916078360a) · [배포 a3323f9](https://github.com/crazyjamy/dustgame/commit/a3323f947b069720eb6a5b85c4ec7cd998b3c048) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51904509427) · 빌드 `1.13.81-0abece65-public.89` · 화면 진입점 캐시에 `rest89` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public89) · [테스트판 이력 병합 3d20e68](https://github.com/crazyjamy/dustgame/commit/3d20e6848754bb0625cdfc36b9eb41afa5ab2c57). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public88"></a>

### 2026-12-26 · 공개 88 · 글자 굵기 통일

프로젝트 담당자 승인으로 `--type-weight-title`(650)을 없애고 `--type-weight-bold`(700)로 합쳤다. 서체에 650이 없어 화면 모습은 같다. [굵기 기준](design/type-spacing.md#type-weight) · [복사 방지](design/principles.md#copy-guard)는 동작을 바꾸지 않고 회귀 테스트만 더했다.

- [테스트 fc43a75](https://github.com/crazyjamy/dustgame/commit/fc43a75d0738f9d5a16af8f3d55e9feb251ba8e9)를 git cherry-pick -x로 옮겼다. `galaxy-looks.css`에서는 공개판에 없는 DEV 비교표 규칙을 뺐다. [기능 b925a32](https://github.com/crazyjamy/dustgame/commit/b925a32ad1c29579ab13331928c2b767782ab467) · [배포 c9ca23b](https://github.com/crazyjamy/dustgame/commit/c9ca23b457602907e0e9c0f3266145107821492b) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51885644278) · 빌드 `1.13.81-b925a32a-public.88` · 바뀐 CSS 아홉 개의 캐시에 `w700p88` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public88) · [테스트판 이력 병합 2bd4f24](https://github.com/crazyjamy/dustgame/commit/2bd4f2432c8c586927e03e89637647adffb87caf). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public87"></a>

### 2026-12-26 · 공개 87 · 별자리 ‘더 보기’ 버튼과 별 도감 간격 (QA-035·QA-036)

프로젝트 담당자 승인으로 [QA-035](qa-2026-12.md#closed-qa-035-2026-12-26)와 [QA-036](qa-2026-12.md#closed-qa-036-2026-12-26) 수정을 테스트판과 공개판에 함께 올렸다. 별자리 전체 일정의 ‘더 보기’ 버튼 두 개를 큰 행동(48px·14px)으로 맞추고, 별 도감의 ‘아직 만나지 못한 별’ 제목을 위 카드와 24px 띄웠다. 문구, 동작, 저장은 바뀌지 않는다.

- [테스트 00059e2](https://github.com/crazyjamy/dustgame/commit/00059e285c965effcc17276269fc7b8bb65f9826)를 git cherry-pick -x로 옮겼다. [기능 443ebf0](https://github.com/crazyjamy/dustgame/commit/443ebf0097633848750bc290b863c9210e4e07b2) · [배포 820ffaa](https://github.com/crazyjamy/dustgame/commit/820ffaacd3f482afbd683ce6122fe230d67a1225) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51881723088) · 빌드 `1.13.81-443ebf00-public.87` · `collection-layout.css` 캐시에 `qa036p87`, 화면 진입점 캐시에 `qa035` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public87) · [테스트판 이력 병합 f4433e9](https://github.com/crazyjamy/dustgame/commit/f4433e9cb5f9d628bc2c953f0c029f582f101afd). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public86"></a>

### 2026-12-25 · 공개 86 · ‘설치물’ 용어 통일

프로젝트 담당자 승인으로 게임 안의 ‘가구’를 모두 ‘설치물’로 바꿨다. 자리 수, 성장표, 공간 옮기기, 보관함과 상점, 안내 문장, 은하계 성장 이야기 10편이 해당한다. 영어 문구, 동작, 저장은 바뀌지 않는다. [부르는 말](design/principles.md#copy-left)

- [테스트 078e9d7](https://github.com/crazyjamy/dustgame/commit/078e9d72f6ba9054315d1bbe1b46dc50f37441c5)를 git cherry-pick -x로 옮겼다. 테스트판에만 있는 은하계 비교 도구는 넣지 않았다. [기능 4e80b1a](https://github.com/crazyjamy/dustgame/commit/4e80b1a2196eba9ecc1984dd1f32df1e43c8aa65) · [배포 5a01264](https://github.com/crazyjamy/dustgame/commit/5a012642e878767268b0e8f931bd4432b78751a3) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51803040222) · 빌드 `1.13.81-4e80b1a2-public.86` · 화면 진입점 캐시에 `term86` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public86) · [테스트판 이력 병합 1287cdb](https://github.com/crazyjamy/dustgame/commit/1287cdbae080f94a0dabb76e4593679a7cfea955). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public85"></a>

### 2026-12-25 · 공개 85 · 엽서 위치 안내와 맞춤법 수정

프로젝트 담당자 승인으로 ‘자세한 게임 설명’의 엽서 위치를 ‘모은 별의 추억 앨범’(영어 Collection → Memories)으로 고치고, ‘설치물예요’와 ‘별예요’를 ‘이에요’로 바로잡았다. 화면 모양, 동작, 저장은 바뀌지 않는다. [문구 기준](design/principles.md#copy-left)

- [테스트 c7cabc0](https://github.com/crazyjamy/dustgame/commit/c7cabc0c81de73b27fc38c44e11783c30ff6f7da)를 git cherry-pick -x로 옮겼다. [기능 628477d](https://github.com/crazyjamy/dustgame/commit/628477d9bd7e6dbbd5eb0cf78cc9bb9d63c42aee) · [배포 1b24e60](https://github.com/crazyjamy/dustgame/commit/1b24e60784bd527a7c58882c190ec4c6fe036173) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51802018040) · 빌드 `1.13.81-628477d9-public.85` · 화면 진입점 캐시에 `copy85` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public85) · [테스트판 이력 병합 6737e20](https://github.com/crazyjamy/dustgame/commit/6737e201b07a6bf9cf1cbbe832d1703fb21c6e3d). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public84"></a>

### 2026-12-25 · 공개 84 · 반짝이 장식 효과 끄기

프로젝트 담당자 승인으로 ‘반짝이 장식 효과’를 끄면 배경, 별을 만나는 자리, 선택한 별의 반짝임도 멈추게 했다. 별과 떠다니는 골드의 느린 움직임, 선택 표시의 빛은 유지한다. 효과를 켠 화면과 움직임 줄이기, 저장은 바뀌지 않는다. [설정별 동작](design/motion.md#move-reduce)

- 테스트판 [3358492](https://github.com/crazyjamy/dustgame/commit/3358492)를 git cherry-pick -x로 옮겼다. [기능 70bda5e](https://github.com/crazyjamy/dustgame/commit/70bda5ed043565cfe7d265842e0e7dea36a8c7da) · [배포 f3062e3](https://github.com/crazyjamy/dustgame/commit/f3062e331320c3a55914062c6da923f0861bc020) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51759933017) · 빌드 `1.13.81-70bda5ed-public.84` · `dust.css`와 `dust-growth.css` 캐시에 `effects84` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public84) · [테스트판 이력 병합 bf20ee7](https://github.com/crazyjamy/dustgame/commit/bf20ee7). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public83"></a>

### 2026-12-25 · 공개 83 · 큰 행동 버튼과 보관함 카드 여백 (QA-032·QA-033)

프로젝트 담당자 승인으로 [QA-032](qa-2026-12.md#closed-qa-032-2026-12-25)와 [QA-033](qa-2026-12.md#closed-qa-033-2026-12-25) 수정을 공개했다. 역할 없이 기본 크기로 그려지던 전체 폭 버튼 일곱 곳(도감 성장 단서, 두 별 꺼내기·합치기, 재료 조합하러 가기, 한 종 먼저 완성하기, 모은 별·상점 도안 제작)을 큰 행동(48px·14px)으로 맞추고, 보관함 두 별 카드에 안쪽 여백과 다음 카드 간격을 넣었다. 버튼 색, 문구, 동작, 저장은 바뀌지 않는다. [버튼 기준](design/components.md#comp-buttons)

- 테스트판 [b5e62c0](https://github.com/crazyjamy/dustgame/commit/b5e62c0)를 git cherry-pick -x로 옮겼다. [기능 90f2e77](https://github.com/crazyjamy/dustgame/commit/90f2e77b4c09bdeff5fe3374b442ae4663c03a00) · [배포 52efc69](https://github.com/crazyjamy/dustgame/commit/52efc6941d8eb20bb1db9eca8461cb8c402a49b2) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51727320972) · 빌드 `1.13.81-90f2e77b-public.83` · 화면 진입점 캐시에 `action83`, `card-surfaces.css`·`journal-components.css` 캐시에 `qa033p83`·`qa032p83` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public83) · [테스트판 이력 병합 4e29da8](https://github.com/crazyjamy/dustgame/commit/4e29da8). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public82"></a>

### 2026-12-25 · 공개 82 · 도안 제작 버튼 색 통일

프로젝트 담당자 승인으로 모은 별의 ‘제작하고 놓기’를 노랑에서 상점과 같은 파랑으로 바꿨다. 자리가 없을 때의 ‘제작 후 보관’도 같다. 제작 조건, 재료 수, 저장은 바뀌지 않는다. [버튼 기준](design/components.md#comp-buttons)

- 테스트판 [bb92494](https://github.com/crazyjamy/dustgame/commit/bb92494)를 git cherry-pick -x로 옮겼다. [기능 7ab4f89](https://github.com/crazyjamy/dustgame/commit/7ab4f896fd88a01c7e32315ea8738d6c65c38fcb) · [배포 a6ed7e6](https://github.com/crazyjamy/dustgame/commit/a6ed7e6e69d39bfac8ee458d29d1f39f24aee0e6) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51714676579) · 빌드 `1.13.81-7ab4f896-public.82` · 화면 진입점 캐시에 `craft82` 추가.
- [공개 화면 확인](sources-2026-12-21.md#public82) · [테스트판 이력 병합 73e9895](https://github.com/crazyjamy/dustgame/commit/73e9895). 병합 전후 테스트판 파일은 같고 Vercel 배포도 성공했다.

<a id="public81"></a>

### 2026-12-24 · 공개 81 · 세 요정의 빛과 상점 모아의 인사

프로젝트 담당자 승인으로 [테스트판에서 확인한 두 변경](sources-2026-12-21.md#soft-moa)을 공개 80에 순서대로 반영했다. [세 요정의 색과 반사광](https://github.com/crazyjamy/dustgame/commit/9ad76b5)을 부드럽게 다듬고 [상점 모아의 인사와 표정](https://github.com/crazyjamy/dustgame/commit/2c179726fd060d3f94035c3c3fb60af76c2148a9)을 연결했다.

[공개 배포 a3b44a6](https://github.com/crazyjamy/dustgame/commit/a3b44a6b034ef46d1df93c27b0558990028a19d8) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51584438896) · [공개 화면 확인](sources-2026-12-21.md#public81) · [테스트판 이력 병합 fd9e425](https://github.com/crazyjamy/dustgame/commit/fd9e4254ef93a9b6e7e5d4cee6b59bc81d853065). 테스트판 파일은 그대로 유지했고 Vercel 성공을 확인했다.

<a id="public80"></a>

### 2026-12-24 · 공개 80 · 모아와 루미, 나리의 표정과 움직임

프로젝트 담당자 승인으로 [공개 게임](https://crazyjamy.github.io/dustgame/)에 세 요정의 모습과 행동을 반영했다. 모아의 불꽃과 손짓, 루미의 날개, 나리의 고리가 몸을 따라 움직인다. 별을 가까이 끌면 한 요정이 반응한다. 새 별 발견, 합치기, 탐험 귀환과 임무 보상에 맞춰 표정이 달라진다. [모션 검토](design/fairies-motion-history.md#guide-review) · [공개판 화면](design/fairies-art-history.md#fairies-public80)

- 공개 79에서 출발해 [테스트판 8fd7f0a](https://github.com/crazyjamy/dustgame/commit/8fd7f0af0ed0b9e9a26a4be17f8ba4d5ae3ecc62)까지의 요정 관련 커밋 25개만 `git cherry-pick -x`로 옮겼다. 공개판의 모듈 경로, 나리 임무 진행 경로와 새 별 대사 표시를 유지했다. 모아의 레벨별 자동 수집은 포함하지 않았다.
- [기능 최종 2c77a6c](https://github.com/crazyjamy/dustgame/commit/2c77a6c162cd401e56c61a01a83ffdaa3626c07c) · [배포 fe2e15c](https://github.com/crazyjamy/dustgame/commit/fe2e15cf19981d2645de4464added6613e2cec05) · [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51577732290) · 빌드 `1.13.81-2c77a6c1-public.80` · 진입점과 CSS 3종 캐시 갱신.
- [공개 주소 검사](sources-2026-12-21.md#fairies-public80)에서 이전 기록을 이어서 사용하고 수령·복원·중복 방지를 확인했다. 공개판 이력을 [테스트판에 병합](https://github.com/crazyjamy/dustgame/commit/477ad9ab2230dfc924069f716b7dd2082e6f44f8)했다. 병합 전후 파일은 동일하고 Vercel 배포도 성공했다.

<a id="public79"></a>

### 2026-12-24 · 공개 79 · 별 말풍선의 창가 가림 수정

프로젝트 담당자 승인으로 [QA-015 재발](qa-2026-12.md#closed-qa-015-2026-12-24) 수정을 [공개 게임](https://crazyjamy.github.io/dustgame/)에 적용했다. 동작 줄이기를 끈 화면에서 떠다니는 별의 말풍선이 ‘별빛 창가’와 화면 가장자리를 넘지 않는다. 요정 모션 등 테스트판 작업은 포함하지 않았다.

- 테스트판 0a32b43, 2aeb345, b37d55b를 git cherry-pick -x로 옮겼다. [기능 최종](https://github.com/crazyjamy/dustgame/commit/3272f7d6f4e8b998586f86e742ca4059d1513028) · [배포 값](https://github.com/crazyjamy/dustgame/commit/6f932f6) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51556301949)
- 1.13.81-3272f7d6-public.79 · 화면 진입점 캐시 문자열에 `qa015m79` 추가. npm test 1,184건 통과, 실패·건너뜀 0건. npm run test:design:browser 통과. 공개 주소의 game-4020433aaa2ae699.mjs가 로컬 빌드와 일치했다.
- [실제 공개판 검사](sources-2026-12-21.md#qa015-public79) · [테스트판 병합](https://github.com/crazyjamy/dustgame/commit/b330b1e) 전후 파일 동일. npm test 1,222건 통과. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/3UPySdSDjFSHBrgHxQV8au1xAUBZ).

<a id="public78"></a>

### 2026-12-23 · 공개 78 · 나리의 다음 행동과 임무 보상

담당자 승인으로 [나리 6단계](nari-missions-history.md#nari-phase6)까지의 임무 개편을 [공개 게임](https://crazyjamy.github.io/dustgame/)에 적용했다. 첫 행동 하나, 진행과 완료 상태, 성장과 보상 미리보기, 저장 후 획득 연출, 목록 스크롤, 복귀 알림 가림 수정이 포함된다. 별도 요정 모션 작업은 테스트판에 유지했다.

- 테스트판 2c96507, af159ad, 00269ab, aa8c1b2, 16508f3, 016e73c, ba9e6df, 9e67ff6을 git cherry-pick -x로 옮겼다. [기능 최종](https://github.com/crazyjamy/dustgame/commit/d388bb202162c87b6ef9a719efecab19dc91e247) · [배포 값](https://github.com/crazyjamy/dustgame/commit/28719087578e2bf7f530f52f62790e8462a4837b) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51286773975)
- 1.13.81-d388bb20-public.78 · npm run build:web 성공. 공개 주소의 game-6c5d9919b0b412ff.mjs와 nari78 스타일 5개가 로컬 빌드와 일치했다. 첫 npm test에서 스타일 버전 검사 1건이 실패해 새 키를 등록한 뒤 1,183건 통과, 실패·건너뜀 0건. npm run test:design:browser 10건 통과. 로컬 빌드에서 DEV 밀집 방 → 나리 → 연습 종료 후 일반 기록의 골드 12,345 유지.
- [실제 공개판 검사](sources-2026-12-21.md#nari-public78) · [테스트판 병합](https://github.com/crazyjamy/dustgame/commit/494c8a40a096f0bb7d57a03a1b9610e3b01d23a9) 전후 파일 동일. npm test 1,210건 통과, 실패·건너뜀 0건. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/Le8JoV4JqihQmbAcc1nSb31G8iSR).

<a id="public77"></a>

### 2026-12-23 · 공개 77 · 별 50종의 교감과 보상 배치

프로젝트 담당자가 [3-56에서 검증한 범위](design/bond-history.md#room356)를 승인했다. 별 성장에 따른 표정·빛, 직접 교감과 친구 반응, 선택 창 집중 효과, 골드 위치와 하루 반짝이의 낙하·수령 답례를 [공개 게임](https://crazyjamy.github.io/dustgame/)에 반영했다.

- 1.13.81-92fca33b-public.77 · [기능 최종 커밋](https://github.com/crazyjamy/dustgame/commit/92fca33b4a47b16907e94c6247b51a6524a53bf6) · [배포 값](https://github.com/crazyjamy/dustgame/commit/8baac2fe094bb93ebc5fb68f5610fed2b148a004) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51283690015)
- 공개 74의 골드 동기화는 유지했다. 나머지 18건은 git cherry-pick -x로 옮겨 공개 75·76과 중복되는 부분을 정리했다. 배포 값을 갱신하기 전 28개 파일의 차이가 3-56 검증본과 일치했다. npm test 1,160건 통과. [실서버 검증](sources-2026-12-21.md#room357)
- [테스트판 병합](https://github.com/crazyjamy/dustgame/commit/b8d1d693aefe22003855a5adab80b1a111145cc9) · 기존 테스트판과 파일 차이 없음. npm test 1,206건 통과. 나리·요정의 별도 작업과 테스트판 전용 값을 유지했다.

<a id="public76"></a>

### 2026-12-23 · 공개 76 · 선택 창이 가리는 별 옮기기

프로젝트 담당자가 [QA-028](qa.md#issues) 중 창 가림만 공개판용으로 이식하도록 승인했다. 테스트판 [3-40](design/bond-history.md#dock340)의 자리 찾기를 공개판 구조에 맞게 옮겼다. 선택 창과 겹치거나 12px 안에 있는 선택한 별을 창이 열린 동안 창 위 빈자리에 표시한다. 별의 골드 자리도 함께 옮기고, 말풍선은 옮긴 별 기준으로 맞춘다. 창을 닫거나 다른 화면으로 가면 해제하며 저장 위치와 보상은 바꾸지 않는다. 길게 눌러 옮길 때는 보이는 자리에서 시작한다. 직접 교감, 밀집 공간 수령, 보상 재배치는 제외했다.

- [공개 게임](https://crazyjamy.github.io/dustgame/) · 1.13.81-e401187c-public.76 · [기능 커밋 e401187](https://github.com/crazyjamy/dustgame/commit/e401187) · [빌드 값 d4bb162](https://github.com/crazyjamy/dustgame/commit/d4bb162) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51276205039) · [실서버 확인](sources-2026-12-21.md#public76)
- npm test 1,136건 통과. [테스트판 병합 d9010b5](https://github.com/crazyjamy/dustgame/commit/d9010b5)는 테스트판의 3-40 원본 구현을 유지해 파일 변화가 없고 1,182건 통과.

<a id="public75"></a>

### 2026-12-23 · 공개 75 · 모바일 별 선택 버튼 글자 숨김

프로젝트 담당자가 [QA-026](qa.md#issues) 수정 중 공개판에 적용할 수 있는 부분만 승인했다. 640px 이하 별 선택 창의 상세·보관·합치기는 아이콘만 표시하고 접근성 이름과 44px 터치 영역을 유지한다. ‘한 번 더 톡’ 위치 수정은 공개판에 없는 직접 교감 기능에 속해 제외했다. 320px 말풍선 가림은 [QA-028](qa.md#issues)의 3-40과 같은 원인이라 남아 있다.

- [공개 게임](https://crazyjamy.github.io/dustgame/) · 1.13.81-274d57de-public.75 · [반영 커밋 274d57d](https://github.com/crazyjamy/dustgame/commit/274d57d) · [빌드 값 5c1dc43](https://github.com/crazyjamy/dustgame/commit/5c1dc43) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51272264698) · [실서버 확인](sources-2026-12-21.md#public75)
- npm test 1,133건 통과. [테스트판 병합 97fff08](https://github.com/crazyjamy/dustgame/commit/97fff08)은 파일 차이 없이 테스트판 값을 유지했고 1,177건 통과.

<a id="public74"></a>

### 2026-12-23 · 공개 74 · 개별 골드와 팝업 닫기 정렬

프로젝트 담당자가 별 교감과 분리 가능한 수정만 승인했다. [골드 동기화](qa-2026-12.md#closed-qa-027-2026-12-23)와 [팝업 정렬](qa-2026-12.md#closed-qa-029-2026-12-23)을 공개했다. 별 교감과 보상 재배치, 요정 변경, DEV 도구는 제외했다. [QA-026·028](qa.md#issues)은 남아 있다.

- [공개 게임](https://crazyjamy.github.io/dustgame/) · 1.13.81-5c968835-public.74 · [빌드 및 캐시 b645969](https://github.com/crazyjamy/dustgame/commit/b645969) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51266362836) · [실서버 검사](sources-2026-12-21.md#public74)
- [테스트판 병합 02168cf](https://github.com/crazyjamy/dustgame/commit/02168cf). 병합 직전 d8fa092와 파일 차이 없음. Vercel 성공.

<a id="public73"></a>

### 2026-12-23 · 공개 73 · 은하계 성장과 이야기

[공개 게임](https://crazyjamy.github.io/dustgame/) · [공개 73 배포 커밋](https://github.com/crazyjamy/dustgame/commit/23346383243fba519d09f9932948647adff50295) · [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51252859608)

프로젝트 담당자 승인으로 [은하계 성장 UX 1~8차](design/galaxy-growth-ux.md) 중 실제 기능을 변경한 3~8차 커밋 9개만 공개했다. 공개 72의 공통 뒤로가기와 닫기를 유지했다. 별 교감과 요정 원화 변경은 포함하지 않았다.

- 나리, 상점, 설정에서 같은 확장 카드를 사용한다. 도달한 레벨, 실제 증가량과 새 이야기를 다음 결제보다 먼저 보여준다. 성장 단계와 비용은 나리에서 바로 펼친다.
- 상점에서 반짝이만 충분하면 반짝이 가격을 먼저 표시한다. 이야기와 보상 바로가기를 정리하고 읽던 회차로 돌아간다. 첫 이야기와 보상 버튼에 공통 최소 높이 44px를 적용했다.
- 빌드 1.13.81-4283e0b6-public.73 · [기능 커밋](https://github.com/crazyjamy/dustgame/commit/4283e0b66c828299a84c7de4b00a30d40d53fa44) · [배포 검증](sources-2026-12-21.md#public73)
- [테스트판 병합](https://github.com/crazyjamy/dustgame/commit/0b5cbeec2bdb18ea0e92ba291e3f9698db0d6c5d) 후 기존 테스트판과 파일 차이가 없었다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/FW3MsC6BHRQTuMVaHVDKSgFXCgtV). 이번 배포는 웹에 한정했다.

<a id="public72"></a>

### 2026-12-23 · 공개 72 · 팝업의 뒤로가기와 닫기 통일

프로젝트 담당자 승인. 테스트판 [b8e22e7](https://github.com/crazyjamy/dustgame/commit/b8e22e7)을 `cherry-pick -x`했다. 공개판 커밋은 [000fbc0](https://github.com/crazyjamy/dustgame/commit/000fbc0)이고, 빌드와 캐시 값은 별도 커밋 [9c8588d](https://github.com/crazyjamy/dustgame/commit/9c8588d)에 넣었다. 테스트판에만 있는 다른 변경은 제외했다.

- 바뀐 점([현재 기준](design/components.md#dialog-navigation)):
  - 다른 팝업에서 연 화면은 모두 ←와 ×를 함께 보여준다.
  - ←, 브라우저 뒤로가기, Esc는 한 단계 전으로 돌아간다. 첫 팝업에서 브라우저 뒤로가기를 눌러도 게임을 벗어나지 않는다.
  - 헤더의 ←와 겹치는 본문 복귀 버튼을 없앴다. 전체 성장 지도의 ‘별빛 임무로 돌아가기’도 포함한다.
  - ←와 ×를 배경 없는 같은 크기로 맞췄다.
- 빌드: 1.13.81-000fbc06-public.72 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51228275598) · [검증 자료](sources-2026-12-21.md#public72)
- 공개판 `npm test`: 1128/1128 · 디자인 브라우저 검사 10환경 통과
- iOS 앱: 담당자 작업 폴더를 공개 72로 맞추고 `npm run ios:sync` 후 시뮬레이터(iPhone 18 Pro)에 Debug 빌드 설치. 실기기와 TestFlight에는 설치하지 않았다.

테스트판은 [47967d4](https://github.com/crazyjamy/dustgame/commit/47967d4)로 공개 72를 병합하고 테스트판 파일을 그대로 유지했다(병합 전후 파일 차이 0, `npm test` 1164/1164). [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/5PFAXtJnBMu6ZfqgCy7uutao3eqX)

<a id="public71"></a>

### 2026-12-22 · 공개 71 · 앱 상태 표시줄 아래 상점 탭 고정

프로젝트 담당자가 실기기 iOS 앱에서 상점 분류 탭이 위에 고정될 때 시간·LTE 표시와 겹치고, 탭 위로 목록 글자가 비치는 화면을 보고했다. 앱은 `viewport-fit=cover`로 상태 표시줄 영역까지 그리는데, 탭이 `top: 0`에 고정되어 있었다. 담당자가 시뮬레이터에서 수정본을 확인한 뒤 공개를 승인했다.

테스트판 [065478c](https://github.com/crazyjamy/dustgame/commit/065478c)·[45a82d2](https://github.com/crazyjamy/dustgame/commit/45a82d2)를 차례로 `cherry-pick -x`했다. 공개판 커밋은 [570c6e7](https://github.com/crazyjamy/dustgame/commit/570c6e7)·[7c45bba](https://github.com/crazyjamy/dustgame/commit/7c45bba)이고, 빌드 값은 별도 커밋 [c3976f1](https://github.com/crazyjamy/dustgame/commit/c3976f1)에 넣었다.

- 바뀐 점:
  - 상점 분류 탭을 `top: env(safe-area-inset-top, 0px)`에 고정한다. 웹 브라우저에서는 이 값이 0px이라 위치가 이전과 같다.
  - 고정된 동안 상태 표시줄 뒤 영역을 탭과 같은 색으로 불투명하게 덮는다. 탭 줄은 가로 스크롤 영역이라 `::before`가 잘려서 위쪽 `box-shadow`를 쓴다.
  - 고정 여부는 계산된 `top` 값과 비교해 판단한다.
  - 디자인 가이드(`COMPONENT-GUIDE.md`)에 상태 표시줄 영역 고정 기준을 추가했다.
- 빌드: 1.13.81-7c45bbae-public.71 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51016291099) · [검증 자료](sources-2026-12-21.md#public71)
- 공개판 `npm test`: 1124/1124 · `build:web` 진입 파일 `game-6b8e7d7a1d219558.mjs` · 디자인 브라우저 검사 10환경 통과
- iOS 앱: 담당자 작업 폴더를 공개 71로 맞추고 `npm run ios:sync` 후 시뮬레이터(iPhone 18 Pro)에 Debug 빌드 설치. 실기기·TestFlight는 담당자가 Xcode로 진행한다.

테스트판은 [d1a2f3f](https://github.com/crazyjamy/dustgame/commit/d1a2f3f)로 공개 71을 병합하고 테스트판 전용 빌드·캐시 값을 유지했다(병합 전후 파일 차이 0, `npm test` 1146/1146). [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/EjL6oohqN68pS7NMQgSUzvnuTayj)

<a id="public70"></a>

### 2026-12-22 · 공개 70 · 은하계 지평선과 작은 상점

[공개 게임](https://crazyjamy.github.io/dustgame/) · [프로젝트 담당자 승인](../raw/2026-12-22-public70/request.md) · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51009898620) · [검증 자료](sources-2026-12-21.md#public70)

- [은하계 홈과 공방](design/color-history.md#sky-live)에 레벨별 지평선을 적용했다. 공방 입구에는 현재 공간의 배경 위로 공통 테두리를 표시한다.
- [작은 상점](design/components.md#shop-tab-states)의 분류 탭은 고정됐을 때만 배경을 표시한다. 480px 이하에서는 아이콘을 이름 위에 놓는다. 설치물 이야기와 획득 퀘스트 버튼은 8px 띄웠다.
- 테스트판 9082f1c, 9ed0a60, f91a89a, 8e5ebf7, d2603fe, fb2faff를 [공개판에 순서대로 반영](https://github.com/crazyjamy/dustgame/compare/44b5d9c...09ca687)했다. 공개 빌드는 `1.13.81-c7a2bcf1-public.70`이다. 별도 작업 중인 캐릭터 표정 변경은 제외했다.
- [공개판 09ca687](https://github.com/crazyjamy/dustgame/commit/09ca68737cd6e17b2b40430d8f920e8f35e328f7)을 [테스트판 0067849](https://github.com/crazyjamy/dustgame/commit/0067849719309c07442b2724536ab2c8b1922eef)에 병합했다. 테스트판 파일은 fb2faff와 같고 Vercel 배포에 성공했다.

#### 지평선·별빛 공방 배경·상점 탭 실서버 대조

테스트판 [b10d012](https://github.com/crazyjamy/dustgame/commit/b10d012)·[9082f1c](https://github.com/crazyjamy/dustgame/commit/9082f1c)·[9ed0a60](https://github.com/crazyjamy/dustgame/commit/9ed0a60)·[f91a89a](https://github.com/crazyjamy/dustgame/commit/f91a89a)·[8e5ebf7](https://github.com/crazyjamy/dustgame/commit/8e5ebf7)·[d2603fe](https://github.com/crazyjamy/dustgame/commit/d2603fe)·[fb2faff](https://github.com/crazyjamy/dustgame/commit/fb2faff)를 차례로 `cherry-pick -x`했다. 공개판 커밋은 [44b5d9c](https://github.com/crazyjamy/dustgame/commit/44b5d9c)·[09c5c42](https://github.com/crazyjamy/dustgame/commit/09c5c42)·[e51db3a](https://github.com/crazyjamy/dustgame/commit/e51db3a)·[0d87093](https://github.com/crazyjamy/dustgame/commit/0d87093)·[ad0e3de](https://github.com/crazyjamy/dustgame/commit/ad0e3de)·[6cd2d7c](https://github.com/crazyjamy/dustgame/commit/6cd2d7c)·[c7a2bcf](https://github.com/crazyjamy/dustgame/commit/c7a2bcf)이고, 빌드 값은 별도 커밋 [09ca687](https://github.com/crazyjamy/dustgame/commit/09ca687)에 넣었다. 배포 세션의 커밋에는 승인 기록이 없어, 이 항목은 design 세션이 커밋과 실서버를 대조해 나중에 채웠다.

- 바뀐 점:
  - 은하계 홈에 57% 높이의 지평선과 레벨별 대기를 그린다. 별빛 공방에서 배경을 고르면 은은한 레벨 빛이 든다.
  - 상점 별빛 공방에 현재 테마와 지평선을 보여 주고, 설치물 이야기 버튼을 따로 분리했다. 공방의 공통 카드 테두리는 지평선 위에 보인다.
  - 상점 분류 탭은 배경을 투명하게 했고, 위에 고정됐을 때만 아래 목록 글자를 가린다.
  - [QA-025](qa-2026-12.md#closed-qa-025-2026-12-22): 480px 이하 상점 분류 탭에서 아이콘을 이름 위로 올렸다.
  - 상점 탭과 버튼 기준을 디자인 가이드에 추가하고, 탭 고정 전후 배경을 브라우저에서 검사한다.
  - iOS 앱 탭 바 이름은 화면 메뉴 이름에서 읽는다(웹 화면 변화 없음).
- 빌드: 1.13.81-c7a2bcf1-public.70 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/51009898620) · [검증 자료](sources-2026-12-21.md#public70)
- 공개판 `npm test`: 1124/1124
- 공개 70 커밋으로 새로 빌드한 결과와 실서버 파일 8개(`game-2429339c5312e1c5.mjs`, `index.html`, `level-horizon.mjs`, `galaxy-looks.css`, `galaxy-theme.css`, `galaxy-theme-3.css`, `shop-compact.css`, `VERSION.json`)가 바이트 단위로 같다.

테스트판은 [0067849](https://github.com/crazyjamy/dustgame/commit/0067849)로 공개 70을 병합하고 테스트판 전용 빌드·캐시 값을 유지했다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/EgQj5UieTBkwdg8MD4qCBVAYXfW2)

<a id="public69"></a>

### 2026-12-22 · 공개 69 · 첫 화면·정보량 정리(UX 14단계)

프로젝트 담당자 승인(14단계 전체 공개). 테스트판 [482bb64](https://github.com/crazyjamy/dustgame/commit/482bb64)·[16f6798](https://github.com/crazyjamy/dustgame/commit/16f6798)·[faa6c90](https://github.com/crazyjamy/dustgame/commit/faa6c90)·[1554e12](https://github.com/crazyjamy/dustgame/commit/1554e12)·[741a7b0](https://github.com/crazyjamy/dustgame/commit/741a7b0)·[1abb429](https://github.com/crazyjamy/dustgame/commit/1abb429)를 차례로 `cherry-pick -x`했다. 공개판 커밋은 [1f3bc0a](https://github.com/crazyjamy/dustgame/commit/1f3bc0a)·[f40ebab](https://github.com/crazyjamy/dustgame/commit/f40ebab)·[2d76b5f](https://github.com/crazyjamy/dustgame/commit/2d76b5f)·[f21338d](https://github.com/crazyjamy/dustgame/commit/f21338d)·[a58e68e](https://github.com/crazyjamy/dustgame/commit/a58e68e)·[20776f4](https://github.com/crazyjamy/dustgame/commit/20776f4)다. 충돌은 두 곳이었다. `dust.mjs`·`ux14-display.test.mjs`는 공개 68이 먼저 반영한 QA-023·024 부분이라 14-1의 나머지(기록 요약·상점 재화 카드)만 더했다. `index.html`은 공개판 캐시 문자열을 유지하고 `shop-compact.css`·`wayfinding.css` 링크를 추가했으며, `collection-layout.css`는 `-ux14-4`로 올렸다. 빌드 값은 [1f6dc73](https://github.com/crazyjamy/dustgame/commit/1f6dc73)에서 갱신했다.

- 바뀐 점([14단계](ux-roadmap-history.md#ux14)):
  - 별 기록 요약에서 0인 항목을 숨기고, 상점 맨 위 보유 재화 카드를 없앴다.
  - 1분 넘게 비운 뒤 열어도 생활 수첩이 자동으로 열리지 않는다. 토스트와 수첩 아이콘 점으로 알린다.
  - 작은 상점: 은하계 확장 카드를 한 줄로 접고, 분류 탭을 고정했으며, 미획득 설치물을 한 줄 목록으로 바꿨다.
  - 별 도감: 전체 보기는 그대로 두고 미발견 별을 번호·실루엣 작은 칸으로 모았다.
  - 별 선택 창 아이콘에 이름을 붙였다. 받을 테마 보상이 있으면 ‘모은 별’ 메뉴에 점이 뜬다. 별 상세의 획득 퀘스트 링크는 한 줄로 합쳤다. 모바일 하단 메뉴는 아이콘만 쓴다.
- 빌드: 1.13.81-20776f43-public.69 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50990768800) · [검증 자료](sources-2026-12-21.md#public69)
- 공개판 `npm test`: 1121/1121 · 테스트판 `npm test`: 1135/1135 · 테스트판 Vercel success
- 실서버 `dust.mjs`·`wayfinding.css`·`shop-compact.css`·`collection-layout.css`가 커밋과 바이트 단위로 같다. 게임 파일은 `game-da461eae1121930e.mjs`다.

테스트판은 [9479c26](https://github.com/crazyjamy/dustgame/commit/9479c26)으로 공개 69를 병합했다. 1abb429와 파일 차이가 없으며 테스트판 전용 빌드 값을 유지했다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/AQS9wmCbo7uEWReiweibmbRJE6ch)

<a id="public68"></a>

### 2026-12-22 · 공개 68 · QA-023·024 해결

프로젝트 담당자가 승인한 두 수정만 테스트판 [482bb64](https://github.com/crazyjamy/dustgame/commit/482bb64)에서 [92a2cdb4](https://github.com/crazyjamy/dustgame/commit/92a2cdb4)로 옮겼다. 별 기록 요약 변경과 상점 재화 카드 제거는 제외했다. [빌드 값 43ba8a4](https://github.com/crazyjamy/dustgame/commit/43ba8a4) · [Pages](https://github.com/crazyjamy/dustgame/actions/runs/50987895549) · [검증 자료](sources-2026-12-21.md#public68)

테스트판은 [7d45e96](https://github.com/crazyjamy/dustgame/commit/7d45e96)으로 공개 68을 병합했다. 741a7b0과 파일 차이가 없으며 테스트판 전용 빌드 값을 유지했다. [Vercel 성공](https://vercel.com/star-1fcf/dustgame-web/8kbNB1ac765fvNcrqYpymbRLG8sc)

<a id="public67"></a>

### 2026-12-22 · 공개 67 · 밀집 공간 직접 수령과 보관함 별 찾기

프로젝트 담당자 승인. 테스트판 [cf41be6](https://github.com/crazyjamy/dustgame/commit/cf41be6)(별 목록 즐겨찾기 실험), [4728f80](https://github.com/crazyjamy/dustgame/commit/4728f80)(즐겨찾기와 하단 목록 제거, 보관함 별 찾기, 밀집 공간 직접 수령), [cc64abe](https://github.com/crazyjamy/dustgame/commit/cc64abe)([QA-022](qa-2026-12.md#closed-qa-022-2026-12-22))를 차례로 `cherry-pick -x`했다. 공개판 커밋은 [0d86677](https://github.com/crazyjamy/dustgame/commit/0d86677)·[4c64fd7](https://github.com/crazyjamy/dustgame/commit/4c64fd7)·[f243c2a](https://github.com/crazyjamy/dustgame/commit/f243c2a)다. 첫 커밋의 즐겨찾기는 둘째 커밋에서 제거돼 공개판에 남지 않는다. 충돌은 모듈 캐시 문자열과 DEV 장면 목록뿐이었다. 공개판 문자열을 유지하고 `denseRewards` 장면만 추가했다. `live-star-motion.css` 캐시 문자열은 `-pickups67-qa022`로 올렸다. 빌드 값은 [4959058](https://github.com/crazyjamy/dustgame/commit/4959058)에서 갱신했다.

- 바뀐 점:
  - 은하계 아래 ‘별과 보상’ 목록 버튼이 없어졌다.
  - 보관함 → 쉬고 있는 별 → ‘은하계 별 찾기’에서 모든 공간의 별을 이름으로 찾고, 고르면 은하계에서 그 별을 선택한다.
  - 밀집 공간에서는 골드와 반짝이를 48px 공유 버튼으로 한 번에 한 건씩 받는다. 선택한 별을 먼저 받는다.
  - [모아의 일괄 수령](currency-adventure.md#moa-price)은 그대로다.
- 빌드: 1.13.81-f243c2a7-public.67 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50975249782)
- 공개판 `npm test`: 1111/1111 · 테스트판 `npm test`: 1125/1125 · 테스트판 Vercel success
- 실서버 `dust.mjs`·`star-directory.mjs`·`live-star-motion.css`·`dev-trip-scenes.mjs`가 커밋과 바이트 단위로 같다. 게임 파일은 `game-27bd9533c1d9589f.mjs`다.
- 실서버 검증(한영 × 320·375·390·430·1280·1920):
  - 일반 경로 96화면이 공개 66과 측정값 차이 0이다.
  - 변경 화면 108단계에서 잘림·겹침·넘침이 0이다. 보관함 별 찾기, 결과 없음, 별 선택 후 은하계, 50마리·12자 별명 목록을 확인했다.
  - 태양풍 감지기 누름 면적이 정상이다.
  - 50마리 저장에서 골드 60→91, 반짝이 6→7을 받았다. 새로고침 뒤 유지됐고, 같은 별은 다시 받을 수 없었다(4개 환경). [측정](sources-2026-12-21.md#public67)
- 미확인: 실기기 터치와 반복 수령 피로도, 1280 무간격 자동 탭 누락(12-21 테스트판 기록) 재현.
- 테스트판 병합: [db025d5](https://github.com/crazyjamy/dustgame/commit/db025d5). 트리는 병합 전 테스트판과 같다.

<a id="public66"></a>

### 2026-12-21 · 공개 66 · iOS 앱 토스트 위치

프로젝트 담당자 승인. 테스트판 [cd1da85](https://github.com/crazyjamy/dustgame/commit/cd1da85)를 `cherry-pick -x`로 [51c81cc](https://github.com/crazyjamy/dustgame/commit/51c81cc)에 옮겼다. 모바일 토스트 높이가 웹 하단 메뉴 기준(72px + 안전영역)으로 고정돼 iOS 앱의 네이티브 탭 바와 23px 떠 있었다. 하단 메뉴 위치 변수(`--floating-nav-bottom`·`--floating-nav-height`)를 따라 메뉴 윗면 8px 위에 뜨도록 바꿨다. 웹은 계산값이 같아(72px + 안전영역) 위치가 바뀌지 않는다. CSS 캐시 버전 문자열은 올리지 않았다. 빌드 값은 [86e5909](https://github.com/crazyjamy/dustgame/commit/86e5909)에서 갱신했다.

- 빌드: 1.13.81-51c81cc7-public.66 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50764243554)
- 테스트판 `npm test`: 1117/1117 · 공개판 `npm test`: 1103/1103 · 테스트판 Vercel success
- 실서버 게임 파일 `game-597d5b584f91ec58.mjs`가 로컬 빌드와 바이트 단위로 같고, 실서버 `galaxy-theme-1.css`에 새 위치 규칙이 있다.
- 위치 측정: 402×874 브라우저에서 토스트 아랫면과 메뉴 윗면 간격이 웹 8px(수정 전·후 같음), iOS 탭 바 값 적용 시 8px이다. 아이폰 안전영역(34px)을 넣어 계산하면 iOS 앱 간격은 23px에서 8px로 줄어든다.
- 미확인: iOS 시뮬레이터·실기기에서 토스트가 실제로 뜬 화면은 보지 못했다. 명령줄로는 토스트를 띄울 조작을 할 수 없었다. iOS 앱은 공개 66으로 동기화해 Xcode 빌드 성공만 확인했다.
- 같은 날 `main`에 들어간 iOS 전용 변경: 앱 아이콘을 Capacitor 기본 아이콘에서 노란 별 캐릭터 얼굴(파비콘 그라데이션 배경 + 눈 두 개)로 바꿨다. 테스트판 [539af7e](https://github.com/crazyjamy/dustgame/commit/539af7e) → `main` [3f186d1](https://github.com/crazyjamy/dustgame/commit/3f186d1), 원본 `mobile/app-icon.svg`. 웹 배포는 없고 Android 아이콘은 그대로다. 시뮬레이터 홈 화면에서만 확인했다.
- 테스트판 병합: [3eb91df](https://github.com/crazyjamy/dustgame/commit/3eb91df). 트리는 병합 전 테스트판과 같다.

<a id="public65"></a>

### 2026-12-21 · 공개 65 · 루미 탭 키보드 전환 · 영어 완성 엽서 버튼

프로젝트 담당자 승인. 테스트판 [57baeac](https://github.com/crazyjamy/dustgame/commit/57baeac)를 `cherry-pick -x`로 [e9ff320](https://github.com/crazyjamy/dustgame/commit/e9ff320)에 옮겼다. 루미의 탐험 수첩 탭이 방향키·Home·End 공통 처리를 따르고([QA-019](qa-2026-12.md#closed-qa-019-2026-12-21)), 영어 완성 엽서의 돌아가기 버튼이 ‘Back to starlit window’로 나온다([QA-020](qa-2026-12.md#closed-qa-020-2026-12-21)). 빌드 값은 [9767719](https://github.com/crazyjamy/dustgame/commit/9767719)에서 갱신했다.

- 빌드: 1.13.81-e9ff320e-public.65 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50762460106)
- 공개판 `npm test`: 1103/1103 · 디자인 브라우저 검사 10/10
- 실서버 게임 파일 `game-597d5b584f91ec58.mjs`가 로컬 빌드와 바이트 단위로 같다.
- 실서버 확인: 루미 탭은 PC 1280·1920 × 한영 × 움직임 줄이기 켬·끔 8개 환경에서 End·Home·←·→ 전환과 포커스가 맞았다. 첫 환경은 처음 로딩이 늦어 문 버튼 대기 시간을 넘겼고, 6초 대기로 다시 실행해 통과했다. [한국어 1920 End](../raw/2026-12-21-public65/qa019-ko-1920-end.png) · 완성 엽서는 390×844 영어 [‘Back to starlit window’](../raw/2026-12-21-public65/qa020-en-390.png), 한국어 ‘별빛 창가로’, 페이지 오류 0건.
- 테스트판 병합: [f0318ba](https://github.com/crazyjamy/dustgame/commit/f0318ba). 트리는 병합 전 테스트판과 같다.

<a id="public64"></a>

### 2026-12-21 · 공개 64 · 성장 이야기 분노 연출

프로젝트 담당자 승인. 테스트판 [30f56bd](https://github.com/crazyjamy/dustgame/commit/30f56bd)를 `cherry-pick -x`로 [e5ba3c7](https://github.com/crazyjamy/dustgame/commit/e5ba3c7)에 옮겼다. 목성 3화 ‘지워지지 않은 자국’과 성간운 3화 ‘안 열리는 노트’를 처음 읽을 때 짜증 대신 화난 표정이 나온다. 생활·맥락 감정에는 분노를 쓰지 않는다([별 성장](dust-growth.md#current-preview)). 빌드 값은 [52bd0bb](https://github.com/crazyjamy/dustgame/commit/52bd0bb)에서 갱신했다.

- 빌드: 1.13.81-e5ba3c75-public.64 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50740796712)
- 공개판 `npm test`: 1101/1101 · 디자인 브라우저 검사 10/10
- 실서버 게임 파일 `game-7af969a4162e4c9c.mjs`가 로컬 빌드와 바이트 단위로 같다.
- 실서버 확인: 목성·성간운 × 한영 × 390·1280 4화면에서 3화 첫 읽기에 화난 표정이 나오고 읽음 기록이 저장됐다. [목성 390](../raw/2026-12-21-public64/cookie-ch3-ko-390-550ms.png) · [성간운 1280](../raw/2026-12-21-public64/ribbon-ch3-en-1280-550ms.png)
- 테스트판 병합: [f64914f](https://github.com/crazyjamy/dustgame/commit/f64914f). 트리는 병합 전 테스트판과 같다.

<a id="public63"></a>

### 2026-12-21 · 공개 63 · 이야기 이름·튜토리얼 무료 관측 안내 · 모은 별 네 탭 글자와 간격

프로젝트 담당자 승인. [QA-005 분류](sources-2026-12-21.md#qa005)에서 ‘승인 대기’로 남은 두 묶음을 공개했다. 원래 커밋은 다른 변경과 섞여 있어 남은 부분만 골라 [46f0ca0](https://github.com/crazyjamy/dustgame/commit/46f0ca0) 한 커밋으로 옮겼다.

- 테스트판 [efc9ff2](https://github.com/crazyjamy/dustgame/commit/efc9ff2)(12-13)의 남은 부분: 나리 목표의 ‘별의 첫 성장 이야기가 열렸어요’, ‘은하계 성장 이야기 · …’ 이름 분리와 영어 번역. 첫 무료 관측 전에는 튜토리얼 기억 목록의 버튼이 ‘무료로 별 만나기’로 바뀌어 새 별 만나기 화면으로 간다. 나리의 은하계 이야기 보상 문구는 번역 처리한다([튜토리얼](shelter-tutorial.md) · [나리 임무](nari-missions.md)).
- 테스트판 [1cbcdb2](https://github.com/crazyjamy/dustgame/commit/1cbcdb2)(12-17)의 남은 부분: 모은 별 네 탭의 구역 제목·수량·간격 공통 역할, 별자리 빈 목록 안내 축약([화면 기준](design/screens-history.md#collection-spacing)). `collection-layout.css`는 테스트판 파일을 그대로 썼다.
- 넣지 않은 것: DEV 도구, 별 대사 표기 방식(공개판은 다른 방식으로 이미 적용).

처음 push는 다른 세션의 [공개 62](#public62)가 먼저 올라가 거절됐다. 공개 62 위로 다시 쌓고 번호를 63으로 바꿨다. 이때 빠진 CSS 캐시 키(`…-tabs63`)를 다시 넣었다. 빌드 값은 [6630268](https://github.com/crazyjamy/dustgame/commit/6630268)에서 갱신했다.

- 빌드: 1.13.81-46f0ca0a-public.63 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50732745683)
- 공개판 `npm test`: 1101/1101 · 디자인 브라우저 검사 10/10
- 실서버 게임 파일 `game-43cc8980a34cd620.mjs`가 push 전에 로컬에서 검사한 빌드와 바이트 단위로 같다.
- 실서버 확인: 모은 별 네 탭 × 한영 × 320·390·1280 = 24화면이 테스트판과 제목 역할·글자 크기·굵기·간격·수량 색·안내 문구·패널 높이까지 같다. 튜토리얼 ‘무료로 별 만나기’ 흐름 한영 통과. [측정](sources-2026-12-21.md#public63)
- 테스트판 병합: [c4cc9de](https://github.com/crazyjamy/dustgame/commit/c4cc9de). 트리는 테스트판과 같다. `npm test` 1115/1115

<a id="public62"></a>

### 2026-12-21 · 공개 62 · 선택한 별 이름 (QA-016) · 별빛 창가 옆 말풍선 (QA-015 재개분)

프로젝트 담당자 승인. 테스트판 [044f621](https://github.com/crazyjamy/dustgame/commit/044f621)을 공개 61 [ec3c790](https://github.com/crazyjamy/dustgame/commit/ec3c790) 위에 `cherry-pick -x`로 옮겼다([5f743b7](https://github.com/crazyjamy/dustgame/commit/5f743b7)).

- [QA-016](qa-2026-12.md): 별 선택 카드와 별 상세에서 ‘성장 완료’ 배지가 줄의 절반까지만 쓰게 해 이름이 사라지지 않는다.
- [QA-015](qa-2026-12.md): 창가 바로 옆의 말풍선은 방 가장자리 쪽으로 밀어 창가 앞에서 끝낸다.

`index.html` 충돌은 공개판 캐시 문자열을 유지했다. 빌드 값과 `star-detail.css` 캐시 키(`…-qa016-name`)는 공개 전용 커밋 [eb80116](https://github.com/crazyjamy/dustgame/commit/eb80116)에서 갱신했다.

- 빌드: 1.13.81-5f743b76-public.62 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50732301455)
- 공개판 `npm test`: 1099/1099 · 디자인 브라우저 검사 10/10
- 공개 후보 로컬(DEV 포함 408화면): 공개 61 트리 대비 새 측정값 0. 기본 이름 잘림 0, 말풍선 444개 겹침 0
- 실서버: 일반 96화면(공개 60 측정 대비 새 값 0). 기본 이름 잘림 0. 실서버 번들에 말풍선 처리가 포함된 것을 확인했다. [측정](sources-2026-12-21.md#public62)
- 테스트판 병합: [f0bb89f](https://github.com/crazyjamy/dustgame/commit/f0bb89f). 배포 값은 테스트판 값을 유지했다. 내용 차이 없음. `npm test` 1115/1115

<a id="public61"></a>

### 2026-12-21 · 공개 61 · 작은 쉼터의 기억을 나리 오늘 탭으로 (QA-003) · DEV 원고 미리보기 문구 (QA-004)

프로젝트 담당자 승인. 테스트판 커밋 둘을 공개 60 위([1d59cc4](https://github.com/crazyjamy/dustgame/commit/1d59cc4))에 `cherry-pick -x`로 옮겼다.

- [58424fc](https://github.com/crazyjamy/dustgame/commit/58424fc) → [fe38721](https://github.com/crazyjamy/dustgame/commit/fe38721): 진행 중인 [작은 쉼터의 기억](shelter-tutorial-history.md#shelter-today-public61)을 나리 성장 탭에서 오늘 탭 튜토리얼 카드로 옮겼다. 완료 후에는 보관함의 귀가의 별모빌 카드에서 다시 읽는다. 오늘 추천과 같은 행동은 한 번만 보여 준다. 테스트판 후속 [efc9ff2](https://github.com/crazyjamy/dustgame/commit/efc9ff2)의 ‘새 별 만나기(birth)’ 추천 중복 제외와 해당 테스트도 함께 넣었다. DEV 장면 ‘튜토리얼 · 처음’, ‘튜토리얼 · 마지막 기억 직전’이 따라왔지만 DEV 모드는 공개 주소에서 켜지지 않는다.
- [9664fa3](https://github.com/crazyjamy/dustgame/commit/9664fa3) → [e55b7b8](https://github.com/crazyjamy/dustgame/commit/e55b7b8): DEV 원고 미리보기의 ‘월간’ 문구를 ‘별자리’로 바꿨다([QA-004](qa-2026-12.md)).

충돌은 공개판 코드(은하계 이야기 읽기, DEV 장면 목록, 시작 화면, 캐시 문자열)를 유지하고 튜토리얼 이동분만 얹었다. 자동 병합된 `galaxy-looks.css`는 테스트판 병합 때 같은 규칙이 두 번 들어가 테스트판 파일로 되돌렸다. 빌드 값은 공개 전용 커밋 [ec3c790](https://github.com/crazyjamy/dustgame/commit/ec3c790)에서 갱신했다(`galaxy-looks.css` 캐시 키 `…-shelter61` 포함).

- 빌드: 1.13.81-e55b7b84-public.61 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50729027582)
- 공개판 `npm test`: 1097/1097 · 디자인 브라우저 검사 10/10
- 실서버 게임 파일 `game-483393bb8b8a844b.mjs`가 push 전에 로컬에서 검사한 빌드와 바이트 단위로 같다. 옛 문구(‘월간 원고’, monthly story) 0건.
- 실서버 확인: 공개 코드로 만든 신규·진행 중(마지막 기억 직전)·완료 저장 3종 × 한영 × 390·1280 = 12조합 모두 통과. [측정](sources-2026-12-21.md#public61)
- 테스트판 병합: [17ae8e4](https://github.com/crazyjamy/dustgame/commit/17ae8e4). 트리는 테스트판과 같다. `npm test` 1113/1113

<a id="public60"></a>

### 2026-12-21 · 공개 60 · 성숙한 별 기본 성장 날 대사와 별빛 창가 말풍선 (QA-015)

프로젝트 담당자 승인. 테스트판 커밋 셋을 공개 59 [114ae1a](https://github.com/crazyjamy/dustgame/commit/114ae1a) 위에 `cherry-pick -x`로 옮겼다.

- [bb24200](https://github.com/crazyjamy/dustgame/commit/bb24200) → [191c5a4](https://github.com/crazyjamy/dustgame/commit/191c5a4): 선택한 Lv.5 이상 별이 기본 성장 날에도 성장 원본 대사를 한다([기획](dust-growth-history.md#mature-base-voice)).
- [c435b30](https://github.com/crazyjamy/dustgame/commit/c435b30) → [e2920c0](https://github.com/crazyjamy/dustgame/commit/e2920c0): 말풍선이 별빛 창가와 겹치면 폭을 줄인다([QA-015](qa-2026-12.md#closed-qa-015-2026-12-21)).
- [8110d9e](https://github.com/crazyjamy/dustgame/commit/8110d9e) → [c5befc2](https://github.com/crazyjamy/dustgame/commit/c5befc2): 디자인 브라우저 검사의 날짜 고정(검사 스크립트만).

`dust.mjs` 가져오기 줄 충돌은 공개판 캐시 문자열을 유지하고 `matureRestVoice`만 추가했다. 처음 충돌을 정리할 때 파일 앞부분이 지워져 게임이 로딩 화면에서 멈추는 것을 push 전에 발견했다. 브랜치를 다시 만들어 공개판 파일에 변경분만 얹었다. 빌드 값은 공개 전용 커밋 [fff2441](https://github.com/crazyjamy/dustgame/commit/fff2441)에서 갱신했다.

- 빌드: 1.13.81-c5befc2e-public.60 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50701086449)
- 공개판 `npm test`: 1091/1091(실패·건너뜀 0)
- 공개판 디자인 브라우저 검사: 처음에는 8/10이었다. 320 한영에서 ‘확인한 안내가 다시 표시됨’으로 실패했고, 공개 59 원본에서도 같았다. 테스트판 [a6e09dd](https://github.com/crazyjamy/dustgame/commit/a6e09dd)(12-18, 검사 스크립트만)가 공개판에 없었던 것이 원인이다. 이 커밋은 Lv.6 첫 안내를 확인한 뒤 비동기 저장이 끝나기를 기다렸다가 새로고침한다. 공개판에 [1d59cc4](https://github.com/crazyjamy/dustgame/commit/1d59cc4)로 옮겨 10/10이 됐다(오늘과 +1~3일 모두). 게임 코드는 바뀌지 않아 Pages 재배포는 없다.
- 테스트판 병합: [8958747](https://github.com/crazyjamy/dustgame/commit/8958747). 트리는 테스트판과 같다. `npm test` 1112/1112

[공개판 검증](sources-2026-12-21.md#public60)

## 12월 18~20일

공개 47 항목 끝에는 공개 19~43의 요약도 함께 있다.

<a id="public59"></a>

### 2026-12-20 · 공개 59 · 태양풍 감지기 기본 자리 이동(QA-014)

프로젝트 담당자 승인. 테스트판 [efd0a9c](https://github.com/crazyjamy/dustgame/commit/efd0a9c)를 공개 58 [8e87fe2](https://github.com/crazyjamy/dustgame/commit/8e87fe2) 위에 `cherry-pick -x`로 옮겼다([7a91bc2](https://github.com/crazyjamy/dustgame/commit/7a91bc2)). 충돌은 없었다. 빌드 값은 공개 전용 커밋 [114ae1a](https://github.com/crazyjamy/dustgame/commit/114ae1a)에서 갱신했다.

- 변경: 태양풍 감지기 기본 자리를 (45, 18)에서 새 별 만나기 위 하늘 (44, −24)로 옮겼다. 직접 옮긴 위치는 유지된다.
- 빌드: 1.13.81-7a91bc2b-public.59 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50592373503)
- 공개판 `npm test`: 1089/1089(실패·건너뜀 0)
- 테스트판 병합: [74a6107](https://github.com/crazyjamy/dustgame/commit/74a6107). `VERSION.json`은 테스트 값을 유지했고, 트리는 테스트판과 같다. `npm test` 1110/1110

[공개판 검증](sources-2026-12-11.md#public59)

<a id="public58"></a>

### 2026-12-20 · 공개 58 · iOS 탭 바 62pt와 노트북 하단 여백

프로젝트 담당자 승인. 12-18에 로컬 main에만 커밋하고 올리지 못한 [3d1d231](https://github.com/crazyjamy/dustgame/commit/3d1d231)을 대신해, 테스트판 원본 [083e7e6](https://github.com/crazyjamy/dustgame/commit/083e7e6)(12-14)을 공개 57 [bcb643e](https://github.com/crazyjamy/dustgame/commit/bcb643e)에 `cherry-pick -x`로 옮겼다([34712df](https://github.com/crazyjamy/dustgame/commit/34712df)).

- iOS 앱 탭 바: 너비 272pt, 높이 62pt, 화면 끝에서 21pt 위
- 웹 레이아웃 변수(`--floating-nav-height`·`--floating-nav-bottom`)를 탭 바와 맞춤
- 나리·루미 노트북: 하단 안전 영역 여백을 탭 패널 안으로 옮김

충돌은 두 곳에서 났다. `index.html`의 캐시 값은 공개판 값을 유지했다. `mobile-dialog` 회귀 테스트는 양쪽 검사를 모두 남겼다. 공개판 디자인 기준선에 노트북 여백 행을 [8f107d5](https://github.com/crazyjamy/dustgame/commit/8f107d5)로 추가했다(3d1d231과 같은 변경). 빌드 값과 스타일 캐시는 공개 전용 커밋 [8e87fe2](https://github.com/crazyjamy/dustgame/commit/8e87fe2)에서 갱신했다.

- 빌드: 1.13.81-8f107d53-public.58 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50589758383)
- 공개판 `npm test`: 1088/1088(실패·건너뜀 0)
- 테스트판 병합: [3aa5a00](https://github.com/crazyjamy/dustgame/commit/3aa5a00). 트리가 테스트판과 같아 변경이 없다. `npm test` 1107/1107
- iOS 앱: 웹 배포와 별개다. 앱 빌드와 실기기 확인은 하지 않았다.

[공개판 검증](sources-2026-12-11.md#public58)

<a id="public57"></a>

### 2026-12-20 · 공개 57 · 영어 강조 옆 공백

프로젝트 담당자 승인. 테스트판에서 검증한 [5008630](https://github.com/crazyjamy/dustgame/commit/5008630)을 공개 56 위에 `cherry-pick -x`로 옮겼다([0246314](https://github.com/crazyjamy/dustgame/commit/0246314)). 빌드 값은 공개 전용 커밋 [bcb643e](https://github.com/crazyjamy/dustgame/commit/bcb643e)에서 1.13.81-02463142-public.57로 갱신했다. 바뀐 스타일이 없어 스타일 캐시는 그대로 두었다. 공개판 `npm test` 1086/1086, `build:web` 성공, GitHub Pages 배포 success. 직후 main을 `codex/vercel-preview`에 병합했다([83bcae3](https://github.com/crazyjamy/dustgame/commit/83bcae3), 테스트판 빌드 값 유지). [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20) · [공개판 검증](sources-2026-12-11.md#qa-public57-1220)

<a id="public56"></a>

### 2026-12-20 · 공개 56 · 도감 단서 줄바꿈과 주 버튼 48px

프로젝트 담당자 승인. 공개 55 [c9c0cf7](https://github.com/crazyjamy/dustgame/commit/c9c0cf7)에 테스트판에서 검증한 [QA-012 2a1296d](https://github.com/crazyjamy/dustgame/commit/2a1296d)·[테스트 조정 de6e7c5](https://github.com/crazyjamy/dustgame/commit/de6e7c5)·[QA-013 1b8ab7a](https://github.com/crazyjamy/dustgame/commit/1b8ab7a)를 `cherry-pick -x`로 옮겼다([ddc9c24](https://github.com/crazyjamy/dustgame/commit/ddc9c24) · [05cd7ea](https://github.com/crazyjamy/dustgame/commit/05cd7ea) · [d7d6ae7](https://github.com/crazyjamy/dustgame/commit/d7d6ae7)). QA-012는 공개판의 도감 스타일 구성이 테스트판과 달라 충돌했다. 공개판 파일을 유지하고 미발견 카드 단서의 줄바꿈 규칙만 추가했다. 테스트판 전용 도감 레이아웃은 옮기지 않았다. 빌드 값과 스타일 캐시는 공개 전용 커밋 [a17fe84](https://github.com/crazyjamy/dustgame/commit/a17fe84)에서 갱신했다. 1.13.81-d7d6ae7d-public.56 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50570385806). 공개판 `npm test` 1085/1085(실패·건너뜀 0). main을 테스트판에 병합했다([07e5bc9](https://github.com/crazyjamy/dustgame/commit/07e5bc9), 충돌한 배포 값은 테스트판 값 유지, 병합 후 `npm test` 1107/1107). [공개판 검증](sources-2026-12-11.md#public56)

<a id="public55"></a>

### 2026-12-20 · 공개 55 · 영어 말풍선·보관함 탭·골드 안내 번역

프로젝트 담당자 승인. 테스트판에서 검증한 [811ac89](https://github.com/crazyjamy/dustgame/commit/811ac89)(따옴표 말풍선)·[28334b1](https://github.com/crazyjamy/dustgame/commit/28334b1)(보관함 탭·성장 목표·골드 안내 영어 문장)을 `cherry-pick -x`로 옮겼다([d381ec2](https://github.com/crazyjamy/dustgame/commit/d381ec2) · [3227a24](https://github.com/crazyjamy/dustgame/commit/3227a24)). 빌드 값은 공개 전용 커밋 [c9c0cf7](https://github.com/crazyjamy/dustgame/commit/c9c0cf7)에서 1.13.81-3227a24a-public.55로 갱신했다. 바뀐 스타일이 없어 스타일 캐시는 그대로 두었다. 공개판 `npm test` 1083/1083, `build:web` 성공, GitHub Pages 배포 success. 직후 main을 `codex/vercel-preview`에 병합했다([50ff7f8](https://github.com/crazyjamy/dustgame/commit/50ff7f8), 테스트판 빌드 값 유지). [QA-008](qa-2026-12.md#closed-qa-008-2026-12-20) · [QA-010](qa-2026-12.md#closed-qa-010-2026-12-20) · [QA-011](qa-2026-12.md#closed-qa-011-2026-12-20) · [공개판 검증](sources-2026-12-11.md#qa-public55-1220)

<a id="weight54"></a>

### 2026-12-18 · 공개 54 · 글자 굵기 여섯 단계

[테스트판 변경 1780ed2](https://github.com/crazyjamy/dustgame/commit/1780ed2)을 [933093c](https://github.com/crazyjamy/dustgame/commit/933093c)로 옮기고 [810dd63](https://github.com/crazyjamy/dustgame/commit/810dd63)에서 빌드 값과 스타일 캐시를 갱신했다. [공개 53](#notice53)의 화면 구성과 줄 높이를 유지했다. [공개판 검증](sources-2026-12-11.md#weight54) 후속 기록과 [글자 굵기 기준](design/type-spacing-history.md#weight-tokens)을 참고한다.

<a id="notice53"></a>

### 2026-12-18 · 공개 53 · Lv.6 첫 안내 가림 개선

공개 52 [ec99222](https://github.com/crazyjamy/dustgame/commit/ec99222)에 [테스트 변경 707fcbd](https://github.com/crazyjamy/dustgame/commit/707fcbd)만 [491ec20](https://github.com/crazyjamy/dustgame/commit/491ec20)으로 옮겼다. 공개판의 기존 카드와 글자 굵기 설정을 유지했다. [배포 커밋 7298f15](https://github.com/crazyjamy/dustgame/commit/7298f1536c3a498f07bd527b543d4c235e6ca54c) · 1.13.81-491ec203-public.53 · [GitHub Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50261376633).

[테스트판 병합 d1ec888](https://github.com/crazyjamy/dustgame/commit/d1ec888)과 [저장 완료 확인 검사 a6e09dd](https://github.com/crazyjamy/dustgame/commit/a6e09dd)를 확인했다. [공개 주소 검증](sources-2026-12-11.md#notice53)

<a id="weight52"></a>

### 2026-12-18 · 공개 52 · 공통 카드와 글자 굵기

[카드 목록과 강조 역할](https://github.com/crazyjamy/dustgame/commit/0f6344a)에 500·600·650 토큰을 연결하고 [공개판 첫인사와 엽서 설명](https://github.com/crazyjamy/dustgame/commit/0a11828)에 500을 적용했다. [ec99222](https://github.com/crazyjamy/dustgame/commit/ec99222) · 1.13.81-0a118288-public.52 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50261035901). [공개 53](#notice53)이 이 기준을 이어받았다. [후속 전환은 테스트판에서 검증](sources-2026-12-11.md#weight-tokens)했다.

<a id="line51"></a>

### 2026-12-18 · 공개 51 · 줄 높이

[줄 높이 16단계](design/type-spacing-history.md#line-height-tokens)를 [b6664e2](https://github.com/crazyjamy/dustgame/commit/b6664e2)로 적용했다. [09a0429](https://github.com/crazyjamy/dustgame/commit/09a0429) · 1.13.81-b6664e25-public.51 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50260791724).

<a id="bond50"></a>

### 2026-12-18 · 공개 50 · 별 50종 일상 교감과 친구 대화

[공개 49](#economy1010)에 승인된 [bbb4c60](https://github.com/crazyjamy/dustgame/commit/bbb4c60)만 [ec67837](https://github.com/crazyjamy/dustgame/commit/ec67837)로 옮겼다. 장면 목록과 도구 모음 충돌은 공개판의 기존 범위를 유지하고 11단계 변경만 반영했다. [배포 커밋 d49ce56](https://github.com/crazyjamy/dustgame/commit/d49ce56940a16808a7e78fa52cf350b234a9304e) · 1.13.81-ec678374-public.50 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50259114928).

[테스트판 병합 92632fa](https://github.com/crazyjamy/dustgame/commit/92632fa) 전후 파일 차이 없음. Vercel 성공. [검사 결과](sources-2026-12-11.md#bond50)

<a id="economy1010"></a>

### 2026-12-18 · 공개 49 · 선물과 장식 제작 선택

공개 48 [ad51fff](https://github.com/crazyjamy/dustgame/commit/ad51fff)에서 [테스트 변경 a0f0a49](https://github.com/crazyjamy/dustgame/commit/a0f0a49)만 [76f6465](https://github.com/crazyjamy/dustgame/commit/76f6465)로 옮겼다. [배포 커밋 7fb3172](https://github.com/crazyjamy/dustgame/commit/7fb3172) · 1.13.81-76f6465b-public.49 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50255635344).

[테스트판 병합 9f613df](https://github.com/crazyjamy/dustgame/commit/9f613df)에서 테스트판 버전과 캐시 값을 유지했다. 병합 전후 파일 차이는 없고 Vercel 배포는 성공했다. [한영 검증](sources-2026-12-11.md#economy1010)

<a id="public48"></a>

### 2026-12-18 · 공개 48 · 10-8 경제 변경

[009629f](https://github.com/crazyjamy/dustgame/commit/009629f)(모아 첫 수령 25%·관측 할인 20, 예정 귀환 시각부터 생산 재개)와 [720ca05](https://github.com/crazyjamy/dustgame/commit/720ca05)(먼 하늘 원정 1.5배·최소 90초, 귀환 시각 밀리초 정규화)가 main에 들어갔다. [배포 커밋 ad51fff](https://github.com/crazyjamy/dustgame/commit/ad51fff) · 1.13.81-720ca051-public.48 · [Pages 성공](https://github.com/crazyjamy/dustgame/actions/runs/50253776222). 배포 당시 승인과 이 절이 모두 없었다. 2026-12-21 [QA-007 대조](sources-2026-12-21.md#qa007)에서 커밋과 실행 기록으로 확인해 이 절을 추가했다. 같은 날 프로젝트 담당자가 사후 승인했다([QA-018](qa-2026-12.md)).

<a id="growth98"></a>

### 2026-12-18 · 공개 47 · 보관한 두 별로 첫 이야기 열기

프로젝트 담당자가 9-6~9-7 범위의 공개 배포를 승인했다. [공개 46](https://github.com/crazyjamy/dustgame/commit/31789a7c623a44fee90b96863ab39286d0dbc5a3)에서 확인된 세 변경만 순서대로 옮겼다.

| 변경 | 테스트판 | 공개판 |
|---|---|---|
| 나리 추천, 합치기와 재보관 | [60b354e](https://github.com/crazyjamy/dustgame/commit/60b354ebf2b23313221602699a13df21f02441e8) | [6f5f016](https://github.com/crazyjamy/dustgame/commit/6f5f016d6306519bec123f84020343e417fb65eb) |
| 별 번호 통일 | [29229ef](https://github.com/crazyjamy/dustgame/commit/29229ef4d3a9eb8c6492d401677fa30de00e82af) | [106d634](https://github.com/crazyjamy/dustgame/commit/106d6340bb82db560ff40a42631ab62f1af18ba2) |
| 긴 보관 목록 위치 복원 | [1507767](https://github.com/crazyjamy/dustgame/commit/1507767e979050afd4a540ead726352311a8172d) | [eeacdee](https://github.com/crazyjamy/dustgame/commit/eeacdeeecbaa916d65bc8e3ad7f8008db102906e) |

- 공개판 검증용 기본 별의 경험치는 8, 테스트판은 6이다. 첫 회귀 검사에서 6으로 고정한 비교 1건이 실패해 [합치기 전 경험치와 직접 비교](https://github.com/crazyjamy/dustgame/commit/523ee6b38edd4fb1b9dbbd87f67dc7480b165f2f)하도록 수정했다. 실제 경험치와 성장 규칙은 변경하지 않았다.
- [공개 배포 커밋 da06a96](https://github.com/crazyjamy/dustgame/commit/da06a9676ac9e71f08af586e8e09e4ca65481c60)에 공개 전용 버전과 캐시 값을 분리했다. 최종 공개 코드에서 npm test 1,070건 통과, 실패·건너뜀 각 0건. npm run build:web 성공. GitHub Pages 실행 50208423570의 build와 deploy 작업 모두 성공했다.
- [공개 게임](https://crazyjamy.github.io/dustgame/)의 HTML, [VERSION.json](https://crazyjamy.github.io/dustgame/VERSION.json), 게임 파일이 로컬 빌드와 바이트 단위로 일치했다. 빌드 1.13.81-523ee6b3-public.47, 게임 파일 game-b4a8fdce34b0afec.mjs.
- [테스트판 동기화 64c76e8](https://github.com/crazyjamy/dustgame/commit/64c76e820848e2d8bf28f03687b80ab7f3511bd4)에서 테스트판 전용 값은 유지했다. npm test 1,091건 통과, 실패·건너뜀 각 0건, Vercel success 확인. [공개 모바일 검증 결과](log-2026-12-11.md#growth98)

2026-12-17 · 서울 별자리 지정 원정과 진행 중 안내 공개. [공개 커밋 9666570](https://github.com/crazyjamy/dustgame/commit/9666570e91d1427558077be64d76218cb58531a5) · [공개판 검증 기록](log-2026-12-11.md#seoul-expedition-public43)


2026-12-17 · 공방 입구·추억 앨범·조합 수첩·Lv.80 출처 · [공개 커밋 fedeee0](https://github.com/crazyjamy/dustgame/commit/fedeee0ffa3a21828f140378cb0f7e9381667651) · `1.13.81-c589fd6c-public.42` · [공개 배포·검증](log-2026-12-11.md#album-studio-public42)


2026-12-17 · [별자리 목록 공개 검증](log-2026-12-11.md#sky-public40) · [09daf2d](https://github.com/crazyjamy/dustgame/commit/09daf2db02455d4160fe7bc8c96911c124f716a6) · `1.13.81-686d70fd-public.40` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49978750943)

[2026-12-16 · 7단계 생활 관찰 및 장시간 안정성 공개 배포](log-2026-12-11.md#bond-public38) · [1b7317e](https://github.com/crazyjamy/dustgame/commit/1b7317e570d82d47a33cd0069610dd4639b0d461) · `1.13.81-cf011fb6-public.38` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49802360570). 자동 테스트 1043/1043, 웹 빌드 및 실제 공개 번들 확인. [테스트판 50마리 10분 검증](log-2026-12-11.md#bond-long-stage7), 공개 후보 50마리 390px 격리 보상/30초 반복 검증 및 재접속 통과. 실기기 30분·발열 미확인.

[2026-12-16 · 6단계 교감 최종 통합 및 밀집 그림자 최적화 공개 배포](log-2026-12-11.md#bond-public37) · [6c51d30](https://github.com/crazyjamy/dustgame/commit/6c51d300030187b98203f6f8f3b5e6696c0c996b) · `1.13.81-7fb51b00-public.37` · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49789128945). 자동 테스트 1036/1036, 웹 빌드 성공·실제 공개 스타일 키 및 기존 저장 확인. 모바일 실기기/밀집 장시간 성능 미확인.

[2026-12-16 · 별 50종 교감 확장 1~5단계 공개 배포](log-2026-12-11.md#bond-public36) · `1.13.81-3e72aff1-public.36` · [66c0794](https://github.com/crazyjamy/dustgame/commit/66c07944d1602f7b97c8bb0404d430336fd4c3d4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49770034302). 자동 테스트 985/985, 웹 빌드 및 실제 공개 신규 번들, 솔라 Lv.2 성장·기존 기록·새로고침 유지 확인. 모바일 실기기·밀집 장시간 렌더링 미확인.

[별 도감 카드 영어 마릿수 공개 배포](log-2026-12-11.md#units-public27) · 1.13.81-ed64b4f3-public.27

[2026-12-15 · 공개판 1.13.81-cc91aa70-public.26 · 은하계 홈](log-2026-12-11.md#home-public26)

[별 도감 상단·조합 수첩 공개판 한영 확인](log-2026-12-11.md#catalog-public25) · 1.13.81-f25fe8e8-public.25

[2026-12-15 · 공개판 1.13.81-d5540918-public.24 · 복귀 생활 수첩](log-2026-12-11.md#journal-public24)

[명조 적용 범위 공개 배포와 한영 모바일 확인](log-2026-12-11.md#scope-public23) · 1.13.81-98f2f6ce-public.23

[한영 이야기 서체 공개 배포](log-2026-12-11.md#public-fonts21) · 1.13.81-4e905363-public.21

[2026-12-15 · 공개판 1.13.81-f11fb249-public.22 · 로딩 화면과 재시도](log-2026-12-11.md#startup-public22)

[2026-12-15 · 공개판 1.13.81-317dd4df-public.20 · 웹 첫 접속](log-2026-12-11.md#webboot20)

[2026-12-15 · 공개판 1.13.81-0e9bf416-public.19 · 이야기 읽기와 목록 검증](log-2026-12-11.md#public-story19)

## 12월 12~13일의 채널별 기록

<a id="public-integrated-20261212"></a>

### 2026-12-13 · 현행 웹 채널 및 공개 이력

| 공개 시점 | 확인한 공개 변경 | 근거 |
| --- | --- | --- |
| 2026-12-13 | 최신 공개: 전체 은하계 성장 지도 중복 정보 정리 및 펼침 비용표, 기존 성장/저장 정책 유지 | [23fe526](https://github.com/crazyjamy/dustgame/commit/23fe52623dfd6374b97f7e4d39af6bbfaa4b05ad) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49076642997) · [검증](log-2026-12-11.md#growth-map-focus-public-20261213) |
| 2026-12-13 | 이전 공개: 빈 은하계 나리 추천 정합성(미완성 종 무료 관측, 50종 완료 재초대), 기존 기록 보존 | [d0c2b71](https://github.com/crazyjamy/dustgame/commit/d0c2b719151e3f05eb8dd1166c2b8a8f377275bd) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49075098871) · [검증](log-2026-12-11.md#empty-galaxy-nari-20261213) |
| 2026-12-13 | 함께한 별의 추억·성장 완료 별 상세 UI, 이전 공통 카드·스토리 상호작용 개선 포함 | [f2a0953](https://github.com/crazyjamy/dustgame/commit/f2a095399594e71ba35c7bd67d25835b7668f907) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/49064736745) · [검증](log-2026-12-11.md#farewell-memories-public-20261213) |
| 2026-12-12 | 5-12 통합 공개: 은하계 공간·꾸미기, 손님·개인 별자리·추억 앨범, 모아 80개, 저장·보상 보호, 공통 UI 및 모션 | [2c63413](https://github.com/crazyjamy/dustgame/commit/2c63413be229ecfb7e0f264bf6eb9913c749cec4) · [Pages 배포 성공](https://github.com/crazyjamy/dustgame/actions/runs/48970925406) · [검증](log-2026-12-11.md#public-integrated-20261212) |

2026-12-13 당시 공개 빌드는 **1.13.81-262babc-public.9**였다. 직전 나리 공개 빌드 1.13.81-e624eea-public.8은 이력으로 남긴다. 성장 지도 공개 후보는 766/766 통과하고 실제 공개 게임의 새 화면을 확인했다. 5-12 공개 시점 빌드는 1.13.81-1e23873-public.1이며, 당시 정확한 후보의 npm test 744/744 및 저장·보상·모바일/PC 검증 결과는 위 기록에 남긴다. 12월 13일 나리 추천 변경은 [실화면 검증 후 공개](log-2026-12-11.md#empty-galaxy-nari-20261213)했으며, 실제 웹 모듈 키는 `public-511-1-nari-empty-20261213`이다. 별도 테스트 전용 은하계 장면 및 검증 도구는 공개하지 않았다.

### 2026-12-12 · 통합 전 채널별 이력 (과거)

| 구분 | 확인된 변경 | 근거 |
| --- | --- | --- |
| 공개 경제 1~3.5단계 | 확장·가구 해금/강화·생산 정산·교감 재설계 | [b74f0dc](https://github.com/crazyjamy/dustgame/commit/b74f0dcd884de6f6ab00447781eb52596a9c15a0) · [기록](log-2026-12-11.md#public35) |
| 테스트 4-1~4-8 | 성장 지도, 별빛 공방, 친구, 추억 앨범, 손님, 공유 자리의 공간, 공간별 꾸미기, 나만의 별자리 | [4-1](log-2026-12-11.md#studio41) · [4-8](log-2026-12-11.md#sky48) |
| 테스트 5-1~5-6 | 공간·저장·보상 정확성, 모아 80개, 한영 문구, 공통 토큰 및 컴포넌트 적용 | [5-1](log-2026-12-11.md#sync52) · [5-6](log-2026-12-11.md#shared56) |
| 테스트 5-7~5-11 | 호환·성능 검토, 캐시 정리, 모바일 스크롤/도감·나리 전환 최적화, 같은 커밋 반복·저장 QA | [1e23873](https://github.com/crazyjamy/dustgame/commit/1e238731842642cb6f2b16a10de4c277570b7fcd) · [5-10 기록](log-2026-12-11.md#perf510) · [5-11 기록](log-2026-12-11.md#perf511) |

과거 사이트 번호·ZIP 및 11월 이력은 아래에 보존한다.

- 과거 이력 기준: 2026-12-12 · 통합 전 테스트 1e23873 / 공개 b74f0dc
- 최종 수정일: 2026-12-13
- 출처: [자료 목록 S5~S23](sources.md), [v1.9.4 릴리스 노트 발췌](../raw/v1.9.4/release-notes-excerpt.md)

현재 테스트와 공개의 앱 기본 버전은 1.13.81이지만 실제 웹 커밋과 구현 범위는 다릅니다. [현행 배포 기준](save-release.md#current-preview).
