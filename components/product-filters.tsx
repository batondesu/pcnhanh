"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"

const categories = [
  "Processors",
  "Graphics Cards",
  "Motherboards",
  "RAM",
  "Storage",
  "Cooling",
  "Cases",
  "Power Supplies",
]

const brands = ["Intel", "AMD", "NVIDIA", "Corsair", "ASUS", "MSI", "Samsung", "Western Digital"]

export function ProductFilters() {
  return (
    <div className="space-y-4 sticky top-24">
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Category</h3>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category} className="flex items-center gap-2">
                  <Checkbox id={category} />
                  <Label htmlFor={category} className="text-sm cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Price Range</h3>
            <div className="space-y-4">
              <Slider defaultValue={[0, 2000]} max={2000} step={50} className="py-4" />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>$0</span>
                <span>$2000+</span>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Brand</h3>
            <div className="space-y-3">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center gap-2">
                  <Checkbox id={brand} />
                  <Label htmlFor={brand} className="text-sm cursor-pointer">
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
