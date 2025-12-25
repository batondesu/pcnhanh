import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InstallationRequestForm } from "@/components/installation-request-form"

export default function InstallationRequestPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <InstallationRequestForm />
      </main>
      <Footer />
    </div>
  )
}

