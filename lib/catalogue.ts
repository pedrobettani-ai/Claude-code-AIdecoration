import { CatalogueItem } from "./types";

export const CATEGORIES = [
  "All",
  "Sofas & Sectionals",
  "Chairs & Armchairs",
  "Tables",
  "Storage & Shelving",
  "Beds & Bedroom",
  "Lighting",
  "Rugs & Textiles",
  "Outdoor",
];

export const CATALOGUE: CatalogueItem[] = [
  // Sofas & Sectionals
  {
    id: "sofa-001",
    name: "Oslo 3-Seat Sofa",
    brand: "Nordicasa",
    category: "Sofas & Sectionals",
    description:
      "Clean-lined Scandinavian sofa with solid oak legs and high-density foam cushions. Timeless design that fits any contemporary interior.",
    price: 1890,
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 220, heightCm: 85, depthCm: 92 },
    colors: ["Light Grey", "Charcoal", "Cream"],
    style: ["Scandinavian", "Modern", "Minimalist"],
    material: "Fabric, Solid Oak",
  },
  {
    id: "sofa-002",
    name: "Havana L-Sectional",
    brand: "Casa Viva",
    category: "Sofas & Sectionals",
    description:
      "Generously proportioned sectional with deep seats and feather-down cushions. The ultimate comfort piece for family living rooms.",
    price: 3200,
    imageUrl:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 295, heightCm: 82, depthCm: 165 },
    colors: ["Warm Beige", "Cognac Brown", "Forest Green"],
    style: ["Contemporary", "Cozy"],
    material: "Performance Fabric",
  },
  {
    id: "sofa-003",
    name: "Metro Velvet Sofa",
    brand: "Studio Lux",
    category: "Sofas & Sectionals",
    description:
      "Mid-century modern sofa upholstered in rich velvet. Tapered wooden legs and tufted back give it a sophisticated, timeless look.",
    price: 2450,
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 190, heightCm: 80, depthCm: 80 },
    colors: ["Dusty Rose", "Navy Blue", "Emerald"],
    style: ["Mid-Century Modern", "Glamorous"],
    material: "Velvet, Walnut Wood",
  },

  // Chairs & Armchairs
  {
    id: "chair-001",
    name: "Arc Lounge Chair",
    brand: "Nordicasa",
    category: "Chairs & Armchairs",
    description:
      "Sculptural lounge chair with a curved backrest and matching ottoman. Ergonomically designed for long reading sessions.",
    price: 890,
    imageUrl:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 78, heightCm: 86, depthCm: 82 },
    colors: ["Cream White", "Caramel", "Slate Grey"],
    style: ["Scandinavian", "Organic"],
    material: "Boucle Fabric, Beech Wood",
  },
  {
    id: "chair-002",
    name: "Tulip Accent Chair",
    brand: "Form & Space",
    category: "Chairs & Armchairs",
    description:
      "Iconic tulip-shaped accent chair with a single pedestal base. A conversation piece that adds personality to any room.",
    price: 1150,
    imageUrl:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 72, heightCm: 82, depthCm: 68 },
    colors: ["White", "Black", "Terracotta"],
    style: ["Modern", "Sculptural"],
    material: "Fiberglass, Upholstery",
  },
  {
    id: "chair-003",
    name: "Chester Wing Chair",
    brand: "Heritage Home",
    category: "Chairs & Armchairs",
    description:
      "Classic wingback chair with hand-stitched leather upholstery. Adds a refined, library-study feel to any living space.",
    price: 1680,
    imageUrl:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 82, heightCm: 105, depthCm: 88 },
    colors: ["Cognac Leather", "British Racing Green", "Midnight Blue"],
    style: ["Traditional", "Classic"],
    material: "Full-Grain Leather, Solid Mahogany",
  },

  // Tables
  {
    id: "table-001",
    name: "Pebble Coffee Table",
    brand: "Studio Lux",
    category: "Tables",
    subcategory: "Coffee Tables",
    description:
      "Organic-shaped coffee table with a marble top and brushed brass frame. A luxurious centerpiece for the living room.",
    price: 1240,
    imageUrl:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 120, heightCm: 40, depthCm: 70 },
    colors: ["White Marble/Brass", "Black Marble/Matte Black"],
    style: ["Contemporary", "Luxurious"],
    material: "Marble, Brass",
  },
  {
    id: "table-002",
    name: "Trestle Dining Table",
    brand: "Workshop Co.",
    category: "Tables",
    subcategory: "Dining Tables",
    description:
      "Sturdy farmhouse-style dining table crafted from solid reclaimed pine. Seats up to 8 people comfortably.",
    price: 2100,
    imageUrl:
      "https://images.unsplash.com/photo-1617806691744-5c2f734dc2d5?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 220, heightCm: 76, depthCm: 95 },
    colors: ["Natural Pine", "Dark Walnut", "White Wash"],
    style: ["Farmhouse", "Industrial"],
    material: "Reclaimed Pine",
  },
  {
    id: "table-003",
    name: "Nest Side Tables (Set of 2)",
    brand: "Nordicasa",
    category: "Tables",
    subcategory: "Side Tables",
    description:
      "Versatile nesting side tables that stack together or spread around the room. Powder-coated steel with tempered glass tops.",
    price: 450,
    imageUrl:
      "https://images.unsplash.com/photo-1499933374294-4584604d78ea?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 50, heightCm: 55, depthCm: 50 },
    colors: ["Black/Smoked Glass", "Gold/Clear Glass", "White/Clear Glass"],
    style: ["Minimalist", "Modern"],
    material: "Powder-Coated Steel, Tempered Glass",
  },

  // Storage & Shelving
  {
    id: "shelf-001",
    name: "Grid Bookcase",
    brand: "Workshop Co.",
    category: "Storage & Shelving",
    description:
      "Modular open bookcase with adjustable shelves. Mix and match with other Grid pieces to create a custom storage wall.",
    price: 780,
    imageUrl:
      "https://images.unsplash.com/photo-1567016432542-1e8ee09a1a68?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 90, heightCm: 180, depthCm: 35 },
    colors: ["White", "Black", "Natural Oak"],
    style: ["Scandinavian", "Modern"],
    material: "MDF, Solid Wood",
  },
  {
    id: "shelf-002",
    name: "Riviera Sideboard",
    brand: "Casa Viva",
    category: "Storage & Shelving",
    description:
      "Elegant sideboard with cane-front doors and brushed brass handles. Perfect for the dining room or entrance hallway.",
    price: 1560,
    imageUrl:
      "https://images.unsplash.com/photo-1595428773012-8b698f99cd4d?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 160, heightCm: 80, depthCm: 42 },
    colors: ["Natural Oak/Brass", "Walnut/Black"],
    style: ["Coastal", "Contemporary"],
    material: "Solid Oak, Cane Webbing, Brass",
  },

  // Beds & Bedroom
  {
    id: "bed-001",
    name: "Arco Platform Bed",
    brand: "Studio Lux",
    category: "Beds & Bedroom",
    description:
      "Low-profile platform bed with an upholstered curved headboard. No box spring needed. Available in Queen and King.",
    price: 1890,
    imageUrl:
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 168, heightCm: 110, depthCm: 220 },
    colors: ["Ivory Boucle", "Sage Linen", "Charcoal Velvet"],
    style: ["Contemporary", "Minimalist"],
    material: "Upholstered, Solid Wood Base",
  },
  {
    id: "bed-002",
    name: "Canopy Bed Frame",
    brand: "Heritage Home",
    category: "Beds & Bedroom",
    description:
      "Statement canopy bed with solid walnut posts. Add a sheer canopy drape for a dreamy, romantic bedroom.",
    price: 2800,
    imageUrl:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 172, heightCm: 215, depthCm: 218 },
    colors: ["Natural Walnut", "Ebonized Black"],
    style: ["Traditional", "Romantic", "Luxurious"],
    material: "Solid Walnut",
  },

  // Lighting
  {
    id: "lamp-001",
    name: "Dusk Floor Lamp",
    brand: "Lumé",
    category: "Lighting",
    description:
      "Elegant arc floor lamp with an antique brass finish and linen drum shade. Creates warm, ambient lighting in any corner.",
    price: 560,
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 40, heightCm: 165, depthCm: 40 },
    colors: ["Antique Brass/Linen", "Matte Black/White"],
    style: ["Traditional", "Contemporary"],
    material: "Metal, Linen",
  },
  {
    id: "lamp-002",
    name: "Globe Table Lamp",
    brand: "Lumé",
    category: "Lighting",
    description:
      "Mouth-blown glass globe table lamp with a ceramic base. Each piece is unique. Pairs beautifully with minimalist interiors.",
    price: 320,
    imageUrl:
      "https://images.unsplash.com/photo-1534189233461-92b9f35a6cb7?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 30, heightCm: 55, depthCm: 30 },
    colors: ["Smoke Grey", "Amber", "Cobalt Blue"],
    style: ["Artisanal", "Modern"],
    material: "Hand-blown Glass, Ceramic",
  },
  {
    id: "lamp-003",
    name: "Halo Pendant Light",
    brand: "Studio Lux",
    category: "Lighting",
    description:
      "Oversized statement pendant with a ribbed brass ring. Designed for high ceilings and kitchen islands.",
    price: 890,
    imageUrl:
      "https://images.unsplash.com/photo-1513506003901-1e6a35-99f4-3?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 80, heightCm: 30, depthCm: 80 },
    colors: ["Polished Brass", "Matte Black", "Nickel"],
    style: ["Industrial", "Luxurious"],
    material: "Brass",
  },

  // Rugs & Textiles
  {
    id: "rug-001",
    name: "Terra Wool Rug 200x300",
    brand: "Weave & Co.",
    category: "Rugs & Textiles",
    description:
      "Hand-tufted wool rug with a subtle geometric pattern. Adds warmth and texture to hard flooring. Ethically sourced wool.",
    price: 890,
    imageUrl:
      "https://images.unsplash.com/photo-1600166898405-39bbbedea15c?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 200, heightCm: 2, depthCm: 300 },
    colors: ["Terracotta/Cream", "Sage/Natural", "Navy/Ivory"],
    style: ["Bohemian", "Artisanal", "Warm"],
    material: "100% Wool",
  },
  {
    id: "rug-002",
    name: "Ripple Jute Rug 160x230",
    brand: "Weave & Co.",
    category: "Rugs & Textiles",
    description:
      "Natural jute rug with a chevron-weave pattern. Adds organic texture and works beautifully in Scandinavian or coastal interiors.",
    price: 420,
    imageUrl:
      "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 160, heightCm: 1, depthCm: 230 },
    colors: ["Natural Jute"],
    style: ["Coastal", "Scandinavian", "Natural"],
    material: "100% Jute",
  },

  // Outdoor
  {
    id: "outdoor-001",
    name: "Riviera Lounge Set",
    brand: "Casa Viva",
    category: "Outdoor",
    description:
      "Weather-resistant rattan lounge set including a 2-seat sofa, two chairs, and a coffee table. Perfect for patios and terraces.",
    price: 2400,
    imageUrl:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=450&fit=crop&auto=format",
    dimensions: { widthCm: 200, heightCm: 75, depthCm: 90 },
    colors: ["Natural Rattan/White Cushion", "Black Rattan/Grey Cushion"],
    style: ["Coastal", "Mediterranean"],
    material: "Synthetic Rattan, Aluminium, Outdoor Fabric",
  },
];

export function getCatalogueByCategory(category: string): CatalogueItem[] {
  if (category === "All") return CATALOGUE;
  return CATALOGUE.filter((item) => item.category === category);
}

export function searchCatalogue(query: string): CatalogueItem[] {
  const q = query.toLowerCase();
  return CATALOGUE.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.style.some((s) => s.toLowerCase().includes(q)) ||
      item.colors.some((c) => c.toLowerCase().includes(q))
  );
}
