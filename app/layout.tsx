import type React from "react"
import type { Metadata } from "next"
import { Baloo_2 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
const baloo = Baloo_2({ subsets: ["latin"] })
export const metadata: Metadata = {
  title: "TechForge - Build Your Dream PC",
  description: "Premium computer components and custom PC building services",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${baloo.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
