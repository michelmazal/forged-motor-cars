"use client";

import { useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

type FormData = {
  firstName: string; lastName: string;
  phone: string; email: string;
  make: string; model: string;
  yearFrom: string; yearTo: string;
  maxBudget: string; maxMileage: string;
  notes: string;
};

export default function FindMyCarPage() {
  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", phone: "", email: "",
    make: "", model: "", yearFrom: "", yearTo: "",
    maxBudget: "", maxMileage: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Find My Car Request\nName: ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nVehicle: ${form.make} ${form.model}\nYear: ${form.yearFrom}–${form.yearTo}\nBudget: ${form.maxBudget}\nMax Mileage: ${form.maxMileage}\nNotes: ${form.notes}`
    );
    window.location.href = `sms:+18176067537&body=${msg}`;
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />

      {/* Hero — 2 column */}
      <section className="bg-surface border-b border-line pt-36 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">Concierge Service</p>
            <h1 className="font-heading text-[clamp(3rem,7vw,6rem)] text-cream leading-[0.95] mb-6">
              Can't Find<br />What You're<br /><em className="text-gold italic">Looking For?</em>
            </h1>
            <p className="text-muted font-body text-base leading-relaxed max-w-md">
              Tell us your dream car and we'll source it for you. Our network of dealers, auctions,
              and private sellers spans the entire country. If it exists, we'll find it.
            </p>
          </div>
          {/* Visual */}
          <div className="h-[400px] bg-bg border border-line flex items-center justify-center">
            <span className="font-heading text-[100px] text-surface-2 italic leading-none select-none">Find</span>
          </div>
        </div>
      </section>

      {/* How We Find It — 3 steps */}
      <section className="bg-bg border-b border-line py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">Our Process</p>
          <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream mb-12">
            How We <em className="text-gold italic">Find It</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
            {[
              { num: "01", title: "Tell Us What You Want", desc: "Fill out our Find My Car form with your specifications — make, model, year range, color, options, and budget." },
              { num: "02", title: "We Search Nationwide", desc: "Our team taps into dealer networks, wholesale auctions, and private collections across the entire country to find your vehicle." },
              { num: "03", title: "We Bring It To You", desc: "Once located, we handle transport, inspection, and paperwork. You pick it up at our Irving location or we deliver." },
            ].map((item) => (
              <div key={item.num} className="bg-surface px-8 py-10">
                <p className="font-heading text-4xl text-gold italic mb-5">{item.num}</p>
                <h3 className="font-heading text-2xl text-cream mb-3">{item.title}</h3>
                <p className="text-muted font-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="bg-surface py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">Get Started</p>
          <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream mb-12">
            Tell Us Your <em className="text-gold italic">Dream Car</em>
          </h2>

          {submitted ? (
            <div className="text-center py-20 border border-line">
              <p className="font-heading text-3xl text-cream mb-3">Request Sent</p>
              <p className="text-muted font-body text-sm">
                We'll be in touch shortly. Text us at{" "}
                <a href="sms:+18176067537" className="text-gold hover:underline">(817) 606-7537</a>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">First Name</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" required
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="(817) 000-0000" required
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Email</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="john@email.com"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Make</label>
                    <input name="make" value={form.make} onChange={handleChange} placeholder="Porsche"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Model</label>
                    <input name="model" value={form.model} onChange={handleChange} placeholder="911 GT3"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Year (From)</label>
                    <input name="yearFrom" value={form.yearFrom} onChange={handleChange} placeholder="2021"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Year (To)</label>
                    <input name="yearTo" value={form.yearTo} onChange={handleChange} placeholder="2024"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Max Budget</label>
                    <input name="maxBudget" value={form.maxBudget} onChange={handleChange} placeholder="$200,000"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-muted text-[9px] font-body tracking-widest uppercase">Max Mileage</label>
                    <input name="maxMileage" value={form.maxMileage} onChange={handleChange} placeholder="20,000"
                      className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Preferred Color / Options</label>
                  <textarea name="notes" value={form.notes} onChange={handleChange} rows={4}
                    placeholder="Describe any specific color preferences, packages, or features you're looking for..."
                    className="bg-bg border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30 resize-none" />
                </div>
                <button type="submit"
                  className="self-start bg-gold text-bg font-body text-xs tracking-widest uppercase px-12 py-4 hover:bg-gold-light transition-colors mt-2">
                  Submit Request
                </button>
              </form>

              {/* Sidebar note */}
              <div className="border-l border-line pl-16 lg:pl-20">
                <h3 className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] text-cream leading-tight mb-4">
                  We've Sourced Over <em className="text-gold italic">200 Vehicles</em> For Happy Clients
                </h3>
                <p className="text-muted font-body text-sm leading-relaxed mb-4">
                  Our concierge service is completely free — you only pay the agreed purchase price
                  of the vehicle. No finder's fees, no hidden costs.
                </p>
                <p className="text-muted font-body text-sm leading-relaxed mb-10">
                  Most requests are fulfilled within 7–21 days depending on availability and specifications.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "200+", label: "Vehicles Sourced" },
                    { value: "7–21", label: "Days Average" },
                    { value: "100%", label: "Satisfaction Rate" },
                    { value: "$0", label: "Finder's Fee" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-bg p-6">
                      <span className="font-heading text-4xl text-gold block mb-1">{stat.value}</span>
                      <span className="text-muted font-body text-[10px] tracking-widest uppercase">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
