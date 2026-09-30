import Image from 'next/image'
import Link from 'next/link'
import { Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/site-header'

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <SiteHeader />
      <div className="absolute inset-0">
        <Image
          src="/images/hero-garden.png"
          alt="Strak aangelegde moderne tuin met natuursteen en groenblijvende beplanting"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl flex-col justify-end px-6 pb-20 pt-40 lg:px-8 lg:pb-28">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs tracking-wide text-primary-foreground/90 backdrop-blur-sm">
          <Leaf className="size-3.5" />
          Websites op maat voor de groensector
        </div>
        <h1 className="max-w-2xl text-balance text-5xl font-medium leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl">
          Uw vakmanschap verdient een website die het waarmaakt
        </h1>
        <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-primary-foreground/80">
          OYOikos ontwerpt en bouwt premium websites voor hoveniers en tuinaannemers. Snel, professioneel, en volledig
          zelf te beheren — zonder technische rompslomp.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            nativeButton={false}
            className="h-12 rounded-full bg-accent px-8 text-base text-accent-foreground hover:bg-accent/90"
            render={<Link href="#diensten">Bekijk de mogelijkheden</Link>}
          />
          <Button
            size="lg"
            variant="ghost"
            nativeButton={false}
            className="h-12 rounded-full border border-primary-foreground/30 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            render={<Link href="#contact">Vraag een offerte aan</Link>}
          />
        </div>
      </div>
    </section>
  )
}
