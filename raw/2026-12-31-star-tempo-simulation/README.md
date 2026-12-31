# 2026-12-31 별 탄생·골드 가상 시간 검증 자료

고양이 개발자 제니 · [분석 결과](../../wiki/star-tempo-proposal.md#tempo-economy-simulation). 이 디렉터리는 분석에 실제 사용한 입력/격리 모델 및 기계 생성 CSV이다. 게임 원본이 아니고 공개판을 변경하지 않는다. 공개 139 실제 Pages 산출물 VERSION.json sourceCommit 036cc0405988412e99781d0aee7c3c701ac1afdc를 사용했다.

## 재현

별도 작업 디렉터리에서 공개 139의 Pages 산출물을 `g2-run/public`에 풀고 이 디렉터리의 파일들을 `tempo-sim`에 복사한다. 저장 파일과 게임 저장소에는 쓰지 않는다.

```sh
python3 tempo-sim/setup.py
python3 tempo-sim/setup-E.py
for mode in base A B D E; do
  node tempo-sim/run.mjs "$mode"
  node tempo-sim/restore-test.mjs "$mode"
done
```

각 모드별 JSON을 생성한다. fixed는 Lv.1 개별 고정 수령(두 번 수령은 two 필드), dyn은 180일 실제 엔진 함수 가상 실행. 입력값은 wiki 50종 표를 파싱한 rows.json. 각 실행의 수입, 골드 잔액, 지출 차이 delta=0. CSV의 day/일수는 경과 일수(1부터), first*는 모델 기준일 KST 자정부터 경과한 일수; 초기 접속 시간 포함. n은 활성 상한이지 시작 보유 개체수 아님. noMoa 비어 있으면 영입 허용, true는 미영입. obs는 누적 탄생 완료, lv6은 해당 시점 Lv.6 개체 수(종별 완료 아님), earned는 별 생산/합치기 정산의 누적 골드, travelGold는 별도 탐험 골드, spent/upspent는 확장/강화, wallet은 잔액. seed별 원자료이므로 중앙값은 집계할 때 열별 계산. 가상 시간과 엔진 호출은 실제 사용자 플레이가 아니다.
