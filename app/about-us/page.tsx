"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Award, Users, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

const values = [
  { icon: Target, title: "Our Mission", description: "To redefine the car buying experience by offering hand-selected vehicles with complete transparency, fair pricing, and exceptional service." },
  { icon: Award, title: "Our Standards", description: "Every vehicle in our inventory undergoes rigorous inspection. We only accept vehicles that meet our exacting standards for quality and condition." },
  { icon: Users, title: "Our Promise", description: "No pressure, no hidden fees, no games. Just honest conversations about finding you the perfect vehicle at a fair price." },
]

const stats = [
  { value: "500+", label: "Vehicles Sold" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "Irving", label: "Texas Based" },
  { value: "$0", label: "Hidden Fees" },
]

export default function AboutUsPage() {
  const [heroVisible, setHeroVisible] = useState(false)
  const [valuesVisible, setValuesVisible] = useState(false)
  const valuesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setHeroVisible(true)
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setValuesVisible(true) },
      { threshold: 0.2 }
    )
    if (valuesRef.current) observer.observe(valuesRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />

      <section className="pt-32 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* ── Hero ── */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <span className={cn("text-gold text-sm tracking-[0.3em] uppercase mb-4 block transition-all duration-1000", heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Our Story
              </span>
              <h1 className={cn("font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-8 leading-[1.1] transition-all duration-1000 delay-100", heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Built on Passion.<br />
                <span className="text-muted-foreground">Driven by Integrity.</span>
              </h1>
              <div className={cn("space-y-6 text-muted-foreground text-lg leading-relaxed transition-all duration-1000 delay-200", heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                <p>
                  We built Forged Motor Cars because the traditional dealership experience is broken.
                  Long waits, pressure tactics, and inflated prices have no place here.
                </p>
                <p>
                  Every car we sell is hand-selected, transparently priced, and backed by our
                  personal commitment to your satisfaction. Buying a car should feel as premium as the car itself.
                </p>
              </div>
              <div className={cn("mt-10 transition-all duration-1000 delay-300", heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                <Link href="/inventory">
                  <Button size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 py-6 text-base group">
                    View Our Inventory
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className={cn("relative transition-all duration-1000 delay-500", heroVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8")}>
              <div className="aspect-[4/3] bg-card border border-border flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent" />
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-gold/30 via-gold/10 to-transparent" />
                <div className="absolute bottom-0 right-0 w-1/2 h-px bg-gradient-to-l from-gold/30 via-gold/10 to-transparent" />
                <span className="font-serif text-[120px] text-gold/10 italic leading-none select-none">F</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 -z-10" />
              <div className="absolute -top-3 -left-3 w-10 h-10 border-l-2 border-t-2 border-gold" />
            </div>
          </div>

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 py-16 border-y border-border">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl lg:text-5xl font-serif text-gold mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* ── Values ── */}
          <div ref={valuesRef} className="mb-32">
            <div className={cn("text-center mb-16 transition-all duration-1000", valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">What Drives Us</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground">
                Our <span className="text-muted-foreground">Values</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <div key={i}
                  className={cn("group p-10 bg-card border border-border hover:border-gold/30 transition-all duration-700", valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                  style={{ transitionDelay: valuesVisible ? `${i * 150}ms` : "0ms" }}>
                  <div className="w-16 h-16 bg-gold/10 flex items-center justify-center mb-8 group-hover:bg-gold/20 transition-colors">
                    <value.icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground mb-4 group-hover:text-gold transition-colors">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Story quote ── */}
          <div className="relative">
            <div className="absolute -top-8 -left-8 w-24 h-24 border border-gold/20" />
            <div className="bg-card border border-border p-10 lg:p-20 relative">
              <div className="max-w-3xl mx-auto">
                <Quote className="w-16 h-16 text-gold/20 mb-8" />
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Story</span>
                <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-10">Founded on a Simple Belief</h2>
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                  <p>Forged Motor Cars was born in Irving, Texas from a simple belief: buying a luxury or performance vehicle should be as remarkable as the car itself.</p>
                  <p>We&apos;ve seen firsthand how the traditional dealership model fails customers — pushy salespeople, hidden fees, and the constant feeling of being taken advantage of. We knew there had to be a better way.</p>
                  <p>That&apos;s why we built Forged. Every vehicle is personally selected, thoroughly inspected, and honestly priced. We treat every customer like we&apos;d want to be treated — with respect, transparency, and genuine care for finding you the right car.</p>
                </div>
                <div className="mt-12 pt-12 border-t border-border">
                  <p className="text-foreground font-serif text-2xl italic mb-4">&ldquo;The right car, the right price, the right way.&rdquo;</p>
                  <p className="text-gold text-sm uppercase tracking-wider">— The Forged Team</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}
