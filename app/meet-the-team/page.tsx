"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { Button } from "@/components/ui/button"
import { Mail, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const team = [
  {
    name: "Marcus Reyes",
    role: "Founder & General Manager",
    bio: "With over 12 years in luxury automotive, Marcus founded Forged Motor Cars to bring a better buying experience to DFW. His eye for exceptional vehicles is unmatched.",
    initials: "MR",
  },
  {
    name: "Jordan Davis",
    role: "Sales & Acquisitions",
    bio: "Jordan handles everything from client relationships to sourcing inventory. If there's a car out there worth buying, Jordan knows where to find it.",
    initials: "JD",
  },
  {
    name: "Alexis Torres",
    role: "Finance & Title Specialist",
    bio: "Alexis ensures every transaction is clean, fast, and fully compliant. She handles all paperwork so your experience is seamless from contract to keys.",
    initials: "AT",
  },
]

export default function MeetTheTeamPage() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => { setIsVisible(true) }, [])

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="pt-32 pb-24 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-background" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative text-center">
          <span className={cn("text-gold text-sm tracking-[0.3em] uppercase mb-4 block transition-all duration-1000", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
            The People Behind Forged
          </span>
          <h1 className={cn("font-serif text-5xl md:text-7xl lg:text-8xl text-foreground leading-[1.1] mb-8 transition-all duration-1000 delay-100", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
            Meet the <span className="text-muted-foreground">Team</span>
          </h1>
          <p className={cn("text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
            A small, passionate team of automotive enthusiasts who believe every client deserves
            an exceptional experience from first inquiry to final handshake.
          </p>
        </div>
      </section>

      {/* ── Team Grid ── */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={member.name}
                className={cn("group bg-background border border-border hover:border-gold/30 overflow-hidden transition-all duration-700", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                style={{ transitionDelay: isVisible ? `${300 + i * 150}ms` : "0ms" }}>
                {/* Photo placeholder */}
                <div className="aspect-[3/4] bg-gradient-to-b from-card to-background flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
                  <div className="w-24 h-24 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <span className="font-serif text-3xl text-gold">{member.initials}</span>
                  </div>
                  {/* Social hover overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <a href={`mailto:info@forgedmotorcars.com`}
                      className="w-10 h-10 flex items-center justify-center bg-background/90 text-foreground hover:bg-gold hover:text-gold-foreground transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                {/* Info */}
                <div className="p-6 border-t border-border">
                  <h3 className="font-serif text-2xl text-foreground mb-1 group-hover:text-gold transition-colors">{member.name}</h3>
                  <p className="text-gold text-xs uppercase tracking-widest mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Join CTA ── */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-card border border-border p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Join Our Team</span>
                <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-4">
                  Passionate About <span className="text-muted-foreground">Cars?</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-md">
                  We&apos;re always looking for exceptional people who share our values. Send us a message.
                </p>
              </div>
              <Link href="mailto:info@forgedmotorcars.com" className="flex-shrink-0">
                <Button size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-10 py-6 text-base group">
                  Get In Touch
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
