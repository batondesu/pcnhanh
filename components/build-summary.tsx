"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Share2, Save, AlertCircle } from "lucide-react"
import type { BuildComponents } from "@/components/pc-builder-configurator"

interface BuildSummaryProps {
  components: BuildComponents
  totalPrice: number
}

export function BuildSummary({ components, totalPrice }: BuildSummaryProps) {
  const componentCount = Object.keys(components).length
  const estimatedWattage = 650 // This would be calculated based on actual components

  return (
    <div className="sticky top-24 space-y-4">
      <Card className="border-2 border-accent/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Build Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Components</span>
              <span className="font-medium">{componentCount} selected</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Est. Wattage</span>
              <span className="font-medium">{estimatedWattage}W</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            {Object.entries(components).map(([key, component]) => (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-muted-foreground capitalize">{key}</span>
                <span className="font-medium">${component.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {componentCount > 0 && (
            <>
              <Separator />

              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-accent">${totalPrice.toFixed(2)}</span>
              </div>
            </>
          )}
        </CardContent>

        {componentCount > 0 && (
          <CardFooter className="flex-col gap-2">
            <Button className="w-full" size="lg">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
            <div className="flex gap-2 w-full">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Save className="mr-2 h-4 w-4" />
                Save Build
              </Button>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>

      {componentCount > 0 && !components.psu && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Power Supply Required</p>
                <p className="text-sm text-muted-foreground">
                  Make sure to select a PSU with at least {estimatedWattage}W capacity.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
