import { BrandMark } from '@/components/brand-mark'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090D16] py-10 text-slate-400">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <BrandMark variant="dark" />
        <p>Landing Pages para negocios y proyectos.</p>
      </div>
    </footer>
  )
}
