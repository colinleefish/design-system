const themes = {
  graphite:['Colin UI','浅灰表头和细边框划分区域，主操作用石墨黑。'],
  openai:['OpenAI','弱化外框，用黑白对比和圆形控件突出操作。'],
  anthropic:['Anthropic','暖纸色、陶土色与衬线标题，数字保留等宽排列。'],
  fluent:['Fluent 2','用浅蓝选中态和轻微阴影区分工具栏与内容。'],
  carbon:['IBM Carbon','灰色表头、直角控件和连续行分隔，强化列对齐。'],
  mix:['瑞士 × 工业','收敛橙色，只用在激活标记。以字重区分信息层级。'],
  swiss:['瑞士','黑色基线和高对比标题，减少外围边框。'],
  braun:['Braun','暖灰底和压印式按键，保留仪器面板的层次。'],
  japan:['日式','浅色分隔与低饱和蓝灰，降低长列表的视觉干扰。'],
  editorial:['出版','衬线标题和双线表头，借鉴纸面统计表。'],
  digital:['数字工具','深色背景配合等宽文本，适合低照度工作台。']
}
export function initThemes(){
  const nav=document.querySelector('nav')
  for(const [key,[name]] of Object.entries(themes)){
    const link=document.createElement('a')
    link.href='#'+key
    link.textContent=name
    nav.append(link)
  }
  function change(){
    const hash=location.hash.slice(1)
    const key=Object.hasOwn(themes,hash)?hash:'graphite'
    document.querySelector('main').className=key
    document.querySelector('.note b').textContent=themes[key][0]+' · 风格模拟'
    document.querySelector('.note span').textContent=themes[key][1]
    for(const a of nav.children){
      if(a.hash==='#'+key) a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    }
  }
  window.addEventListener('hashchange',change)
  change()
}
