#field{min-height:180px;isolation:isolate}
#field .actor{width:min(23vw,10.6dvh,94px);z-index:2;pointer-events:auto}
.actor b{top:88%;font-size:13px;text-shadow:0 1px 4px #050613}
#pod{position:absolute;width:min(25vw,12dvh,115px);translate:-50% -50%;z-index:0;color:var(--gold);pointer-events:none;--furniture-surface:#67527f;--furniture-outline:#f0d6ad;--furniture-highlight:#ad94ae}
#pod svg{display:block;filter:drop-shadow(0 0 10px #ffc47555)}
#pod.lit svg{filter:drop-shadow(0 0 12px #ffcd6f)}
#spark{pointer-events:none;position:absolute;translate:-50% -50%;color:#ffe3a1;text-shadow:0 0 12px #ffc94b;font-size:20px;z-index:4}
#field:empty:before{content:'아직 조용한 하늘이에요';color:var(--dim)}
#field{display:grid;place-items:center}
#read{min-height:46px;font-size:14px;line-height:1.45}
#headline{font-size:19px;margin:3px 0}
#sub{font-size:12px;color:var(--dim)}
#sheet{max-height:90dvh;overflow:auto}
#sheet button{width:100%;margin-top:7px}
#sheet .primary{background:var(--gold);color:#242138;font-weight:bold}
#heading{color:var(--gold)}
#panel p{margin:9px 0}
#panel b{color:var(--mint)}
#panel .note{background:#0b1426;padding:10px;border-radius:12px}
#panel select{background:#192a45;color:white;font:inherit;width:100%;padding:10px;border-radius:12px;margin:10px 0}
main[data-sky="1"]{box-shadow:inset 0 0 145px #227ca05e}
header button{padding:5px}
@media(max-height:650px){header button{min-height:38px}#headline{margin:0;font-size:17px}#field{min-height:168px}.actor b{font-size:11px}#dock{padding:7px}footer{font-size:11px}}
</style>
<main>
<header><b>✦　별이 머무는 곳</b><button id="size"></button></header>
<div class="row" id="modes"><button>가까이</button><button>멀리</button><button>다른 공간</button><button>미설치</button></div>
<div id="time"><div id="fill"></div></div>
<h1 id="headline"></h1><span id="sub"></span>
<div id="field"></div>
<div id="dock"><div id="log"></div><p id="read"></p>
<div class="row"><button id="play">빛 건네기</button><button id="move">옮겨 보기</button><button id="visit">물안개 보기</button></div></div>
<header><span id="clock"></span><button id="pause">잠시 멈춤</button><button id="journal">수첩</button><button id="gold">골드</button><button id="reset">처음부터</button></header>
<footer>7-4 · 위 배치 버튼을 누르면 같은 5분을 다시 시작해요</footer>
<dialog id="sheet"><h2 id="heading"></h2><section id="panel"></section><button id="close">하늘로 돌아가기</button></dialog></main><script>
