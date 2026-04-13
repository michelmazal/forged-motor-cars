import { defineField, defineType } from 'sanity'

export const vehicleType = defineType({
  name: 'vehicle',
  title: 'Vehicle',
  type: 'document',
  fields: [
    defineField({
      name: 'stockNumber',
      title: 'Stock Number',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc: any) =>
          `${doc.year}-${doc.make}-${doc.model}-${doc.trim}`
            .toLowerCase()
            .replace(/\s+/g, '-'),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (rule) => rule.required().min(1900).max(2100),
    }),
    defineField({
      name: 'make',
      title: 'Make',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'model',
      title: 'Model',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'trim',
      title: 'Trim',
      type: 'string',
    }),
    defineField({
      name: 'price',
      title: 'Price ($)',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'mileage',
      title: 'Mileage',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'bodyStyle',
      title: 'Body Style',
      type: 'string',
      options: {
        list: ['SUV', 'Sedan', 'Coupe', 'Convertible', 'Wagon', 'Truck', 'Hatchback'],
      },
    }),
    defineField({
      name: 'drivetrain',
      title: 'Drivetrain',
      type: 'string',
      options: {
        list: ['AWD', 'RWD', 'FWD', '4WD'],
      },
    }),
    defineField({
      name: 'exteriorColor',
      title: 'Exterior Color',
      type: 'string',
    }),
    defineField({
      name: 'interiorColor',
      title: 'Interior Color',
      type: 'string',
    }),
    defineField({
      name: 'condition',
      title: 'Condition',
      type: 'string',
      options: {
        list: ['New', 'Pre-Owned', 'Certified Pre-Owned'],
      },
      initialValue: 'Pre-Owned',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'available',
      title: 'Available',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      year: 'year',
      make: 'make',
      model: 'model',
      trim: 'trim',
      price: 'price',
      media: 'images.0',
    },
    prepare({ year, make, model, trim, price, media }) {
      return {
        title: `${year} ${make} ${model} ${trim ?? ''}`.trim(),
        subtitle: price ? `$${price.toLocaleString()}` : '',
        media,
      }
    },
  },
})
