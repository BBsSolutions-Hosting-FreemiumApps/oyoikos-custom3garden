import Image from 'next/image'
import { PenSquare, Smartphone, Zap } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Razendsnel',
    description: 'Geoptimaliseerd voor snelheid, zodat bezoekers direct zien wat u te bieden heeft.',
  },
  {
    icon: Smartphone,
    title: 'Responsief op elk apparaat',
    description: 'Van smartphone tot desktop: uw website ziet er overal even verzorgd uit.',
  },
  {
    icon: PenSquare,
    title: '100% zelf te bewerken',
    description: 'Pas teksten, foto’s en projecten aan zonder een regel code — geen ontwikkelaar nodig.',
  },
]

export function FeaturesSection() {
  return (
    <section id="waarom" className="bg-secondary/40 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-2xl ring-1 ring-foreground/10">
            <Image
              src="/images/laptop-mockup.png"
              alt="Laptop met een moderne hoveniersbedrijf-website geopend op het scherm"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Waarom OYOikos</p>
          <h2 className="mt-4 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            Gebouwd om te presteren, gemaakt om te groeien
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
            Elke website die wij opleveren is technisch onderbouwd en visueel afgestemd op de groensector — zodat
            potentiële klanten direct vertrouwen krijgen in uw werk.
          </p>
          <ul className="mt-10 flex flex-col gap-8">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <feature.icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
                  <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
