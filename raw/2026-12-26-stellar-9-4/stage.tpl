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
.copies{display:flex;gap:6px;overflow:auto}.copies button{flex:none;font-size:14px} .book .panel{max-height:52%;overflow:auto} .arrival{width:100%;display:flex;align-items:center;gap:8px;text-align:left;background:#1a2540;padding:8px}.arrival svg{width:49px}.arrival strong{margin-left:auto;background:var(--gold);color:#352713;padding:12px;border-radius:14px}.arrival small{font-size:12px}summary{padding:12px;color:var(--mint);cursor:pointer}details p{text-align:left} @media(max-height:660px){.arrival svg{width:34px}.arrival{gap:4px;padding:4px}.arrival strong{padding:10px}.home .panel p{font-size:14px}} .panel[aria-live] small:empty{min-height:19.5px}.sky{position:relative;isolation:isolate}
.sky[data-act=play]:after,.sky[data-act=nap]:after{position:absolute;top:4%;content:'✧  ·  ✦  ·  ✧';color:#ffe09d;letter-spacing:4px;pointer-events:none}
.sky[data-act=nap]:after{content:'z  ·  Z  ·  z'}
.sky[data-act=play] .star:before{content:'';position:absolute;left:10%;right:10%;height:17%;bottom:24%;border-radius:50%;background:#040716cc;box-shadow:0 0 18px #85bbffb3;z-index:-1}
.star{position:relative}
@media(prefers-reduced-motion:no-preference){
.sky[data-act=play] .star:before{animation:shadow 5s infinite var(--offset)}
.sky[data-act=play] .star:nth-child(2):before{animation-name:shadowR}
.sky[data-act=play] .star svg{animation:bounce 5s infinite var(--offset)}
.sky[data-act=play] .star:nth-child(2) svg{animation-delay:calc(var(--offset) - 2.5s)}
.sky[data-act=nap] .star svg{animation:breathe 4s infinite var(--offset)}
@keyframes bounce{0%,45%,100%{transform:none}8%,38%{transform:scale(1.04,.95)}22%{transform:translateY(-19%) rotate(12deg)}}
@keyframes shadow{0%,100%{transform:none}22%{transform:translateX(48%) scale(.77)}55%{transform:translateX(30%)}}
@keyframes shadowR{0%,100%{transform:none}22%{transform:translateX(-35%)}55%{transform:translateX(-40%) scale(.8)}}
@keyframes breathe{50%{transform:translateY(5%) scale(1.03,.95)}}
}
#sceneLine{width:100%;background:#101b30ab;padding:4px;font-size:13px;border:none;color:#d1dff4}
#sceneLine.live{background:#173039;color:var(--mint)}
#sceneLine span{font-weight:500}
#sceneLine:disabled{opacity:1;background:none;font-weight:400}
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
.home .sky{min-height:155px}
.home>.quick{background:#111e39bd;color:var(--gold);font-size:14px;padding:4px 8px}
@media(max-height:660px){.ledger{padding:0 10px 6px}.home{gap:4px}.home>.sky{min-height:130px}.home .panel{padding:7px}.home .panel p{margin:2px 0}.home .line{margin-top:4px}#sceneLine{font-size:12px}.ledger small{font-size:12px;height:37px}}
@media(prefers-reduced-motion:no-preference){
.sky[data-act=play][data-reverse=yes] .star:first-child svg{animation-delay:calc(var(--offset) - 2.5s)}
.sky[data-act=play][data-reverse=yes] .star:nth-child(2) svg{animation-delay:var(--offset)}
.sky[data-act=play][data-reverse=yes] .star:before{animation-delay:calc(var(--offset) - 2.5s)}
}
header button{font-size:14px}
#sceneLine:disabled{font-size:16px;color:#ffe8c1;letter-spacing:1px}
.book #sceneLine:disabled{font-size:13px;color:var(--dim);letter-spacing:0}
.journal .line{gap:4px}.journal .line button{padding:6px 1px;font-size:13px}
.journal article{padding:20px 0 8px}.story{text-align:left;margin:15px 0;line-height:1.75}
.explain{margin-top:16px;padding-top:14px;border-top:1px solid #ffffff26}
@media(max-height:660px){header button{padding:4px}.journal .line button{font-size:12px}.home .sky{min-height:130px}#sceneLine:disabled{font-size:14px}}
</style><main><header></header><section></section><nav></nav><small id="warn"></small></main><script>
