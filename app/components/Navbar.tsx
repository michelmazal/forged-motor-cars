"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Inventory", href: "/inventory" },
  { name: "Consignment", href: "/consignment" },
  { name: "Find My Car", href: "/find-my-car" },
  { name: "About", href: "/about-us" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 border border-gold/50 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
                <span className="text-gold font-serif text-xl font-bold">F</span>
              </div>
            </div>
            <span className="text-foreground font-serif text-xl tracking-wider hidden sm:block">
              FORGED
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-foreground text-sm tracking-wide uppercase transition-colors duration-300 line-animate"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="tel:+18176067537"
              className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">(817) 606-7537</span>
            </Link>
            <Link href="/contact">
              <Button className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-6">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-foreground p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-md border-b border-border transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col px-6 py-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground py-3 text-sm tracking-wide uppercase transition-colors duration-300 border-b border-border/50 last:border-0"
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <Link
              href="tel:+18176067537"
              className="flex items-center gap-2 text-muted-foreground py-2"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">(817) 606-7537</span>
            </Link>
            <Link href="/contact">
              <Button className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none w-full">
                Contact Us
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
