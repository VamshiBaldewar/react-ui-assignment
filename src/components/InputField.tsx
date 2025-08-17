
import React, { useId, useState } from 'react'
import { clsx } from 'clsx'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value'> {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: InputVariant
  size?: InputSize
  /** Optional states & extras */
  loading?: boolean
  clearable?: boolean
  /** If type is 'password', this enables show/hide toggle */
  passwordToggle?: boolean
}

const variantClasses: Record<InputVariant, string> = {
  filled: 'bg-gray-100 dark:bg-gray-800 border-transparent focus:ring-2 focus:ring-primary-500',
  outlined: 'bg-transparent border border-gray-300 dark:border-gray-700 focus:border-primary-500',
  ghost: 'bg-transparent border-b border-gray-300 dark:border-gray-700 rounded-none focus:border-primary-500'
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'text-sm px-2.5 py-2 rounded-md',
  md: 'text-base px-3.5 py-2.5 rounded-lg',
  lg: 'text-lg px-4.5 py-3 rounded-xl'
}

export const InputField: React.FC<InputFieldProps> = (props) => {
  const {
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled,
    invalid,
    variant = 'outlined',
    size = 'md',
    loading = false,
    clearable = false,
    passwordToggle = false,
    type = 'text',
    id,
    className,
    ...rest
  } = props

  const autoId = useId()
  const inputId = id ?? autoId
  const helpId = helperText ? `${inputId}-help` : undefined
  const errorId = invalid && errorMessage ? `${inputId}-error` : undefined
  const describedBy = [errorId, helpId].filter(Boolean).join(' ') || undefined

  const [internal, setInternal] = useState('')
  const isControlled = value !== undefined
  const val = isControlled ? value! : internal

  const [showPassword, setShowPassword] = useState(false)
  const actualType = type === 'password' && passwordToggle ? (showPassword ? 'text' : 'password') : type

  const base = 'block w-full outline-none transition-colors duration-150'
  const disabledCls = disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-text'
  const invalidCls = invalid ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''
  const loadingPad = loading ? 'pr-10' : ''
  const clearPad = clearable ? 'pr-10' : ''

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (disabled) return
    if (!isControlled) setInternal(e.target.value)
    onChange?.(e)
  }

  function handleClear() {
    if (disabled) return
    if (!isControlled) setInternal('')
    onChange?.({ target: { value: '' } } as unknown as React.ChangeEvent<HTMLInputElement>)
  }

  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          disabled={disabled}
          placeholder={placeholder}
          className={clsx(
            base,
            variantClasses[variant],
            sizeClasses[size],
            disabledCls,
            invalidCls,
            loadingPad || clearPad
          )}
          type={actualType}
          value={val}
          onChange={handleChange}
          {...rest}
        />
        {loading && (
          <span
            aria-hidden
            className="absolute inset-y-0 right-2 flex items-center text-gray-500 dark:text-gray-400"
          >
            <span className="spinner" />
          </span>
        )}
        {!loading && clearable && val && (
          <button
            type="button"
            aria-label="Clear input"
            onClick={handleClear}
            className="absolute inset-y-0 right-2 flex items-center px-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 0 1 1.414 0L10 8.586l4.293-4.293a1 1 0 1 1 1.414 1.414L11.414 10l4.293 4.293a1 1 0 0 1-1.414 1.414L10 11.414l-4.293 4.293A1 1 0 0 1 4.293 14.293L8.586 10 4.293 5.707a1 1 0 0 1 0-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        )}
        {type === 'password' && passwordToggle && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(s => !s)}
            className="absolute inset-y-0 right-2 flex items-center px-2 mr-7 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 5c-7.633 0-10 7-10 7s2.367 7 10 7 10-7 10-7-2.367-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M3.707 2.293 2.293 3.707 6.09 7.504A11.628 11.628 0 0 0 2 12s2.367 7 10 7c2.27 0 4.16-.58 5.742-1.49l3.551 3.551 1.414-1.414-19-19zM12 7a5 5 0 0 1 5 5c0 .648-.127 1.266-.357 1.832l-6.475-6.475C10.734 7.127 11.352 7 12 7z"/>
              </svg>
            )}
          </button>
        )}
      </div>
      {invalid && errorMessage ? (
        <p id={errorId} className="mt-1 text-sm text-red-600">{errorMessage}</p>
      ) : helperText ? (
        <p id={helpId} className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      ) : null}
    </div>
  )
}

export default InputField
