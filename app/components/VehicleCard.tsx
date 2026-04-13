"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { urlFor } from "@/sanity/lib/image"
import { cn } from "@/lib/utils"

type VehicleCardProps = {
  vehicle: {
    _id: string
    slug: { current: string }
    year: number
    make: string
    model: string
    trim?: string
    price: number
    mileage: number
    bodyStyle?: string
    drivetrain?: string
    available?: boolean
    featured?: boolean
    image?: any
  }
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const [hovered, setHovered] = useState(false)
  const imageUrl = vehicle.image
    ? urlFor(vehicle.image).width(800).height(500).url()
    : null

  const badge = vehicle.available === false ? "Sold" : vehicle.featured ? "Featured" : null

  return (
    <Link
      href={`/inventory/${vehicle.slug.current}`}
      className="group relative bg-card overflow-hidden card-hover cursor-pointer block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-card flex items-center justify-center text-muted-foreground text-sm">
            No image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {/* Badge */}
        {badge && (
          <div className={cn(
            "absolute top-4 left-4 px-3 py-1 text-xs uppercase tracking-wider font-medium",
            badge === "Sold"
              ? "bg-destructive text-destructive-foreground"
              : "bg-gold text-gold-foreground"
          )}>
            {badge}
          </div>
        )}

        {/* Hover arrow */}
        <div className={cn(
          "absolute top-4 right-4 transition-all duration-300",
          hovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        )}>
          <div className="w-9 h-9 rounded-full bg-foreground/90 flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 text-background" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <p className="text-muted-foreground text-sm mb-1">{vehicle.year}</p>
        <h3 className="font-serif text-2xl text-foreground mb-2">
          {vehicle.make} {vehicle.model}
          {vehicle.trim && <span className="text-muted-foreground ml-2 text-lg">{vehicle.trim}</span>}
        </h3>
        <p className="text-gold text-xl font-medium">
          ${vehicle.price?.toLocaleString()}
        </p>

        {/* Specs */}
        <div className={cn(
          "flex flex-wrap gap-5 mt-5 pt-5 border-t border-border transition-opacity duration-300",
          hovered ? "opacity-100" : "opacity-60"
        )}>
          <span className="text-muted-foreground text-sm">{vehicle.mileage?.toLocaleString()} mi</span>
          {vehicle.drivetrain && <span className="text-muted-foreground text-sm">{vehicle.drivetrain}</span>}
          {vehicle.bodyStyle && <span className="text-muted-foreground text-sm">{vehicle.bodyStyle}</span>}
        </div>
      </div>
    </Link>
  )
}
