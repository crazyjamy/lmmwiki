main{padding:12px 16px 18px}
#space{color:var(--dim);font-size:13px}
#sky{flex:1;justify-content:center;gap:12px}
.friend{flex:1;max-width:190px;display:grid;justify-items:center;position:relative}
.friend svg{width:min(39vw,19dvh,170px);display:block}
.friend button{border:0;background:none;color:#ffbfcd;min-width:60px;font-size:22px;padding:0}
.friend strong{font-size:18px}
.friend small{font-size:13px}
.friend.active svg{filter:drop-shadow(0 0 12px #f9ce9277)}
#dock{padding:16px;text-align:left;background:linear-gradient(135deg,#1c2b44f7,#12192cef)}
#dock h1{color:var(--gold);font-size:19px}
#dock p{min-height:48px;margin:6px 0 12px}
#dock button{width:100%;margin-top:6px}
#dock .row button:first-child,#dock .secondary{color:white;background:#243450;font-weight:500}
#dock .primary{color:#282235;background:var(--gold);font-weight:bold}
#dock #warn{font-size:13px;color:#ffbfcd;min-height:0;margin:0 0 4px}
#status{font-size:13px;color:var(--mint);margin-bottom:12px}
#more{flex:none;color:var(--mint);font-size:13px}
dialog button{width:100%;margin:3px 0}
dialog p{text-align:left;margin:12px 0}
table{width:100%;font-size:14px;text-align:right;border-collapse:collapse}
td,th{padding:8px 2px;border-bottom:1px solid #ffffff20}
th:first-child{text-align:left}
td{color:var(--mint);font-variant-numeric:tabular-nums}
@media(max-height:700px){main{padding:3px 10px}#dock{padding:10px}#dock p{margin:3px 0;min-height:0;font-size:13px}.friend svg{width:90px}#status{margin:3px 0}#dock h1{font-size:17px}.friend strong{font-size:16px}}
#sky{flex-direction:column;gap:3px}
#hero{background:radial-gradient(closest-side,#c3b6ff36,transparent);width:clamp(120px,25dvh,210px);border:none;padding:0;flex:none}
#hero svg{display:block;width:100%}
#tag{color:#ffdaae;letter-spacing:1px}
#dock .row{gap:8px}
#dock button{flex:1}
#status{min-height:21px;margin:0 0 8px}
#heading{color:var(--gold);font-size:14px}
#sheet{max-height:90dvh;overflow:auto}
#panel strong{color:var(--gold)}
#panel .letter{background:#f7e9d2;color:#423649;border-radius:16px;padding:17px;line-height:1.8}
#panel .letter p{color:inherit}
#panel button.primary{background:#ffdda0;color:#272338;font-weight:bold}
#panel button small{display:block}
#panel .memory{border-left:2px solid var(--mint);padding-left:12px}
#panel details{text-align:left;padding:8px 0}
#panel summary{cursor:pointer;color:var(--mint)}
#panel button.current{border-color:var(--gold)}
@media(max-height:700px){#hero{width:112px}#sky h1{font-size:19px}#status{margin:0}#dock{padding:9px}#dock .row{gap:5px}}
</style><main>
<header><b id="heading">별이 머무는 곳</b><button id="settings">체험 설정　☰</button></header>
<div id="space"></div>
<div id="sky"><small id="tag"></small><button id="hero"></button><h1 id="who"></h1><small id="where"></small></div>
<div id="status" role="status"></div><section id="dock"></section>
<button id="more" class="plain">친구 찾기　·　보관함과 별자리 ›</button></main>
<dialog id="sheet"><div id="panel"></div><button class="plain" id="back">돌아가기</button></dialog><script>
