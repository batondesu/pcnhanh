import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container py-8 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">All Products</h1>
            <p className="text-muted-foreground text-lg">Browse our complete selection of PC components</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1">
              <ProductFilters />
            </aside>
            <div className="lg:col-span-3">
              <ProductGrid />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
