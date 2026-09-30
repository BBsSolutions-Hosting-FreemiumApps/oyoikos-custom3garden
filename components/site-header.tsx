import Link from 'next/link'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '#diensten', label: 'Diensten' },
  { href: '#waarom', label: 'Waarom OYOikos' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="#" className="font-serif text-xl font-medium tracking-tight text-primary-foreground">
          OYOikos
        </Link>
        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button
          size="sm"
          nativeButton={false}
          className="border border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          render={<Link href="#contact">Plan een gesprek</Link>}
        />
      </div>
    </header>
  )
}
