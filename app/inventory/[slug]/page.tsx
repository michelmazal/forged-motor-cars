import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { VEHICLE_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function VehicleDetailPage({ params }: Props) {
  const { slug } = await params;
  const vehicle = await client.fetch(VEHICLE_BY_SLUG_QUERY, { slug });

  if (!vehicle) notFound();

  const images: any[] = vehicle.images ?? [];
  const mainImage = images[0] ? urlFor(images[0]).width(1200).height(800).url() : null;

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-20 border-b border-line">
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center gap-2">
          <Link href="/" className="text-muted text-xs font-body hover:text-cream transition-colors">
            Home
          </Link>
          <span className="text-muted text-xs">›</span>
          <Link href="/inventory" className="text-muted text-xs font-body hover:text-cream transition-colors">
            Inventory
          </Link>
          <span className="text-muted text-xs">›</span>
          <span className="text-cream text-xs font-body">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/3] bg-surface overflow-hidden mb-3">
              {mainImage ? (
                <Image
                  src={mainImage}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
                  No image available
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {images.slice(0, 5).map((img: any, i: number) => (
                  <div key={i} className="relative aspect-square bg-surface overflow-hidden">
                    <Image
                      src={urlFor(img).width(200).height(200).url()}
                      alt={`View ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info panel */}
          <div>
            {vehicle.stockNumber && (
              <p className="text-muted text-xs font-body tracking-widest uppercase mb-2">
                {vehicle.stockNumber}
              </p>
            )}
            <p className="text-muted text-sm font-body tracking-wider mb-1">{vehicle.year}</p>
            <div className="flex items-baseline gap-2 mb-1">
              <h1 className="font-heading text-3xl text-cream">{vehicle.make}</h1>
              <h1 className="font-heading text-3xl text-cream">{vehicle.model}</h1>
            </div>
            {vehicle.trim && (
              <p className="text-muted text-sm font-body tracking-wider uppercase mb-4">
                {vehicle.trim}
              </p>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-gold font-body text-lg">$</span>
              <span className="font-heading text-5xl text-cream">
                {vehicle.price.toLocaleString()}
              </span>
            </div>

            {/* Mileage */}
            <p className="text-muted font-body text-sm mb-6">
              {vehicle.mileage.toLocaleString()} miles
            </p>

            <div className="border-t border-line pt-6 mb-6">
              <div className="grid grid-cols-2 gap-4">
                {vehicle.bodyStyle && (
                  <div>
                    <p className="text-muted text-[10px] font-body tracking-widest uppercase">Body Style</p>
                    <p className="text-cream text-sm font-body mt-0.5">{vehicle.bodyStyle}</p>
                  </div>
                )}
                {vehicle.drivetrain && (
                  <div>
                    <p className="text-muted text-[10px] font-body tracking-widest uppercase">Drivetrain</p>
                    <p className="text-cream text-sm font-body mt-0.5">{vehicle.drivetrain}</p>
                  </div>
                )}
                {vehicle.exteriorColor && (
                  <div>
                    <p className="text-muted text-[10px] font-body tracking-widest uppercase">Exterior</p>
                    <p className="text-cream text-sm font-body mt-0.5">{vehicle.exteriorColor}</p>
                  </div>
                )}
                {vehicle.interiorColor && (
                  <div>
                    <p className="text-muted text-[10px] font-body tracking-widest uppercase">Interior</p>
                    <p className="text-cream text-sm font-body mt-0.5">{vehicle.interiorColor}</p>
                  </div>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <a
                href="sms:+18176067537"
                className="w-full text-center bg-gold text-bg font-body text-xs tracking-widest uppercase py-4 hover:bg-gold-light transition-colors"
              >
                Reserve Now
              </a>
              <a
                href="sms:+18176067537"
                className="w-full text-center border border-cream/30 text-cream font-body text-xs tracking-widest uppercase py-4 hover:border-cream transition-colors"
              >
                Schedule a Viewing
              </a>
              <a
                href="sms:+18176067537"
                className="w-full text-center text-muted font-body text-xs tracking-widest uppercase py-3 hover:text-cream transition-colors"
              >
                Text Link to Phone
              </a>
            </div>
          </div>
        </div>

        {/* Description */}
        {vehicle.description && vehicle.description.length > 0 && (
          <div className="mt-16 pt-10 border-t border-line">
            <p className="text-gold text-xs font-body tracking-widest uppercase mb-6">
              About This Vehicle
            </p>
            <div className="prose prose-invert prose-sm max-w-2xl text-muted font-body leading-relaxed">
              {/* Render rich text blocks as plain paragraphs */}
              {vehicle.description
                .filter((block: any) => block._type === "block")
                .map((block: any) => (
                  <p key={block._key} className="mb-4">
                    {block.children?.map((child: any) => child.text).join("")}
                  </p>
                ))}
            </div>
          </div>
        )}

        {/* Vehicle details grid */}
        <div className="mt-16 pt-10 border-t border-line">
          <p className="text-gold text-xs font-body tracking-widest uppercase mb-6">
            Vehicle Details
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-line">
            {[
              { label: "Year", value: vehicle.year },
              { label: "Make", value: vehicle.make },
              { label: "Model", value: vehicle.model },
              { label: "Trim", value: vehicle.trim },
              { label: "Body Style", value: vehicle.bodyStyle },
              { label: "Drivetrain", value: vehicle.drivetrain },
              { label: "Exterior Color", value: vehicle.exteriorColor },
              { label: "Interior Color", value: vehicle.interiorColor },
              { label: "Mileage", value: vehicle.mileage?.toLocaleString() },
              { label: "Price", value: vehicle.price ? `$${vehicle.price.toLocaleString()}` : null },
              { label: "Stock Number", value: vehicle.stockNumber },
              { label: "Condition", value: vehicle.condition },
            ]
              .filter((row) => row.value)
              .map((row) => (
                <div key={row.label} className="bg-bg px-4 py-4">
                  <p className="text-muted text-[10px] font-body tracking-widest uppercase mb-1">
                    {row.label}
                  </p>
                  <p className="text-cream text-sm font-body">{row.value}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Find My Car CTA */}
        <div className="mt-16 bg-surface border border-line p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl text-cream mb-2">
                Can't find what you're looking for?
              </h3>
              <p className="text-muted font-body text-sm leading-relaxed max-w-md">
                Tell us your dream car and we'll source it for you.
                No pressure. No hidden fees. Just the right car, at the right price.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link
                href="/find-my-car"
                className="border border-cream/30 text-cream font-body text-xs tracking-widest uppercase px-6 py-3 hover:border-cream transition-colors whitespace-nowrap"
              >
                Find My Car
              </Link>
              <a
                href="sms:+18176067537"
                className="bg-gold text-bg font-body text-xs tracking-widest uppercase px-6 py-3 hover:bg-gold-light transition-colors whitespace-nowrap"
              >
                Text Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
