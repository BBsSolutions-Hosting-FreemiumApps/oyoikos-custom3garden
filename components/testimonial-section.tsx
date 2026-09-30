import Image from 'next/image'
import { Quote } from 'lucide-react'

export function TestimonialSection() {
  return (
    <section id="reviews" className="bg-primary px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Quote className="mx-auto size-10 text-accent" />
        <blockquote className="mt-8 text-balance font-serif text-3xl font-medium leading-snug text-primary-foreground sm:text-4xl">
          &ldquo;Sinds OYOikos onze website heeft gebouwd krijgen we structureel meer aanvragen. Alles werkt
          soepel en als we iets willen aanpassen, doen we dat zelf binnen vijf minuten.&rdquo;
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Image
            src="/images/client-portrait.png"
            alt="Portret van Mark Verduin, eigenaar van een hoveniersbedrijf"
            width={56}
            height={56}
            className="size-14 rounded-full object-cover"
          />
          <div className="text-left">
            <p className="font-medium text-primary-foreground">Mark Verduin</p>
            <p className="text-sm text-primary-foreground/70">Eigenaar, Verduin Tuinaanleg</p>
          </div>
        </div>
      </div>
    </section>
  )
}
