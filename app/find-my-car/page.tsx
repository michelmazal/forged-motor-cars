"use client"

import { useState, useEffect, useRef } from "react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight, Search, MapPin, Clock, Award,
  FileSearch, Globe2, Truck, Loader2, CheckCircle2, Car,
} from "lucide-react"
import { cn } from "@/lib/utils"

const heroFeatures = [
  { icon: MapPin, label: "Nationwide", value: "Access to the entire US market" },
  { icon: Clock, label: "7-21 Days", value: "Average time to find your car" },
  { icon: Award, label: "Inspected", value: "Every vehicle thoroughly checked" },
]

const steps = [
  { number: "01", title: "Tell Us What You Want", description: "Fill out our Find My Car form with your specifications — make, model, year range, color, options, and budget.", icon: FileSearch },
  { number: "02", title: "We Search Nationwide", description: "Our team taps into dealer networks, wholesale auctions, and private collections across the entire country.", icon: Globe2 },
  { number: "03", title: "We Bring It To You", description: "Once located, we handle transport, inspection, and paperwork. Pick it up at our Irving location or we deliver.", icon: Truck },
]

const stats = [
  { value: 200, suffix: "+", label: "Vehicles Sourced", description: "For satisfied clients" },
  { value: 7, suffix: "–21", label: "Days Average", description: "To find your car" },
  { value: 100, suffix: "%", label: "Satisfaction Rate", description: "5-star reviews" },
  { value: 0, prefix: "$", suffix: "", label: "Finder's Fee", description: "It's on us" },
]

function AnimatedCounter({ value, prefix = "", suffix }: { value: number; prefix?: string; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) { setCount(value); clearInterval(timer) }
            else setCount(Math.floor(current))
          }, 2000 / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return <div ref={ref} className="text-5xl lg:text-6xl font-serif text-gold">{prefix}{count}{suffix}</div>
}

