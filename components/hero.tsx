import { Button } from "@/components/ui/button"
import { ArrowRight, Cpu } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 w-full flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="container relative py-24 md:py-36 lg:py-40 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 lg:space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent-foreground text-sm font-medium backdrop-blur-sm shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Cpu className="h-4 w-4" />
              <span>Latest Gen Components Available</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-balance space-y-2 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
              Build Your{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_auto] animate-gradient">
                Dream PC
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              Premium components, expert guidance, and powerful configurator tools. Everything you need to create the
              perfect custom PC.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
              <Button size="lg" asChild className="group h-12 px-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                <Link href="/pc-builder">
                  Start Building
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-12 px-6 text-base font-semibold border-2 hover:bg-accent/10 transition-all duration-300">
                <Link href="/products">Browse Components</Link>
              </Button>
            </div>

            <div className="flex gap-8 lg:gap-12 pt-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">500+</div>
                <div className="text-sm text-muted-foreground font-medium">Components</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">10K+</div>
                <div className="text-sm text-muted-foreground font-medium">Builds</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">24/7</div>
                <div className="text-sm text-muted-foreground font-medium">Support</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in fade-in slide-in-from-right-12 duration-1000 delay-300">
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-primary/40 rounded-3xl blur-3xl opacity-60 animate-pulse" />
              <div className="relative bg-card/80 border-2 border-accent/30 rounded-3xl p-6 backdrop-blur-xl shadow-2xl hover:shadow-accent/20 transition-shadow duration-500">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/modern-gaming-pc-with-rgb-lighting.jpg"
                    alt="Gaming PC"
                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
