# 2026-12-31 E 최종 지급액·통합 경제 가상 검증

[결과/오르카 인계](../../wiki/star-tempo-proposal.md#tempo-final-balance). 이전 [독립 모델](../2026-12-31-star-tempo-simulation/README.md)의 공개 139 Pages 실제 배포 아티팩트 sourceCommit 036cc0405988412e99781d0aee7c3c701ac1afdc 및 동일 rows.json/격리 준비 스크립트를 사용했다. 기존 게임이나 실제 저장에 쓰지 않는다.

## 재현
이전 README대로 g2-run/public 및 tempo-sim 디렉터리를 만들고 이 폴더의 mjs 3개를 tempo-sim에 복사 후 같은 작업 디렉터리에서 실행.

```sh
python3 tempo-sim/setup.py
python3 tempo-sim/setup-E.py
node tempo-sim/full.mjs base
node tempo-sim/full.mjs E
node tempo-sim/full-mixed.mjs E
node tempo-sim/fresh-restore.mjs base
node tempo-sim/fresh-restore.mjs E
```

full-base.csv 396행, full-E.csv 396행, full-mixed-E.csv 144행(헤더 제외). JSON의 ledger 객체 외 모든 scalar 필드 보존. dg/db/dm은 초기값+수입-소비-잔액 차이(0), peak는 활성 별 최대, n은 상한, sch는 방문 빈도, date는 30/90/180일, first*은 모델 기준 2027-01-04 KST 자정부터 경과 일수(접속 시각 포함). gin/sin은 누적 골드/반짝이 수입, gout/sout은 소비. giftTry는 자격 있는 시도, giftStock은 구매 전 부족, giftReserve는 제작 재료 경고. craft/blueprints는 완료/획득 종수, ornaments는 구/신 장식 수. null은 미완료. first3 중앙값은 완료 시드만 계산. mixedSpark만 expSparkles 필드 존재. 조합 재료는 실제 함수로 처리하지만 독립 장부 검사 대상이 아니다. 스크립트 실행 시 상세 ledger 포함 JSON 생성. 936시점 모두 0 mismatch. 실제 사용자의 행동·UI·저장 호환을 대체하지 않는다. fresh-restore는 공개 성공, E invalid earned production. 새 저장도 검증 계약 변경 필요.
