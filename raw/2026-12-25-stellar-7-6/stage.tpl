#field{isolation:isolate;min-height:184px;margin:0 0 8px}
.actor.small b{display:none}
.actor.chosen{outline:2px solid var(--gold);outline-offset:-2px}
.actor.busy{filter:drop-shadow(0 0 5px #ffe2a4)}
.actor b{font-size:12px}
#spark{pointer-events:none;position:absolute;translate:-50% -50%;color:#ffdf95;font-size:17px;text-shadow:0 0 10px #fa4}
#sheet{max-height:90dvh;overflow:auto}
#sheet h2{color:var(--gold);margin:4px 0 12px}
#sheet button{width:100%}
#panel p{margin:8px 0}
#panel .note{padding:10px;border-radius:14px;background:#0a1427}
#panel select{margin:4px 0 10px;background:#1a2c49;border-radius:12px;font:inherit;padding:9px;width:100%}
#close{margin-top:10px}
#list button{padding:7px 3px;align-content:center}
#list small{display:block}
#panel .face svg{width:76px}
#log{font-size:14px}
#read{font-size:14px;line-height:1.4;min-height:40px}
#road{display:flex;gap:6px;margin:8px 0 0}
#road button{display:flex;align-items:center;border-radius:14px;padding:4px 8px;text-align:left;gap:5px;background:#15233ec7}
#road svg{width:34px;flex-shrink:0}
#road small{display:block;color:var(--dim);font-size:11px}
#road b{font-weight:550;font-size:13px}
#road #favorite{border-color:#e6c78580}
#road #favorite b{color:var(--gold)}
#pin{color:var(--gold)}
#zone{display:flex;align-items:center;justify-content:center;gap:8px;min-height:30px;font-size:13px}
main[data-zone="1"]{box-shadow:inset 0 0 120px #186c906b}
header button{padding:4px}
@media(max-height:650px){header button{min-height:37px}#road{margin-top:4px}#field{min-height:170px}#time{margin:4px 0}#zone{min-height:22px}footer{font-size:11px}}
.actor.hand:after{content:"✦";position:absolute;top:0;right:0;color:#fff8ce;text-shadow:0 0 8px gold;font-size:22px;pointer-events:none}
@media(prefers-reduced-motion:no-preference){.actor.hand:after{animation:give 2s ease-in-out 3}}
@keyframes give{0%,100%{opacity:.35;transform:translateY(-6px) scale(.55)}50%{opacity:1;transform:translateY(3px) scale(1.08)}}
#road button:only-child{justify-content:center}#road #recent[hidden]+#favorite{justify-content:center}
#road b{overflow-wrap:anywhere}#road button{min-width:0}
main[data-zone="2"]{box-shadow:inset 0 0 140px #b9555577}
#top{font-size:14px;gap:4px}
#top button{color:var(--gold);padding:4px 6px}
#top #cases{color:var(--dim)}
#pod{position:absolute;pointer-events:none;z-index:-1;translate:-50% -50%;--furniture-surface:#644c82;--furniture-outline:#ffd393;--furniture-highlight:#ac85a8}
#pod svg{width:100%;display:block;filter:drop-shadow(0 0 7px #ffe4b973)}
#pod.warm svg{filter:drop-shadow(0 0 9px #ffbb66)}
#field:empty:after{content:"아직 고요한 하늘이에요";position:absolute;inset:40% 0 0;color:var(--dim)}
#panel .primary{background:var(--gold);color:#1c283d;font-weight:600}
#panel label{display:block;text-align:left;color:var(--dim);font-size:13px}
#panel button+button{margin-top:5px}
#panel #list button{margin:0}
#panel select{margin-bottom:6px}
#sheet{padding:14px}
#sheet h2{font-size:18px}
#sheet .row button{margin:0}
#zone{color:var(--dim);font-size:12px}
#dock .row button{font-size:13px}
#log{font-size:13px}
#clock{font-size:12px}
header{gap:3px}
#field{margin-bottom:5px}
#field .actor b{top:87%}
.actor.hand:after{z-index:3}
#sheet .note{font-size:14px}
@media(max-height:670px){#sheet h2{margin-bottom:7px}#panel p{margin:5px 0}#field{min-height:153px}#dock{padding:6px}#top{font-size:13px}#read{min-height:36px;font-size:13px}header button{font-size:12px;padding:3px}#foot{font-size:11px}}
#close{position:sticky;bottom:0;background:#223253;box-shadow:0 4px 0 4px #111e35}summary{padding:10px;color:var(--gold);cursor:pointer}#panel h3{margin:8px 0;font-size:15px}
</style>
<main>
<header id="top"><b>✦ 별이 머무는 곳</b><button id="quick"></button><button id="cases">체험 설정</button></header>
<div class="row" id="modes"><button>첫빛</button><button>물안개</button><button>노을</button></div>
<div id="road"><button id="recent"></button><button id="favorite"></button></div>
<div id="time"><div id="fill"></div></div>
<div id="zone"></div>
<div id="field"></div>
<div id="dock"><div id="log"></div><p id="read"></p>
<div class="row"><button id="play">빛 건네기</button><button id="pin">♡ 기억</button><button id="find">친구 찾기</button><button id="move">이사·가구</button></div></div>
<header><span id="clock"></span><button id="pause">멈춤</button><button id="book">별 도감</button><button id="stats">수첩</button><button id="gold">골드</button><button id="return">다시 접속</button></header>
<footer id="foot"></footer>
<dialog id="sheet"><h2 id="heading"></h2><section id="panel"></section><button id="close">하늘로 돌아가기</button></dialog></main><script>
