import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  description: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = 'light',
}: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <div className="max-w-2xl">
      <p
        className={cn(
          'text-xs font-bold tracking-[0.16em] uppercase',
          isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]',
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]',
          isDark ? 'text-white' : 'text-[#090D16]',
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mt-4 text-base leading-relaxed text-pretty sm:text-lg',
          isDark ? 'text-slate-300' : 'text-slate-600',
        )}
      >
        {description}
      </p>
    </div>
  )
}
