import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try {
const page=await browser.newPage({viewport:{width:1120,height:880}})
page.setDefaultTimeout(3000)
await page.goto('http://localhost:4291/tempo.html')
const images=[]
await page.click('#plus')
assert.equal(await page.textContent('output'),'97')
await page.click('#minus')
for(const link of await page.locator('nav a').all()){
  await link.click()
  await page.waitForSelector('main.'+(await link.getAttribute('href')).slice(1))
  assert.equal(await page.textContent('output'),'96')
  images.push([await link.innerText(),(await page.locator('.pair').screenshot()).toString('base64')])
}
await page.click('#play')
await page.waitForSelector('i.on')
await page.click('#play')
await page.focus('input')
await page.keyboard.press('End')
assert.equal(await page.textContent('output'),'208')
await page.setViewportSize({width:360,height:800})
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
await page.setViewportSize({width:940,height:1200})
await page.setContent('<body style="font:600 13px system-ui;display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:8px">'+images.map(([label,data])=>'<div>'+label+'<img width="443" style="display:block;margin-top:6px" src="data:image/png;base64,'+data+'"></div>').join('')+'</body>')
await page.locator('body').screenshot({path:'studies/comparison.png'})
}finally{await browser.close()}
