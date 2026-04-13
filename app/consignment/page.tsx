"use client"

import { useState, useEffect, useRef } from "react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowRight, ArrowDown, Shield, Globe, DollarSign,
  FileText, Camera, Handshake, Banknote, Megaphone,
  Users, ShieldCheck, Eye, Clock, Loader2, CheckCircle2, CarFront,
} from "lucide-react"
import { cn } from "@/lib/utils"

const highlights = [
  { icon: Shield, label: "100% Secure", desc: "Protected transactions" },
  { icon: Globe, label: "5+ Platforms", desc: "Maximum exposure" },
  { icon: DollarSign, label: "$0 Upfront", desc: "No hidden fees" },
]

const steps = [
  { number: "01", title: "Submit Your Vehicle", description: "Fill out our consignment form with your vehicle details and we'll reach out within 24 hours with a preliminary valuation.", icon: FileText },
  { number: "02", title: "We Handle Everything", description: "Professional photography, detailed listing, and exposure to our network of qualified buyers across Texas and beyond.", icon: Camera },
  { number: "03", title: "We Negotiate For You", description: "Our team handles all buyer inquiries, test drives, and negotiations — you never have to deal with strangers.", icon: Handshake },
  { number: "04", title: "You Get Paid", description: "Once sold, you receive payment quickly. No waiting, no hassle, no strangers showing up to your home.", icon: Banknote },
]

const benefits = [
  { icon: Megaphone, title: "Maximum Exposure", description: "Professional listing on all major automotive platforms" },
  { icon: Users, title: "Qualified Buyers", description: "Access to our pre-qualified buyer network" },
  { icon: DollarSign, title: "No Upfront Costs", description: "We only get paid when you do" },
  { icon: ShieldCheck, title: "Secure Storage", description: "Secure storage and handling at our Irving location" },
  { icon: Eye, title: "Full Transparency", description: "Complete visibility throughout the entire process" },
  { icon: Clock, title: "Fast Results", description: "Average sell time of 14 days or less" },
]

