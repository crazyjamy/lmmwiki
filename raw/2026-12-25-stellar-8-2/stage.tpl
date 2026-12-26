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
</style>
<main><header><b id="heading"></b><button id="settings">체험 설정　☰</button></header>
<div id="space"></div><div id="sky"></div><div id="status" role="status"></div>
<section id="dock" aria-live="polite"></section><button class="plain" id="more">5분과 일주일 골드 비교　›</button>
</main>
<dialog id="sheet"><div id="panel"></div><button class="plain" id="back">돌아가기</button></dialog>
<script>
