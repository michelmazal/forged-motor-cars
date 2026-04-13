import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b04ccd9fc982542934265e_ForgedMotorCars%20LOGO.png"
              alt="Forged Motor Cars"
              width={100}
              height={50}
              className="h-10 w-auto mb-4"
            />
            <p className="text-muted text-sm font-body leading-relaxed mb-4">
              Hand-selected luxury and performance vehicles. No pressure. No
              hidden fees. Just the right car, at the right price.
            </p>
            <p className="text-muted text-sm font-body">📍 1404 W Irving Blvd, Irving, TX 75061</p>
            <p className="text-muted text-sm font-body mt-1">📞 (817) 606-7537</p>
            <p className="text-muted text-sm font-body mt-1">✉️ info@forgedmotorcars.com</p>
          </div>

          {/* Inventory */}
          <div>
            <p className="text-cream text-xs tracking-widest uppercase font-body mb-4">
              Inventory
            </p>
            <div className="flex flex-col gap-2">
              {["All Vehicles", "SUVs & Trucks", "Luxury Sedans", "Sports Cars"].map((item) => (
                <Link
                  key={item}
                  href="/inventory"
                  className="text-muted text-sm font-body hover:text-cream transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-cream text-xs tracking-widest uppercase font-body mb-4">
              Services
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/consignment" className="text-muted text-sm font-body hover:text-cream transition-colors">
                Vehicle Consignment
              </Link>
              <Link href="/find-my-car" className="text-muted text-sm font-body hover:text-cream transition-colors">
                Find My Car
              </Link>
              <a href="sms:+18176067537" className="text-muted text-sm font-body hover:text-cream transition-colors">
                Text Us
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="text-cream text-xs tracking-widest uppercase font-body mb-4">
              Company
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/about-us" className="text-muted text-sm font-body hover:text-cream transition-colors">
                About Us
              </Link>
              <Link href="/meet-the-team" className="text-muted text-sm font-body hover:text-cream transition-colors">
                Meet the Team
              </Link>
              <a
                href="https://www.instagram.com/forgedmotorcars/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted text-sm font-body hover:text-cream transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs font-body text-center md:text-left">
            All vehicle purchases are subject to a $225.00 documentation fee in the State of Texas.
            Advertised prices do not include applicable sales tax, title or license fees, nor do they
            include the dealer service fee. © 2026 Forged Motor Cars · Irving, TX. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="text-muted text-xs font-body hover:text-cream transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="text-muted text-xs font-body hover:text-cream transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
