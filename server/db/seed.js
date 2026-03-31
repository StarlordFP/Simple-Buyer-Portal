const db = require("./db");

const properties = [
  {
    title: "Penthouse on Park Avenue",
    location: "Manhattan, New York",
    price: 4500000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    type: "Penthouse",
    image_url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    title: "Beachfront Villa",
    location: "Malibu, California",
    price: 8200000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5100,
    type: "Villa",
    image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  },
  {
    title: "Modern Loft in SoHo",
    location: "SoHo, New York",
    price: 1850000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    type: "Loft",
    image_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  },
  {
    title: "Historic Brownstone",
    location: "Brooklyn, New York",
    price: 2100000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2400,
    type: "Townhouse",
    image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    title: "Mountain Retreat",
    location: "Aspen, Colorado",
    price: 6750000,
    bedrooms: 6,
    bathrooms: 5,
    sqft: 6800,
    type: "House",
    image_url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
  },
  {
    title: "Downtown Studio",
    location: "Chicago, Illinois",
    price: 425000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 750,
    type: "Studio",
    image_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  },
  {
    title: "Waterfront Condo",
    location: "Miami, Florida",
    price: 1200000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1950,
    type: "Condo",
    image_url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
  },
  {
    title: "Spanish Colonial Estate",
    location: "Santa Barbara, California",
    price: 3900000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 4200,
    type: "House",
    image_url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
  },
];

async function seed() {
  const count = await db("properties").count("id as c").first();
  if (Number(count.c) > 0) {
    console.log("✓ Properties already seeded, skipping");
    process.exit(0);
  }
  await db("properties").insert(properties);
  console.log(`✓ Seeded ${properties.length} properties`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
