import { CategoriesSection } from '@/components/categories-section'
import { ContactSection } from '@/components/contact-section'
import { DomainHostingSection } from '@/components/domain-hosting-section'
import { HeroSection } from '@/components/hero-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-hidden">
        <HeroSection />
        <CategoriesSection />
        <DomainHostingSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
