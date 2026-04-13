"use client"

import { useState, useEffect } from "react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, ArrowRight, Loader2, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

const contactInfo = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "1404 W Irving Blvd",
    subValue: "Irving, TX 75061",
  },
  {
    icon: Phone,
    label: "Call or Text",
    value: "(817) 606-7537",
    href: "tel:+18176067537",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@forgedmotorcars.com",
    href: "mailto:info@forgedmotorcars.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat: 9AM – 7PM",
    subValue: "Sunday: By Appointment",
  },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    setHeaderVisible(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <>
      <Navbar />
      <section className="pt-32 pb-24 lg:pb-32 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          {/* Header */}
          <div className={cn(
            "max-w-2xl mb-20 transition-all duration-1000",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              Get In Touch
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-[1.1]">
              Let&apos;s <span className="text-muted-foreground">Talk</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have a question about a vehicle or our services? We&apos;d love to hear from you.
              Visit our showroom or reach out using the form below.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className={cn(
              "transition-all duration-1000 delay-200",
              headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="group p-8 bg-card border border-border hover:border-gold/30 transition-all duration-500"
                  >
                    <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                      <item.icon className="w-7 h-7 text-gold" />
                    </div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-foreground hover:text-gold transition-colors text-lg font-medium"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <>
                        <p className="text-foreground text-lg font-medium">{item.value}</p>
                        {item.subValue && (
                          <p className="text-muted-foreground text-sm mt-1">{item.subValue}</p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="aspect-video bg-card border border-border flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 opacity-10">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                </div>
                <div className="text-center relative z-10">
                  <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors">
                    <MapPin className="w-10 h-10 text-gold" />
                  </div>
                  <p className="text-foreground font-medium text-lg mb-2">1404 W Irving Blvd</p>
                  <p className="text-muted-foreground mb-6">Irving, TX 75061</p>
                  <a
                    href="https://maps.google.com/?q=1404+W+Irving+Blvd+Irving+TX+75061"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gold hover:text-gold/80 transition-colors group/link"
                  >
                    Open in Google Maps
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={cn(
              "bg-card border border-border p-8 lg:p-12 transition-all duration-1000 delay-400",
              headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="font-serif text-3xl text-foreground mb-4">Message Sent!</h3>
                  <p className="text-muted-foreground text-lg mb-8">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="rounded-none border-border hover:border-gold"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-3xl text-foreground mb-2">Send a Message</h2>
                  <p className="text-muted-foreground mb-10">
                    We typically respond within a few hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                          First Name
                        </label>
                        <Input
                          required
                          className="bg-background border-border rounded-none h-14 focus:border-gold focus:ring-0 transition-colors"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                          Last Name
                        </label>
                        <Input
                          required
                          className="bg-background border-border rounded-none h-14 focus:border-gold focus:ring-0 transition-colors"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                          Phone
                        </label>
                        <Input
                          type="tel"
                          className="bg-background border-border rounded-none h-14 focus:border-gold focus:ring-0 transition-colors"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                          Email
                        </label>
                        <Input
                          type="email"
                          required
                          className="bg-background border-border rounded-none h-14 focus:border-gold focus:ring-0 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                        Subject
                      </label>
                      <Input
                        required
                        className="bg-background border-border rounded-none h-14 focus:border-gold focus:ring-0 transition-colors"
                        placeholder="Question about a vehicle"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                        Message
                      </label>
                      <Textarea
                        required
                        className="bg-background border-border rounded-none min-h-[180px] focus:border-gold focus:ring-0 transition-colors resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-gold text-gold-foreground hover:bg-gold/90 rounded-none py-7 text-base group"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
