import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PCBuilderConfigurator } from "@/components/pc-builder-configurator"

export default function PCBuilderPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PCBuilderConfigurator />
      </main>
      <Footer />
    </div>
  )
}
