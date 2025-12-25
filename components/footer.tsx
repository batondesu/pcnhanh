import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent shadow-md" />
              <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                TechForge
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Đối tác đáng tin cậy của bạn cho linh kiện PC cao cấp và PC tùy chỉnh.
            </p>
            <div className="flex gap-3 pt-2">
              <Link 
                href="#" 
                className="h-9 w-9 rounded-lg flex items-center justify-center bg-muted/50 hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link 
                href="#" 
                className="h-9 w-9 rounded-lg flex items-center justify-center bg-muted/50 hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link 
                href="#" 
                className="h-9 w-9 rounded-lg flex items-center justify-center bg-muted/50 hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link 
                href="#" 
                className="h-9 w-9 rounded-lg flex items-center justify-center bg-muted/50 hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-base mb-5">Cửa Hàng</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/products" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Tất Cả Sản Phẩm
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=processors"
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Bộ Vi Xử Lý
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=graphics"
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Card Đồ Họa
                </Link>
              </li>
              <li>
                <Link 
                  href="/pc-builder" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Tạo PC
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-base mb-5">Hỗ Trợ</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/help" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Trung Tâm Trợ Giúp
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Liên Hệ
                </Link>
              </li>
              <li>
                <Link 
                  href="/warranty" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Thông Tin Bảo Hành
                </Link>
              </li>
              <li>
                <Link 
                  href="/returns" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Đổi Trả
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-base mb-5">Công Ty</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/about" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link 
                  href="/careers" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Tuyển Dụng
                </Link>
              </li>
              <li>
                <Link 
                  href="/privacy" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Chính Sách Bảo Mật
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms" 
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 inline-block hover:translate-x-1 transition-transform"
                >
                  Điều Khoản Dịch Vụ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 mt-12 lg:mt-16 pt-8 lg:pt-10 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 TechForge. Bảo lưu mọi quyền.
          </p>
        </div>
      </div>
    </footer>
  )
}
