import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCategories } from "@/components/product-categories"
import { FeaturedProducts } from "@/components/featured-products"
import { BuildService } from "@/components/build-service"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen">
      <Header />
      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <Hero />
        <ProductCategories />
        <FeaturedProducts />
        <BuildService />
      </main>
      <Footer />
    </div>
  )
}
