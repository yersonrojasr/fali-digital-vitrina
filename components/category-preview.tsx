'use client'

import { ArrowUpRight } from 'lucide-react'
import { ScrollPreview } from '@/components/scroll-preview'
import type { ThumbnailLayout } from '@/lib/categories'

type CategoryPreviewProps = {
  name: string
  previewImage: string
  layout: ThumbnailLayout
  exampleUrl: string
  showHostingNote?: boolean
}

export function CategoryPreview({
  name,
  previewImage,
  layout,
  exampleUrl,
  showHostingNote = true,
}: CategoryPreviewProps) {
  return (
    <a
      href={exampleUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ejemplo de ${name} (se abre en una pestaña nueva)`}
      className="group block w-full rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#2563EB]/50"
    >
      <ScrollPreview src={previewImage} name={name} layout={layout} className="border border-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090D16]/45 via-[#090D16]/10 to-transparent"
      />

      {showHostingNote && (
        <span className="absolute top-2.5 right-2.5 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
          + costo de hosting
        </span>
      )}

      <span className="absolute bottom-2.5 left-2.5 inline-flex max-w-[calc(100%-1.25rem)] items-center gap-1.5 rounded-full border border-white/25 bg-[#090D16]/85 px-3 py-1 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors duration-200 group-hover:border-[#2563EB]/60 group-hover:bg-[#2563EB]">
        <span className="truncate">{name}</span>
        <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
      </span>
      </ScrollPreview>
    </a>
  )
}
