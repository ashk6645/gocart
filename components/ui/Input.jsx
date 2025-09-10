'use client'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(({ 
    className, 
    type = 'text',
    label,
    error,
    helperText,
    required = false,
    ...props 
}, ref) => {
    const id = props.id || props.name || `input-${Math.random().toString(36).substr(2, 9)}`

    return (
        <div className="space-y-2">
            {label && (
                <label 
                    htmlFor={id}
                    className="block text-sm font-medium text-slate-700"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
                </label>
            )}
            <input
                ref={ref}
                type={type}
                id={id}
                className={cn(
                    'block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400',
                    'focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500',
                    'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
                    'transition-all duration-200',
                    error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
                    className
                )}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
                {...props}
            />
            {error && (
                <p id={`${id}-error`} className="text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
            {helperText && !error && (
                <p id={`${id}-helper`} className="text-sm text-slate-500">
                    {helperText}
                </p>
            )}
        </div>
    )
})

Input.displayName = 'Input'

export default Input
