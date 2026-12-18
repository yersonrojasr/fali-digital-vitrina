import Image from 'next/image'
import { BRAND_NAME } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type BrandMarkProps = {
  variant?: 'light' | 'dark'
}

export function BrandMark({ variant = 'light' }: BrandMarkProps) {
  const isDark = variant === 'dark'

  return (
    <a
      href="#inicio"
      className={cn(
        'flex items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]',
        isDark ? 'text-white' : 'text-[#090D16]',
      )}
    >
      <span
        className={cn(
          'relative size-10 shrink-0 overflow-hidden rounded-lg',
          isDark && 'bg-white/95 ring-1 ring-white/20',
        )}
        aria-hidden="true"
      >
        <Image
          src="/Logo-Fali.png"
          alt=""
          width={88}
          height={88}
          className="absolute left-1/2 top-1/2 size-[180%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
          priority
        />
      </span>
      <span>{BRAND_NAME}</span>
    </a>
  )
}
