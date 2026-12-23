import {chromium} from 'playwright-core'
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({viewport:{width:320,height:568},locale:'ko',reducedMotion:'reduce'})
p.setDefaultTimeout(7000)
try{
await p.goto('https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/',{waitUntil:'domcontentloaded'})
console.log(await p.locator('script[src*="game-"]').first().getAttribute('src'))
for(const selector of ['#beginPlaying','#roomQuestGuide','#nari-tab-progress','#missionProgress .galaxy-expansion summary','#missionProgress [data-open-rooms]:not([data-open-growth-archive])']){
await p.locator(selector).click();await p.waitForTimeout(400)
console.log(selector,(await p.locator('body').innerText()).replaceAll('\n',' ').slice(0,240))
}
await p.locator('#roomList .galaxy-expansion').waitFor()
console.log('map ok')
}finally{await p.screenshot({path:'/tmp/live3shots/fresh.png'});await b.close()}
