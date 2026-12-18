import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const YEAR_ONE_ITEMS = ['Hosting activo en Vercel', '1 cambio menor al mes (no acumulable)']

const AFTER_YEAR_TWO_OPTIONS = [
  'Plan de hosting + cambios menores (mensual o anual)',
  'Solo hosting + pago por cambio solicitado',
]

const MINOR_CHANGE_ITEMS = [
  'Cambiar fotos de galería o portada',
  'Actualizar precios o textos del menú o catálogo',
  'Modificar horarios o ubicación',
  'Cambiar el número de WhatsApp o enlaces externos',
]

const PROCESS_STEPS = [
  { step: '01', title: 'Eliges tu categoría', text: 'Revisa los ejemplos y selecciona el estilo ideal para tu negocio.' },
  { step: '02', title: 'Personalizamos tu página', text: 'Adaptamos textos, fotos, precios y tu botón directo a WhatsApp.' },
  { step: '03', title: 'Publicamos en tu dominio', text: 'Queda en línea, rápida en celular y con reglas claras desde el día 1.' },
]

export function DomainHostingSection() {
  return (
    <section
      id="dominio-hosting"
      aria-labelledby="dominio-hosting-titulo"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#090D16] via-[#0C1322] to-[#090D16] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            id="dominio-hosting-titulo"
            eyebrow="Dominio y Hosting"
            title="Reglas claras desde el primer día"
            description="Así sabes qué incluye el servicio, qué pagas tú y cómo funcionan los cambios después del primer año."
            tone="dark"
          />
        </Reveal>

        <Reveal delay={60}>
          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                  {item.step}
                </span>
                <p className="text-base font-semibold text-white">{item.title}</p>
                <p className="text-sm leading-relaxed text-slate-300">{item.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal delay={0} className="flex">
            <article className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-black/30 sm:p-7">
              <h3 className="text-xl font-bold text-white">Dominio</h3>
              <p className="leading-relaxed text-slate-300">
                Lo compras y pagas directamente, para que quede 100% a tu nombre.
              </p>
            </article>
          </Reveal>

          <Reveal delay={90} className="flex">
            <article className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-black/30 sm:p-7">
              <h3 className="text-xl font-bold text-white">Año 1 incluido</h3>
              <ul className="flex flex-col gap-2.5 text-slate-200">
                {YEAR_ONE_ITEMS.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={180} className="flex">
            <article className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-black/30 sm:p-7">
              <h3 className="text-xl font-bold text-white">A partir del año 2</h3>
              <p className="leading-relaxed text-slate-300">
                Renuevas tu dominio y eliges una de estas opciones:
              </p>
              <ul className="flex flex-col gap-2.5 text-slate-200">
                {AFTER_YEAR_TWO_OPTIONS.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={270} className="flex">
            <article className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-black/30 sm:p-7">
              <h3 className="text-xl font-bold text-white">Qué cuenta como cambio menor</h3>
              <ul className="flex flex-col gap-2.5 text-slate-200">
                {MINOR_CHANGE_ITEMS.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
              <p className="pt-1 text-sm text-slate-400">
                No incluye rediseñar la estructura ni agregar funciones nuevas.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
      <span>{children}</span>
    </li>
  )
}
