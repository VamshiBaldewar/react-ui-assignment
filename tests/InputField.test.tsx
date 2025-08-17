
import { render, screen, fireEvent } from '@testing-library/react'
import { InputField } from '../src/components/InputField'

describe('InputField', () => {
  it('renders with label and helper text', () => {
    render(<InputField label="Name" helperText="Help" placeholder="Type" />)
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByText('Help')).toBeInTheDocument()
  })

  it('shows error when invalid', () => {
    render(<InputField label="Email" invalid errorMessage="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  it('clears value when clear button clicked', () => {
    const onChange = vi.fn()
    render(<InputField label="Test" clearable value="abc" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: /clear input/i }))
    expect(onChange).toHaveBeenCalled()
  })
})
