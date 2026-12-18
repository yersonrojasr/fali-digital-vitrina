import { Check } from 'lucide-react'
import { CategoryPreview } from '@/components/category-preview'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import type { Category } from '@/lib/categories'
import { buildWhatsAppUrl } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const showHostingNote = category.showHostingNote ?? true
  const whatsappTarget = category.whatsappLabel ?? category.name
  const requestUrl = buildWhatsAppUrl(
    `Hola, quiero solicitar una página de tipo "${whatsappTarget}".`,
  )

  return (
    <article className="group flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5 sm:p-6">
      <CategoryPreview
        name={category.name}
        previewImage={category.previewImage}
        layout={category.thumbnail}
        exampleUrl={category.exampleUrl}
        showHostingNote={showHostingNote}
      />

      <div className="flex flex-1 flex-col gap-3">
        <h3 className="text-xl font-bold tracking-tight text-balance text-[#090D16]">
          {category.name}
        </h3>
        <p className="leading-relaxed text-slate-600">{category.summary}</p>
        {category.includes.length > 0 && (
          <ul className="flex flex-col gap-2 text-sm text-slate-700">
            {category.includes.map((item) => (
              <li key={item} className="flex gap-2">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-col gap-1 rounded-xl border border-blue-100 bg-[#EFF6FF] p-4">
          <p className="text-xs font-bold tracking-wider text-[#1D4ED8] uppercase">
            {category.price !== undefined ? 'Precio base' : 'Paquetes y precios'}
          </p>
          {category.price !== undefined ? (
            <p className="text-3xl font-bold tracking-tight text-[#2563EB]">
              {`$${category.price}`}
            </p>
          ) : (
            <p className="text-xl font-bold tracking-tight text-[#2563EB]">
              {category.priceLabel}
            </p>
          )}
          {showHostingNote && (
            <p className="text-sm font-medium text-slate-700">
              Más costo de hosting.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <a
          href={category.exampleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'h-10 w-full border-slate-300 bg-white text-[#090D16] hover:border-[#2563EB]/40 hover:bg-slate-50',
          )}
        >
          Ver ejemplo
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
        <a
          href={requestUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants(),
            'h-10 w-full bg-[#2563EB] font-semibold text-white hover:bg-[#1D4ED8]',
          )}
        >
          <WhatsAppIcon />
          Solicitar este tipo de página
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
      </div>
    </article>
  )
}
