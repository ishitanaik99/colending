import React from 'react'
import clsx from 'clsx'

const VARIANTS = {
  primary: 'bg-blue text-white hover:bg-[#154f8e] border-transparent',
  secondary: 'bg-surface text-tx border-border hover:bg-s3',
  danger: 'bg-rbg text-rtx border-transparent hover:bg-red hover:text-white',
  ghost: 'bg-transparent text-tx2 border-transparent hover:bg-s3 hover:text-tx',
  success: 'bg-gbg text-gtx border-transparent hover:bg-green hover:text-white',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  loading,
  icon,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center gap-2 font-medium border rounded-r transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-blue focus:ring-offset-1',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : icon ? (
        <span className="w-4 h-4">{icon}</span>
      ) : null}
      {children}
    </button>
  )
}
