
import { render, screen, fireEvent, within } from '@testing-library/react'
import { DataTable, Column } from '../src/components/DataTable'

type Row = { id: number; name: string; value: number }
const data: Row[] = [
  { id: 1, name: 'B', value: 2 },
  { id: 2, name: 'A', value: 3 },
  { id: 3, name: 'C', value: 1 },
]
const columns: Column<Row>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'value', title: 'Value', dataIndex: 'value', sortable: true },
]

describe('DataTable', () => {
  it('sorts by clicking header', () => {
    render(<DataTable data={data} columns={columns} />)
    const nameHeader = screen.getByText('Name')
    fireEvent.click(nameHeader) // asc: A, B, C
    const rows = screen.getAllByRole('row')
    const firstDataRow = rows[1]
    expect(within(firstDataRow).getByText('A')).toBeInTheDocument()
    fireEvent.click(nameHeader) // desc: C, B, A
    const firstDataRow2 = screen.getAllByRole('row')[1]
    expect(within(firstDataRow2).getByText('C')).toBeInTheDocument()
  })

  it('supports selection', () => {
    const handle = vi.fn()
    render(<DataTable data={data} columns={columns} selectable onRowSelect={handle} />)
    const firstCheckbox = screen.getAllByRole('checkbox')[0]
    fireEvent.click(firstCheckbox)
    expect(handle).toHaveBeenCalled()
  })
})
