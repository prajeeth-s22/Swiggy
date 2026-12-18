import { useState } from 'react'
import { Utensils } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FoodImage({
  src,
  alt,
  className,
  iconSize = 28,
}: {
  src: string
  alt: string
  className?: string
  iconSize?: number
}) {
  const [errored, setErrored] = useState(false)

  if (errored || !src) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-[#FFF0E2] via-[#FFF9F2] to-[#E6F5F3] text-[#FC8019]/70',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Utensils size={iconSize} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErrored(true)}
      className={cn('object-cover', className)}
    />
  )
}
