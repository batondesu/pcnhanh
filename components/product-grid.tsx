"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import Link from "next/link"

const allProducts = [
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
  {
    id: 5,
    name: "AMD Ryzen 9 7950X",
    category: "Processor",
    price: 549.99,
    rating: 4.8,
    reviews: 198,
    badge: "Popular",
    image: "/amd-ryzen-9-processor.jpg",
  },
  {
    id: 6,
    name: "ASUS ROG MAXIMUS Z790",
    category: "Motherboard",
    price: 629.99,
    rating: 4.7,
    reviews: 143,
    badge: "Premium",
    image: "/asus-rog-motherboard.jpg",
  },
  {
    id: 7,
    name: "Corsair RM1000x PSU",
    category: "Power Supply",
    price: 189.99,
    rating: 4.8,
    reviews: 267,
    badge: "Reliable",
    image: "/corsair-power-supply.jpg",
  },
  {
    id: 8,
    name: "Lian Li O11 Dynamic",
    category: "Case",
    price: 169.99,
    rating: 4.9,
    reviews: 523,
    badge: "Bestseller",
    image: "/lian-li-pc-case.jpg",
  },
]

export function ProductGrid() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{allProducts.length} products found</p>
        <select className="text-sm border border-border rounded-md px-3 py-2 bg-background">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Rating: High to Low</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProducts.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <Card className="group overflow-hidden hover:shadow-lg hover:border-accent/50 transition-all h-full">
              <CardHeader className="p-0">
                <div className="relative aspect-square overflow-hidden bg-secondary/50">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">{product.badge}</Badge>
                </div>
              </CardHeader>

              <CardContent className="p-4 space-y-2">
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <h3 className="font-semibold text-lg leading-tight group-hover:text-accent transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>

                <div className="text-2xl font-bold text-accent">${product.price.toFixed(2)}</div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button className="w-full group/btn" onClick={(e) => e.preventDefault()}>
                  <ShoppingCart className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
