import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const sections = [
  {
    id: "general",
    title: "General Disclaimer",
    content: (
      <p>The information provided on the Forged Motor Cars website is for general informational purposes only. While we make every effort to ensure the accuracy of the information presented, we make no warranties of any kind, express or implied, about the completeness, accuracy, reliability, or suitability of the information.</p>
    ),
  },
  {
    id: "pricing",
    title: "Pricing Disclaimer",
    content: (
      <>
        <p>All vehicle prices listed on this website are subject to change without notice. Advertised prices do not include applicable sales tax, title fees, license fees, or registration fees. All prices are in U.S. dollars.</p>
        <p>All vehicle purchases are subject to a $225.00 documentation fee in the State of Texas as permitted by applicable law.</p>
      </>
    ),
  },
  {
    id: "vehicle-info",
    title: "Vehicle Information",
    content: (
      <>
        <p>While we strive to provide accurate and up-to-date vehicle information, including mileage, features, and condition, we cannot guarantee the absolute accuracy of all information. Vehicle specifications, options, and colors are subject to change. We recommend all buyers conduct their own independent inspection prior to purchase.</p>
        <ul>
          <li>Mileage figures are approximate and may vary</li>
          <li>Vehicle colors may appear differently on screen than in person</li>
          <li>All vehicles are sold as-is unless otherwise stated in writing</li>
          <li>Carfax or AutoCheck reports are available upon request</li>
        </ul>
      </>
    ),
  },
  {
    id: "doc-fee",
    title: "Documentation Fee",
    content: (
      <p>All vehicle purchases are subject to a $225.00 documentation fee in the State of Texas. This fee covers the administrative costs associated with processing the title, registration, and other required paperwork.</p>
    ),
  },
  {
    id: "third-party",
    title: "Third Party Links",
    content: (
      <p>Our website may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.</p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: (
      <>
        <p>In no event shall Forged Motor Cars, its owners, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or in connection with your use of this website or the purchase of any vehicle.</p>
        <p>For questions regarding this disclaimer, please contact us at <a href="mailto:info@forgedmotorcars.com" className="text-gold hover:underline">info@forgedmotorcars.com</a> or (817) 606-7537.</p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-surface border-b border-line pt-28 pb-12 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-gold text-xs font-body tracking-widest uppercase mb-3">Legal</p>
          <h1 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-cream font-light mb-2">
            Disclaimer
          </h1>
          <p className="text-muted font-body text-xs tracking-wider">Last updated: April 2026</p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-bg py-20 px-6 lg:px-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-20">
          {/* Sidebar nav */}
          <div className="hidden lg:block">
            <p className="text-muted text-[9px] font-body tracking-widest uppercase mb-4">Contents</p>
            {sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}
                className={`block font-body text-sm py-2.5 border-b border-line transition-colors hover:text-gold ${i === 0 ? "text-gold" : "text-muted"}`}>
                {s.title}
              </a>
            ))}
          </div>

          {/* Content */}
          <div className="[&_h2]:font-heading [&_h2]:text-3xl [&_h2]:text-cream [&_h2]:font-light [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:pt-12 [&_h2]:border-t [&_h2]:border-line [&_p]:text-muted [&_p]:font-body [&_p]:text-sm [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:text-muted [&_li]:font-body [&_li]:text-sm [&_li]:leading-relaxed [&_li]:mb-2">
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
  );
}
