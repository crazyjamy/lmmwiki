import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({viewport:{width:320,height:568},locale:'ko',reducedMotion:'reduce'})
p.setDefaultTimeout(7000)
try{
await p.goto('https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/',{waitUntil:'domcontentloaded'})
console.log(await p.locator('script[src*="game-"]').first().getAttribute('src'))
for(const selector of ['#beginPlaying','#roomQuestGuide','#nari-tab-progress','[data-galaxy-next-story]','[data-reader-list]']){
 await p.locator(selector).click();await p.waitForTimeout(400); console.log(selector)
}
await p.locator('#missionProgress .galaxy-archive [data-room-story="1"]:focus').waitFor()
await p.screenshot({path:'/tmp/ux4live/fresh.png'})
await p.reload({waitUntil:'domcontentloaded'})
await p.locator('#roomQuestGuide').click()
await p.locator('#nari-tab-progress').click()
await p.locator('.galaxy-story-heading').waitFor()
assert.equal(await p.locator('[data-galaxy-next-story]').count(),0)
console.log('PASS',await p.locator('.galaxy-story-heading').innerText())
}finally{await b.close()}
