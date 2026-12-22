import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
export async function checkTable(page,url){
  await page.setViewportSize({width:1080,height:820})
  await page.goto(url+'demo.html')
  assert.equal(await page.locator('nav a').count(),11)
  const images=[]
  for(const link of await page.locator('nav a').all()){
    const id=(await link.getAttribute('href')).slice(1)
    await link.click()
    await page.waitForSelector('main.'+id)
    assert.equal(await page.locator('tbody tr').count(),12)
    assert.equal(await page.locator('tbody tr').first().evaluate(r=>r.offsetHeight),32)
    if(process.env.TABLE_PREVIEW && images.length<6){
      const bounds=await page.locator('main').boundingBox()
      images.push([await link.innerText(),(await page.screenshot({clip:{...bounds,height:340}})).toString('base64')])
    }
  }
  await page.click('#next')
  await page.click('th:nth-child(5) button')
  assert.equal(await page.textContent('#page'),'1 / 4')
  const values=await page.locator('tbody td:nth-child(5)').allTextContents()
  const numbers=values.map(v=>Number(v.replaceAll(',','')))
  assert.deepEqual(numbers,[...numbers].sort((a,b)=>b-a))
  await page.selectOption('#density','48')
  await page.click('.group button:last-child')
  await page.click('a[href="#openai"]')
  assert.equal(await page.locator('tbody tr').first().evaluate(r=>r.offsetHeight),48)
  assert.equal(await page.textContent('tbody td:nth-child(3) span'),'故障')
  await page.locator('tbody button').first().click()
  await page.waitForSelector('dialog[open]')
  await page.keyboard.press('Escape')
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#csv')])
  assert((await readFile(await file.path(),'utf8')).includes('故障'))
  await page.fill('input','missing')
  await page.click('#clear')
  await page.selectOption('#region','东京')
  await page.fill('input','auth')
  assert.equal(await page.locator('tbody tr').count(),1)
  await page.setViewportSize({width:360,height:760})
  for(const link of await page.locator('nav a').all()){
    await link.click()
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  if(images.length){
    await page.setViewportSize({width:1536,height:880})
    await page.setContent('<body style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:8px;font:600 18px system-ui">'+images.map(([label,data])=>'<div>'+label+'<img width="743" style="display:block;margin-top:8px" src="data:image/png;base64,'+data+'"></div>').join('')+'</body>')
    await page.locator('body').screenshot({path:process.env.TABLE_PREVIEW})
  }
  console.log('Table tests passed.')
}
