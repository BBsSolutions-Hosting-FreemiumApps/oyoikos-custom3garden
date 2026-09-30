import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

const serviceLinks = [
  { href: '#diensten', label: 'Website ontwerp & bouw' },
  { href: '#diensten', label: 'Hosting & onderhoud' },
  { href: '#diensten', label: 'Domeinregistratie' },
]

const companyLinks = [
  { href: '#waarom', label: 'Waarom OYOikos' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary px-6 pt-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="col-span-2">
            <p className="font-serif text-xl font-medium text-primary-foreground">OYOikos</p>
            <p className="mt-4 max-w-xs text-pretty leading-relaxed text-primary-foreground/70">
              Premium websites voor hoveniers en tuinaannemers — ontworpen om vertrouwen te wekken en klanten te
              winnen.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/50">Diensten</p>
            <ul className="mt-4 flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/50">Bedrijf</p>
            <ul className="mt-4 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="mt-16 bg-primary-foreground/15" />
        <div className="flex flex-col gap-4 py-8 text-sm text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OYOikos. Alle rechten voorbehouden.</p>
          <p>KVK 12345678 · hallo@oyoikos.nl</p>
        </div>
      </div>
    </footer>
  )
}
