"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ComponentSelector } from "@/components/component-selector"
import { BuildSummary } from "@/components/build-summary"
import { Cpu, Microscope as Microchip, HardDrive, Fan, Zap, Monitor, MemoryStick, Wrench } from "lucide-react"

export interface Component {
  id: string
  name: string
  price: number
  brand: string
  image: string
  specs?: Record<string, string>
}

export interface BuildComponents {
  cpu?: Component
  gpu?: Component
  motherboard?: Component
  ram?: Component
  storage?: Component
  psu?: Component
  case?: Component
  cooling?: Component
}

const componentCategories = [
  { id: "cpu", name: "Processor", icon: Cpu, required: true },
  { id: "gpu", name: "Graphics Card", icon: Microchip, required: true },
  { id: "motherboard", name: "Motherboard", icon: Wrench, required: true },
  { id: "ram", name: "Memory (RAM)", icon: MemoryStick, required: true },
  { id: "storage", name: "Storage", icon: HardDrive, required: true },
  { id: "psu", name: "Power Supply", icon: Zap, required: true },
  { id: "case", name: "Case", icon: Monitor, required: true },
  { id: "cooling", name: "Cooling", icon: Fan, required: false },
]

export function PCBuilderConfigurator() {
  const [selectedComponents, setSelectedComponents] = useState<BuildComponents>({})
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const handleSelectComponent = (category: string, component: Component) => {
    setSelectedComponents((prev) => ({
      ...prev,
      [category]: component,
    }))
    setActiveCategory(null)
  }

  const handleRemoveComponent = (category: string) => {
    setSelectedComponents((prev) => {
      const newComponents = { ...prev }
      delete newComponents[category as keyof BuildComponents]
      return newComponents
    })
  }

  const getTotalPrice = () => {
    return Object.values(selectedComponents).reduce((sum, component) => sum + (component?.price || 0), 0)
  }

  const getCompletionPercentage = () => {
    const requiredCategories = componentCategories.filter((cat) => cat.required)
    const selectedRequired = requiredCategories.filter((cat) => selectedComponents[cat.id as keyof BuildComponents])
    return Math.round((selectedRequired.length / requiredCategories.length) * 100)
  }

  return (
    <div className="container py-8 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
      <div className="space-y-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">PC Builder</h1>
          <p className="text-muted-foreground text-lg">Configure your dream PC step by step</p>
        </div>

        <Card className="border-accent/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Build Progress</span>
              <span className="text-sm text-muted-foreground">{getCompletionPercentage()}% Complete</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-500"
                style={{ width: `${getCompletionPercentage()}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {componentCategories.map((category) => {
            const CategoryIcon = category.icon
            const selected = selectedComponents[category.id as keyof BuildComponents]

            return (
              <Card key={category.id} className={selected ? "border-accent/50" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CategoryIcon className="h-6 w-6 text-accent" />
                      <CardTitle className="text-xl">{category.name}</CardTitle>
                      {category.required && (
                        <Badge variant="secondary" className="text-xs">
                          Required
                        </Badge>
                      )}
                    </div>
                    {selected && (
                      <Badge className="bg-accent text-accent-foreground">${selected.price.toFixed(2)}</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {selected ? (
                    <div className="flex items-center gap-4">
                      <img
                        src={selected.image || "/placeholder.svg"}
                        alt={selected.name}
                        className="w-20 h-20 object-cover rounded border"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{selected.name}</p>
                        <p className="text-sm text-muted-foreground">{selected.brand}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setActiveCategory(category.id)}>
                          Change
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveComponent(category.id)}
                          className="text-destructive"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setActiveCategory(category.id)}
                    >
                      Select {category.name}
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="lg:col-span-1">
          <BuildSummary components={selectedComponents} totalPrice={getTotalPrice()} />
        </div>
      </div>

      {activeCategory && (
        <ComponentSelector
          category={activeCategory}
          onSelect={(component) => handleSelectComponent(activeCategory, component)}
          onClose={() => setActiveCategory(null)}
        />
      )}
    </div>
  )
}
