import { Globe, LayoutTemplate, ShieldCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const services = [
  {
    icon: LayoutTemplate,
    title: 'Website ontwerp & bouw',
    description:
      'Een op maat gemaakte website die uw projecten, werkwijze en stijl laat zien — opgebouwd rond wat uw klanten écht willen weten.',
  },
  {
    icon: ShieldCheck,
    title: 'Hosting & onderhoud',
    description:
      'Snelle, betrouwbare hosting met beveiligingsupdates en technisch onderhoud. Wij houden de website draaiend, u houdt zich bezig met de tuin.',
  },
  {
    icon: Globe,
    title: 'Domeinregistratie',
    description: 'Uw eigen domeinnaam, geregeld en gekoppeld aan uw website. Eén aanspreekpunt voor alles online.',
    badge: 'Binnenkort',
  },
]

export function ServicesSection() {
  return (
    <section id="diensten" className="bg-background px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Diensten</p>
          <h2 className="mt-4 text-balance text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            Alles voor een professionele online aanwezigheid
          </h2>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="border-none bg-secondary/60 ring-0">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <service.icon className="size-5" />
                  </div>
                  {service.badge && <Badge variant="secondary">{service.badge}</Badge>}
                </div>
                <CardTitle className="text-xl font-medium text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
