import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Package, Headphones, Shield } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Custom Building",
    description: "Expert assembly with premium cable management",
  },
  {
    icon: Package,
    title: "Fast Shipping",
    description: "Secure packaging and expedited delivery",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Technical assistance whenever you need it",
  },
  {
    icon: Shield,
    title: "Warranty",
    description: "Comprehensive coverage on all components",
  },
]

export function BuildService() {
  return (
    <section className="container py-16 md:py-24 lg:py-28 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Professional PC Building Service
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Let our expert technicians assemble your dream PC. We ensure optimal performance, clean cable management,
              and thorough testing before delivery.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {services.map((service, index) => (
              <Card 
                key={service.title} 
                className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1 bg-card/80 backdrop-blur-sm group"
              >
                <CardContent className="p-6 space-y-3">
                  <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 w-fit transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button size="lg" className="mt-2 h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
            Learn More About Our Services
          </Button>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right-12 duration-1000">
          <div className="aspect-video relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl blur-3xl opacity-60" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-accent/20 hover:border-accent/40 transition-all duration-500">
              <img
                src="/pc-building-technician-assembling-computer.jpg"
                alt="PC Building"
                className="relative rounded-2xl object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
