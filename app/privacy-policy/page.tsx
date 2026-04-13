import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"

const sections = [
  {
    id: "collection",
    title: "Information We Collect",
    content: (
      <>
        <p>Forged Motor Cars (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects information you provide directly to us when you fill out a form, contact us, or interact with our website. This may include your name, email address, phone number, and vehicle information.</p>
        <p>We also automatically collect certain information when you visit our website, including your IP address, browser type, referring URLs, and pages viewed.</p>
      </>
    ),
  },
  {
    id: "usage",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Respond to your inquiries and fulfill your requests</li>
          <li>Send you information about vehicles that match your preferences</li>
          <li>Process consignment submissions and Find My Car requests</li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing Your Information",
    content: (
      <>
        <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.</p>
        <p>We may also disclose information when required by law or to protect the rights, property, or safety of Forged Motor Cars, our clients, or others.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <p>Our website may use cookies to enhance your browsing experience. Cookies are small files placed on your device that help us understand how visitors interact with our site. You may disable cookies through your browser settings, though some features of our website may not function properly as a result.</p>
    ),
  },
  {
    id: "rights",
    title: "Your Rights",
    content: (
      <p>You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us using the information below. We will respond to your request within 30 days.</p>
    ),
  },
  {
    id: "security",
    title: "Data Security",
    content: (
      <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <>
        <p>If you have any questions about this Privacy Policy, please contact us at:</p>
        <p>Forged Motor Cars<br />1404 W Irving Blvd, Irving, TX 75061<br /><a href="mailto:info@forgedmotorcars.com" className="text-gold hover:underline">info@forgedmotorcars.com</a><br />(817) 606-7537</p>
      </>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto">
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Legal</span>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-3">
            Privacy <span className="text-muted-foreground italic">Policy</span>
          </h1>
          <p className="text-muted-foreground text-sm tracking-wider">Last updated: April 2026</p>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-20">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <p className="text-muted-foreground text-xs uppercase tracking-widest mb-4">Contents</p>
            {sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}
                className={`block text-sm py-2.5 border-b border-border transition-colors hover:text-gold ${i === 0 ? "text-gold" : "text-muted-foreground"}`}>
                {s.title}
              </a>
            ))}
          </div>

          {/* Content */}
          <div className="[&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-foreground [&_h2]:font-light [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:pt-12 [&_h2]:border-t [&_h2]:border-border [&_p]:text-muted-foreground [&_p]:text-sm [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:text-muted-foreground [&_li]:text-sm [&_li]:leading-relaxed [&_li]:mb-2">
            {sections.map((section, i) => (
              <div key={section.id} id={section.id}>
                <h2 className={i === 0 ? "!mt-0 !pt-0 !border-t-0" : ""}>{section.title}</h2>
                {section.content}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
