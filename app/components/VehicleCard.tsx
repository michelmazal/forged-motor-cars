import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { urlFor } from "@/sanity/lib/image"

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
    image?: any
  }
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const imageUrl = vehicle.image
    ? urlFor(vehicle.image).width(800).height(600).url()
    : null

  return (
    <Link
      href={`/inventory/${vehicle.slug.current}`}
      className="group block bg-card border border-border overflow-hidden hover:border-gold/40 transition-all duration-500 card-hover"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
            No image
          </div>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 right-4 w-10 h-10 bg-gold text-gold-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-muted-foreground text-xs tracking-wider">{vehicle.year}</span>
          <span className="text-muted-foreground/40 text-xs">·</span>
          <span className="text-muted-foreground text-xs tracking-wider uppercase">{vehicle.make}</span>
        </div>

        <h3 className="font-serif text-2xl text-foreground leading-tight">{vehicle.model}</h3>

        {vehicle.trim && (
          <p className="text-muted-foreground text-xs tracking-wider uppercase mt-1">{vehicle.trim}</p>
        )}

        <div className="flex gap-4 mt-4 pt-4 border-t border-border">
          <div>
            <p className="text-foreground text-sm font-medium">{vehicle.mileage.toLocaleString()}</p>
            <p className="text-muted-foreground text-[10px] tracking-wider uppercase">Miles</p>
          </div>
          {vehicle.bodyStyle && (
            <div>
              <p className="text-foreground text-sm font-medium">{vehicle.bodyStyle}</p>
              <p className="text-muted-foreground text-[10px] tracking-wider uppercase">Body</p>
            </div>
          )}
          {vehicle.drivetrain && (
            <div>
              <p className="text-foreground text-sm font-medium">{vehicle.drivetrain}</p>
              <p className="text-muted-foreground text-[10px] tracking-wider uppercase">Drive</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-0.5">
            <span className="text-gold text-sm">$</span>
            <span className="text-gold text-xl font-serif font-semibold">
              {vehicle.price.toLocaleString()}
            </span>
          </div>
          <span className="text-xs tracking-widest uppercase text-muted-foreground group-hover:text-gold transition-colors">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  )
}
