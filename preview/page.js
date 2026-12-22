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
