import { cn } from '@/lib/utils'

/**
 * Original Campus Circles brand mark (concentric shared-table circles).
 * Does NOT copy or reproduce Swiggy's proprietary logo mark.
 */
export function BrandMark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] shadow-sm shadow-[#FC8019]/25">
        <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="14" cy="18" r="7.5" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="22.5" cy="14" r="5" stroke="#FFF9F2" strokeWidth="2.2" fill="#FC8019" />
          <circle cx="21.5" cy="23" r="4" fill="#18202B" stroke="#FFFFFF" strokeWidth="1.8" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={cn(
            'font-display text-[15px] font-extrabold tracking-tight',
            light ? 'text-white' : 'text-[#18202B]'
          )}
        >
          Campus <span className="text-[#FC8019]">Circles</span>
        </div>
        <div
          className={cn(
            'text-[10px] font-semibold uppercase tracking-[0.12em] mt-0.5',
            light ? 'text-white/60' : 'text-[#18202B]/55'
          )}
        >
          Student Concept · VIT
        </div>
      </div>
    </div>
  )
}
