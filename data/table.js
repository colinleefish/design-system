import {rows,regions,states,columns,display,chart} from './source.js'
import {initThemes} from './themes.js'
initThemes()
const $ = selector=>document.querySelector(selector)
const limit=12
let state=0, sort=-1, direction=1, page=0, filtered=[]
for(const name of regions) $('#region').add(new Option(name,name))
states.forEach((label,i)=>{
  const button=document.createElement('button')
  button.onclick=()=>{state=i;refresh()}
  $('.group').append(button)
})
columns.forEach((name,k)=>{
  const th=document.createElement('th')
  th.scope='col'
  if(k===6) {th.textContent=name; th.title='按行缩放，跨行比较请看 P95 列'}
  else {
    const button=document.createElement('button')
    button.onclick=()=>{
      direction=sort===k?-direction:k>=2?-1:1
      sort=k
      refresh()
    }
    th.append(button)
  }
  $('thead tr').append(th)
})
function refresh(){
  page=0
  render()
}
function render(){
  const q=$('input').value.trim().toLowerCase()
  const area=$('#region').value
  const matches=rows.filter(r=>r[0].includes(q)&&(!area||r[1]===area))
  Array.from($('.group').children).forEach((button,i)=>{
    button.setAttribute('aria-pressed',state===i)
    button.textContent=states[i]+' '+matches.filter(r=>!i||r[2]===i).length
  })
  filtered=matches.filter(r=>!state||r[2]===state)
  if(sort>=0) filtered.sort((a,b)=>direction*(sort<2?a[sort].localeCompare(b[sort],'zh-CN'):a[sort]-b[sort]))
  document.querySelectorAll('th button').forEach((button,k)=>{
    button.parentElement.setAttribute('aria-sort',sort===k?(direction===1?'ascending':'descending'):'none')
    button.textContent=columns[k]+(sort===k?(direction===1?' ↑':' ↓'):' ↕')
  })
  const start=page*limit
  const visible=filtered.slice(start,start+limit)
  $('tbody').innerHTML=visible.map((row,i)=>`<tr>
    <td><button data-index="${i}">${row[0]}</button></td><td>${row[1]}</td>
    <td><span class="s${row[2]}">${states[row[2]]}</span></td>
    <td>${display(row,3)}</td><td>${display(row,4)}</td><td class="${row[2]>1?'s'+row[2]:''}">${display(row,5)}</td>
    <td>${chart(row)}</td></tr>`).join('')||'<tr><td colspan="7">没有匹配的服务。<button id="clear">清除筛选</button></td></tr>'
  $('footer span').textContent=filtered.length?`${start+1}–${start+visible.length} / ${filtered.length} 条记录`:'0 条记录'
  $('#page').textContent=(page+1)+' / '+Math.max(1,Math.ceil(filtered.length/limit))
  $('#prev').disabled=!page
  $('#next').disabled=start+limit>=filtered.length
  $('#csv').disabled=!filtered.length
  $('.frame').scrollTop=0
}
$('tbody').onclick=event=>{
  if(event.target.id==='clear'){
    $('input').value=$('#region').value=''
    state=0
    refresh()
    $('input').focus()
  } else if(event.target.dataset.index!=null){
    const row=filtered[page*limit+Number(event.target.dataset.index)]
    $('#name').textContent=row[0]
    $('dialog p').textContent=row[1]+' · '+states[row[2]]+' · 每小时 P95 延迟'
    $('#chart').innerHTML=chart(row,true)
    $('#stats').textContent='24 小时延迟范围 '+Math.min(...row[6])+'–'+Math.max(...row[6])+' ms　错误率 '+display(row,5)
    $('dialog').showModal()
  }
}
$('#prev').onclick=()=>{page--;render()}
$('#next').onclick=()=>{page++;render()}
$('input').oninput=$('#region').onchange=refresh
$('#density').onchange=()=> $('main').style.setProperty('--row',$('#density').value+'px')
$('#csv').onclick=()=>{
  const lines=[columns.slice(0,6),...filtered.map(r=>[r[0],r[1],states[r[2]],r[3],r[4],display(r,5)])]
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\ufeff'+lines.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  link.download='services.csv'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
render()
