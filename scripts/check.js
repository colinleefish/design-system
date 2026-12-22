import { checkReact } from "./react.js"
import { checkTable } from "./table.js"
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 4401 } })
let browser
try {
  browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ colorScheme: 'light' })
  page.setDefaultTimeout(5000)
  await page.goto(server.resolvedUrls.local[0])
  const bg = () => page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor)
  const light = await bg()
  assert.equal(await page.locator("[data-primary]").evaluate(el => el.offsetHeight), 32)
  assert.notEqual(light, 'rgba(0, 0, 0, 0)')
  await page.emulateMedia({ colorScheme: 'dark' })
  assert.notEqual(await bg(), light)
  await page.selectOption('#mode', 'light')
  assert.equal(await bg(), light)
  if (process.env.SCREENSHOT) await page.screenshot({path: process.env.SCREENSHOT, fullPage:true})
  await page.setViewportSize({ width: 360, height: 780 })
  assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
  await page.fill('#title', '中文与英文 A&B')
  await page.click('[data-primary]')
  assert.match(await page.getAttribute('#cover', 'alt'), /A&B/)
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('#export')])
  const png = await readFile(await file.path())
  assert.equal(png.readUInt32BE(16), 1600)
  assert.equal(png.readUInt32BE(20), 900)
  assert(png.length > 30000)
  await page.click('[type=reset]')
  assert.equal(await page.inputValue('#title'), 'Form and|rhythm.')
  console.log('Theme, viewport, title, export and reset passed.')
  await checkReact(page, server.resolvedUrls.local[0])
  await checkTable(page, server.resolvedUrls.local[0])
} finally {
  await browser?.close()
  await server.close()
}
