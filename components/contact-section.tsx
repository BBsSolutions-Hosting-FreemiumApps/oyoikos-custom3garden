import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function ContactSection() {
  return (
    <section id="contact" className="bg-background px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl rounded-3xl bg-secondary/60 px-8 py-16 text-center sm:px-16">
        <h2 className="text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
          Klaar voor een website die bij uw vak past?
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
          Plan een vrijblijvend gesprek en ontdek wat OYOikos voor uw hoveniersbedrijf kan betekenen.
        </p>
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            className="h-12 rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90"
            render={<Link href="mailto:hallo@oyoikos.nl">Plan een gesprek</Link>}
          />
        </div>
      </div>
    </section>
  )
}
