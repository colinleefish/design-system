import { art, scale } from './art.js'
const $ = s => document.querySelector(s)
const styles = {
  mix:['瑞士 × 工业','用同一组刻度连接海报与旋钮，橙色标出操作位置。'],
  swiss:['瑞士国际主义','用粗体、网格和逐级升高的色块表现节拍。'],
  braun:['Braun 工业','暖灰外壳、扬声孔与橙色指针，模拟桌面仪器。'],
  japan:['日式极简','留白拉开文字与图形的距离，细线表现节拍的起伏。'],
  editorial:['编辑出版','酒红、奶油色与斜体衬线字，借用唱片内页的版式。'],
  digital:['数字工具','等宽数字、分段波形与高亮读数，适合暗色工作台。'],
  primer:['Primer','直接使用 Primer 的明亮主题变量，保留清晰的边界和层级。'],
  fluent:['Fluent 2','参考 Fluent 2 的色彩与浮层。此处为 CSS 视觉示意，未引入官方组件。']
}
for (const [key,[name]] of Object.entries(styles)) {
  const a=document.createElement('a')
  a.href='#'+key
  a.textContent=name
  $('nav').append(a)
}
function change(){
  const hash=location.hash.slice(1)
  const key=Object.hasOwn(styles,hash)?hash:'mix'
  $('main').className=key
  $('h1').textContent=styles[key][0]
  $('p').textContent=styles[key][1]
  $('.poster svg').innerHTML=art[key]
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+key) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
}
window.onhashchange=change
change()
$('.dial svg').innerHTML=scale
const slider=$('input')
let timer, audio, beat=0, taps=[]
const indicators=[...document.querySelectorAll('i')]
function tick(){
  indicators.forEach((dot,i)=>dot.classList.toggle('on',i===beat))
  const tone=audio.createOscillator(), volume=audio.createGain()
  tone.frequency.value=beat===0?1150:760
  volume.gain.setValueAtTime(.09,audio.currentTime)
  volume.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.06)
  tone.connect(volume).connect(audio.destination)
  tone.start()
  tone.stop(audio.currentTime+.07)
  beat=(beat+1)%4
}
function schedule(){
  clearInterval(timer)
  timer=setInterval(tick,60000/slider.valueAsNumber)
}
function set(value){
  slider.value=value
  $('output').value=slider.value
  $('.knob').style.setProperty('--angle',(slider.valueAsNumber-40)*270/168-135+'deg')
  if(timer) schedule()
}
set(96)
slider.oninput=()=>set(slider.value)
$('#minus').onclick=()=>set(slider.valueAsNumber-1)
$('#plus').onclick=()=>set(slider.valueAsNumber+1)
$('#tap').onclick=()=>{
  const now=performance.now()
  if(now-taps.at(-1)>1800) taps=[]
  taps=[...taps.slice(-4),now]
  if(taps.length>1) set(Math.round(60000*(taps.length-1)/(now-taps[0])))
}
function stop(){
  clearInterval(timer)
  timer=null
  beat=0
  indicators.forEach(dot=>dot.classList.remove('on'))
  $('#play').textContent='▶　开始'
}
$('#play').onclick=()=>{
  if(timer) return stop()
  audio??=new AudioContext()
  audio.resume()
  tick()
  schedule()
  $('#play').textContent='Ⅱ　暂停'
}
document.onvisibilitychange=()=>{if(document.hidden) stop()}
