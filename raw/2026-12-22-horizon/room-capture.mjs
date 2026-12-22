import {sceneState,normalizeScene} from './web/dev-trip-scenes.mjs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.argv[2]+'/package.json')('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
for(const n of [1,9,24,50]){
const s=sceneState(normalizeScene({mode:'denseRewards'}),Date.now());s.dusts=s.dusts.slice(0,n);if(n===1)s.dailySparkles.drops=[];else s.dailySparkles.drops=s.dailySparkles.drops.filter(d=>s.dusts.some(t=>t.uid===d.uid));
const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:18952/')?r.continue():r.abort());
await p.addInitScript(s=>{localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,language:'ko',introSeen:true}));},s);
p.on('pageerror',console.error);await p.goto('http://127.0.0.1:18952/');await p.waitForTimeout(750);
if(await p.locator('#modal .close:visible').count())await p.locator('#modal .close:visible').click();
console.log(n,await p.locator('.room-dust').count(),await p.locator('.room-dust.selected .life-bubble').allTextContents());
await p.addStyleTag({content:"*{animation-play-state:paused!important;transition:none!important}"});
await p.screenshot({path:"original-"+n+".png"});
await p.addStyleTag({content:'html,body,#app,.app-shell,.dust-room{background:transparent!important}.galaxy-sky,.planet-landscape,.rg-light{visibility:hidden!important}'});
await p.screenshot({path:'home-'+n+'.png',omitBackground:true});
await p.addStyleTag({content:".life-bubble,.gold-bubble,#dailySparkleDrops{visibility:hidden!important}"});
await p.screenshot({path:"quiet-"+n+".png",omitBackground:true});
await p.addStyleTag({content:"body *{visibility:hidden!important}.room-dust .dust-art,.room-dust .dust-art *{visibility:visible!important}"});
await p.screenshot({path:"stars-"+n+".png",omitBackground:true});
if(n===9){await p.addStyleTag({content:".room-dust .dust-art,.room-dust .dust-art *{visibility:hidden!important}.rg-light{visibility:visible!important}"});await p.screenshot({path:"tier.png",omitBackground:true})}
await p.close()
}
}finally{await browser.close()}
