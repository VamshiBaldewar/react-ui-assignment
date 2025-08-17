
import React, { useMemo, useState } from 'react'
import { clsx } from 'clsx'

export interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
  /** Optional custom render */
  render?: (value: any, record: T) => React.ReactNode
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
  /** extension: choose single or multiple selection mode */
  selectionMode?: 'single' | 'multiple'
  /** extension: row key extractor */
  rowKey?: (row: T, index: number) => string | number
  className?: string
  emptyMessage?: string
}

type SortState<T> = {
  columnKey: string | null
  order: 'asc' | 'desc' | null
  dataIndex?: keyof T
}

export function DataTable<T extends Record<string, any>>(props: DataTableProps<T>) {
  const {
    data,
    columns,
    loading = false,
    selectable = false,
    onRowSelect,
    selectionMode = 'multiple',
    rowKey,
    className,
    emptyMessage = 'No data to display'
  } = props

  const [sort, setSort] = useState<SortState<T>>({ columnKey: null, order: null })

  const sorted = useMemo(() => {
    if (!sort.columnKey || !sort.order) return data
    const col = columns.find(c => c.key === sort.columnKey)
    if (!col) return data
    const dir = sort.order === 'asc' ? 1 : -1
    return [...data].sort((a, b) => {
      const va = a[col.dataIndex]
      const vb = b[col.dataIndex]
      if (va == null && vb == null) return 0
      if (va == null) return -1 * dir
      if (vb == null) return 1 * dir
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
      return String(va).localeCompare(String(vb)) * dir
    })
  }, [data, sort, columns])

  const [selected, setSelected] = useState<Set<number>>(new Set())

  function toggleSort(col: Column<T>) {
    if (!col.sortable) return
    setSort(prev => {
      if (prev.columnKey !== col.key) return { columnKey: col.key, order: 'asc', dataIndex: col.dataIndex }
      if (prev.order === 'asc') return { ...prev, order: 'desc' }
      return { columnKey: null, order: null }
    })
  }

  function rowIdentifier(row: T, idx: number) {
    const key = rowKey?.(row, idx)
    if (key !== undefined) return key
    // fallback try id field, else index
    return (row as any).id ?? idx
  }

  function isChecked(idx: number) {
    return selected.has(idx)
  }

  function onSelectChange(idx: number) {
    setSelected(prev => {
      const next = new Set(prev)
      if (selectionMode === 'single') {
        next.clear()
        next.add(idx)
      } else {
        if (next.has(idx)) next.delete(idx)
        else next.add(idx)
      }
      onRowSelect?.(Array.from(next).map(i => sorted[i]))
      return next
    })
  }

  const hasData = sorted.length > 0

  return (
    <div className={clsx('relative rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto', className)} aria-busy={loading || undefined}>
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50 dark:bg-gray-900/50">
          <tr>
            {selectable && (
              <th scope="col" className="px-3 py-2 w-10">
                <span className="sr-only">Select</span>
              </th>
            )}
            {columns.map(col => {
              const isActive = sort.columnKey === col.key && sort.order
              const ariaSort = isActive ? (sort.order === 'asc' ? 'ascending' : 'descending') : 'none'
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={ariaSort as React.AriaAttributes['aria-sort']}
                  className={clsx('px-4 py-2 font-medium text-gray-600 dark:text-gray-300', col.sortable && 'cursor-pointer select-none')}
                  onClick={() => toggleSort(col)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.title}
                    {col.sortable && (
                      <span aria-hidden className="text-xs opacity-70">
                        {isActive ? (sort.order === 'asc' ? '▲' : '▼') : '↕'}
                      </span>
                    )}
                  </span>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {!loading && !hasData && (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                {emptyMessage}
              </td>
            </tr>
          )}
          {loading && (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-6">
                <div className="flex items-center justify-center gap-2">
                  <span className="spinner" />
                  <span>Loading...</span>
                </div>
              </td>
            </tr>
          )}
          {!loading && hasData && sorted.map((row, idx) => (
            <tr key={String(rowIdentifier(row, idx))} className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50/60 dark:hover:bg-white/5">
              {selectable && (
                <td className="px-3 py-2">
                  { (props.selectionMode === 'single') ? (
                    <input
                      type="radio"
                      name="row-select"
                      aria-label={`Select row ${idx+1}`}
                      checked={isChecked(idx)}
                      onChange={() => onSelectChange(idx)}
                    />
                  ) : (
                    <input
                      type="checkbox"
                      aria-label={`Select row ${idx+1}`}
                      checked={isChecked(idx)}
                      onChange={() => onSelectChange(idx)}
                    />
                  )}
                </td>
              )}
              {columns.map(col => (
                <td key={col.key} className="px-4 py-2">
                  {col.render ? col.render(row[col.dataIndex], row) : String(row[col.dataIndex] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
