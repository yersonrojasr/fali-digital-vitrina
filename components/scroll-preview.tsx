'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CategoryThumbnail } from '@/components/category-thumbnail'
import type { ThumbnailLayout } from '@/lib/categories'
import { cn } from '@/lib/utils'

type ScrollPreviewProps = {
  src: string
  name: string
  layout: ThumbnailLayout
  className?: string
  eager?: boolean
  children?: ReactNode
}

export function ScrollPreview({ src, name, layout, className, eager = false, children }: ScrollPreviewProps) {
  const container = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)

  useEffect(() => {
    const box = container.current
    const img = image.current
    if (!box || !img) return

    const updateDistance = () => {
      const distance = Math.max(0, img.offsetHeight - box.clientHeight)
      img.style.setProperty('--preview-distance', `-${distance}px`)
    }
    const observer = new ResizeObserver(updateDistance)
    observer.observe(box)
    observer.observe(img)
    img.addEventListener('load', updateDistance)
    updateDistance()
    return () => {
      observer.disconnect()
      img.removeEventListener('load', updateDistance)
    }
  }, [src, failedSrc])

  return (
    <div
      ref={container}
      className={cn('relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100', className)}
    >
      {failedSrc !== src ? (
        <>
          {loadedSrc !== src && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 motion-reduce:animate-none"
            />
          )}
          <img
            ref={image}
            src={src}
            alt={`Vista previa de ${name}`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoadedSrc(src)}
            onError={() => setFailedSrc(src)}
            className="scroll-preview__image block min-h-full w-full object-cover object-top"
          />
        </>
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 via-white to-blue-50 p-3">
          <div className="w-full max-w-[92%]">
            <CategoryThumbnail layout={layout} />
          </div>
        </div>
      )}
      {children}
    </div>
  )
}
