import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Intel Core i9-14900K",
    category: "Processor",
    price: 589.99,
    rating: 4.8,
    reviews: 234,
    badge: "Bestseller",
    image: "/intel-processor-i9.jpg",
  },
  {
    id: 2,
    name: "NVIDIA RTX 4090",
    category: "Graphics Card",
    price: 1599.99,
    rating: 4.9,
    reviews: 456,
    badge: "New",
    image: "/nvidia-rtx-4090-graphics-card.jpg",
  },
  {
    id: 3,
    name: "Samsung 990 PRO 2TB",
    category: "Storage",
    price: 179.99,
    rating: 4.7,
    reviews: 189,
    badge: "Sale",
    image: "/samsung-nvme-ssd.jpg",
  },
  {
    id: 4,
    name: "Corsair Vengeance 32GB",
    category: "RAM",
    price: 119.99,
    rating: 4.6,
    reviews: 312,
    badge: "Popular",
    image: "/corsair-ram-memory-modules.jpg",
  },
]

export function FeaturedProducts() {
  return (
    <section className="container py-16 md:py-24 lg:py-28 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px] bg-gradient-to-b from-muted/30 via-background to-background">
      <div className="space-y-4 text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Sản Phẩm Nổi Bật
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Linh kiện được đánh giá cao nhất được chọn bởi các chuyên gia của chúng tôi
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product, index) => (
          <Card 
            key={product.id} 
            className="group overflow-hidden hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 border-2 hover:border-accent/50 hover:-translate-y-1 bg-card/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-8"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="p-0 relative">
              <div className="relative aspect-square overflow-hidden bg-secondary/30">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Badge className="absolute top-3 right-3 bg-gradient-to-r from-accent to-primary text-accent-foreground font-semibold shadow-lg border-0">
                  {product.badge}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{product.category}</p>
              <h3 className="font-semibold text-lg leading-tight group-hover:text-accent transition-colors duration-300 line-clamp-2">
                {product.name}
              </h3>

              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded-md">
                  <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">({product.reviews} đánh giá)</span>
              </div>

              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent pt-1">
                ${product.price.toFixed(2)}
              </div>
            </CardContent>

            <CardFooter className="p-5 pt-0">
              <Button className="w-full group/btn h-11 font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                <ShoppingCart className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                Thêm Vào Giỏ
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12 lg:mt-16">
        <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold border-2 hover:bg-accent/10 transition-all duration-300">
          Xem Tất Cả Sản Phẩm
        </Button>
      </div>
    </section>
  )
}
