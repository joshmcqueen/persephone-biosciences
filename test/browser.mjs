import assert from 'node:assert/strict'
import { realpathSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const dist = realpathSync('dist')
const hosted = 'http://localhost/deck/'
const standalone = pathToFileURL(resolve('release/Persephone-Interactive.html')).href
const scenes = [
  'opening', 'founders', 'biome', 'platform', 'products', 'packet', 'artemis', 'infant',
  'survey', 'voices', 'demand', 'channels', 'forecast', 'markets', 'people', 'contact', 'appendix'
]

// Emulate a subdirectory deployment without opening a port or allowing outbound requests.
async function intercept(page, base, errors) {
  await page.route(/^https?:/, async route => {
    const url = route.request().url()
    if (base !== hosted || !url.startsWith(hosted)) {
      errors.push('Unexpected request ' + url)
      return route.abort()
    }
    try {
      const name = new URL(url).pathname.slice('/deck/'.length)
      const path = realpathSync(resolve(dist, decodeURIComponent(name) || 'index.html'))
      assert(path.startsWith(dist + sep), 'Outside dist')
      await route.fulfill({ path })
    } catch (error) {
      errors.push(url + ' ' + error.message)
      await route.abort()
    }
  })
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('requestfailed', request => {
    const reason = request.failure().errorText
    if (reason !== 'net::ERR_ABORTED') errors.push(reason + ' ' + request.url().slice(0, 140))
  })
}

async function checkImages(page) {
  const broken = await page.evaluate(async () => {
    const images = Array.from(document.images)
    await Promise.allSettled(images.map(img => img.decode()))
    return images.filter(img => !img.naturalWidth).map(img => img.src.slice(0, 120))
  })
  assert.deepEqual(broken, [], 'Broken images on ' + page.url())
}

async function checkPacket(page) {
  const toggle = page.locator('.replay')
  await toggle.waitFor()
  assert.equal(await page.locator('.packet-view canvas').count(), 0)
  for (const label of ['Show packet', 'See inside']) {
    assert.equal((await toggle.innerText()).trim(), label)
    await page.locator('.packet-view [data-world]').evaluate(async layer => {
      const image = new Image()
      image.src = getComputedStyle(layer).backgroundImage.match(/url\("(.+)"\)/)[1]
      await image.decode()
    })
    await toggle.click()
    assert.equal(await page.locator('.packet-key').isVisible(), label === 'See inside')
  }
}

async function checkDialog(page, button) {
  await button.click()
  const panel = page.locator('#panel[open]')
  await panel.waitFor()
  assert((await panel.locator('#panelBody').innerText()).trim())
  await checkImages(page)
  if (await button.getAttribute('data-detail') === 'dollar') {
    const slider = panel.locator('#gross')
    await slider.press('End')
    assert.equal(await panel.locator('[data-sum=cost]').innerText(), '20¢')
    await slider.press('ArrowLeft')
    assert.equal(await panel.locator('[data-sum=profit]').innerText(), '79¢')
    await slider.press('Home')
    assert.equal(await panel.locator('[data-sum=profit]').innerText(), '70¢')
  }
  await page.keyboard.press('Escape')
  assert.equal(await panel.count(), 0)
}

async function checkPhoneLayouts(page) {
  const sizes = [[320, 568], [390, 844], [844, 390], [568, 320]]
  for (const [width, height] of sizes) {
    await page.setViewportSize({width, height})
    for (const id of scenes) {
      await page.evaluate(scene => { location.hash = scene }, id)
      await page.locator(`body[data-scene="${id}"] #stage > *`).waitFor()
      const issues = await page.evaluate(async () => {
        await Promise.allSettled(Array.from(document.images, img => img.decode()))
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        const stage = document.querySelector('#stage')
        const problems = []
        if (stage.scrollWidth > stage.clientWidth + 1) problems.push('horizontal overflow')
        if (stage.scrollHeight - stage.clientHeight > 15 && document.querySelector('#readMore').hidden) {
          problems.push('missing scroll cue')
        }
        for (const button of document.querySelectorAll('.top button, .bottom button')) {
          const box = button.getBoundingClientRect()
          if (box.left < -1 || box.right > innerWidth + 1 || box.top < -1 || box.bottom > innerHeight + 1) {
            problems.push('clipped control ' + (button.id || button.className))
          }
        }
        return problems
      })
      assert.deepEqual(issues, [], `${id} at ${width} × ${height}`)
    }
  }
  console.log(`Checked ${scenes.length * sizes.length} mobile scene layouts.`)
}

async function checkEdition(browser, base) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block'
  })
  page.setDefaultTimeout(8000)
  const errors = []
  await intercept(page, base, errors)
  const click = selector => page.locator(selector).click()
  const scene = async id => {
    await page.locator(`body[data-scene="${id}"] #stage :is(h1,h2)`).first().waitFor()
    assert.equal(new URL(page.url()).hash, '#' + id)
  }
  await page.goto(base)
  await scene('opening')
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'false')
  assert.equal(await page.locator('html.paused').count(), 1)
  await click('#motion')
  assert.equal(await page.locator('html.paused').count(), 0)
  await click('#motion')
  await click('#sound')
  await click('.primary')
  await scene('founders')
  await page.keyboard.press('ArrowLeft')
  await scene('opening')
  await click('#chapters')
  assert.equal(await page.locator('.tocRow').count(), 9)
  await click('#panel [data-go=packet]')
  await scene('packet')
  await page.keyboard.press('Home')
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'true')
  await click('#sound')

  let dialogs = 0
  for (const id of scenes) {
    await scene(id)
    await checkImages(page)
    if (id === 'packet') await checkPacket(page)
    if (id === 'biome') {
      await click('.d-zoom')
      assert.equal(await page.locator('.micro-view [data-world]').isVisible(), true)
      await click('.d-zoom')
    }
    const picks = '#stage button:is([data-pick], [data-ic-index], [data-pg-person], [role=tab])'
    for (const button of await page.locator(picks).all()) {
      await button.click()
      const isTab = await button.getAttribute('role') === 'tab'
      assert.equal(await button.getAttribute(isTab ? 'aria-selected' : 'aria-pressed'), 'true')
      await checkImages(page)
      if (id === 'voices') {
        await checkDialog(page, page.locator('.pv-read'))
        dialogs++
      }
    }
    if (id === 'biome') assert.equal(await page.locator('.well.lit').count(), 76)
    if (id === 'infant') {
      await click('[data-isolate="5"]')
      assert.equal(await page.locator('.lens-unit:not(.lens-dim)').count(), 84)
    }
    if (id === 'demand') assert.equal(await page.locator('.tr-lit').count(), 63)
    if (id === 'forecast') assert.equal(await page.locator('#stage [data-detail=dollar]:visible').count(), 1)
    const details = page.locator('#stage button:is([data-detail], [data-pg-open]):visible')
    for (const button of await details.all()) {
      await checkDialog(page, button)
      dialogs++
    }
    await click('.next')
  }
  await scene('opening')
  await checkPhoneLayouts(page)
  await page.close()
  assert.deepEqual(errors, [])
  console.log(`${base === hosted ? 'Static' : 'Standalone'} passed ${scenes.length} scenes and ${dialogs} detail views.`)
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--disable-webgl'] })
try {
  await checkEdition(browser, hosted)
  await checkEdition(browser, standalone)
} finally {
  await browser.close()
}
