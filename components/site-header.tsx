import { BrandMark } from '@/components/brand-mark'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { WHATSAPP_GENERAL_URL } from '@/lib/site-config'

const NAV_LINKS = [
  { href: '#categorias', label: 'Categorías' },
  { href: '#dominio-hosting', label: 'Dominio y Hosting' },
  { href: '#contacto', label: 'Contacto' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090D16]/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3.5 sm:px-6">
        <BrandMark variant="dark" />
        <nav
          aria-label="Secciones principales"
          className="order-last flex w-full items-center gap-6 overflow-x-auto text-sm font-medium text-slate-300 md:order-none md:w-auto md:overflow-visible"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-sm py-1 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_GENERAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants(),
            'h-9 bg-[#2563EB] px-3.5 text-white hover:bg-[#1D4ED8]',
          )}
        >
          <WhatsAppIcon />
          WhatsApp
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
      </div>
    </header>
  )
}
