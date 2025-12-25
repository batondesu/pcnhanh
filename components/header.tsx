import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Search, User, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 shadow-sm flex flex-col items-center justify-center">
      <div className="container flex h-24 items-center justify-between gap-4 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px] w-full">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent shadow-md group-hover:shadow-lg transition-shadow duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              TechForge
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link 
              href="/products" 
              className="px-4 py-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-accent/10 transition-all duration-200 font-medium"
            >
              Products
            </Link>
            <Link 
              href="/pc-builder" 
              className="px-4 py-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-accent/10 transition-all duration-200 font-medium"
            >
              PC Builder
            </Link>
            <Link 
              href="/services" 
              className="px-4 py-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-accent/10 transition-all duration-200 font-medium"
            >
              Services
            </Link>
            <Link 
              href="/support" 
              className="px-4 py-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-accent/10 transition-all duration-200 font-medium"
            >
              Support
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 max-w-sm w-full">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input 
                type="search" 
                placeholder="Search components..." 
                className="pl-10 pr-4 h-9 bg-muted/50 border-border/50 focus:bg-background focus:border-accent/50 transition-all duration-200" 
              />
            </div>
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9 hover:bg-accent/10 transition-colors duration-200"
          >
            <User className="h-5 w-5" />
          </Button>

          <Button 
            variant="ghost" 
            size="icon" 
            className="relative h-9 w-9 hover:bg-accent/10 transition-colors duration-200"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-gradient-to-br from-accent to-primary text-accent-foreground text-xs flex items-center justify-center font-semibold shadow-md">
              0
            </span>
          </Button>

          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden h-9 w-9 hover:bg-accent/10 transition-colors duration-200"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
