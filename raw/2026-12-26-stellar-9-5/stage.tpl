main{width:min(100vw,460px);height:min(100dvh,950px);background:linear-gradient(#080e20a8,transparent 35%,#070d20c9),SKY center/cover;display:flex;flex-direction:column;padding:10px 16px max(10px,env(safe-area-inset-bottom));text-align:center}
header,nav,.line,.row{display:flex;align-items:center;justify-content:space-between;gap:7px}
button{font:inherit;font-weight:600;min-height:44px;color:inherit;border:1px solid #c5dcff33;background:#18223be8;border-radius:16px;padding:9px 12px;cursor:pointer;touch-action:manipulation}
button:active{transform:scale(.97)}button:disabled{opacity:.75}
.primary,.on{background:#ffe1a3;color:#352713}b,h2,.gold{color:var(--gold)}
h1,h2,p{margin:6px 0}h1{font:600 24px/1.4 Georgia,serif}h2{font-size:19px}
small{display:block;color:#cdd9ed;font-size:13px}header button,.bare{border:0;background:none;padding:5px 8px}
section{flex:1;overflow:auto;min-height:0;padding:9px 0;scrollbar-width:thin}
.home{display:flex;flex-direction:column;justify-content:space-evenly;gap:8px}
.sky{display:flex;justify-content:center;align-items:center;min-height:145px;flex:1;max-height:380px}
.star{background:none;border:none;padding:0;width:44%;touch-action:none;user-select:none}
.star.chosen{width:62%;max-width:235px}
.star span{display:inline-block;border-radius:24px;background:#101a32bc;padding:5px 13px;font-size:14px}
.chosen span{color:var(--gold);outline:1px solid #ffdb9d88}
svg{display:block;width:100%;pointer-events:none}
.star svg{filter:drop-shadow(0 0 18px #ffdd9650);height:clamp(110px,26dvh,238px)}
.star:not(.chosen) svg{height:clamp(80px,17dvh,144px)}
@media(prefers-reduced-motion:no-preference){.star svg{animation:float 5s ease-in-out infinite}.star:nth-child(2) svg{animation-delay:-2s}@keyframes float{50%{translate:0 -8px}}}
.panel,.sheet{background:#0e1932eb;border:1px solid #b9d5ff36;padding:15px;border-radius:24px;box-shadow:0 9px 36px #0002}
.line{margin-top:11px}.line button,nav button{flex:1}
nav{border-top:1px solid #ffffff30;padding-top:9px}nav button{padding:8px 1px;font-size:14px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}
.grid button{min-width:0}.grid svg,.row svg{width:66px;margin:auto}.row{width:100%;margin:8px 0;text-align:left}.row div{flex:1}.row svg{margin:0}
.sheet{margin:auto 0;max-height:100%;overflow:auto}.portrait{width:min(48%,22dvh);margin:auto}
.full{width:100%;margin-top:10px}.book{text-align:left}.book .panel{position:sticky;top:0;background:#111e39;z-index:2}
.mark{outline:2px solid var(--gold)}.dim{opacity:.38;filter:grayscale(1)}
@media(max-height:660px){.panel,.sheet{padding:10px}section{padding:4px 0}.home{justify-content:flex-start}h1{font-size:20px}main{padding-top:3px}.sky{min-height:130px}.star svg{height:112px}}
.book{display:flex;flex-direction:column;gap:5px;overflow:hidden}
.ledger{background:#101c36;border:1px solid #425270;border-radius:19px;padding:4px 13px 11px}
.ledger h2{margin:0;font-size:18px}
.top,.cost{display:flex;align-items:center;justify-content:space-between}
.cost{padding:10px;border-bottom:1px solid #ffffff25}
.ledger small{height:42px;overflow-y:auto}
.ledger .line{margin-top:2px}
.ledger .copies{margin-top:2px}
#shelf{overflow:auto;min-height:0;padding:3px;scrollbar-width:thin;overscroll-behavior:contain}
#shelf .grid{margin-top:0}
#shelf .dim{opacity:.55;filter:saturate(.28)}
#shelf .grid button{height:137px;padding:6px 2px}
#shelf .grid svg{height:66px}
.copies{display:flex;gap:6px;overflow:auto}.copies button{flex:none;font-size:14px}
.stats{display:flex;align-items:center;margin:12px auto;border:1px solid #afc7f332;border-radius:17px;background:#0d1931b8;padding:10px 0}
.stats div{font-size:12px;flex:1;color:var(--dim)}
.stats div+div{border-left:1px solid #afc7f332}
.stats b{display:block;font-size:16px}
.celebrate{margin:auto 0;padding:8px 3px}
.orbit{position:relative;width:min(78%,32dvh);margin:12px auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(#f6c08236,transparent 68%)}
.orbit #portrait{position:absolute;inset:12%}
.orbit i{position:absolute;translate:-50% -50%;width:5px;height:5px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c)}
.orbit i.blank{background:none;border:1px solid #fff9;box-shadow:none}
.orbit i:last-of-type{width:12px;height:12px;rotate:45deg;border-radius:2px}
@media(prefers-reduced-motion:no-preference){.orbit .lit:last-of-type{animation:shine 1.6s alternate infinite}@keyframes shine{to{scale:1.35;box-shadow:0 0 16px #ffffb4}}}
.loss{color:#ffc9b7}.home .bare.full{margin:0}summary{cursor:pointer;padding:12px}
@media(max-height:690px){.home{gap:4px}.stats{margin:5px auto;padding:6px 0}.stats b{font-size:14px}.orbit{width:26dvh;margin:8px auto}.orbit i{width:4px;height:4px}.celebrate{padding:0}.celebrate p{font-size:13px}.sky{min-height:125px}.star svg{height:104px}.panel{padding:8px}.panel p{margin:0}.panel .line{margin-top:5px}.ledger{padding:0 10px 7px}header button{font-size:13px}}
.stats div:last-child b{color:#d0d9e7;font-weight:500}
@media(max-height:640px){.heading small{display:none}.heading h1{margin:0}.home{gap:3px}.sky{min-height:120px}.star svg{height:94px}.celebrate h1{font-size:19px;margin:3px 0}.celebrate .full{margin-top:6px}.celebrate .orbit{width:24dvh}.celebrate small{font-size:12px}}
@media(prefers-reduced-motion:no-preference){.first50 .orbit i.lit{animation:fillSky .55s ease-out var(--delay) both}.first50 .orbit i:last-of-type{animation:fillSky .65s ease-out var(--delay) both,shine 1.6s alternate 1.5s infinite}@keyframes fillSky{0%{opacity:.18;scale:.6}50%{scale:1.5;box-shadow:0 0 15px var(--c)}100%{opacity:1;scale:1}}}
</style><main><header></header><section></section><nav></nav><small id="warn"></small></main><script>
