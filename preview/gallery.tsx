import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import {Plus, Layers, Moon, Sun, ChevronDown, RotateCcw} from 'lucide-react'
import {Button,Input} from '../src/controls'
import {DataTable} from '../src/data-table'
import {Switch} from './ui/switch'
import {Checkbox} from './ui/checkbox'
import {Badge} from './ui/badge'
import {Dialog,DialogContent,DialogDescription,DialogTitle,DialogTrigger,DialogClose} from './ui/dialog'
import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger} from './ui/dropdown-menu'
import './gallery.css'

const regions=['东京','新加坡','法兰克福','弗吉尼亚']
const initial=['gateway','indexer','storage','analytics','billing','scheduler','search','events'].map((name,i)=>({
  name,region:regions[i%4],requests:18420-i*1327,latency:[48,123,315,67,91,512,84,29][i]
}))
const columns=[
  {accessorKey:'name',header:'服务名称'},
  {accessorKey:'region',header:'区域'},
  {accessorKey:'requests',header:'请求量',cell:({getValue}:{getValue:()=>unknown})=>Number(getValue()).toLocaleString('en-US')},
  {accessorKey:'latency',header:'P95 (ms)'},
]
function Gallery(){
  const [rows,setRows]=useState(initial)
  const [filter,setFilter]=useState('')
  const [region,setRegion]=useState('')
  const [slow,setSlow]=useState(false)
  const [compact,setCompact]=useState(true)
  const [dark,setDark]=useState(matchMedia('(prefers-color-scheme: dark)').matches)
  const [open,setOpen]=useState(false)
  const [name,setName]=useState('')
  document.documentElement.dataset.colorMode=dark?'dark':'light'
  const visible=rows.filter(r=>(!region||r.region===region)&&(!slow||r.latency>250)&&r.name.toLowerCase().includes(filter.toLowerCase()))
  function reset(){setRegion('');setSlow(false);setFilter('');setCompact(true)}
  return <main>
    <header className="line"><Layers/><a href="./"><b>Design System</b></a><span className="text-muted-foreground">/　组件展厅</span>
      <Button className="ml-auto" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}{dark?'浅色':'深色'}</Button>
    </header>
    <h1>组件展厅</h1>
    <p>React 19 · Colin UI Graphite　/　使用下方控件调整服务列表，刷新后恢复示例数据。</p>
    <div className="examples">
      <section className="ds-panel">
        <div className="line"><h2>操作与反馈</h2><span className="meta">shadcn Button · Dialog / Badge</span></div>
        <div className="line">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button variant="primary"><Plus/>添加服务</Button></DialogTrigger>
            <DialogContent>
              <DialogTitle className="font-semibold">添加服务</DialogTitle>
              <DialogDescription>添加一条模拟记录，仅在当前页面生效。</DialogDescription>
              <form className="space-y-4" onSubmit={event=>{
                event.preventDefault()
                if(!name.trim())return
                setRows([{name:name.trim(),region:region||regions[0],requests:0,latency:0},...rows])
                setName('');reset();setOpen(false)
              }}>
                <Input autoFocus className="w-full" aria-label="服务名称" placeholder="服务名称" maxLength={32} value={name} onChange={e=>setName(e.target.value)}/>
                <div className="line justify-end"><DialogClose asChild><Button variant="secondary">取消</Button></DialogClose><Button type="submit" variant="primary" disabled={!name.trim()}>确认添加</Button></div>
              </form>
            </DialogContent>
          </Dialog>
          <Button variant="secondary" onClick={reset}><RotateCcw/>重置筛选</Button><Button variant="secondary" disabled>批量操作</Button>
        </div>
        <div className="line"><Badge>全部 {rows.length}</Badge><Badge variant="secondary">正常 {rows.filter(r=>r.latency<=250).length}</Badge><Badge variant="outline" style={{color:'var(--ds-muted)'}}>高延迟 {rows.filter(r=>r.latency>250).length}</Badge></div>
      </section>
      <section className="ds-panel">
        <div className="line"><h2>筛选与显示</h2><span className="meta">shadcn Input · Menu / Switch / Checkbox</span></div>
        <div className="line">
          <Input type="search" className="flex-1" aria-label="搜索服务" placeholder="搜索服务名称" value={filter} onChange={e=>setFilter(e.target.value)}/>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="secondary">{region||'全部区域'}<ChevronDown/></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end">{['',...regions].map(r=><DropdownMenuItem key={r} onSelect={()=>setRegion(r)}>{r||'全部区域'}</DropdownMenuItem>)}</DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="line justify-between"><label className="inline-flex items-center gap-2"><Checkbox checked={slow} onCheckedChange={v=>setSlow(v===true)}/>仅高延迟 (&gt;250 ms)</label>
        <label className="inline-flex items-center gap-2"><Switch checked={compact} onCheckedChange={setCompact}/>紧凑行高</label></div>
      </section>
    </div>
    <section className="ds-panel">
      <div className="line"><h2>服务列表</h2><span aria-live="polite">{visible.length} / {rows.length}</span><a className="meta hover:underline" href="./react.html">TanStack Table · 查看万行示例 ↗</a></div>
      <DataTable data={visible} columns={columns} label="服务列表" rowHeight={compact?32:48}/>
    </section>
  </main>
}
createRoot(document.getElementById('root')!).render(<Gallery/>)
