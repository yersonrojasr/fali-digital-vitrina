import { Reveal } from '@/components/reveal'
import { buttonVariants } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { WHATSAPP_GENERAL_URL } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="scroll-mt-24 border-t border-slate-200 bg-white py-20 text-[#090D16] sm:py-28"
    >
      <Reveal>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#2563EB] uppercase">
              Contacto directo
            </p>
            <h2
              id="contacto-titulo"
              className="mt-3 text-3xl font-bold tracking-tight text-balance text-[#090D16] sm:text-4xl"
            >
              Empieza por WhatsApp o revisa los ejemplos
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pretty text-slate-600 sm:text-lg">
              Cuéntanos sobre tu negocio o proyecto y te orientamos sobre la categoría ideal.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants(),
                'h-12 bg-[#2563EB] px-6 text-base font-semibold text-white hover:bg-[#1D4ED8]',
              )}
            >
              <WhatsAppIcon />
              Escribir por WhatsApp
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <a
              href="#categorias"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 border-slate-300 bg-white px-6 text-base font-medium text-[#090D16] hover:border-[#2563EB]/40 hover:bg-slate-50',
              )}
            >
              Ver ejemplos por categoría
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
