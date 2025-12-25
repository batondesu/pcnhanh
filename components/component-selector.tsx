"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search } from "lucide-react"
import type { Component } from "@/components/pc-builder-configurator"

// Mock data for demonstration
const mockComponents: Record<string, Component[]> = {
  cpu: [
    {
      id: "cpu-1",
      name: "Intel Core i9-14900K",
      price: 589.99,
      brand: "Intel",
      image: "/intel-processor-i9.jpg",
      specs: { Cores: "24", "Base Clock": "3.2 GHz", "Boost Clock": "6.0 GHz", Socket: "LGA1700" },
    },
    {
      id: "cpu-2",
      name: "AMD Ryzen 9 7950X",
      price: 549.99,
      brand: "AMD",
      image: "/amd-ryzen-9-processor.jpg",
      specs: { Cores: "16", "Base Clock": "4.5 GHz", "Boost Clock": "5.7 GHz", Socket: "AM5" },
    },
    {
      id: "cpu-3",
      name: "Intel Core i7-14700K",
      price: 409.99,
      brand: "Intel",
      image: "/intel-i7-processor.jpg",
      specs: { Cores: "20", "Base Clock": "3.4 GHz", "Boost Clock": "5.6 GHz", Socket: "LGA1700" },
    },
  ],
  gpu: [
    {
      id: "gpu-1",
      name: "NVIDIA RTX 4090",
      price: 1599.99,
      brand: "NVIDIA",
      image: "/nvidia-rtx-4090-graphics-card.jpg",
      specs: { Memory: "24GB GDDR6X", "Boost Clock": "2.52 GHz", TDP: "450W", Interface: "PCIe 4.0 x16" },
    },
    {
      id: "gpu-2",
      name: "AMD Radeon RX 7900 XTX",
      price: 999.99,
      brand: "AMD",
      image: "/amd-radeon-rx-7900-xtx.jpg",
      specs: { Memory: "24GB GDDR6", "Boost Clock": "2.5 GHz", TDP: "355W", Interface: "PCIe 4.0 x16" },
    },
    {
      id: "gpu-3",
      name: "NVIDIA RTX 4080",
      price: 1199.99,
      brand: "NVIDIA",
      image: "/nvidia-rtx-4080.jpg",
      specs: { Memory: "16GB GDDR6X", "Boost Clock": "2.51 GHz", TDP: "320W", Interface: "PCIe 4.0 x16" },
    },
  ],
  motherboard: [
    {
      id: "mb-1",
      name: "ASUS ROG MAXIMUS Z790 HERO",
      price: 629.99,
      brand: "ASUS",
      image: "/asus-rog-motherboard.jpg",
      specs: { Socket: "LGA1700", Chipset: "Z790", "Memory Slots": "4 x DDR5", "M.2 Slots": "5" },
    },
    {
      id: "mb-2",
      name: "MSI MPG X670E CARBON",
      price: 479.99,
      brand: "MSI",
      image: "/msi-motherboard.jpg",
      specs: { Socket: "AM5", Chipset: "X670E", "Memory Slots": "4 x DDR5", "M.2 Slots": "4" },
    },
  ],
  ram: [
    {
      id: "ram-1",
      name: "Corsair Vengeance 32GB (2x16GB) DDR5",
      price: 119.99,
      brand: "Corsair",
      image: "/corsair-ram-memory-modules.jpg",
      specs: { Capacity: "32GB", Speed: "6000 MHz", Latency: "CL36", Type: "DDR5" },
    },
    {
      id: "ram-2",
      name: "G.SKILL Trident Z5 64GB (2x32GB) DDR5",
      price: 229.99,
      brand: "G.SKILL",
      image: "/gskill-trident-ram.jpg",
      specs: { Capacity: "64GB", Speed: "6400 MHz", Latency: "CL32", Type: "DDR5" },
    },
  ],
  storage: [
    {
      id: "storage-1",
      name: "Samsung 990 PRO 2TB NVMe",
      price: 179.99,
      brand: "Samsung",
      image: "/samsung-nvme-ssd.jpg",
      specs: { Capacity: "2TB", Interface: "PCIe 4.0 x4", "Read Speed": "7450 MB/s", "Write Speed": "6900 MB/s" },
    },
    {
      id: "storage-2",
      name: "WD Black SN850X 4TB NVMe",
      price: 349.99,
      brand: "Western Digital",
      image: "/wd-black-nvme.jpg",
      specs: { Capacity: "4TB", Interface: "PCIe 4.0 x4", "Read Speed": "7300 MB/s", "Write Speed": "6600 MB/s" },
    },
  ],
  psu: [
    {
      id: "psu-1",
      name: "Corsair RM1000x 1000W 80+ Gold",
      price: 189.99,
      brand: "Corsair",
      image: "/corsair-power-supply.jpg",
      specs: { Wattage: "1000W", Efficiency: "80+ Gold", Modular: "Fully Modular", Warranty: "10 Years" },
    },
    {
      id: "psu-2",
      name: "EVGA SuperNOVA 850W 80+ Platinum",
      price: 149.99,
      brand: "EVGA",
      image: "/evga-power-supply.jpg",
      specs: { Wattage: "850W", Efficiency: "80+ Platinum", Modular: "Fully Modular", Warranty: "10 Years" },
    },
  ],
  case: [
    {
      id: "case-1",
      name: "Lian Li O11 Dynamic EVO",
      price: 169.99,
      brand: "Lian Li",
      image: "/lian-li-pc-case.jpg",
      specs: { Type: "Mid Tower", Color: "Black", "Radiator Support": "360mm", "USB Ports": "2x USB 3.2 Gen 2" },
    },
    {
      id: "case-2",
      name: "Fractal Design Meshify 2",
      price: 149.99,
      brand: "Fractal Design",
      image: "/fractal-design-case.jpg",
      specs: { Type: "Mid Tower", Color: "Black", "Radiator Support": "420mm", "USB Ports": "2x USB 3.0" },
    },
  ],
  cooling: [
    {
      id: "cooling-1",
      name: "NZXT Kraken Z73 RGB 360mm AIO",
      price: 289.99,
      brand: "NZXT",
      image: "/nzxt-aio-cooler.jpg",
      specs: { Type: "Liquid", "Radiator Size": "360mm", "Fan Speed": "500-2000 RPM", RGB: "Yes" },
    },
    {
      id: "cooling-2",
      name: "Noctua NH-D15 chromax.black",
      price: 119.99,
      brand: "Noctua",
      image: "/noctua-cpu-cooler.jpg",
      specs: { Type: "Air", Height: "165mm", "Fan Speed": "300-1500 RPM", RGB: "No" },
    },
  ],
}

interface ComponentSelectorProps {
  category: string
  onSelect: (component: Component) => void
  onClose: () => void
}

export function ComponentSelector({ category, onSelect, onClose }: ComponentSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const components = mockComponents[category] || []

  const filteredComponents = components.filter(
    (component) =>
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.brand.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Select Component</DialogTitle>
          <DialogDescription>Choose the perfect component for your build</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-4">
            {filteredComponents.map((component) => (
              <Card key={component.id} className="hover:border-accent/50 transition-all cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <img
                      src={component.image || "/placeholder.svg"}
                      alt={component.name}
                      className="w-32 h-32 object-cover rounded border"
                    />

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                          {component.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{component.brand}</p>
                      </div>

                      {component.specs && (
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(component.specs).map(([key, value]) => (
                            <div key={key} className="text-sm">
                              <span className="text-muted-foreground">{key}:</span>{" "}
                              <span className="font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        <div className="text-2xl font-bold text-accent">${component.price.toFixed(2)}</div>
                        <Button onClick={() => onSelect(component)}>Select Component</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredComponents.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">No components found matching your search.</div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
