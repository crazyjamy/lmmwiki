# 2026-12-22 화면 정보량 측정 원자료

- 대상: 테스트판 `codex/vercel-preview` cc64abe 배포(https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/)
- 조건: Chrome 모바일 에뮬레이션 390×844, 한국어, reducedMotion. 테스트판 dev-scenes.mjs `sceneState`로 만든 저장을 새 프로필 localStorage `tiny-dust-club-v1`에 주입했다. 신규(new)는 저장 없음.
- 측정: 각 하단 탭에서 `main` 텍스트 공백 제외 글자 수, 문서 scrollHeight(px), 보이는 버튼 수.

| 저장 | 탭 | 글자 | 높이 | 버튼 |
| --- | --- | --- | --- | --- |
| new | room | 22 | 844 | 7 |
| new | collection | 1284 | 6135 | 59 |
| new | storage | 100 | 844 | 4 |
| new | shop | 944 | 6670 | 52 |
| shelterStart | room | 22 | 844 | 8 |
| shelterStart | collection | 1284 | 6135 | 59 |
| shelterStart | storage | 100 | 844 | 4 |
| shelterStart | shop | 944 | 6670 | 52 |
| zones | room | 32 | 844 | 17 |
| zones | collection | 1226 | 6096 | 59 |
| zones | storage | 102 | 844 | 4 |
| zones | shop | 864 | 5860 | 46 |
| guest | room | 29 | 844 | 15 |
| guest | collection | 1284 | 6135 | 59 |
| guest | storage | 102 | 844 | 4 |
| guest | shop | 805 | 5298 | 42 |
| skyEnd | room | 35 | 844 | 15 |
| skyEnd | collection | 1226 | 6096 | 59 |
| skyEnd | storage | 104 | 844 | 4 |
| skyEnd | shop | 860 | 6545 | 50 |

모은 별 하위 탭 높이(zones): 별자리 844, 추억 앨범 844, 수집 2521.

관측: zones·skyEnd 저장으로 진입하면 '은하계 생활 수첩(자리를 비운 동안)'이 전체 화면으로 먼저 열렸다. 저장 주입 직후라 실제 재방문 빈도와 같은지는 미확인.
