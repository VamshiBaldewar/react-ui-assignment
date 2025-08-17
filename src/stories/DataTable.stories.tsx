
import type { Meta, StoryObj } from '@storybook/react'
import { DataTable, Column } from '../components/DataTable'

type User = { id: number; name: string; email: string; age: number }
const data: User[] = [
  { id: 1, name: 'Aarav', email: 'aarav@example.com', age: 22 },
  { id: 2, name: 'Diya', email: 'diya@example.com', age: 25 },
  { id: 3, name: 'Kabir', email: 'kabir@example.com', age: 19 },
  { id: 4, name: 'Meera', email: 'meera@example.com', age: 28 },
]

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
  args: {
    data,
    columns,
    selectable: true,
  },
  parameters: {
    layout: 'padded',
  },
}
export default meta
type Story = StoryObj<typeof DataTable<User>>

export const Default: Story = {}

export const Loading: Story = {
  args: {
    loading: true,
  }
}

export const Empty: Story = {
  args: {
    data: [],
  }
}

export const SingleSelect: Story = {
  args: {
    selectionMode: 'single',
  }
}

export const MultipleSelect: Story = {
  args: {
    selectionMode: 'multiple',
  }
}

export const CustomRender: Story = {
  args: {
    columns: [
      ...columns.slice(0,2),
      {
        key: 'age',
        title: 'Age',
        dataIndex: 'age',
        sortable: true,
        render: (value) => <span className={value > 24 ? 'font-semibold' : ''}>{value}</span>
      }
    ]
  }
}
