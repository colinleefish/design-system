import template from '../templates/cover.svg?raw'

const get = selector => document.querySelector(selector)
get('#mode').onchange = event => {
  document.documentElement.dataset.colorMode = event.target.value
}
for (const [token, label] of Object.entries({
  surface: '背景', subtle: '次背景', line: '边框', muted: '辅助', text: '正文', action: '操作'
})) {
  const swatch = document.createElement('span')
  swatch.style.setProperty('--swatch', 'var(--ds-' + token + ')')
  swatch.textContent = label
  get('#colors').append(swatch)
}

const cover = get('#cover')
function render(title) {
  const svg = new DOMParser().parseFromString(template, 'image/svg+xml')
  const [first, ...rest] = title.split('|')
  const lines = [first.trim(), rest.join('|').trim()]
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.font = '650 124px system-ui'
  const width = Math.max(...lines.map(line => ctx.measureText(line).width))
  const size = Math.min(124, 124 * 650 / Math.max(width, 1))
  for (const [i, id] of ['headline', 'second'].entries()) {
    const text = svg.getElementById(id)
    text.textContent = lines[i]
    text.setAttribute('font-size', size)
    text.setAttribute('y', 450 + size * (lines[1] ? i * 1.08 - .21 : .32))
  }
  svg.querySelector('title').textContent = lines.join(' ')
  cover.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))
  cover.alt = lines.join(' ')
}
const input = get('#title')
render(input.value)
get('#editor').onsubmit = event => {
  event.preventDefault()
  render(input.value.trim() || input.defaultValue)
  get('output').textContent = '已更新'
}
get('#editor').onreset = () => {
  render(input.defaultValue)
  get('output').textContent = ''
}
get('#export').onclick = async () => {
  await cover.decode()
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 900
  canvas.getContext('2d').drawImage(cover, 0, 0)
  const link = document.createElement('a')
  link.download = 'cover.png'
  link.href = canvas.toDataURL()
  link.click()
}
