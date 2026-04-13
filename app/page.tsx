import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { FEATURED_VEHICLES_QUERY } from "@/sanity/lib/queries";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import VehicleCard from "./components/VehicleCard";

const BRANDS = ["BMW", "MERCEDES-BENZ", "PORSCHE", "LEXUS", "AUDI", "TESLA", "CADILLAC"];

export default async function HomePage() {
  const featuredVehicles = await client.fetch(FEATURED_VEHICLES_QUERY);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-end pb-20">
        <video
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
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/20" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full">
          <p className="text-muted text-xs font-body tracking-widest uppercase mb-4">
            Irving, Texas · Est. 2026
          </p>
          <h1 className="font-heading text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-cream mb-6">
            Precision
            <br />
            Curated.
            <br />
            <em className="text-gold not-italic">Uncompromised.</em>
          </h1>
          <p className="text-muted font-body text-base max-w-md mb-8 leading-relaxed">
            Every vehicle in our collection is hand-selected for those who refuse to settle.
            No pressure. No hidden fees. Just the right car.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/inventory"
              className="border border-cream text-cream font-body text-xs tracking-widest uppercase px-8 py-3 hover:bg-cream hover:text-bg transition-colors"
            >
              View Inventory
            </Link>
            <Link
              href="/find-my-car"
              className="border border-cream/30 text-cream font-body text-xs tracking-widest uppercase px-8 py-3 hover:border-cream transition-colors"
            >
              Find My Car
            </Link>
          </div>
        </div>
      </section>

      {/* Brand ticker */}
      <section className="bg-surface border-y border-line py-5">
        <div className="flex gap-12 items-center justify-center flex-wrap px-6">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-muted font-body text-xs tracking-[0.3em] uppercase whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-20 max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">
              Hand Selected
            </p>
            <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream leading-tight">
              Featured
              <br />
              Vehicles
            </h2>
          </div>
          <Link
            href="/inventory"
            className="text-muted font-body text-xs tracking-widest uppercase hover:text-cream transition-colors hidden md:block"
          >
            View All →
          </Link>
        </div>

        {featuredVehicles && featuredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVehicles.map((vehicle: any) => (
              <VehicleCard key={vehicle._id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-line">
            <p className="text-muted font-body text-sm">
              No featured vehicles yet — add some in the{" "}
              <a href="/studio" className="text-gold hover:underline">
                Sanity Studio
              </a>
            </p>
          </div>
        )}
      </section>

      {/* Consignment */}
      <section className="bg-surface border-y border-line py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">
                Consignment Program
              </p>
              <h2 className="font-heading text-[clamp(3rem,6vw,5.5rem)] text-cream leading-[0.95] mb-1">
                Sell Smarter.
              </h2>
              <h2 className="font-heading text-[clamp(3rem,6vw,5.5rem)] text-gold italic leading-[0.95] mb-6">
                Earn More.
              </h2>
              <p className="text-muted font-body text-sm leading-relaxed mb-8">
                Don't trade it in for less than it's worth. Our consignment program puts you in
                control of the sale price while we handle everything else.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {[
                  "Professional photography in our facility.",
                  "Listed on CarGurus, Cars.com, Carfax & Autotrader",
                  "We handle all buyer financing",
                  "Serious inquiries only — no tire kickers",
                  "$0 upfront cost to you",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-start">
                    <span className="text-gold mt-0.5">—</span>
                    <span className="text-muted font-body text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/consignment"
                className="inline-block border border-gold text-gold font-body text-xs tracking-widest uppercase px-8 py-3 hover:bg-gold hover:text-bg transition-colors"
              >
                Learn More
              </Link>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { value: "$0", label: "upfront cost" },
                  { value: "100%", label: "secure" },
                  { value: "5+", label: "platforms" },
                  { value: "100%", label: "you control price" },
                ].map((stat) => (
                  <div key={stat.label} className="border border-line p-6">
                    <p className="font-heading text-5xl text-gold">{stat.value}</p>
                    <p className="text-muted font-body text-[10px] tracking-widest uppercase mt-2">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <blockquote className="border-l-2 border-gold pl-6 mb-8">
                <p className="text-muted font-body text-sm italic leading-relaxed">
                  "Most trade-in offers undervalue your vehicle by thousands. With consignment,
                  you're in control."
                </p>
              </blockquote>
              <Link
                href="/consignment"
                className="inline-block bg-gold text-bg font-body text-xs tracking-widest uppercase px-8 py-3 hover:bg-gold-light transition-colors"
              >
                Start Consignment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Forged */}
      <section className="py-20 max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">
              Why Forged
            </p>
            <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream leading-tight mb-6">
              A Different Kind
              <br />
              of <em className="text-gold italic">Dealership</em>
            </h2>
            <p className="text-muted font-body text-sm leading-relaxed mb-8 max-w-md">
              We built Forged Motor Cars because the traditional dealership experience is broken.
              Long waits, pressure tactics, and inflated prices have no place here. Every car we
              sell is hand-selected, transparently priced, and backed by our personal commitment
              to your satisfaction.
            </p>
            <Link
              href="/about-us"
              className="text-muted font-body text-xs tracking-widest uppercase border-b border-muted/30 pb-0.5 hover:text-cream hover:border-cream transition-colors"
            >
              Our Story
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            {[
              {
                num: "01",
                title: "Hand Selected Inventory",
                desc: "Every vehicle is personally vetted. If it doesn't meet our standards, it doesn't make the lot.",
              },
              {
                num: "02",
                title: "True Market Pricing",
                desc: "We research every vehicle thoroughly. You get fair market value — no negotiating required.",
              },
              {
                num: "03",
                title: "Professional Photography",
                desc: "Every car photographed in our climate-controlled facility so you see exactly what you're getting.",
              },
            ].map((pillar) => (
              <div key={pillar.num} className="flex gap-6 items-start">
                <span className="font-body text-xs text-muted/40 tracking-widest pt-1 w-6 flex-shrink-0">
                  {pillar.num}
                </span>
                <div>
                  <h3 className="font-heading text-xl text-cream mb-2 uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-muted font-body text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
