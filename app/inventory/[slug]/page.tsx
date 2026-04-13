"use client"

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import { VEHICLE_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function VehicleDetailPage({ params }: Props) {
  const { slug } = use(params);
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    client.fetch(VEHICLE_BY_SLUG_QUERY, { slug }).then((data) => {
      if (!data) {
        window.location.href = "/404";
        return;
      }
      setVehicle(data);
      setLoading(false);
      setTimeout(() => setHeaderVisible(true), 50);
    });
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-muted-foreground text-sm tracking-widest uppercase">Loading...</div>
        </div>
        <Footer />
      </>
    );
  }

  if (!vehicle) return null;

  const images: any[] = vehicle.images ?? [];
  const mainImageUrl = images[activeImage]
    ? urlFor(images[activeImage]).width(1200).height(800).url()
    : null;

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center gap-2">
          <Link href="/inventory" className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs tracking-wider uppercase transition-colors">
            <ArrowLeft className="w-3 h-3" />
            Inventory
          </Link>
          <span className="text-border text-xs">·</span>
          <span className="text-foreground text-xs tracking-wider">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Gallery */}
          <div className={cn(
            "transition-all duration-1000",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Main Image */}
            <div className="relative aspect-[4/3] bg-card overflow-hidden mb-3 group">
              {mainImageUrl ? (
                <Image
                  src={mainImageUrl}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
                  No image available
                </div>
              )}
              {/* Accent corner */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-gold pointer-events-none" />

              {/* Image navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage(i => Math.max(0, i - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-gold"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-foreground" />
                  </button>
                  <button
                    onClick={() => setActiveImage(i => Math.min(images.length - 1, i + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-gold"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-foreground" />
                  </button>
                </>
              )}

              {/* Image counter */}
              {images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 text-xs text-muted-foreground">
                  {activeImage + 1} / {images.length}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {images.slice(0, 5).map((img: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "relative aspect-square overflow-hidden transition-all duration-300",
                      activeImage === i
                        ? "ring-1 ring-gold"
                        : "opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={urlFor(img).width(200).height(200).url()}
                      alt={`View ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info panel */}
          <div className={cn(
            "transition-all duration-1000 delay-200",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {vehicle.stockNumber && (
              <span className="text-gold text-xs tracking-[0.3em] uppercase mb-4 block">
                Stock #{vehicle.stockNumber}
              </span>
            )}

            <p className="text-muted-foreground text-sm tracking-wider mb-2">{vehicle.year}</p>
            <h1 className="font-serif text-4xl lg:text-5xl text-foreground mb-1">
              {vehicle.make}
            </h1>
            <h2 className="font-serif text-3xl lg:text-4xl text-muted-foreground mb-2">
              {vehicle.model}
            </h2>
            {vehicle.trim && (
              <p className="text-muted-foreground text-sm tracking-wider uppercase mb-6">
                {vehicle.trim}
              </p>
            )}

            {/* Price */}
            <div className="py-6 border-y border-border mb-6">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-5xl text-gold">
                  ${vehicle.price?.toLocaleString()}
                </span>
              </div>
              <p className="text-muted-foreground text-sm mt-1">
                {vehicle.mileage?.toLocaleString()} miles
              </p>
            </div>

            {/* Quick specs */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {vehicle.bodyStyle && (
                <div>
                  <p className="text-muted-foreground text-[10px] tracking-widest uppercase mb-1">Body Style</p>
                  <p className="text-foreground text-sm">{vehicle.bodyStyle}</p>
                </div>
              )}
              {vehicle.drivetrain && (
                <div>
                  <p className="text-muted-foreground text-[10px] tracking-widest uppercase mb-1">Drivetrain</p>
                  <p className="text-foreground text-sm">{vehicle.drivetrain}</p>
                </div>
              )}
              {vehicle.exteriorColor && (
                <div>
                  <p className="text-muted-foreground text-[10px] tracking-widest uppercase mb-1">Exterior</p>
                  <p className="text-foreground text-sm">{vehicle.exteriorColor}</p>
                </div>
              )}
              {vehicle.interiorColor && (
                <div>
                  <p className="text-muted-foreground text-[10px] tracking-widest uppercase mb-1">Interior</p>
                  <p className="text-foreground text-sm">{vehicle.interiorColor}</p>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <a href="sms:+18176067537" className="block">
                <Button
                  size="lg"
                  className="w-full bg-gold text-gold-foreground hover:bg-gold/90 rounded-none py-7 text-base group"
                >
                  Reserve This Vehicle
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a
                href="sms:+18176067537"
                className="block w-full text-center border border-border text-muted-foreground text-sm tracking-widest uppercase py-4 hover:border-gold hover:text-foreground transition-all duration-300"
              >
                Schedule a Viewing
              </a>
              <a
                href="sms:+18176067537"
                className="block w-full text-center text-muted-foreground text-xs tracking-widest uppercase py-3 hover:text-foreground transition-colors"
              >
                Text Link to Phone
              </a>
            </div>
          </div>
        </div>

        {/* Description */}
        {vehicle.description && vehicle.description.length > 0 && (
          <div className={cn(
            "mt-20 pt-12 border-t border-border transition-all duration-1000 delay-300",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-6 block">
              About This Vehicle
            </span>
            <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
              {vehicle.description
                .filter((block: any) => block._type === "block")
                .map((block: any) => (
                  <p key={block._key}>
                    {block.children?.map((child: any) => child.text).join("")}
                  </p>
                ))}
            </div>
          </div>
        )}

        {/* Vehicle details grid */}
        <div className={cn(
          "mt-20 pt-12 border-t border-border transition-all duration-1000 delay-400",
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-8 block">
            Vehicle Details
          </span>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-border">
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
                <div key={row.label} className="bg-card px-5 py-5">
                  <p className="text-muted-foreground text-[10px] tracking-widest uppercase mb-1">
                    {row.label}
                  </p>
                  <p className="text-foreground text-sm">{row.value}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Find My Car CTA */}
        <div className={cn(
          "mt-20 bg-card border border-border p-10 lg:p-16 relative transition-all duration-1000 delay-500",
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-gold" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
                Not the right fit?
              </span>
              <h3 className="font-serif text-3xl text-foreground mb-3">
                We'll Find Your Dream Car
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Tell us exactly what you're looking for and we'll source it for you.
                No pressure, no hidden fees. Just the right car at the right price.
              </p>
            </div>
            <div className="flex gap-4 flex-shrink-0">
              <Link href="/find-my-car">
                <Button
                  size="lg"
                  className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none px-8 group"
                >
                  Find My Car
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="sms:+18176067537">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-none border-border hover:border-gold px-8"
                >
                  Text Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
