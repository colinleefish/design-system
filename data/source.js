export const regions = ['新加坡','法兰克福','东京','弗吉尼亚']
export const states = ['全部','正常','告警','故障']
export const columns = ['服务名称','区域','状态','请求量','P95 (ms)','错误率','延迟趋势']
export const names = ['api-gateway','auth-service','billing-worker','cache-proxy','event-stream','file-storage','image-resize','job-scheduler','metrics-api','notification','payment-core','search-index']
export const rows = Array.from({length:48},(_,i)=>{
  const status = [1,1,2,1,1,3,1,2,1,1,1,1,2,1,1,1,1][i%17]
  const latency = [0,28,320,1200][status]+i*67%245
  const error = [0,.01,.8,6][status]+(i*17%31)*[0,.01,.08,.4][status]
  const points = Array.from({length:24},(_,t)=>Math.round(latency*(.67+.12*Math.sin(t*1.8+i)+.08*Math.cos(t*4+i)+(status>1&&t>15?.35:0))))
  return [names[i%12],regions[(i+Math.floor(i/12))%4],status,15240+(i*279173+1840100)%3981213,latency,error,points]
})
export function display(row,k){
  if(k===2) return states[row[k]]
  if(k===5) return row[k].toFixed(2)+'%'
  if(k===3||k===4) return row[k].toLocaleString('en-US')
  return row[k]
}
export function chart(row,big=false){
  const max=Math.max(...row[6])*1.1
  const points=row[6].map((v,i)=>[i*5,30-v/max*30].join(',')).join(' ')
  return `<svg class="s${row[2]}" aria-hidden="true" viewBox="0 0 115 32"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="${big?.65:1.8}" stroke-linejoin="round"/></svg>`
}
