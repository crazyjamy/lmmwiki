# E 달의 바다 시간 검증 · 2026-12-31

[판정과 한계](../../wiki/game-design-roadmap.md#g5-moon-tempo) · [검증 기록](../../wiki/sources-2026-12-21.md#trip-time-e31)

## 재현 방법

별도 작업 폴더에 이 자료와 이전 G8의 run.mjs를 복사한다. web은 dustgame cf8c75c의 web 디렉터리에 연결한다. Node.js와 Python 3을 쓴다.

```sh
cp ../2026-12-31-g8/run.mjs .
node cost.mjs > cost.csv
python3 variants.py
for sec in 60 70 75 90; do node weeks.mjs "$PWD/test$sec" "$sec"; done
python3 compare.py > comparison.txt
```

- cost.csv의 site 0·1·2는 작은 소행성·감람석 능선·달의 바다다. 별 Lv.5, 시설 없음. negative는 회당 골드에서 평균 생산률 × 시간을 뺀 값이 음수인 종 수다. 실제 주기 경계, 적립 상한, 재료와 발견 가치는 제외했다. craftSeconds는 재료 3개를 연속으로 얻는 데 필요한 순수 탐험 시간이다.
- 각 후보는 G8 guidedOne에서 방문당 최대 한 번 출발한다. 배치 목표 5개 × 방문 일정 4개 × 난수 시드 3개를 30·90·180일에 기록한다. 비교표의 각 행은 하루 3회에서 배치 목표, 레벨 중앙값 3개, 180일 골드·반짝이·선물·제작 중앙값 순이다. 실제 180일 경과나 연속 파견 실험은 포함하지 않았다.
- 57db9bb의 web 절대 경로를 첫 인자로 주고 두 번째 인자에 patched를 넣어 weeks.mjs를 실행했다. 첫 열 이름표를 70으로 맞추면 70.csv와 전 행이 일치했다.
- Chrome과 playwright-core를 준비하고 web 연결을 57db9bb로 바꾼다. node play.mjs는 로컬 E 후보와 기존 90초를 비교한다. node play.mjs live는 실제 테스트판에서 E 390px, E 태양풍 감지기 최대 360px, 기본판 412px을 검사한다. 달 해금 조건을 갖춘 가상 저장을 각 독립 창에 가져왔다. node route.mjs는 실제 E에서 새 저장 3개를 처음부터 진행한다. dev.log와 route.log는 실행 당시의 기록이다. 브라우저의 기존 저장은 사용하지 않는다.
