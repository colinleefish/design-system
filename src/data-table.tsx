import { useRef, useState } from 'react'
import { flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel,
  useReactTable, type ColumnDef, type SortingState } from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

export interface DataTableProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
  label: string
  filter?: string
  rowHeight?: 32 | 40 | 48
  height?: number
}

export function DataTable<T>({ data, columns, label, filter='', rowHeight=32, height=420 }: DataTableProps<T>) {
  const viewport = useRef<HTMLDivElement>(null)
  const [sorting,setSorting] = useState<SortingState>([])
  const table = useReactTable({
    data, columns, state:{ sorting, globalFilter:filter }, onSortingChange:setSorting,
    getCoreRowModel:getCoreRowModel(), getFilteredRowModel:getFilteredRowModel(),
    getSortedRowModel:getSortedRowModel()
  })
  const rows = table.getRowModel().rows
  const virtual = useVirtualizer({
    count:rows.length, getScrollElement:()=>viewport.current,
    estimateSize:()=>rowHeight, overscan:6
  })
  const items = virtual.getVirtualItems()
  const spacer = (size:number) => size>0 && <tr aria-hidden="true"><td colSpan={columns.length} style={{height:size,padding:0}} /></tr>
  return <div ref={viewport} className="ds-grid" tabIndex={0} style={{maxHeight:height}}>
    <table aria-label={label} aria-rowcount={rows.length+1}>
      <thead>{table.getHeaderGroups().map(group=><tr key={group.id}>
        {group.headers.map(header=>{
          const column=header.column
          const order=column.getIsSorted()
          const Icon=order==='asc'?ArrowUp:order==='desc'?ArrowDown:ArrowUpDown
          const content=flexRender(column.columnDef.header,header.getContext())
          return <th key={header.id} colSpan={header.colSpan} aria-sort={order==='asc'?'ascending':order==='desc'?'descending':'none'}>
            {!header.isPlaceholder && (column.getCanSort()
              ? <button type="button" onClick={column.getToggleSortingHandler()}>{content}<Icon size={13}/></button>
              : content)}
          </th>
        })}
      </tr>)}</thead>
      <tbody>
        {spacer(items[0]?.start??0)}
        {items.map(item=>{
          const row=rows[item.index]
          return <tr key={row.id} aria-rowindex={item.index+2} style={{height:rowHeight}}>
            {row.getVisibleCells().map(cell=><td key={cell.id}>{flexRender(cell.column.columnDef.cell,cell.getContext())}</td>)}
          </tr>
        })}
        {spacer(items.length ? virtual.getTotalSize()-items[items.length-1].end : 0)}
        {!rows.length && <tr><td colSpan={columns.length}>没有匹配的记录</td></tr>}
      </tbody>
    </table>
  </div>
}
