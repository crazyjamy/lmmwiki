import {chromium} from '/Users/bhl/orca/workspaces/afanc/dustgame/node_modules/playwright-core/index.mjs';
import * as dev from '/Users/bhl/orca/workspaces/afanc/dustgame/web/dev-trip-scenes.mjs';
const [base,out]=process.argv.slice(2);
const browser=await chromium.launch({channel:'chrome'});
const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
const page=await ctx.newPage();
await page.goto(base+'/',{waitUntil:'networkidle'});
{const e=page.getByRole('button',{name:/은하계로 가기/});if(await e.count())await e.first().click();}
await page.waitForTimeout(500);
await page.goto(base+'/?dev=1',{waitUntil:'networkidle'});await page.waitForTimeout(800);
await page.locator('#modal [aria-label="닫기"]').first().click();await page.waitForTimeout(300);
await page.locator('#settings').click();await page.selectOption('#gameLanguage','en');await page.waitForTimeout(300);
await page.locator('#modal [aria-label="Close"]').first().click();await page.waitForTimeout(300);
const rows=[];
for(const mode of Object.keys(dev.sceneNames)){
 try{
  if(await page.$('#modal .modal-card'))await page.$eval('#modal [aria-label="Close"]',b=>b.click()).catch(()=>{});
  await page.waitForTimeout(200);
  await page.$eval('[data-dev-scenes]',b=>b.click());await page.waitForTimeout(400);
  await page.selectOption('#devSceneType',mode);await page.waitForTimeout(200);
  await page.$eval('#devSceneForm',f=>f.requestSubmit());await page.waitForTimeout(1300);
  const label=await page.$eval('.dev-context',e=>e.textContent.trim());
  rows.push({mode,label,ko:/[가-힣]/.test(label)});
  if(['growthPair','story','detail','farewell'].includes(mode))await page.screenshot({path:`${out}/pre-dev-en-390-${mode}.png`});
 }catch(e){rows.push({mode,label:'ERR '+e.message.split('\n')[0].slice(0,60),ko:null});}
}
await browser.close();
console.table(rows);console.log('mixed',rows.filter(r=>r.ko).length,'of',rows.length);
