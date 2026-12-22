import { createRoot } from 'react-dom/client'
import { useState, lazy, Suspense } from 'react'
import { Button, Input } from '../src/controls'
import { DataTable } from '../src/data-table'
const Trend=lazy(()=>import('../src/trend').then(m=>({default:m.Trend})))
import './react.css'

const data=Array.from({length:10000},(_,i)=>({
  id:'worker-'+String(i+1).padStart(5,'0'),
  region:['东京','新加坡','法兰克福','弗吉尼亚'][i%4],
  requests:1400+i*347%8000, latency:20+i*89%600
}))
const values=Array.from({length:48},(_,i)=>data.slice(i*200,i*200+200).reduce((n,r)=>n+(r.latency>540?1:0),0))
const columns=[
  {accessorKey:'id',header:'实例'},
  {accessorKey:'region',header:'区域'},
  {accessorKey:'requests',header:'请求量'},
  {accessorKey:'latency',header:'P95 (ms)'}
]
function App(){
  const [filter,setFilter]=useState('')
  const [compact,setCompact]=useState(true)
  return <main className="mx-auto max-w-5xl px-5 py-8 space-y-5">
    <a href="./" className="text-sm">← Design System</a>
    <h1 className="text-2xl font-semibold">实例性能</h1>
    <section className="ds-panel">
      <h2>高延迟实例数 · P95 超过 540 ms</h2>
      <p className="text-xs text-[var(--ds-muted)]">前 48 组样本，每组 200 条 · 模拟数据</p>
      <Suspense fallback={<div className="h-18"/>}><Trend values={values} label="各组高延迟实例数量"/></Suspense>
    </section>
    <div className="flex items-center gap-2 flex-wrap">
      <Input type="search" aria-label="筛选" placeholder="搜索实例、区域或数值" value={filter} onChange={e=>setFilter(e.target.value)}/>
      <Button variant="secondary" onClick={()=>setFilter('')}>清空</Button>
      <Button variant="primary" onClick={()=>setCompact(!compact)}>{compact?'切换宽松':'切换紧凑'}</Button>
      <span className="ml-auto">共 10,000 条模拟记录</span>
    </div>
    <DataTable key={filter} label="实例性能" columns={columns} data={data} filter={filter} rowHeight={compact?32:48}/>
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
