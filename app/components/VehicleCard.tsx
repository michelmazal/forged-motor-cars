import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

type VehicleCardProps = {
  vehicle: {
    _id: string;
    slug: { current: string };
    year: number;
    make: string;
    model: string;
    trim?: string;
    price: number;
    mileage: number;
    bodyStyle?: string;
    drivetrain?: string;
    image?: any;
  };
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const imageUrl = vehicle.image
    ? urlFor(vehicle.image).width(800).height(600).url()
    : null;

  return (
    <div className="group bg-surface border border-line overflow-hidden hover:border-gold/50 transition-colors">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
            No image
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        {/* Year · Make */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-muted text-xs font-body tracking-wider">{vehicle.year}</span>
          <span className="text-muted text-xs">·</span>
          <span className="text-muted text-xs font-body tracking-wider uppercase">{vehicle.make}</span>
        </div>

        {/* Model */}
        <h3 className="font-heading text-2xl text-cream leading-tight">{vehicle.model}</h3>

        {/* Trim */}
        {vehicle.trim && (
          <p className="text-muted text-xs font-body tracking-wider uppercase mt-0.5">{vehicle.trim}</p>
        )}

        {/* Specs row */}
        <div className="flex gap-4 mt-3 pt-3 border-t border-line">
          <div>
            <p className="text-cream text-sm font-body font-medium">
              {vehicle.mileage.toLocaleString()}
            </p>
            <p className="text-muted text-[10px] font-body tracking-wider uppercase">Miles</p>
          </div>
          {vehicle.bodyStyle && (
            <div>
              <p className="text-cream text-sm font-body font-medium">{vehicle.bodyStyle}</p>
              <p className="text-muted text-[10px] font-body tracking-wider uppercase">Body</p>
            </div>
          )}
          {vehicle.drivetrain && (
            <div>
              <p className="text-cream text-sm font-body font-medium">{vehicle.drivetrain}</p>
              <p className="text-muted text-[10px] font-body tracking-wider uppercase">Drive</p>
            </div>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-start gap-0.5">
            <span className="text-gold text-sm font-body mt-0.5">$</span>
            <span className="text-cream text-xl font-heading font-semibold">
              {vehicle.price.toLocaleString()}
            </span>
          </div>
          <Link
            href={`/inventory/${vehicle.slug.current}`}
            className="text-xs font-body tracking-widest uppercase border border-cream/30 text-cream px-4 py-2 hover:border-gold hover:text-gold transition-colors"
          >
            VIEW
          </Link>
        </div>
      </div>
    </div>
  );
}