export default function ConsignmentPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [stepsVisible, setStepsVisible] = useState(false)
  const [benefitsVisible, setBenefitsVisible] = useState(false)
  const [formVisible, setFormVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const stepsRef = useRef<HTMLElement>(null)
  const benefitsRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLElement>(null)

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [year, setYear] = useState("")
  const [make, setMake] = useState("")
  const [model, setModel] = useState("")
  const [mileage, setMileage] = useState("")
  const [askingPrice, setAskingPrice] = useState("")
  const [condition, setCondition] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    setIsVisible(true)
    const makeObserver = (setter: (v: boolean) => void) =>
      new IntersectionObserver(([e]) => { if (e.isIntersecting) setter(true) }, { threshold: 0.2 })
    const o1 = makeObserver(setStepsVisible)
    const o2 = makeObserver(setBenefitsVisible)
    const o3 = makeObserver(setFormVisible)
    if (stepsRef.current) o1.observe(stepsRef.current)
    if (benefitsRef.current) o2.observe(benefitsRef.current)
    if (formRef.current) o3.observe(formRef.current)
    return () => { o1.disconnect(); o2.disconnect(); o3.disconnect() }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    const msg = encodeURIComponent(
      `Consignment Request\nName: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}\nVehicle: ${year} ${make} ${model}\nMileage: ${mileage}\nAsking: ${askingPrice}\nCondition: ${condition}\nNotes: ${notes}`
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
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
        <div className="absolute top-32 right-24 w-px h-48 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className={cn("text-gold text-sm tracking-[0.3em] uppercase mb-6 block transition-all duration-1000", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Consignment Program
              </span>
              <h1 className={cn("font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] mb-8 transition-all duration-1000 delay-100", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Sell Smarter.<br />
                <span className="text-muted-foreground">Earn More.</span>
              </h1>
              <p className={cn("text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl transition-all duration-1000 delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                Let Forged Motor Cars handle the sale of your luxury or performance vehicle.
                Our consignment program gets you top dollar without the hassle.
              </p>
              <div className={cn("flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-300", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                <Button onClick={() => document.getElementById("consignment-form")?.scrollIntoView({ behavior: "smooth" })}
                  size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 py-6 text-base group">
                  Get a Free Valuation
                  <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </Button>
              </div>
            </div>

            <div className={cn("space-y-6 transition-all duration-1000 delay-500", isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8")}>
              {highlights.map((item, i) => (
                <div key={i} className="group p-6 bg-card/50 backdrop-blur border border-border hover:border-gold/30 transition-all duration-500 flex items-center gap-6">
                  <div className="w-16 h-16 bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <item.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-foreground mb-1">{item.label}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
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
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">How It Works</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">
              Four Simple <span className="text-muted-foreground">Steps</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div key={i}
                className={cn("relative group transition-all duration-700", stepsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                style={{ transitionDelay: stepsVisible ? `${i * 150}ms` : "0ms" }}>
                <div className="relative z-10 p-8 bg-background border border-border hover:border-gold/30 transition-all duration-500 h-full">
                  <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    <step.icon className="w-7 h-7 text-gold" />
                  </div>
                  <div className="absolute top-6 right-6 text-gold font-serif text-4xl opacity-20 group-hover:opacity-40 transition-opacity">
                    {step.number}
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section ref={benefitsRef} className="py-24 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-card to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={cn("transition-all duration-1000", benefitsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Why Consign With Us</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] mb-6">
                We Treat Your<br />
                Car Like <span className="text-muted-foreground">Our Own</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Our consignment program is designed to get you the best possible price with zero hassle.
                We handle everything from start to finish.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i}
                  className={cn("group p-6 bg-card border border-border hover:border-gold/30 transition-all duration-700", benefitsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                  style={{ transitionDelay: benefitsVisible ? `${i * 100}ms` : "0ms" }}>
                  <div className="w-12 h-12 bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <b.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-foreground font-medium mb-2 group-hover:text-gold transition-colors">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      {isSubmitted ? (
        <section id="consignment-form" className="py-24 lg:py-32 bg-card">
          <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
            <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-gold" />
            </div>
            <h2 className="font-serif text-4xl text-foreground mb-6">Thank You!</h2>
            <p className="text-muted-foreground text-xl leading-relaxed mb-8">
              We&apos;ve received your submission and will contact you within 24 hours.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-none border-border hover:border-gold">
              Submit Another Vehicle
            </Button>
          </div>
        </section>
      ) : (
        <section ref={formRef} id="consignment-form" className="py-24 lg:py-32 bg-card relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
          <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
            <div className={cn("text-center mb-16 transition-all duration-1000", formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Get Started</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">
                Submit Your <span className="text-muted-foreground">Vehicle</span>
              </h2>
            </div>
            <div className={cn("bg-background border border-border p-8 lg:p-12 transition-all duration-1000 delay-200", formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <div className="flex items-center gap-4 mb-10 pb-8 border-b border-border">
                <div className="w-14 h-14 bg-gold/10 flex items-center justify-center">
                  <CarFront className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-foreground">Consignment Request</h3>
                  <p className="text-muted-foreground text-sm">Get your free vehicle valuation.</p>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Your Information</h4>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-3">First Name</label>
                      <Input value={firstName} onChange={e => setFirstName(e.target.value)} required className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Last Name</label>
                      <Input value={lastName} onChange={e => setLastName(e.target.value)} className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="Doe" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Phone Number</label>
                      <Input value={phone} onChange={e => setPhone(e.target.value)} type="tel" required className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="(817) 000-0000" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Email Address</label>
                      <Input value={email} onChange={e => setEmail(e.target.value)} type="email" className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="john@email.com" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Vehicle Details</h4>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-3">Year</label>
                      <Input value={year} onChange={e => setYear(e.target.value)} required className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="2023" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Make</label>
                      <Input value={make} onChange={e => setMake(e.target.value)} required className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="Porsche" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Model</label>
                      <Input value={model} onChange={e => setModel(e.target.value)} required className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="911 GT3" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Mileage</label>
                      <Input value={mileage} onChange={e => setMileage(e.target.value)} className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="15,000" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Asking Price</label>
                      <Input value={askingPrice} onChange={e => setAskingPrice(e.target.value)} className="bg-card border-border rounded-none h-14 focus-visible:border-gold focus-visible:ring-0" placeholder="$150,000" />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-3">Condition</label>
                      <Select onValueChange={setCondition}>
                        <SelectTrigger className="bg-card border-border rounded-none h-14 focus:ring-0">
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="excellent">Excellent</SelectItem>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-6">Additional Notes</h4>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} className="bg-card border-border rounded-none min-h-[150px] focus-visible:border-gold focus-visible:ring-0 resize-none" placeholder="Any modifications, service history, or special features..." />
                </div>
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full bg-gold text-gold-foreground hover:bg-gold/90 rounded-none py-7 text-base group">
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Submitting...</>
                  ) : (
                    <>Submit for Valuation<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  )
}
