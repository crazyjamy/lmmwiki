---
분류: 게임 기획
순서: 1.05
메뉴: 비켜서기 대사
---

# 비켜서기 대사

별이 옆 별과 겹쳤을 때 자리를 비켜 주며 하는 말이다. 별 50종이 성향에 맞춰 한 줄씩, 한국어와 영어로 말한다.

- 기준 날짜: 2026-12-28 · [공개 98](release-history-2026-12.md#public98)
- 최종 수정일: 2026-12-28
- 작성: 고양이 개발자 제니
- 출처: 공개판 [대사](https://github.com/crazyjamy/dustgame/blob/80975cc/web/scoot-lines.mjs) · [움직임](https://github.com/crazyjamy/dustgame/blob/b3bf990/web/room-scoot.mjs) · [고유 몸짓](https://github.com/crazyjamy/dustgame/blob/b3bf990/web/dust-character.mjs) · [검사 기록](sources-2026-12-21.md#public98)
- 상태: 공개 게임에 있다. 영어는 [Claude가 확인](sources-2026-12-21.md#english-review)해 9개를 고쳤다([공개 105](release-history-2026-12.md#public105)).

| 찾는 것 | 이동 |
| --- | --- |
| 언제 말하는지 | [대사 조건](#scoot-when) |
| 새 별의 대사를 쓰는 방법 | [대사 작성 기준](#scoot-write) |
| 50종의 문장 | [보통](#scoot-common) · [특별](#scoot-special) · [희귀](#scoot-rare) |

<a id="scoot-when"></a>

<a id="나오는-때"></a>

## 대사 조건

- **Lv.3부터** 말한다. Lv.1~2는 말없이 비켜선다. [교감 규칙](dust-growth.md#growth-bond)과 같다.
- 별마다 게임을 켠 동안 한 번만 말한다. 여러 별이 비켜서도 한 마리만 말하고, 다음 말까지 24초 이상 둔다.
- 동작 줄이기나 시각 효과 끄기에서는 걷는 움직임 없이 자리만 바뀌고 대사는 그대로 나온다.
- 비켜서는 조건과 순서는 [별 수집과 성장](dust-growth.md#growth-scoot)에 있다.

<a id="scoot-write"></a>

<a id="쓰는-기준"></a>

## 대사 작성 기준

- 먼저 비켜 주는 다정한 말로 쓴다. 옆 별을 탓하거나 밀어내지 않는다.
- 별의 고유 몸짓이나 이야기에서 말버릇 하나를 가져온다. 구르는 움브라는 “반 바퀴만 데굴”, 박자를 세는 펄서는 “탁, 탁…”이라고 한다.
- 짧게 쓴다. 지금 가장 긴 문장은 한국어 27자, 영어 59자다.
- 어느 별과 겹쳐도 쓸 수 있게 상대의 이름은 넣지 않는다.
- 영어는 직역하지 않고 같은 성격이 느껴지게 쓴다. ‘좁네’를 `snug`로만 옮기지 않는다. ‘아늑하다’로도 읽히므로 비켜 주는 이유가 분명해야 하면 `tight`나 `crowded`를 쓴다.

## 대사 50종

<a id="scoot-common"></a>

### 보통 18종

| 별 | 고유 몸짓 | 한국어 | 영어 |
| --- | --- | --- | --- |
| 솔라 | 폭신하게 꾹 · 반달 눈 | 조금 좁지? 내가 옆으로 갈게. 그래도 옆자리야. | A bit snug? I’ll scoot over. Still right beside you. |
| 로제타 | 빼꼼 고개 들기 · 발그레 | 나… 너무 붙었지? 조금만 옆에 있을게. | Um… am I too close? I’ll be just over here. |
| 아이오 | 포근히 웅크리기 · 잠든 눈 | 조금 좁네… 천천히 옆으로 갈게. | A little snug… I’ll move over, nice and slow. |
| 베가 | 살랑살랑 인사 · 웃는 눈 | 앗, 부딪혔네! 내가 먼저 비켜 줄게. | Oops, we bumped! I’ll move first. |
| 장밋빛성 | 붉은 조각 나누기 · 웃는 눈 | 이 자리는 반씩 나누자. 난 이쪽 반! | Let’s split this spot. I’ll take this half! |
| 루나 | 둥근 표본 흉내 · 윙크 | 둥근 얼굴 둘이 겹쳤네! 난 반달만큼 옆으로. | Two round faces, one spot! I’ll slide half a moon over. |
| 셀레네 | 물방울처럼 굴러가기 · 웃는 눈 | 좁네! 또르르, 옆으로 굴러갈게. | Tight fit! I’ll just roll on over. |
| 태양핵 | 이야기 차례 기다리기 · 웃는 눈 | 우리 너무 붙었네! 비킬 테니 얘기 계속해. | We’re squished! I’ll move. You keep talking. |
| 해왕성 | 조용히 시간 기다리기 · 잠든 눈 | …좁네. 조금 옆에 있을게. | …Tight. I’ll be right beside you. |
| 타이탄 | 지도 접고 쉬기 · 반달 눈 | 나를 접기엔 좁네. 옆에 펴고 쉴게. | No room to fold up here. I’ll stretch out next door. |
| 목성 | 빠진 조각 살피기 · 윙크 | 앗, 네 조각을 가렸네. 옆 칸으로 갈게. | Oh, I covered your piece. I’ll take the next space. |
| 은하수 | 물결 따라 굴러가기 · 웃는 눈 | 막혔네! 그럼 옆으로 돌아 흘러가야지. | Blocked! Then I’ll flow around the side. |
| 스텔라 | 세 가지 색 따라 춤추기 · 웃는 눈 | 색이 너무 섞이겠다! 난 옆 칸에 칠할래. | Our colors will all blend! I’ll paint next door. |
| 트리톤 | 반대 방향 한 바퀴 · 윙크 | 좁네? 난 반대쪽으로 비킬게! | Tight, huh? I’ll go the other way! |
| 소행성 | 모서리 감싸기 · 반달 눈 | 내 모서리에 콕 찔렸지? 조금 떨어질게. | Did my corner poke you? I’ll back up a bit. |
| 초신성 | 작은 불씨처럼 피기 · 웃는 눈 | 붙어 있으니 뜨겁지? 조금 떨어질게. | Too warm this close? I’ll give you some space. |
| 스피카 | 길 확인 후 쉬기 · 반달 눈 | 이쪽에 빈자리가 있어. 내가 먼저 가 볼게. | There’s room this way. I’ll go first. |
| 산개성단 | 씨앗처럼 흩날리기 · 웃는 눈 | 여긴 꽉 찼네. 옆으로 폴폴 날아갈게! | All full here. I’ll drift next door! |

<a id="scoot-special"></a>

### 특별 18종

| 별 | 고유 몸짓 | 한국어 | 영어 |
| --- | --- | --- | --- |
| 움브라 | 한 바퀴 데굴 · 윙크 | 자리가 좁네! 반 바퀴만 데굴, 비켜 줄게. | Tight spot! Half a roll and I’m out of your way. |
| 네뷸라 | 활짝 피는 춤 · 웃는 눈 | 앗, 춤추기엔 좁다! 옆으로 한 스텝! | Oops, no room to dance! One step to the side! |
| 리라 | 길게 숨쉬기 · 잠든 눈 | 으음… 좁네. 저쪽에서 마저 졸게. | Mmm… bit crowded. I’ll finish my nap over there. |
| 청휘성 | 새싹과 색 견주기 · 웃는 눈 | 둘 다 쑥쑥 크려면 한 뼘 더 필요해! | We both need a little more room to grow! |
| 적색거성 | 이야기 듣기 · 웃는 눈 | 이야기하다 너무 붙었네! 옆에서 마저 할게. | I got too close telling my story! I’ll finish it over here. |
| 태양풍 | 출발 전 살랑 인사 · 웃는 눈 | 지나갈게! 한 걸음 옆이면 충분해. | Coming through! One step over is plenty. |
| 황금성 | 생각 고르기 · 반달 눈 | 음… 생각해 봤는데, 내가 옮기고 싶어. | Hmm… I thought it over. I’d like to move. |
| 중성자별 | 든든하게 몸 낮추기 · 반달 눈 | 내가 좀 묵직하지? 옆으로 비켜 줄게. | I’m a bit heavy, huh? I’ll shift over. |
| 코마 | 방울처럼 부풀기 · 웃는 눈 | 너무 붙으면 톡 터질라! 옆으로 동동. | Any closer and I’ll pop! Floating over. |
| 아리아 | 무늬 돌려 보여주기 · 발그레 | 네 앞을 가렸나 봐. 옆으로 돌아앉을게. | I think I’m blocking your view. I’ll sit over here. |
| 나비성운 | 리본 양끝 펼치기 · 발그레 | 날개 펴기엔 좁네. 살짝 옆에서 펼게. | No room for my wings. I’ll open them over here. |
| 얼음위성 | 따뜻한 자리 남기기 · 반달 눈 | 따뜻한 자리, 너 앉아. 난 옆이면 돼. | You take the warm spot. Next to you is fine. |
| 전파별 | 흔들리는 잎 관찰 · 윙크 | 톡톡, 신호야. 내가 옆으로 간다는 뜻! | Tap, tap! That’s my signal. I’m moving over! |
| 암흑성운 | 흐린 표시 살피기 · 발그레 | 겹쳐서 안 보였지? 옆으로 나와 볼게. | Couldn’t see me back there? I’ll step out. |
| 성간운 | 책갈피처럼 흔들기 · 반달 눈 | 우리 엉키겠다. 느슨하게 옆으로 갈게. | We’ll get tangled! I’ll slip aside, nice and loose. |
| 칼리스토 | 모자 안쪽 살피기 · 윙크 | 모자가 또 눌렸어! 옆으로 데구루루. | My cap got squished again! Rolling over. |
| 우주전파 | 답장 기다리기 · 발그레 | …아, 좁았구나. 늦었지만 비켜 줄게. | …Oh, was it tight? A bit late, but I’m moving. |
| 프리즘성 | 반사광 따라 기울기 · 웃는 눈 | 빛이 겹쳤네! 한 칸 옆에서 나눠 비추자. | Our lights overlapped! Let’s shine a space apart. |

<a id="scoot-rare"></a>

### 희귀 14종

| 별 | 고유 몸짓 | 한국어 | 영어 |
| --- | --- | --- | --- |
| 시리온 | 지도 살피기 · 한쪽 눈 찡긋 | 여긴 자리가 꽉 찼네. 옆에 빈 곳을 찾았어! | This spot’s full. I found an open one next door! |
| 미라 | 느린 새잎 관찰 · 반달 눈 | 좁아졌구나. 서두르지 말고 조금씩 옮기자. | It’s getting snug. No hurry. Bit by bit. |
| 구상성단 | 옆자리 내주기 · 반달 눈 | 자리가 좁네. 내가 비키면 너도 편히 앉겠다. | It’s snug here. If I move, you can settle in. |
| 카펠라 | 잎 사이 작은 빛 찾기 · 윙크 | 좁은 덕분에 옆자리를 찾았어. 운이 좋네! | Too snug here, so I found this spot. Lucky me! |
| 설원성 | 빛 가장자리 살피기 · 발그레 | 조금 떨어져 앉을게. 그래도 곁이야. | I’ll sit a little way off. Still near you. |
| 백색왜성 | 오늘의 색 살피기 · 윙크 | 색이 겹쳤네. 옆에서 각자 색으로 있자. | Our colors overlapped. Let’s shine side by side. |
| 장미성운 | 꽃빛 들여다보기 · 발그레 | 꽃잎이 눌렸네. 살짝 옆에서 펼게. | My petals got squished. I’ll open up over here. |
| 왜행성 | 작은 표찰 확인 · 윙크 | 작은 나도 한 자리는 필요해! 옆에 앉을게. | I’m small, but I need a seat too! I’ll sit here. |
| 유로파 | 첫 줄 기다리기 · 반달 눈 | 좁네. …옆으로 갈게. 오늘은 여기까지. | Crowded. …I’ll move over. That’s all for today. |
| 헬리아 | 빛 드는 쪽 살피기 · 웃는 눈 | 내가 빛을 가렸지? 옆으로 비킬게! | Was I blocking the light? I’ll move over! |
| 오로라 | 빛 커튼 펼치기 · 웃는 눈 | 커튼이 겹쳤네! 내 쪽을 옆으로 걷을게. | Our curtains crossed! I’ll draw mine aside. |
| 아이손 | 귀갓길 표본 살피기 · 윙크 | 길이 막히면 돌아가면 돼. 옆길로 갈게! | Road’s blocked? I’ll go around. Side path it is! |
| 펄서 | 한 박자 쉬기 · 잠든 눈 | 탁, 탁… 한 칸 옆으로. 박자 맞지? | Tap, tap… one beat over. Right on time? |
| 중력파 | 잔잔한 원 따라가기 · 반달 눈 | 좁네. 잔잔하게 한 뼘만 밀려날게. | It’s snug. I’ll drift over, just a ripple. |

<a id="이-문서를-고칠-때"></a>

## 문서 수정 방법

문장은 게임의 `scoot-lines.mjs`와 똑같이 맞춘다. 별을 추가하면 이 문서와 코드에 한 줄씩 더한다. 처음 쓴 초안은 [원본](../raw/2026-12-28-t20/lines.mjs)에 있다.
