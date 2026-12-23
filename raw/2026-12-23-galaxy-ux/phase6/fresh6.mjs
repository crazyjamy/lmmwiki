import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({viewport:{width:320,height:568},locale:'ko',reducedMotion:'reduce'})
p.setDefaultTimeout(15000)
try{
p.on("pageerror",e=>console.log(e.message));p.on("response",r=>{if(r.status()>=400)console.log(r.status(),r.url())})
await p.goto(process.env.LIVE,{waitUntil:'domcontentloaded', timeout:30000})
console.log(await p.locator('script[src*="game-"]').first().getAttribute('src'))
for(const selector of ['#beginPlaying','#roomQuestGuide','#nari-tab-progress','.galaxy-plan>summary','.galaxy-plan .growth-step summary']){
 await p.locator(selector).first().click();await p.waitForTimeout(400);console.log(selector)
}
await p.locator('.galaxy-plan .growth-levels:visible').first().waitFor()
await p.locator('.galaxy-plan .growth-step').first().evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}))
await p.screenshot({path:'/tmp/ux6live/fresh.png'})
await p.locator('[data-galaxy-next-story]').click()
await p.locator('[data-story-back]').click()
await p.locator('.galaxy-plan[open] .growth-step details[open]').first().waitFor()
assert.equal(await p.locator('#modal .mission-return').count(),0)
console.log('PASS story back preserved growth plan')
}finally{await b.close()}
