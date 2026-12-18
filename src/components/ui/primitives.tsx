import React from 'react'
import { cn } from '@/lib/utils'
import type { DataProvenance } from '@/types'

const BADGE_STYLES: Record<DataProvenance, { label: string; className: string; dot: string }> = {
  demo: {
    label: 'Demo Data',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
  },
  simulated: {
    label: 'Simulated',
    className: 'bg-orange-50 text-orange-800 border-orange-200',
    dot: 'bg-[#FC8019]',
  },
  hypothesis: {
    label: 'Research Hypothesis',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
  },
  validated: {
    label: 'Validated Entry',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-600',
  },
  target: {
    label: 'Proposed Target',
    className: 'bg-teal-50 text-[#168C83] border-teal-200',
    dot: 'bg-[#168C83]',
  },
  planned: {
    label: 'Planned',
    className: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    dot: 'bg-indigo-500',
  },
}

export function ProvenanceBadge({
  type,
  label,
  className,
}: {
  type: DataProvenance
  label?: string
  className?: string
}) {
  const cfg = BADGE_STYLES[type]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap',
        cfg.className,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', cfg.dot)} />
      {label ?? cfg.label}
    </span>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  badge,
  action,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  badge?: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FC8019]">
              {eyebrow}
            </span>
          )}
          {badge}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#18202B] leading-[1.12]">
          {title}
        </h1>
        {description && (
          <p className="mt-2.5 text-[15px] md:text-base text-[#18202B]/70 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function VegIndicator({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={cn(
        'inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-[1.5px] shrink-0 bg-white',
        isVeg ? 'border-emerald-600' : 'border-rose-600'
      )}
    >
      <span
        className={cn(
          'h-2 w-2 rounded-full',
          isVeg ? 'bg-emerald-600' : 'bg-rose-600'
        )}
      />
    </span>
  )
}

export function Card({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#18202B]/8 bg-white shadow-[0_2px_12px_rgba(24,32,43,0.04)]',
        className
      )}
    >
      {children}
    </div>
  )
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'teal' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}) {
  const variants = {
    primary: 'bg-[#FC8019] text-white hover:bg-[#E06C0B] shadow-sm shadow-[#FC8019]/25',
    secondary: 'bg-[#18202B] text-white hover:bg-[#263242] shadow-sm',
    teal: 'bg-[#168C83] text-white hover:bg-[#12736B] shadow-sm',
    outline: 'bg-white text-[#18202B] border border-[#18202B]/15 hover:bg-[#FFF9F2] hover:border-[#18202B]/30',
    ghost: 'bg-transparent text-[#18202B]/75 hover:text-[#18202B] hover:bg-[#18202B]/5',
    danger: 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-sm md:text-[15px] rounded-xl gap-2',
  }
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
