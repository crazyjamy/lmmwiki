main{padding:10px 18px 16px}
header{font-size:14px}
#map{position:relative;flex:1;display:grid;place-items:center;min-height:115px}
#lines{width:min(74%,35dvh);color:#ffe0a2;filter:drop-shadow(0 0 7px #f8cf99)}
#lines svg,#face svg{display:block;width:100%}
#face{width:clamp(72px,13dvh,124px);position:absolute;bottom:0;right:3%;filter:drop-shadow(0 0 10px #b5adfa55)}
#name{color:var(--mint);font-size:14px;min-height:44px;background:transparent;border:0;flex:none}
#dock{text-align:left;padding:17px;background:linear-gradient(150deg,#202b45ef,#10172bf5)}
#dock h1{font-size:21px;color:var(--gold);line-height:1.4;margin:9px 0}
#body{font-size:15px;color:#faf6ff;line-height:1.7;margin-bottom:14px}
#note{color:#add8e0;font-size:13px;border-top:1px solid #ffffff22;padding-top:9px}
#note b{font-weight:600;color:var(--mint);display:block}
#nav{display:flex;align-items:center;gap:8px;text-align:center}
#nav button{background:transparent;border:none;color:#c8d5ee;padding:0;min-height:44px}
#nav button:first-child{text-align:left}
#nav button:last-child{text-align:right}
button:disabled{opacity:.45}
#actions{display:flex;gap:8px;margin-top:12px}
#actions button:first-child,button.main{color:#282138;background:var(--gold);font-weight:bold}
#actions button:first-child{flex:1.4}
#foot{display:flex;margin-top:6px}
#foot button{background:transparent;border:none;font-size:13px;color:#d2d8f4}
#foot button:last-child{color:var(--gold)}
#sheet{max-height:89dvh;overflow:auto}
#panel button,#back{width:100%;margin-top:6px}
#panel p{margin:10px 0}
#panel .card{background:#f9e7c7;color:#332a42;padding:16px;border-radius:15px;line-height:1.8;text-align:left}
#panel .card p{color:inherit}
#panel .card strong{display:block;text-align:right}
#matches{max-height:48dvh;overflow:auto}
#matches button{display:flex;align-items:center;text-align:left;gap:8px;padding:3px 9px}
#matches svg{width:44px;height:44px}
#matches small{margin-left:auto}
#echo{font-size:14px;color:var(--mint);margin:0}
#flash{position:absolute;top:33%;left:25%;display:flex;gap:12px;rotate:-12deg;pointer-events:none}
#flash i{width:10px;height:10px;border-radius:50%;background:#fff6c2;box-shadow:0 0 13px 4px #ffc961}
@media(prefers-reduced-motion:no-preference){#flash i{animation:light 2s ease both}#flash i:nth-child(2){animation-delay:.25s}#flash i:last-child{animation-delay:.5s}}
@keyframes light{0%,100%{opacity:0;transform:translateY(8px)}25%,70%{opacity:1;transform:translateY(-7px)}}
@media(max-height:710px){main{padding:2px 11px}#dock{padding:8px 12px}#dock h1{font-size:18px;margin:1px 0}#body{font-size:14px;line-height:1.45;margin:4px 0}#note{font-size:12px;padding-top:4px}#actions,#foot{margin-top:3px}#map{min-height:90px}#lines{width:140px}#face{width:68px}#foot button{font-size:12px}}
@media(max-height:600px){#echo{font-size:12px}#map{min-height:76px}#lines{width:116px}#note b{display:inline;margin-right:6px}#name{min-height:44px}#dock{padding:6px 10px}}
</style><main>
<header><button id="library">☰　별자리 서가</button><b id="titleSky"></b><button id="config">체험 설정</button></header>
<small id="stats"></small>
<div id="map"><div id="lines"></div><div id="face"></div><div id="flash" hidden><i></i><i></i><i></i></div></div>
<button id="name"></button>
<section id="dock">
<div id="nav"><button id="prev">‹ 이전</button><button id="chapters"></button><button id="next">다음 ›</button></div>
<h1 id="headline"></h1><p id="body"></p><p id="note"></p><p id="echo" role="status"></p>
<div id="actions"><button id="read"></button><button id="pick">친구 바꾸기</button></div>
</section>
<div id="foot"><button id="history">함께한 책갈피</button><button id="card">완성 엽서</button><button id="return"></button></div>
</main><dialog id="sheet"><div id="panel"></div><button id="back" class="plain">돌아가기</button></dialog><script>
