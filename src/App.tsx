
import React, { useState } from 'react'
import { InputField } from './components/InputField'
import { DataTable, Column } from './components/DataTable'

type User = {
  id: number;
  name: string;
  email: string;
  age: number;
}

const initial: User[] = [
  { id: 1, name: 'Aarav', email: 'aarav@example.com', age: 22 },
  { id: 2, name: 'Diya', email: 'diya@example.com', age: 25 },
  { id: 3, name: 'Kabir', email: 'kabir@example.com', age: 19 },
]

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState<User[]>(initial)

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(query.toLowerCase()) || 
    u.email.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen p-6 lg:p-10 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl lg:text-3xl font-semibold">React UI Assignment Demo</h1>
        <button
          className="px-3 py-1.5 rounded-lg border text-sm"
          onClick={() => document.documentElement.classList.toggle('dark')}
        >
          Toggle Theme
        </button>
      </header>

      <section className="max-w-xl space-y-4">
        <h2 className="text-xl font-medium">InputField</h2>
        <InputField
          label="Search users"
          placeholder="Type a name or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          helperText="Try typing 'aa' or 'kabir'"
          variant="outlined"
          size="md"
          clearable
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Outlined" placeholder="Your name" variant="outlined" />
          <InputField label="Filled" placeholder="Your email" variant="filled" />
          <InputField label="Ghost" placeholder="Ghost style" variant="ghost" />
          <InputField label="Password" placeholder="Enter password" variant="outlined" type="password" passwordToggle />
          <InputField label="Invalid" placeholder="Wrong input" variant="outlined" invalid errorMessage="This field is required" />
          <InputField label="Loading" placeholder="Saving..." variant="outlined" loading />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium">DataTable</h2>
        <DataTable<User>
          columns={columns}
          data={filtered}
          selectable
          selectionMode="multiple"
          onRowSelect={(rows) => console.log('Selected rows', rows)}
        />
      </section>
    </div>
  )
}
