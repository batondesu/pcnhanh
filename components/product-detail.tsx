"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingCart, Heart, Star, Truck, Shield, Undo2 } from "lucide-react"

// Mock product data
const productData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Intel Core i9-14900K",
    category: "Processor",
    price: 589.99,
    rating: 4.8,
    reviews: 234,
    badge: "Bestseller",
    image: "/intel-processor-i9.jpg",
    description:
      "The Intel Core i9-14900K is a high-performance processor designed for gaming and content creation. With 24 cores and boost speeds up to 6.0 GHz, it delivers exceptional performance for demanding workloads.",
    specs: {
      "Cores / Threads": "24 cores / 32 threads",
      "Base Clock": "3.2 GHz",
      "Boost Clock": "6.0 GHz",
      Cache: "36MB Intel Smart Cache",
      TDP: "125W",
      Socket: "LGA1700",
      "Memory Support": "DDR5-5600, DDR4-3200",
      "Integrated Graphics": "Intel UHD Graphics 770",
    },
    features: [
      "Intel Thread Director for optimized performance",
      "Unlocked for overclocking",
      "PCIe 5.0 and DDR5 support",
      "Intel Turbo Boost Max Technology 3.0",
    ],
    inStock: true,
  },
}

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const product = productData[productId] || productData["1"]

  return (
    <div className="container py-8 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary/30 border-2 border-border">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="object-cover w-full h-full" />
            <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground text-sm px-3 py-1">
              {product.badge}
            </Badge>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square rounded border-2 border-border bg-secondary/30 cursor-pointer hover:border-accent transition-colors"
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={`${product.name} view ${i}`}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground uppercase tracking-wide">{product.category}</p>
            <h1 className="text-4xl font-bold text-balance">{product.name}</h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted"}`}
                  />
                ))}
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-bold text-accent">${product.price.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">Tax included. Shipping calculated at checkout.</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4"
                >
                  -
                </Button>
                <span className="px-6 py-2 border-x border-border min-w-[60px] text-center">{quantity}</span>
                <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} className="px-4">
                  +
                </Button>
              </div>
              <Badge variant={product.inStock ? "default" : "destructive"} className="bg-accent text-accent-foreground">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <div className="flex gap-3">
              <Button size="lg" className="flex-1 h-12">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="h-12 bg-transparent">
                <Heart className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <Card className="border-2">
              <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                <Truck className="h-6 w-6 text-accent" />
                <div>
                  <p className="font-semibold text-sm">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">Orders over $50</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                <Shield className="h-6 w-6 text-accent" />
                <div>
                  <p className="font-semibold text-sm">3 Year Warranty</p>
                  <p className="text-xs text-muted-foreground">Full coverage</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                <Undo2 className="h-6 w-6 text-accent" />
                <div>
                  <p className="font-semibold text-sm">30 Day Returns</p>
                  <p className="text-xs text-muted-foreground">No questions</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="description"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-accent"
            >
              Description
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-accent"
            >
              Specifications
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-accent"
            >
              Reviews ({product.reviews})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-8 space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Product Description</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-8">
            <h3 className="text-2xl font-bold mb-6">Technical Specifications</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-3 border-b border-border">
                  <span className="font-medium">{key}</span>
                  <span className="text-muted-foreground">{value as string}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <div className="text-center py-12 text-muted-foreground">
              <p>Customer reviews coming soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
