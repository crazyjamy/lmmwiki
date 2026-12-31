# E 긴 탐험 · 2026-12-31

고양이 개발자 제니 · [적용 규칙](../../wiki/currency-adventure.md#long-expedition) · [G5 비교](../../wiki/game-design-roadmap.md#g5-long) · [실행 기록](../../wiki/sources-2026-12-21.md#long-e31)

## 비교 방법

[개발 코드](https://github.com/crazyjamy/dustgame/commit/db5af38)의 web을 연결한 별도 작업 폴더에서 실행한다. Node.js와 Python 3을 사용한다. 화면 검사는 Chrome과 playwright-core가 필요하며 실행 시점의 dev에 접속한다. 기존 플레이어 저장과 별개인 새 브라우저 문맥을 쓴다.

```sh
export TZ=Asia/Seoul
cp ../2026-12-31-g8/run.mjs .
python3 ../2026-12-31-g5-repeat/generate.py
python3 schedule.py
node measure.mjs > measure.csv
for m in short half two mixed need; do node schedule.mjs "$PWD/web" "$m"; done
mkdir -p lower alternate
cp web/*.mjs lower/
sed 's/\[2,3,4\]/[2,3,3]/' web/trip-duration.mjs > lower/trip-duration.mjs
(cd alternate && for m in mixed need; do node ../schedule.mjs "$PWD/../lower" "$m"; done)
python3 report.py > report.csv
node check.mjs live > live.log
node short.mjs live > brief.log
node route.mjs > route.log
```

- measure.csv는 귀환까지 생산을 전부 멈추는 가정의 단점을 확인했다. 달의 바다, 시설 없음, 별 Lv.5, 출발 시 적립 없음, 은하계 Lv.10·30·100에서 같은 시각에 수령하는 70초 탐험과 비교한 생산 차이다. delay는 예정 귀환 뒤 추가로 기다린 분이다. 실제 적용안은 목적지 도착 후 생산을 재개한다.
- schedule.py는 기존 반복 탐험 모델을 바꿔 방문 끝에 지정 탐험을 한 번 보내고 다음 방문 때 받는다. 첫 파견은 짧게 보낸다. 마지막 방문에서 보낸 미수령 건은 잔고에서 제외했다. 도안과 재고가 부족한 곳을 먼저 고른다. short는 짧은 탐험만, half는 30분, two는 2시간, mixed는 낮에 2시간과 마지막 방문에 8시간, need는 mixed에서 선택한 도안이 있고 재료가 3개 이상이면 쉰다. alternate는 8시간에도 3개만 주는 미채택 비교안이다.
- 7조건 × 배치 목표 5개 × 방문 일정 4개 × 시드 3개로 420경로를 30·90·180일에 기록했다. report.csv의 lvDiff와 maxDiff는 조건별 180쌍 전체의 레벨 차이 발생 건수와 최대 절댓값이다. 나머지 값은 하루 3회에서 각 열의 시드 중앙값이다. 방문 간격보다 긴 탐험을 선택해 다음 방문 때 할 일이 막히는 경우는 이 모델에 포함하지 않았다.
- check.mjs는 해금한 예시 저장으로 긴 탐험을 시작하고 새로고침 후 페이지를 떠난다. 브라우저 가상 시계를 귀환 뒤로 옮겨 재진입하고 귀환 수령 뒤 다시 연다. short.mjs는 기본판과 첫 귀환 전후의 20초 경로를 가상 시간으로 비교한다. route.mjs는 신규 E 저장 3개를 실제 시간으로 진행한다. 실기기 절전이나 전원 차단은 확인하지 않았다.
