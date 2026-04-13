"use client"

import { useEffect, useState } from "react"
import { client } from "@/sanity/lib/client"
import { ALL_VEHICLES_QUERY } from "@/sanity/lib/queries"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import VehicleCard from "@/app/components/VehicleCard"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Filter, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Vehicle = {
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

const BODY_STYLES = ["Sedan", "SUV", "Coupe", "Convertible", "Wagon", "Truck", "Hatchback"]
const DRIVETRAINS = ["AWD", "RWD", "FWD", "4WD"]
const PRICE_RANGES = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Under $50,000", min: 0, max: 50000 },
  { label: "$50,000 – $100,000", min: 50000, max: 100000 },
  { label: "$100,000 – $200,000", min: 100000, max: 200000 },
  { label: "$200,000+", min: 200000, max: Infinity },
]

type SortOption = "newest" | "price-asc" | "price-desc" | "mileage-asc"

function FilterSidebar({
  makes, selectedMakes, setSelectedMakes,
  selectedBodies, setSelectedBodies,
  selectedDrivetrains, setSelectedDrivetrains,
  selectedPriceRange, setSelectedPriceRange,
  hasActiveFilters, clearFilters,
}: {
  makes: string[]
  selectedMakes: string[]
  setSelectedMakes: (v: string[]) => void
  selectedBodies: string[]
  setSelectedBodies: (v: string[]) => void
  selectedDrivetrains: string[]
  setSelectedDrivetrains: (v: string[]) => void
  selectedPriceRange: typeof PRICE_RANGES[0]
  setSelectedPriceRange: (v: typeof PRICE_RANGES[0]) => void
  hasActiveFilters: boolean
  clearFilters: () => void
}) {
  function toggle(value: string, list: string[], setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter(x => x !== value) : [...list, value])
  }

  return (
    <div className="space-y-8">
      {/* Make */}
      {makes.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Make</h3>
          <div className="flex flex-col gap-2">
            {makes.map(make => (
              <label key={make} className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" checked={selectedMakes.includes(make)}
                  onChange={() => toggle(make, selectedMakes, setSelectedMakes)}
                  className="accent-gold w-4 h-4" />
                <span className="text-muted-foreground text-sm group-hover:text-foreground transition-colors">{make}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div>
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Price Range</h3>
        <Select value={selectedPriceRange.label} onValueChange={v => {
          const r = PRICE_RANGES.find(r => r.label === v)
          if (r) setSelectedPriceRange(r)
        }}>
          <SelectTrigger className="w-full bg-card border-border rounded-none h-12">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRICE_RANGES.map(r => <SelectItem key={r.label} value={r.label}>{r.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Body Style */}
      <div>
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Body Style</h3>
        <div className="flex flex-wrap gap-2">
          {BODY_STYLES.map(style => (
            <button key={style} onClick={() => toggle(style, selectedBodies, setSelectedBodies)}
              className={cn("px-3 py-2 text-sm border transition-all duration-300",
                selectedBodies.includes(style)
                  ? "bg-gold text-gold-foreground border-gold"
                  : "bg-transparent text-muted-foreground border-border hover:border-gold/50 hover:text-foreground")}>
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Drivetrain */}
      <div>
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Drivetrain</h3>
        <div className="flex flex-wrap gap-2">
          {DRIVETRAINS.map(dt => (
            <button key={dt} onClick={() => toggle(dt, selectedDrivetrains, setSelectedDrivetrains)}
              className={cn("px-3 py-2 text-sm border transition-all duration-300",
                selectedDrivetrains.includes(dt)
                  ? "bg-gold text-gold-foreground border-gold"
                  : "bg-transparent text-muted-foreground border-border hover:border-gold/50 hover:text-foreground")}>
              {dt}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button onClick={clearFilters} className="text-sm text-gold hover:text-gold/80 transition-colors">
          Clear all filters
        </button>
      )}
    </div>
  )
}

export default function InventoryPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)
  const [makes, setMakes] = useState<string[]>([])
  const [headerVisible, setHeaderVisible] = useState(false)

  const [selectedMakes, setSelectedMakes] = useState<string[]>([])
  const [selectedBodies, setSelectedBodies] = useState<string[]>([])
  const [selectedDrivetrains, setSelectedDrivetrains] = useState<string[]>([])
  const [selectedPriceRange, setSelectedPriceRange] = useState(PRICE_RANGES[0])
  const [sortBy, setSortBy] = useState<SortOption>("newest")

  useEffect(() => {
    setHeaderVisible(true)
    client.fetch(ALL_VEHICLES_QUERY).then((data: Vehicle[]) => {
      setVehicles(data)
      setMakes([...new Set(data.map(v => v.make))].sort() as string[])
      setLoading(false)
    })
  }, [])

  const hasActiveFilters = selectedMakes.length > 0 || selectedBodies.length > 0 ||
    selectedDrivetrains.length > 0 || selectedPriceRange.label !== "Any Price"

  function clearFilters() {
    setSelectedMakes([]); setSelectedBodies([])
    setSelectedDrivetrains([]); setSelectedPriceRange(PRICE_RANGES[0])
  }

  const filtered = vehicles
    .filter(v => selectedMakes.length === 0 || selectedMakes.includes(v.make))
    .filter(v => selectedBodies.length === 0 || (v.bodyStyle && selectedBodies.includes(v.bodyStyle)))
    .filter(v => selectedDrivetrains.length === 0 || (v.drivetrain && selectedDrivetrains.includes(v.drivetrain)))
    .filter(v => v.price >= selectedPriceRange.min && v.price <= selectedPriceRange.max)
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price
      if (sortBy === "price-desc") return b.price - a.price
      if (sortBy === "mileage-asc") return a.mileage - b.mileage
      return 0
    })

  const filterProps = { makes, selectedMakes, setSelectedMakes, selectedBodies, setSelectedBodies, selectedDrivetrains, setSelectedDrivetrains, selectedPriceRange, setSelectedPriceRange, hasActiveFilters, clearFilters }

  return (
    <>
      <Navbar />

      {/* ── Header ── */}
      <section className="pt-32 pb-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={cn("transition-all duration-1000", headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Hand Selected Collection</span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-4">
              Our <span className="text-muted-foreground">Inventory</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Every vehicle has been hand-picked and inspected to meet our exacting standards. No pressure, no hidden fees.
            </p>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-32">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-medium text-foreground flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                    <Filter className="w-5 h-5 text-gold" />
                  </div>
                  Filters
                </h2>
              </div>
              <FilterSidebar {...filterProps} />
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
              {/* Mobile filter */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden rounded-none border-border h-12">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                    {hasActiveFilters && (
                      <span className="ml-2 w-5 h-5 bg-gold text-gold-foreground text-xs flex items-center justify-center rounded-full">
                        {selectedMakes.length + selectedBodies.length + selectedDrivetrains.length + (selectedPriceRange.label !== "Any Price" ? 1 : 0)}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 bg-background border-border">
                  <SheetHeader>
                    <SheetTitle className="text-foreground">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <FilterSidebar {...filterProps} />
                  </div>
                </SheetContent>
              </Sheet>

              <p className="hidden lg:block text-muted-foreground text-sm">
                <span className="text-gold font-medium">{filtered.length}</span> vehicle{filtered.length !== 1 ? "s" : ""} available
              </p>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground hidden sm:block">Sort by:</span>
                <Select value={sortBy} onValueChange={v => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-[180px] bg-transparent border-border rounded-none h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="mileage-asc">Mileage: Low to High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedMakes.map(m => (
                  <button key={m} onClick={() => setSelectedMakes(selectedMakes.filter(x => x !== m))}
                    className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border text-sm text-foreground hover:border-gold/50 transition-colors group">
                    {m} <X className="w-3 h-3 text-muted-foreground group-hover:text-gold" />
                  </button>
                ))}
                {selectedBodies.map(b => (
                  <button key={b} onClick={() => setSelectedBodies(selectedBodies.filter(x => x !== b))}
                    className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border text-sm text-foreground hover:border-gold/50 transition-colors group">
                    {b} <X className="w-3 h-3 text-muted-foreground group-hover:text-gold" />
                  </button>
                ))}
                {selectedDrivetrains.map(d => (
                  <button key={d} onClick={() => setSelectedDrivetrains(selectedDrivetrains.filter(x => x !== d))}
                    className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border text-sm text-foreground hover:border-gold/50 transition-colors group">
                    {d} <X className="w-3 h-3 text-muted-foreground group-hover:text-gold" />
                  </button>
                ))}
                {selectedPriceRange.label !== "Any Price" && (
                  <button onClick={() => setSelectedPriceRange(PRICE_RANGES[0])}
                    className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border text-sm text-foreground hover:border-gold/50 transition-colors group">
                    {selectedPriceRange.label} <X className="w-3 h-3 text-muted-foreground group-hover:text-gold" />
                  </button>
                )}
              </div>
            )}

            {/* Grid */}
            {loading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-card border border-border aspect-[4/5] animate-pulse rounded-none" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map(vehicle => (
                  <VehicleCard key={vehicle._id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 border border-border bg-card">
                <div className="w-16 h-16 bg-muted flex items-center justify-center mx-auto mb-6">
                  <Filter className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-4">No vehicles found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters.</p>
                <Button onClick={clearFilters} className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-none">
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
