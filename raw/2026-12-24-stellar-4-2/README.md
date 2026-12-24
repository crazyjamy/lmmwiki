# 4-2 공간과 선택 실험

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [판단과 한계](../../wiki/stellar-life-backlog.md#thread-4-2) · [공개 78](https://github.com/crazyjamy/dustgame/tree/2871908/web)

[단일 HTML](space-4-2.html)을 내려받아 열면 첫 실행의 18개 화면과 간이 별 찾기를 볼 수 있다. 공개판 원화와 배경을 포함한 화면 캡처를 내장했다. 별을 찾는 데 걸리는 시간은 화면에서만 표시하며 기록하지 않는다. 실시간 게임·실기기 검사가 아니다.

## 재현

게임 원본 2871908, 설치된 playwright-core와 Chrome, Node 26, Python 3을 사용했다. 보관 원본을 덮어쓰지 않도록 스크립트만 빈 임시 폴더에 복사한 뒤 그곳에서 실행한다. 결과 파일은 실행할 때마다 추가된다.

```sh
export GAME="/path/to/dustgame"
node check.cjs
node detail.cjs
python3 summarize.py
python3 report.py
python3 viewer.py
node verify.cjs
```

- check.cjs는 별도 브라우저 컨텍스트와 가상 주소에서 공개판 파일만 읽는다. 로컬 임시 저장이 있어 새 게임 시작 화면을 건너뛴다. 장면 순서를 세 묶음으로 순환한다. measure.jsonl은 36개 실행의 대상별 중심 좌표, 25점 판정, 프레임 간격, 탭 결과, 계산 시간이다. run.log는 실행 기록이다. 캡처 PNG는 생성된 HTML에 포함했다.
- summary.csv에서 centerMiss는 다른 별과 별 외 영역을 합친 중심 불일치 수다. otherPct는 전체 표본 중 다른 별, emptyPct는 별 외 영역이다. 크기는 원화 컨테이너 너비다. 프레임은 구간을 합쳐 95백분위와 25ms 초과 횟수를 냈다. taskPct는 Chrome Performance.TaskDuration 증가량을 측정 경과 시간으로 나눈 비율이다. tap2rafMs는 pointerdown 처리부터 두 번째 화면 갱신 콜백까지다. 운영체제 입력 지연과 실제 표시 완료 시간은 포함하지 않는다.
- sceneUs는 공개 lifeScene을 80회씩 12묶음 실행해 앞 2묶음을 버린 뒤 회당 시간의 중앙값을 마이크로초로 표시했다. subsetUs는 첫 공간에서 앞쪽 개체만 표시 수만큼 잘라 재계산한 비용 하한 참고값이다. 가까운 개체 집합과 다르며 관계와 배치 결과가 달라지므로 대체 구현으로 쓸 수 없다. 골드는 원본 가상 상태에서 300초분을 계산했다. 실시간 지급이나 저장 전환 검사가 아니다.
- detail.cjs는 높이와 너비를 교차한 16회 별도 검사다. detail.jsonl에서 mid는 중심에 닿는 별 ID(0은 별 외 영역), covered는 말풍선 사각형 안의 중심, base와 spread는 분산 전후의 [본인 ID, 첫 이웃 ID 또는 0]이다. 분산으로 시작한 행은 이미 분산된 상태다. report.py 출력은 너비, 높이, 보유, 방식, 중심 불일치 수, 말풍선 안 ID, 탭 대상, 선택 결과, 이웃 변화 수, 전후 이웃 보유 수 순이다.
- verify.cjs와 verify.log는 단일 HTML의 크기별 전환과 위치 표시·자동 정답 선택·정답 보기·가로 넘침 검사다. 시안은 가장 가까운 중심 18px 이내를 정답으로 삼는다. 공개판의 실제 탭과 혼용하지 않는다.
