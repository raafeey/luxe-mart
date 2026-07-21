import { forwardRef, useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/cn'

const Input = forwardRef(function Input(
  {
    label,
    error,
    type = 'text',
    icon,
    rightSlot,
    className,
    wrapperClassName,
    ...rest
  },
  ref,
) {
  const id = useId()
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (show ? 'text' : 'password') : type

  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-ink-600 mb-1.5 ml-1"
        >
          {label}
        </label>
      )}
      <div
        className={cn(
          'relative flex items-center rounded-2xl border bg-white transition',
          error
            ? 'border-rose-400 focus-within:border-rose-500'
            : 'border-ink-200 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-200',
        )}
      >
        {icon && <span className="pl-4 text-ink-400">{icon}</span>}
        <input
          id={id}
          ref={ref}
          type={inputType}
          className={cn(
            'flex-1 bg-transparent px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 outline-none',
            icon && 'pl-3',
            className,
          )}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="px-3 text-ink-400 hover:text-ink-700"
            tabIndex={-1}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
        {rightSlot && <div className="pr-2">{rightSlot}</div>}
      </div>
      {error && <p className="mt-1 ml-1 text-xs text-rose-500">{error}</p>}
    </div>
  )
})

export default Input