export default function FindMyCarPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [stepsVisible, setStepsVisible] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const [formVisible, setFormVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const stepsRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLElement>(null)

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [make, setMake] = useState("")
  const [model, setModel] = useState("")
  const [yearFrom, setYearFrom] = useState("")
  const [yearTo, setYearTo] = useState("")
  const [maxBudget, setMaxBudget] = useState("")
  const [maxMileage, setMaxMileage] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    setIsVisible(true)
    const makeObs = (setter: (v: boolean) => void) =>
      new IntersectionObserver(([e]) => { if (e.isIntersecting) setter(true) }, { threshold: 0.2 })
    const o1 = makeObs(setStepsVisible)
    const o2 = makeObs(setStatsVisible)
    const o3 = makeObs(setFormVisible)
    if (stepsRef.current) o1.observe(stepsRef.current)
    if (statsRef.current) o2.observe(statsRef.current)
    if (formRef.current) o3.observe(formRef.current)
    return () => { o1.disconnect(); o2.disconnect(); o3.disconnect() }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    const msg = encodeURIComponent(
      `Find My Car Request\nName: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}\nVehicle: ${make} ${model}\nYear: ${yearFrom}–${yearTo}\nBudget: ${maxBudget}\nMax Mileage: ${maxMileage}\nNotes: ${notes}`
    )
    window.location.href = `sms:+18176067537&body=${msg}`
    setTimeout(() => { setIsSubmitting(false); setIsSubmitted(true) }, 500)
  }

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="pt-32 pb-24 lg:pb-32 relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-background" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-gold/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
        <div className="absolute top-1/2 left-12 w-px h-64 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden xl:block -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className={cn("text-gold text-sm tracking-[0.3em] uppercase mb-6 block transition-all duration-1000", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Concierge Service
              </span>
              <h1 className={cn("font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] mb-8 transition-all duration-1000 delay-100", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Can&apos;t Find<br />
                What You&apos;re<br />
                <span className="text-muted-foreground">Looking For?</span>
              </h1>
              <p className={cn("text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl transition-all duration-1000 delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Tell us your dream car and we&apos;ll source it for you. Our network of dealers, auctions,
                and private sellers spans the entire country. If it exists, we&apos;ll find it.
              </p>
              <div className={cn("transition-all duration-1000 delay-300", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                <Button onClick={() => document.getElementById("find-my-car-form")?.scrollIntoView({ behavior: "smooth" })}
                  size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 py-6 text-base group">
                  Start Your Search
                  <Search className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className={cn("space-y-6 transition-all duration-1000 delay-500", isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8")}>
              {heroFeatures.map((item, i) => (
                <div key={i} className="group p-6 bg-card/50 backdrop-blur border border-border hover:border-gold/30 transition-all duration-500 flex items-center gap-6">
                  <div className="w-16 h-16 bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <item.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-foreground mb-1">{item.label}</h3>
                    <p className="text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section ref={stepsRef} className="py-24 lg:py-32 bg-card relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Process</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">
              How We <span className="text-muted-foreground">Find It</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div key={i}
                className={cn("relative group transition-all duration-700", stepsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                style={{ transitionDelay: stepsVisible ? `${i * 150}ms` : "0ms" }}>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-14 left-full w-full h-px z-0">
                    <div className={cn("h-full bg-gradient-to-r from-gold/50 to-gold/10 transition-all duration-1000 delay-500", stepsVisible ? "w-full" : "w-0")} />
                  </div>
                )}
                <div className="relative z-10 p-10 bg-background border border-border hover:border-gold/30 transition-all duration-500 h-full">
                  <div className="w-16 h-16 bg-gold/10 flex items-center justify-center mb-8 group-hover:bg-gold/20 transition-colors">
                    <step.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div className="absolute top-8 right-8 text-gold font-serif text-5xl opacity-20 group-hover:opacity-40 transition-opacity">
                    {step.number}
                  </div>
                  <h3 className="font-serif text-2xl text-foreground mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      {isSubmitted ? (
        <section id="find-my-car-form" className="py-24 lg:py-32 bg-background">
          <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
            <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-gold" />
            </div>
            <h2 className="font-serif text-4xl text-foreground mb-6">Request Submitted!</h2>
            <p className="text-muted-foreground text-xl leading-relaxed mb-8">
              We&apos;ve received your search request and will begin looking immediately.
              Expect to hear from us within 48 hours.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-none border-border hover:border-gold">
              Submit Another Request
            </Button>
          </div>
        </section>
      ) : (
        <section ref={formRef} id="find-my-car-form" className="py-24 lg:py-32 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
          <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
            <div className={cn("text-center mb-16 transition-all duration-1000", formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Get Started</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">
                Tell Us Your <span className="text-muted-foreground">Dream Car</span>
              </h2>
            </div>
            <div className={cn("bg-card border border-border p-8 lg:p-12 transition-all duration-1000 delay-200", formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <div className="flex items-center gap-4 mb-10 pb-8 border-b border-border">
                <div className="w-14 h-14 bg-gold/10 flex items-center justify-center">
                  <Car className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-foreground">Vehicle Search Request</h3>
                  <p className="text-muted-foreground text-sm">We&apos;ll find your perfect match.</p>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Your Information</h4>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-3">First Name</label>
                      <Input value={firstName} onChange={e => setFirstName(e.target.value)} required className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Last Name</label>
                      <Input value={lastName} onChange={e => setLastName(e.target.value)} className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="Doe" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Phone</label>
                      <Input value={phone} onChange={e => setPhone(e.target.value)} type="tel" required className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="(817) 000-0000" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Email</label>
                      <Input value={email} onChange={e => setEmail(e.target.value)} type="email" className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="john@email.com" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Vehicle Details</h4>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-3">Make</label>
                      <Input value={make} onChange={e => setMake(e.target.value)} required className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="Porsche" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Model</label>
                      <Input value={model} onChange={e => setModel(e.target.value)} required className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="911 GT3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6">
                    <div>
                      <label className="block text-sm text-foreground mb-3">Year (From)</label>
                      <Input value={yearFrom} onChange={e => setYearFrom(e.target.value)} className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="2020" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Year (To)</label>
                      <Input value={yearTo} onChange={e => setYearTo(e.target.value)} className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="2024" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Max Budget</label>
                      <Input value={maxBudget} onChange={e => setMaxBudget(e.target.value)} className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="$200,000" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Max Mileage</label>
                      <Input value={maxMileage} onChange={e => setMaxMileage(e.target.value)} className="bg-background border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="20,000" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Preferences</h4>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} className="bg-background border-border rounded-none min-h-[150px] focus-visible:border-gold focus-visible:ring-0 resize-none" placeholder="Specific colors, packages, or options (e.g., 'Chalk exterior, PDK, Sport Chrono')" />
                </div>
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full bg-gold text-gold-foreground hover:bg-gold/90 rounded-none py-7 text-base group">
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Submitting Request...</>
                  ) : (
                    <>Submit Search Request<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* ── Stats ── */}
      <section ref={statsRef} className="py-24 lg:py-32 bg-card relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={cn("transition-all duration-1000", statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Track Record</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6 leading-[1.1]">
                We&apos;ve Sourced Over<br />
                <span className="text-muted-foreground">200 Vehicles</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our concierge service is completely free — you only pay the agreed purchase price.
                No finder&apos;s fees, no hidden costs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i}
                  className={cn("group p-8 bg-background border border-border hover:border-gold/30 transition-all duration-700 text-center", statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                  style={{ transitionDelay: statsVisible ? `${i * 100}ms` : "0ms" }}>
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  <p className="text-foreground font-medium mt-3 group-hover:text-gold transition-colors">{stat.label}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
