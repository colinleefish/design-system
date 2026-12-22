import { useEffect, useRef } from 'react'
import { init, use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
use([LineChart, GridComponent, SVGRenderer])

export function Trend({values,label}:{values:number[],label:string}) {
  const ref=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const node=ref.current!
    const chart=init(node,undefined,{renderer:'svg'})
    chart.setOption({
      animation:false, grid:{left:2,right:2,top:4,bottom:4},
      xAxis:{type:'category',show:false,boundaryGap:false},
      yAxis:{type:'value',show:false},
      series:[{type:'line',data:values,symbol:'none',color:getComputedStyle(node).color}]
    })
    const resize=new ResizeObserver(()=>chart.resize())
    resize.observe(node)
    return ()=>{resize.disconnect();chart.dispose()}
  },[values])
  return <div role="img" aria-label={label} ref={ref} style={{height:72,color:'var(--ds-accent)'}} />
}
