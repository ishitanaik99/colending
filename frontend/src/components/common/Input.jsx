import React from 'react'
import clsx from 'clsx'

export default function Input({
  label,
  error,
  hint,
  className,
  required,
  type = 'text',
  ...props
}) {
  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-xs font-medium text-tx2">
          {label}
          {required && <span className="text-red ml-0.5">*</span>}
        </label>
      )}
      <input
        type={type}
        className={clsx(
          'w-full px-3 py-2 text-sm border rounded-r bg-surface text-tx',
          'placeholder-tx3 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-blue focus:border-blue',
          error
            ? 'border-red bg-rbg focus:ring-red'
            : 'border-border hover:border-tx3'
        )}
        {...props}
      />
      {error && <p className="text-xs text-rtx">{error}</p>}
      {!error && hint && <p className="text-xs text-tx3">{hint}</p>}
    </div>
  )
}

export function Select({ label, error, hint, className, required, children, ...props }) {
  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-xs font-medium text-tx2">
          {label}
          {required && <span className="text-red ml-0.5">*</span>}
        </label>
      )}
      <select
        className={clsx(
          'w-full px-3 py-2 text-sm border rounded-r bg-surface text-tx',
          'focus:outline-none focus:ring-2 focus:ring-blue focus:border-blue',
          error ? 'border-red bg-rbg' : 'border-border hover:border-tx3'
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-rtx">{error}</p>}
      {!error && hint && <p className="text-xs text-tx3">{hint}</p>}
    </div>
  )
}

export function Textarea({ label, error, hint, className, required, ...props }) {
  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-xs font-medium text-tx2">
          {label}
          {required && <span className="text-red ml-0.5">*</span>}
        </label>
      )}
      <textarea
        rows={3}
        className={clsx(
          'w-full px-3 py-2 text-sm border rounded-r bg-surface text-tx',
          'placeholder-tx3 resize-none transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-blue focus:border-blue',
          error ? 'border-red bg-rbg' : 'border-border hover:border-tx3'
        )}
        {...props}
      />
      {error && <p className="text-xs text-rtx">{error}</p>}
      {!error && hint && <p className="text-xs text-tx3">{hint}</p>}
    </div>
  )
}
