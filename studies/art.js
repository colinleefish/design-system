const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
const circle = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
export const scale = repeat(61,i=>`<path transform="rotate(${i*4.5-135} 100 100)" stroke-width="${i%5?1:2}" d="M100 7v${i%5?6:13}"/>`)
export const art = {
  mix: repeat(19,i=>`<g transform="rotate(${(i-9)*9} 250 276)">
    <path d="M250 276V${276-209-i*2}" stroke="currentColor" stroke-width="4"/>
    ${circle(250,67-i*2,13,'currentColor')}</g>`)+circle(250,276,25,'currentColor')+circle(250,276,7,'#fc4b16'),
  swiss:repeat(10,i=>`<rect x="${i*51}" y="${260-i*27}" width="41" height="${40+i*27}" fill="currentColor"/>`),
  braun:repeat(12,y=>repeat(20,x=>circle(13+25*x,15+25*y,9,x===13&&y===4?'#ed6c19':'#262723'))),
  japan:circle(326,90,76,'#cb4329')+repeat(19,i=>`<path d="M40 ${183+i*5}Q152 ${66+i*8} 250 ${167+i*6}T460 ${166+i*5}" stroke="currentColor" stroke-width="2" fill="none"/>`),
  editorial:repeat(16,i=>`<ellipse cx="250" cy="155" rx="211" ry="58" transform="rotate(${i*5-38} 250 155)" fill="none" stroke="currentColor" stroke-width="1.6"/>`),
  digital:repeat(41,i=>{const h=12+258*Math.pow(Math.cos(i*.36),4)*Math.sin(i*Math.PI/40)
    return `<path d="M${10+i*12} ${155-h/2}v${h}" stroke="currentColor" stroke-dasharray="5 3" stroke-width="8"/>`}),
  graphite:repeat(5,y=>repeat(9,x=>circle(30+x*55,43+y*55,21,['#303842','#3f3f46','#71717a','#a1a1aa','#e4e4e7'][Math.max(0,4-Math.abs(y-Math.round(2+2*Math.sin(x))))]))),
  fluent:repeat(12,i=>`<rect x="${34+i*34}" y="${125-95*Math.sin(i*.52)}" width="55" height="142" rx="27" fill="hsl(${200+i*4} 87% ${72-i*2}%)" stroke="#ffffff88" transform="rotate(18 ${60+i*34} 155)"/>`)
}
