import { defineQuery } from 'next-sanity'

export const ALL_VEHICLES_QUERY = defineQuery(`
  *[_type == "vehicle"] | order(_createdAt desc) {
    _id,
    slug,
    stockNumber,
    year,
    make,
    model,
    trim,
    price,
    mileage,
    bodyStyle,
    drivetrain,
    exteriorColor,
    interiorColor,
    condition,
    available,
    featured,
    "image": images[0]
  }
`)

export const FEATURED_VEHICLES_QUERY = defineQuery(`
  *[_type == "vehicle" && featured == true] | order(_createdAt desc) [0...4] {
    _id,
    slug,
    year,
    make,
    model,
    trim,
    price,
    mileage,
    bodyStyle,
    drivetrain,
    available,
    featured,
    "image": images[0]
  }
`)

export const VEHICLE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "vehicle" && slug.current == $slug][0] {
    _id,
    slug,
    stockNumber,
    year,
    make,
    model,
    trim,
    price,
    mileage,
    bodyStyle,
    drivetrain,
    exteriorColor,
    interiorColor,
    condition,
    available,
    featured,
    images,
    description
  }
`)
