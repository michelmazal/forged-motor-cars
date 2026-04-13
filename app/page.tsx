"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { cn } from "@/lib/utils"
import { urlFor } from "@/sanity/lib/image"
import { client } from "@/sanity/lib/client"
import { FEATURED_VEHICLES_QUERY } from "@/sanity/lib/queries"

const BRANDS = [
  "BMW", "MERCEDES-BENZ", "PORSCHE", "LEXUS", "AUDI",
  "TESLA", "CADILLAC", "LAND ROVER", "FERRARI", "LAMBORGHINI",
]

function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div ref={ref} className="text-4xl lg:text-5xl font-serif text-gold">
      {prefix}{count}{suffix}
    </div>
  )
}

export default function HomePage() {
  const [featuredVehicles, setFeaturedVehicles] = useState<any[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    client.fetch(FEATURED_VEHICLES_QUERY).then(setFeaturedVehicles)
    if (videoRef.current) videoRef.current.playbackRate = 0.75
  }, [])

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video background */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b07167bb0eb0251552a83e_5309381-hd_1920_1080_25fps_poster.0000000.jpg"
        >
          <source
            src="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b07167bb0eb0251552a83e_5309381-hd_1920_1080_25fps_mp4.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
              <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
                Irving, Texas &middot; Est. 2026
              </span>
            </div>

            <h1 className="animate-fade-up" style={{ animationDelay: "400ms" }}>
              <span className="block font-serif text-5xl md:text-7xl lg:text-8xl text-foreground leading-[1.1] mb-2">
                Precision
              </span>
              <span className="block font-serif text-5xl md:text-7xl lg:text-8xl text-foreground leading-[1.1] mb-2">
                Curated.
              </span>
              <span className="block font-serif text-5xl md:text-7xl lg:text-8xl text-gradient leading-[1.1]">
                Uncompromised.
              </span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed animate-fade-up"
              style={{ animationDelay: "600ms" }}>
              Every vehicle in our collection is hand-selected for those who refuse to settle.
              No pressure. No hidden fees. Just the right car.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up"
              style={{ animationDelay: "800ms" }}>
              <Link href="/inventory">
                <Button size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 py-6 text-base group w-full sm:w-auto">
                  View Inventory
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/find-my-car">
                <Button size="lg" variant="outline" className="border-foreground/30 text-foreground hover:bg-foreground/10 rounded-none px-8 py-6 text-base w-full sm:w-auto">
                  Find My Car
                </Button>
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-8 md:gap-12 animate-fade-up"
              style={{ animationDelay: "1000ms" }}>
              {[
                { value: "500+", label: "Vehicles Sold" },
                { value: "$0", label: "Hidden Fees" },
                { value: "5+", label: "Platforms" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-serif text-gold">{stat.value}</span>
                  <span className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <Link href="#inventory" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ── Brand ticker ── */}
      <section className="py-12 border-y border-border/50 bg-background/50 backdrop-blur-sm overflow-hidden">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-scroll">
            <div className="flex shrink-0">
              {BRANDS.map((brand, i) => (
                <div key={`a-${i}`} className="flex items-center justify-center px-12 md:px-16">
                  <span className="text-muted-foreground/60 text-sm md:text-base tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:text-gold transition-colors duration-300 cursor-default">
                    {brand}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex shrink-0" aria-hidden>
              {BRANDS.map((brand, i) => (
                <div key={`b-${i}`} className="flex items-center justify-center px-12 md:px-16">
                  <span className="text-muted-foreground/60 text-sm md:text-base tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:text-gold transition-colors duration-300 cursor-default">
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Vehicles ── */}
      <section id="inventory" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Collection</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
                Featured Vehicles
              </h2>
            </div>
            <Link href="/inventory" className="text-muted-foreground hover:text-gold transition-colors text-sm tracking-wide uppercase flex items-center gap-2 group">
              View All Inventory
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {featuredVehicles && featuredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {featuredVehicles.map((vehicle: any, index: number) => {
                const imageUrl = vehicle.image
                  ? urlFor(vehicle.image).width(index === 0 ? 1400 : 800).height(index === 0 ? 600 : 500).url()
                  : null

                const badge = vehicle.available === false
                  ? "Sold"
                  : vehicle.badge || (vehicle.featured ? "Featured" : null)

                return (
                  <Link
                    key={vehicle._id}
                    href={`/inventory/${vehicle.slug.current}`}
                    className={cn(
                      "group relative bg-card overflow-hidden card-hover cursor-pointer block",
                      index === 0 && "md:col-span-2"
                    )}
                    onMouseEnter={() => setHoveredId(vehicle._id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    {/* Image */}
                    <div className={cn(
                      "relative overflow-hidden",
                      index === 0 ? "aspect-[21/9]" : "aspect-[16/10]"
                    )}>
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes={index === 0 ? "100vw" : "50vw"}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-card" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                      {/* Badge */}
                      {badge && (
                        <div className={cn(
                          "absolute top-4 left-4 px-3 py-1 text-xs uppercase tracking-wider font-medium",
                          badge === "Sold"
                            ? "bg-destructive text-destructive-foreground"
                            : "bg-gold text-gold-foreground"
                        )}>
                          {badge}
                        </div>
                      )}

                      {/* Hover arrow */}
                      <div className={cn(
                        "absolute top-4 right-4 transition-all duration-300",
                        hoveredId === vehicle._id ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                      )}>
                        <div className="w-9 h-9 rounded-full bg-foreground/90 flex items-center justify-center">
                          <ArrowUpRight className="w-4 h-4 text-background" />
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6 lg:p-8">
                      <p className="text-muted-foreground text-sm mb-1">{vehicle.year}</p>
                      <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-2">
                        {vehicle.make} {vehicle.model}
                        {vehicle.trim && <span className="text-muted-foreground ml-2 text-xl">{vehicle.trim}</span>}
                      </h3>
                      <p className="text-gold text-xl lg:text-2xl font-medium">
                        ${vehicle.price?.toLocaleString()}
                      </p>

                      {/* Specs */}
                      <div className={cn(
                        "flex flex-wrap gap-6 mt-6 pt-6 border-t border-border transition-opacity duration-300",
                        hoveredId === vehicle._id ? "opacity-100" : "opacity-60"
                      )}>
                        <span className="text-muted-foreground text-sm">{vehicle.mileage?.toLocaleString()} mi</span>
                        {vehicle.drivetrain && <span className="text-muted-foreground text-sm">{vehicle.drivetrain}</span>}
                        {vehicle.bodyStyle && <span className="text-muted-foreground text-sm">{vehicle.bodyStyle}</span>}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-20 border border-border">
              <p className="text-muted-foreground text-sm">
                No featured vehicles yet — add some in{" "}
                <a href="/studio" className="text-gold hover:underline">Sanity Studio</a>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Consignment Preview ── */}
      <section className="py-24 lg:py-32 bg-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Consignment Program</span>
              <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-foreground leading-tight mb-6">
                Sell Smarter.<br />
                <span className="text-muted-foreground">Earn More.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Don&apos;t trade it in for less than it&apos;s worth. Our consignment program puts you in
                control of the sale price while we handle everything else.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Professional photography in our facility.",
                  "Listed on CarGurus, Cars.com, Carfax & Autotrader",
                  "We handle all buyer financing",
                  "Serious inquiries only — no tire kickers",
                  "$0 upfront cost to you",
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-gold mt-1">—</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link href="/consignment">
                <Button size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 py-6 text-base group">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: 0, prefix: "$", suffix: "", label: "upfront cost" },
                { value: 100, prefix: "", suffix: "%", label: "secure" },
                { value: 5, prefix: "", suffix: "+", label: "platforms" },
                { value: 100, prefix: "", suffix: "%", label: "you control price" },
              ].map((stat) => (
                <div key={stat.label} className="bg-background/50 border border-border p-8 text-center">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-16 border-t border-border">
            <blockquote className="text-xl lg:text-2xl text-muted-foreground font-serif italic max-w-3xl">
              &ldquo;Most trade-in offers undervalue your vehicle by thousands. With consignment, you&apos;re in control.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── Why Forged ── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Why Forged</span>
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-foreground leading-tight">
              A Different Kind<br />
              <span className="text-muted-foreground">of Dealership</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We built Forged Motor Cars because the traditional dealership experience is broken.
              Long waits, pressure tactics, and inflated prices have no place here.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                number: "01",
                title: "Hand Selected Inventory",
                description: "Every vehicle is personally vetted. If it doesn't meet our standards, it doesn't make the lot.",
              },
              {
                number: "02",
                title: "True Market Pricing",
                description: "We research every vehicle thoroughly. You get fair market value — no negotiating required.",
              },
              {
                number: "03",
                title: "Professional Photography",
                description: "Every car photographed in our facility so you see exactly what you're getting.",
              },
            ].map((feature) => (
              <div key={feature.number} className="group relative p-8 lg:p-10 bg-card border border-border hover:border-gold/30 transition-all duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-gold font-serif text-4xl opacity-30 group-hover:opacity-100 transition-opacity">
                    {feature.number}
                  </span>
                  <div className="h-px flex-1 bg-border group-hover:bg-gold/30 transition-colors" />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
