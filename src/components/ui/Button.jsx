import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

const variants = {
  gradient:
    'bg-brand-gradient text-white shadow-luxe hover:shadow-glow active:shadow-soft',
  solid: 'bg-ink-900 text-white hover:bg-ink-800',
  outline:
    'border border-ink-200 bg-white text-ink-900 hover:border-brand-400 hover:text-brand-600',
  ghost: 'bg-transparent text-ink-700 hover:bg-ink-100',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
  subtle: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
}

const sizes = {
  sm: 'h-9 px-4 text-sm rounded-xl',
  md: 'h-11 px-5 text-sm rounded-xl',
  lg: 'h-12 px-6 text-base rounded-2xl',
  xl: 'h-14 px-8 text-base rounded-2xl font-semibold',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'gradient',
    size = 'md',
    block = false,
    loading = false,
    disabled,
    className,
    iconLeft,
    iconRight,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0',
        sizes[size],
        variants[variant],
        block && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        iconLeft && <span className="inline-flex">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && <span className="inline-flex">{iconRight}</span>}
    </motion.button>
  )
})

export default Button
