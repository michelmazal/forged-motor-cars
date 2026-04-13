"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

type FormData = {
  firstName: string; lastName: string;
  phone: string; email: string;
  year: string; make: string;
  model: string; mileage: string;
  askingPrice: string; condition: string;
  notes: string;
};

export default function ConsignmentPage() {
  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", phone: "", email: "",
    year: "", make: "", model: "", mileage: "",
    askingPrice: "", condition: "Excellent", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Consignment Request\nName: ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nVehicle: ${form.year} ${form.make} ${form.model}\nMileage: ${form.mileage}\nAsking: ${form.askingPrice}\nCondition: ${form.condition}\nNotes: ${form.notes}`
    );
    window.location.href = `sms:+18176067537&body=${msg}`;
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative bg-surface border-b border-line overflow-hidden pt-36 pb-24 px-6 lg:px-20">
        {/* Watermark */}
        <span className="pointer-events-none absolute right-[-40px] top-1/2 -translate-y-1/2 font-heading text-[200px] text-gold/[0.03] italic whitespace-nowrap leading-none select-none">
          CONSIGN
        </span>
        <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">Sell Your Vehicle</p>
        <h1 className="font-heading text-[clamp(3.5rem,8vw,7rem)] text-cream leading-[0.95] max-w-3xl mb-6">
          Sell Smarter.<br />
          <em className="text-gold italic">Earn More.</em>
        </h1>
        <p className="text-muted font-body text-base max-w-lg leading-relaxed mb-10">
          Let Forged Motor Cars handle the sale of your luxury or performance vehicle. Our consignment
          program gets you top dollar without the hassle of private selling.
        </p>
        <a
          href="#consignment-form"
          className="inline-block bg-gold text-bg font-body text-xs tracking-widest uppercase px-10 py-4 hover:bg-gold-light transition-colors"
        >
          Get a Free Valuation
        </a>
      </section>

      {/* How It Works — 4 steps */}
      <section className="bg-bg border-b border-line py-20 px-6 lg:px-20">
        <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">How It Works</p>
        <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream mb-12">
          Four Simple <em className="text-gold italic">Steps</em>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { num: "01", title: "Submit Your Vehicle", desc: "Fill out our consignment form with your vehicle details and we'll reach out within 24 hours with a preliminary valuation." },
            { num: "02", title: "We Handle Everything", desc: "Professional photography, detailed listing, and exposure to our network of qualified buyers across Texas and beyond." },
            { num: "03", title: "We Negotiate For You", desc: "Our team handles all buyer inquiries, test drives, and negotiations — you never have to deal with a stranger." },
            { num: "04", title: "You Get Paid", desc: "Once sold, you receive payment quickly. No waiting, no hassle, no strangers showing up to your home." },
          ].map((step) => (
            <div key={step.num} className="relative">
              <p className="font-heading text-[80px] leading-none text-gold/[0.08] mb-[-24px]">{step.num}</p>
              <h3 className="font-heading text-xl text-cream mb-3">{step.title}</h3>
              <p className="text-muted font-body text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Consign With Us */}
      <section className="bg-surface border-b border-line py-20 px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-[1400px] mx-auto">
          {/* Image placeholder */}
          <div className="h-[400px] bg-bg border border-line flex items-center justify-center">
            <Image
              src="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b04ccd9fc982542934265e_ForgedMotorCars%20LOGO.png"
              alt="Forged Motor Cars"
              width={120}
              height={60}
              className="opacity-10"
            />
          </div>
          {/* Content */}
          <div>
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-4">Why Consign With Us</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.5rem)] text-cream leading-tight mb-8">
              We Treat Your<br />Car Like <em className="text-gold italic">Our Own</em>
            </h2>
            <ul className="flex flex-col">
              {[
                "Professional listing on all major automotive platforms",
                "Access to our pre-qualified buyer network",
                "No upfront costs — we only get paid when you do",
                "Secure storage and handling at our Irving location",
                "Full transparency throughout the entire process",
                "Average sell time of 14 days or less",
              ].map((item) => (
                <li key={item} className="flex gap-4 items-start py-4 border-b border-line text-muted font-body text-sm leading-relaxed">
                  <span className="text-gold flex-shrink-0 mt-0.5">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="consignment-form" className="bg-bg py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-2">Get Started</p>
            <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream">
              Submit Your <em className="text-gold italic">Vehicle</em>
            </h2>
          </div>

          {submitted ? (
            <div className="max-w-2xl mx-auto text-center py-16 border border-line">
              <p className="font-heading text-3xl text-cream mb-3">Request Sent</p>
              <p className="text-muted font-body text-sm">
                We'll reach out within 24 hours. Text us directly at{" "}
                <a href="sms:+18176067537" className="text-gold hover:underline">(817) 606-7537</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-[760px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="(817) 000-0000" required
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Email Address</label>
                  <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="john@email.com"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Vehicle Year</label>
                  <input name="year" value={form.year} onChange={handleChange} placeholder="2022"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Make</label>
                  <input name="make" value={form.make} onChange={handleChange} placeholder="Porsche"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Model</label>
                  <input name="model" value={form.model} onChange={handleChange} placeholder="911"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Mileage</label>
                  <input name="mileage" value={form.mileage} onChange={handleChange} placeholder="12,400"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Asking Price</label>
                  <input name="askingPrice" value={form.askingPrice} onChange={handleChange} placeholder="$120,000"
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-muted text-[9px] font-body tracking-widest uppercase">Condition</label>
                  <select name="condition" value={form.condition} onChange={handleChange}
                    className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50">
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-6">
                <label className="text-muted text-[9px] font-body tracking-widest uppercase">Additional Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={4}
                  placeholder="Tell us anything else about your vehicle — modifications, service history, reason for selling, etc."
                  className="bg-surface border border-line text-cream font-body text-sm px-4 py-3.5 outline-none focus:border-gold/50 placeholder:text-muted/30 resize-none" />
              </div>
              <button type="submit"
                className="bg-gold text-bg font-body text-xs tracking-widest uppercase px-12 py-4 hover:bg-gold-light transition-colors">
                Submit Vehicle
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
