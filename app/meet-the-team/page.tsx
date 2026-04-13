import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const team = [
  {
    name: "Marcus Reyes",
    role: "Founder & General Manager",
    bio: "With over 12 years in luxury automotive, Marcus founded Forged Motor Cars to bring a better buying experience to DFW. His eye for exceptional vehicles is unmatched.",
  },
  {
    name: "Jordan Davis",
    role: "Sales & Acquisitions",
    bio: "Jordan handles everything from client relationships to sourcing inventory. If there's a car out there worth buying, Jordan knows where to find it.",
  },
  {
    name: "Alexis Torres",
    role: "Finance & Title Specialist",
    bio: "Alexis ensures every transaction is clean, fast, and fully compliant. She handles all paperwork so your experience is seamless from contract to keys.",
  },
];

export default function MeetTheTeamPage() {
  return (
    <>
      <Navbar />

      {/* Hero — centered */}
      <section className="bg-surface border-b border-line pt-36 pb-20 px-6 text-center">
        <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">The People Behind Forged</p>
        <h1 className="font-heading text-[clamp(3rem,7vw,6rem)] text-cream leading-[0.95] mb-6">
          Meet the <em className="text-gold italic">Team</em>
        </h1>
        <p className="text-muted font-body text-base max-w-lg mx-auto leading-relaxed">
          A small, passionate team of automotive enthusiasts who believe every client deserves
          an exceptional experience from first inquiry to final handshake.
        </p>
      </section>

      {/* Team grid */}
      <section className="bg-bg py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
            {team.map((member) => (
              <div key={member.name} className="bg-surface overflow-hidden">
                {/* Photo placeholder */}
                <div className="w-full h-[320px] bg-gradient-to-b from-surface-2 to-surface flex items-end justify-center relative">
                  <div className="w-[120px] h-[200px] bg-surface-2 rounded-[60px_60px_0_0] absolute bottom-0" />
                </div>
                {/* Info */}
                <div className="p-6 border-t border-line">
                  <h3 className="font-heading text-2xl text-cream mb-1">{member.name}</h3>
                  <p className="text-gold text-[10px] font-body tracking-widest uppercase mb-3">{member.role}</p>
                  <p className="text-muted font-body text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-surface border-t border-line py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-3">Join Our Team</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.5rem)] text-cream leading-tight mb-2">
              Passionate About <em className="text-gold italic">Cars?</em>
            </h2>
            <p className="text-muted font-body text-sm">
              We're always looking for exceptional people who share our values. Send us a message.
            </p>
          </div>
          <a
            href="mailto:info@forgedmotorcars.com"
            className="flex-shrink-0 bg-gold text-bg font-body text-xs tracking-widest uppercase px-12 py-4 hover:bg-gold-light transition-colors whitespace-nowrap"
          >
            Get In Touch
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
