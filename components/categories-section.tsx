import { CategoryCard } from '@/components/category-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { categories } from '@/lib/categories'

export function CategoriesSection() {
  return (
    <section
      id="categorias"
      aria-labelledby="categorias-titulo"
      className="relative scroll-mt-24 overflow-hidden border-t border-slate-200 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.04] blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            id="categorias-titulo"
            eyebrow="Categorías"
            title="Elige el tipo de página que necesitas"
            description="Cada precio es base. Revisa el ejemplo de cada categoría y solicita la tuya directamente por WhatsApp."
            tone="light"
          />
        </Reveal>
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const isOddLastDesktop =
              index === categories.length - 1 && categories.length % 3 === 1
            return (
              <li
                key={category.id}
                className={
                  isOddLastDesktop ? 'flex lg:col-start-2' : 'flex'
                }
              >
                <Reveal delay={(index % 3) * 90} className="flex w-full">
                  <CategoryCard category={category} />
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
