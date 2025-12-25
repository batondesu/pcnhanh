import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, HardDrive, Monitor, Microscope as Microchip, Fan, Zap } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    name: "Processors",
    icon: Cpu,
    count: 45,
    color: "text-accent",
  },
  {
    name: "Graphics Cards",
    icon: Microchip,
    count: 67,
    color: "text-primary",
  },
  {
    name: "Storage",
    icon: HardDrive,
    count: 89,
    color: "text-accent",
  },
  {
    name: "Monitors",
    icon: Monitor,
    count: 54,
    color: "text-primary",
  },
  {
    name: "Cooling",
    icon: Fan,
    count: 38,
    color: "text-accent",
  },
  {
    name: "Power Supply",
    icon: Zap,
    count: 42,
    color: "text-primary",
  },
]

export function ProductCategories() {
  return (
    <section className="container py-16 md:py-24 lg:py-28 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
      <div className="space-y-4 text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Mua Sắm Theo Danh Mục
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Khám phá bộ sưu tập linh kiện PC cao cấp của chúng tôi
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {categories.map((category, index) => (
          <Link 
            key={category.name} 
            href={`/products?category=${category.name.toLowerCase()}`}
            className="animate-in fade-in slide-in-from-bottom-8"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Card className="group hover:border-accent/50 transition-all duration-300 cursor-pointer h-full hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1 border-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                    <category.icon className={`h-8 w-8 ${category.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-full">
                    {category.count} sản phẩm
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardTitle className="text-xl group-hover:text-accent transition-colors duration-300 font-semibold">
                  {category.name}
                </CardTitle>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
