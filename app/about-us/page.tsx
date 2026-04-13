import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function AboutUsPage() {
  return (
    <>
      <Navbar />

      {/* Hero — 2 column */}
      <section className="bg-surface border-b border-line">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Content */}
          <div className="px-6 lg:px-20 py-36 flex flex-col justify-center">
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">Our Story</p>
            <h1 className="font-heading text-[clamp(3rem,7vw,6rem)] text-cream leading-[0.95] mb-6">
              Built on <em className="text-gold italic">Passion.</em><br />
              Driven by<br />Integrity.
            </h1>
            <p className="text-muted font-body text-base leading-relaxed max-w-md">
              Forged Motor Cars was founded with one belief: buying a luxury vehicle should feel as
              premium as the car itself. No games, no pressure, no hidden fees — just honest deals
              on exceptional automobiles.
            </p>
          </div>
          {/* Image placeholder */}
          <div className="bg-bg border-l border-line flex items-center justify-center min-h-[300px] lg:min-h-0">
            <Image
              src="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b04ccd9fc982542934265e_ForgedMotorCars%20LOGO.png"
              alt="Forged Motor Cars"
              width={160}
              height={80}
              className="opacity-10"
            />
          </div>
        </div>
      </section>

      {/* Story + Stats */}
      <section className="bg-bg border-b border-line py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <p className="font-heading text-2xl text-cream leading-relaxed font-light">
              We started Forged Motor Cars because we were tired of the traditional dealership
              experience — high pressure, inflated prices, and salespeople who didn't actually
              know the cars they were selling.
            </p>
            <p className="text-muted font-body text-sm leading-relaxed">
              Based in Irving, Texas, we specialize in hand-selected luxury and performance vehicles
              across the DFW metroplex and beyond. Every car in our inventory is personally inspected,
              professionally photographed, and priced fairly — no games.
            </p>
            <p className="text-muted font-body text-sm leading-relaxed">
              Our team brings decades of combined experience in the luxury automotive space. We know
              these cars. We love these cars. And we only sell cars we'd be proud to own ourselves.
            </p>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-px bg-line">
            {[
              { value: "500+", label: "Vehicles Sold" },
              { value: "98%", label: "Customer Satisfaction" },
              { value: "5+", label: "Years in Business" },
              { value: "Irving", label: "Texas Based" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface p-8">
                <span className="font-heading text-5xl text-gold block mb-2 font-light">{stat.value}</span>
                <span className="text-muted font-body text-[10px] tracking-widest uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface border-b border-line py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">What We Stand For</p>
          <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream mb-12">
            Our <em className="text-gold italic">Values</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
            {[
              {
                num: "01",
                title: "Transparency",
                desc: "Every price is fair. Every history is clean. We share everything we know about a vehicle before you ever ask.",
              },
              {
                num: "02",
                title: "Expertise",
                desc: "We know luxury vehicles inside and out. You're talking to enthusiasts, not salespeople reading from a script.",
              },
              {
                num: "03",
                title: "No Pressure",
                desc: "The right car will sell itself. We believe in letting our inventory speak — and giving you the space to decide.",
              },
            ].map((v) => (
              <div key={v.num} className="bg-bg px-8 py-10">
                <p className="font-heading text-[60px] leading-none text-gold/10 mb-[-16px]">{v.num}</p>
                <h3 className="font-heading text-2xl text-cream mb-3">{v.title}</h3>
                <p className="text-muted font-body text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bg py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] text-cream mb-2">
              Ready to find your car?
            </h2>
            <p className="text-muted font-body text-sm">
              Browse our current inventory or let us source exactly what you're looking for.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link href="/inventory"
              className="bg-gold text-bg font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-gold-light transition-colors whitespace-nowrap">
              View Inventory
            </Link>
            <Link href="/find-my-car"
              className="border border-cream/30 text-cream font-body text-xs tracking-widest uppercase px-10 py-4 hover:border-cream transition-colors whitespace-nowrap">
              Find My Car
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
