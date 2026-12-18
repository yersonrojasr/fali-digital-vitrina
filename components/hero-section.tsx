'use client'

import { motion } from 'motion/react'
import { Terminal } from 'lucide-react'
import { ScrollPreview } from '@/components/scroll-preview'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import { categories } from '@/lib/categories'
import { cn } from '@/lib/utils'
import { WHATSAPP_GENERAL_URL } from '@/lib/site-config'

const SHOWCASE_CATEGORIES = categories
const EASE = [0.22, 1, 0.36, 1] as const

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#090D16] via-[#0D1424] to-[#090D16] py-16 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/20 blur-3xl" />
        <div className="absolute -bottom-32 left-[-10%] h-[22rem] w-[22rem] rounded-full bg-[#38BDF8]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0, ease: EASE }}
            className="w-fit rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#93C5FD] uppercase sm:text-sm"
          >
            Landing pages one-page para negocios y proyectos
          </motion.p>

          <motion.h1
            id="hero-titulo"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="text-4xl leading-[1.08] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl"
          >
            Tu negocio en una landing page rápida, moderna y lista para celular
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
            className="max-w-xl text-lg leading-relaxed text-pretty text-slate-300"
          >
            Muestra lo mejor de tu negocio en una página rápida y pensada para el celular, para que más personas te conozcan y te contacten directo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
            className="flex flex-col gap-3 pt-1 sm:flex-row"
          >
            <a
              href="#categorias"
              className={cn(
                buttonVariants(),
                'h-12 bg-[#2563EB] px-6 text-base font-semibold text-white shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8]',
              )}
            >
              Ver categorías y precios
            </a>
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 border-white/20 bg-white/5 px-6 text-base font-medium text-white hover:bg-white/10 hover:text-white',
              )}
            >
              <WhatsAppIcon />
              Consultar por WhatsApp
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <div
            aria-label="Ejemplo ilustrativo de estructura one-page"
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]/90 shadow-2xl shadow-black/50 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-rose-400/80" />
                <span className="size-2.5 rounded-full bg-amber-300/80" />
                <span className="size-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Terminal aria-hidden="true" className="size-3.5 text-[#60A5FA]" />
                landing.config.ts
              </span>
              <span className="rounded-full bg-[#2563EB]/20 px-2 py-0.5 font-mono text-[10px] font-medium text-[#93C5FD]">
                one-page
              </span>
            </div>

            <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-slate-300 sm:px-5 sm:text-[13px]">
              <code>
                <span className="text-slate-500">1 </span>
                <span className="text-[#93C5FD]">export const</span>{' '}
                <span className="text-white">tuLanding</span> = {'{\n'}
                <span className="text-slate-500">2 </span>
                {'  '}
                <span className="text-slate-400">formato:</span>{' '}
                <span className="text-emerald-300">&apos;one-page rápida&apos;</span>
                {',\n'}
                <span className="text-slate-500">3 </span>
                {'  '}
                <span className="text-slate-400">diseno:</span>{' '}
                <span className="text-emerald-300">&apos;100% mobile-first&apos;</span>
                {',\n'}
                <span className="text-slate-500">4 </span>
                {'  '}
                <span className="text-slate-400">contacto:</span>{' '}
                <span className="text-emerald-300">&apos;WhatsApp directo&apos;</span>
                {',\n'}
                <span className="text-slate-500">5 </span>
                {'  '}
                <span className="text-slate-400">entrega:</span>{' '}
                <span className="text-[#60A5FA]">true</span>
                {'\n'}
                <span className="text-slate-500">6 </span>
                {'}'}
              </code>
            </pre>
          </div>

          <figure className="rounded-2xl border border-white/10 bg-[#111827]/85 p-4 shadow-xl shadow-black/30 sm:p-5">
            <figcaption className="mb-3 flex items-center justify-between text-xs font-semibold tracking-wider text-slate-400 uppercase">
              <span>Vista previa de estilos de página</span>
              <span className="size-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
            </figcaption>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SHOWCASE_CATEGORIES.map((category) => (
                <li key={category.id} className="flex flex-col gap-1.5">
                  <a
                    href={category.exampleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver ejemplo de ${category.name} (se abre en una pestaña nueva)`}
                    className="group flex flex-col gap-1.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  >
                    <ScrollPreview
                      src={category.previewImage}
                      name={category.name}
                      layout={category.thumbnail}
                      eager
                    />
                    <span className="truncate text-[11px] leading-snug font-medium text-slate-300">
                      {category.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </figure>
        </motion.div>
      </div>
    </section>
  )
}
