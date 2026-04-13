"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import { ALL_VEHICLES_QUERY } from "@/sanity/lib/queries";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import VehicleCard from "@/app/components/VehicleCard";

type Vehicle = {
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

const BODY_STYLES = ["Sedan", "SUV", "Coupe", "Convertible", "Wagon", "Truck"];
const DRIVETRAINS = ["AWD", "RWD", "FWD", "4WD"];

export default function InventoryPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [makes, setMakes] = useState<string[]>([]);

  // Filters
  const [selectedMakes, setSelectedMakes] = useState<string[]>([]);
  const [selectedBodies, setSelectedBodies] = useState<string[]>([]);
  const [selectedDrivetrains, setSelectedDrivetrains] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    client.fetch(ALL_VEHICLES_QUERY).then((data) => {
      setVehicles(data);
      const uniqueMakes = [...new Set(data.map((v: Vehicle) => v.make))].sort() as string[];
      setMakes(uniqueMakes);
      setLoading(false);
    });
  }, []);

  const filtered = vehicles
    .filter((v) => selectedMakes.length === 0 || selectedMakes.includes(v.make))
    .filter((v) => selectedBodies.length === 0 || (v.bodyStyle && selectedBodies.includes(v.bodyStyle)))
    .filter((v) => selectedDrivetrains.length === 0 || (v.drivetrain && selectedDrivetrains.includes(v.drivetrain)))
    .filter((v) => !minPrice || v.price >= parseInt(minPrice))
    .filter((v) => !maxPrice || v.price <= parseInt(maxPrice))
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "mileage-asc") return a.mileage - b.mileage;
      return 0;
    });

  function toggleFilter(value: string, list: string[], setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }

  const FilterSidebar = () => (
    <div className="flex flex-col gap-6">
      {/* Make */}
      <div>
        <p className="text-cream text-xs font-body tracking-widest uppercase mb-3 border-b border-line pb-2">
          Make
        </p>
        <div className="flex flex-col gap-2">
          {makes.map((make) => (
            <label key={make} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedMakes.includes(make)}
                onChange={() => toggleFilter(make, selectedMakes, setSelectedMakes)}
                className="accent-gold"
              />
              <span className="text-muted text-sm font-body group-hover:text-cream transition-colors">
                {make}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <p className="text-cream text-xs font-body tracking-widest uppercase mb-3 border-b border-line pb-2">
          Price Range
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-surface-2 border border-line text-cream text-sm font-body px-3 py-2 outline-none focus:border-gold/50 placeholder:text-muted"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-surface-2 border border-line text-cream text-sm font-body px-3 py-2 outline-none focus:border-gold/50 placeholder:text-muted"
          />
        </div>
      </div>

      {/* Body style */}
      <div>
        <p className="text-cream text-xs font-body tracking-widest uppercase mb-3 border-b border-line pb-2">
          Body Style
        </p>
        <div className="flex flex-col gap-2">
          {BODY_STYLES.map((style) => (
            <label key={style} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBodies.includes(style)}
                onChange={() => toggleFilter(style, selectedBodies, setSelectedBodies)}
                className="accent-gold"
              />
              <span className="text-muted text-sm font-body group-hover:text-cream transition-colors">
                {style}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Drivetrain */}
      <div>
        <p className="text-cream text-xs font-body tracking-widest uppercase mb-3 border-b border-line pb-2">
          Drivetrain
        </p>
        <div className="flex flex-col gap-2">
          {DRIVETRAINS.map((dt) => (
            <label key={dt} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedDrivetrains.includes(dt)}
                onChange={() => toggleFilter(dt, selectedDrivetrains, setSelectedDrivetrains)}
                className="accent-gold"
              />
              <span className="text-muted text-sm font-body group-hover:text-cream transition-colors">
                {dt}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear */}
      {(selectedMakes.length > 0 || selectedBodies.length > 0 || selectedDrivetrains.length > 0 || minPrice || maxPrice) && (
        <button
          onClick={() => {
            setSelectedMakes([]);
            setSelectedBodies([]);
            setSelectedDrivetrains([]);
            setMinPrice("");
            setMaxPrice("");
          }}
          className="text-muted text-xs font-body tracking-widest uppercase border border-line px-4 py-2 hover:border-gold/50 hover:text-cream transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-12 border-b border-line">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <p className="text-muted text-xs font-body tracking-widest uppercase mb-2">
            Browse our collection
          </p>
          <h1 className="font-heading text-[clamp(3rem,7vw,6rem)] text-cream leading-tight">
            All <em className="text-gold not-italic">Inventory</em>
          </h1>
          {!loading && (
            <p className="text-muted font-body text-sm mt-2">
              {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} available
            </p>
          )}
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 py-10">
        {/* Sort bar + mobile filter toggle */}
        <div className="flex items-center justify-between mb-8">
          <button
            className="lg:hidden text-muted font-body text-xs tracking-widest uppercase border border-line px-4 py-2 hover:border-gold/50 transition-colors"
            onClick={() => setMobileFiltersOpen(true)}
          >
            ≡ Filters
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-muted font-body text-xs tracking-widest uppercase">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface border border-line text-cream text-xs font-body px-3 py-2 outline-none focus:border-gold/50"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="mileage-asc">Mileage: Low → High</option>
            </select>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-surface border border-line aspect-[3/4] animate-pulse" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((vehicle) => (
                  <VehicleCard key={vehicle._id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border border-line">
                <p className="text-muted font-body text-sm">
                  No vehicles match your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[200] flex">
          <div className="flex-1 bg-bg/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="w-80 bg-bg border-l border-line overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <p className="text-cream font-body text-xs tracking-widest uppercase">Filters</p>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="text-muted hover:text-cream text-sm font-body tracking-widest uppercase"
              >
                View Results
              </button>
            </div>
            <FilterSidebar />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
