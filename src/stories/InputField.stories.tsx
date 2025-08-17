
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { InputField, InputFieldProps } from '../components/InputField'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  args: {
    label: 'Your name',
    placeholder: 'Type here',
    helperText: 'This is helper text',
    variant: 'outlined',
    size: 'md',
  },
  parameters: {
    layout: 'centered',
  },
}
export default meta
type Story = StoryObj<typeof InputField>

export const Playground: Story = {}

export const States: Story = {
  render: (args: InputFieldProps) => (
    <div className="space-y-4 w-96">
      <InputField {...args} />
      <InputField {...args} loading placeholder="Loading..." />
      <InputField {...args} invalid errorMessage="This field is required" />
      <InputField {...args} disabled />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <InputField label="Outlined" placeholder="Outlined" variant="outlined" />
      <InputField label="Filled" placeholder="Filled" variant="filled" />
      <InputField label="Ghost" placeholder="Ghost" variant="ghost" />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <InputField label="Small" placeholder="Small" size="sm" />
      <InputField label="Medium" placeholder="Medium" size="md" />
      <InputField label="Large" placeholder="Large" size="lg" />
    </div>
  ),
}

export const Clearable: Story = {
  render: () => {
    const [val, setVal] = useState('Clear me')
    return <InputField label="Clearable" clearable value={val} onChange={(e) => setVal(e.target.value)} />
  }
}

export const PasswordToggle: Story = {
  render: () => <InputField label="Password" type="password" passwordToggle placeholder="••••••••" />
}
