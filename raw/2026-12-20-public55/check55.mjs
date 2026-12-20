import {chromium} from '/Users/bhl/orca/workspaces/afanc/dustgame/node_modules/playwright-core/index.mjs';
const [url,out,label]=process.argv.slice(2);
const sizes=[[320,568,true],[375,667,true],[390,844,true],[430,932,true],[1280,800,false],[1920,1080,false]];
const browser=await chromium.launch({channel:'chrome'});
const rows=[];
for(const [w,h,touch] of sizes){
 const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1});
 const page=await ctx.newPage();
 await page.goto(url,{waitUntil:'networkidle'});
 const enter=page.getByRole('button',{name:/은하계로 가기/});
 if(await enter.count())await enter.first().click();
 await page.waitForTimeout(800);
 await page.locator('button[aria-label="작은 기록과 설정"]').click();
 await page.selectOption('#gameLanguage','en');await page.waitForTimeout(500);
 await page.locator('#modal [aria-label="Close"]').first().click();await page.waitForTimeout(400);
 await page.locator('nav button',{hasText:'Storage'}).first().click();await page.waitForTimeout(600);
 const tabs=await page.$$eval('[role=tab][data-storage-tab]',els=>els.map(b=>{const r=b.getBoundingClientRect();return `${b.textContent.trim()} ${Math.round(r.width)}x${Math.round(r.height)}`}));
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 await page.screenshot({path:`${out}/${label}-en-${w}-storage.png`});
 await page.locator('button[aria-label="Settings and saves"]').click();await page.waitForTimeout(500);
 await page.locator('[data-economy]').click();await page.waitForTimeout(700);
 const guide=await page.$eval('#modal .modal-card',c=>({ko:[...new Set(c.innerText.split('\n').filter(l=>/[가-힣]/.test(l)))].length,glued:/cyclesbefore/.test(c.innerText),collect:[...c.querySelectorAll('p')].find(p=>/How to collect/.test(p.textContent))?.textContent.slice(0,60)}));
 await page.locator('#modal p',{hasText:'How to collect'}).scrollIntoViewIfNeeded();
 await page.screenshot({path:`${out}/${label}-en-${w}-guide.png`});
 rows.push({size:`${w}x${h}`,tabs:tabs.join(' | '),overflow,guideKoLines:guide.ko,glued:guide.glued});
 await ctx.close();
}
await browser.close();
console.table(rows);
