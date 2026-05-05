export interface Product {
  id: number
  name: string
  subtitle: string
  price: number
  oldPrice?: number | null
  weightOptions: string[]
  flavours: string[]
  description: string
  fullDescription: string
  rating: number
  reviews: number
  category: string
  image: string
  gallery?: string[]
  badge?: {
    type: 'sale' | 'new'
    text: string
  } | null
}

const IMAGES = {
  p1: '/images/home/product_pack_1_1776403228682.png',
  p2: '/images/home/product_pack_2_1776403244759.png'
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Invigro Fish & Chicken",
    subtitle: "Adult - 5kg",
    price: 399,
    oldPrice: 500,
    weightOptions: ["3kg", "10kg", "20kg"],
    flavours: ["Salmon", "Chicken", "Lamb"],
    description: "Scientifically formulated for high-energy adult dogs with grain-free ingredients and cold-pressed nutrients.",
    fullDescription: "Invigro Wild Atlantic Salmon & Kale is crafted for the modern active pet. We use cold-pressed manufacturing to preserve the integrity of vitamins and enzymes that heat-processing often destroys. Our salmon is sustainably sourced and paired with superfoods like kale and blueberries to support immune health and a lustrous coat.",
    rating: 5,
    reviews: 5,
    category: "Dog Food",
    image: IMAGES.p1,
    gallery: [IMAGES.p1, IMAGES.p2],
    badge: { type: 'sale', text: '-30%' }
  },
  {
    id: 2,
    name: "Invigro Premium",
    subtitle: "Adult - 1kg",
    price: 1100,
    oldPrice: 5000,
    weightOptions: ["5kg", "10kg"],
    flavours: ["Chicken", "Lamb"],
    description: "Premium nutrition for demanding pets. High protein content and essential fatty acids for peak performance.",
    fullDescription: "Invigro Premium is our flagship formula, designed for elite performance. It combines grass-fed lamb with nutrient-dense organs and seasonal greens. This formula is perfect for working dogs or pets with high caloric needs. No fillers, no grains, just pure vitality.",
    rating: 4,
    reviews: 3,
    category: "Dog Food",
    image: IMAGES.p2,
    gallery: [IMAGES.p1, IMAGES.p2],
    badge: { type: 'new', text: 'New' }
  }
]

// Generate more products for the shop page
export const ALL_PRODUCTS: Product[] = Array(12).fill(null).map((_, i) => {
  if (i < 2) return PRODUCTS[i]
  const isAlt = i % 3 === 0
  return {
    id: i + 1,
    name: isAlt ? "Invigro Premium" : "Invigro Fish & Chicken",
    subtitle: i % 2 === 0 ? "Adult - 5kg" : "Adult - 1kg",
    price: isAlt ? 1100 : 399,
    oldPrice: i % 4 === 0 ? 5000 : i % 2 === 0 ? 500 : null,
    image: i % 2 === 0 ? IMAGES.p1 : IMAGES.p2,
    category: i % 2 === 0 ? "Dog Food" : "Cat Food",
    description: PRODUCTS[0].description,
    fullDescription: PRODUCTS[0].fullDescription,
    rating: 4,
    reviews: 12,
    weightOptions: ["1kg", "5kg", "10kg"],
    flavours: ["Chicken", "Salmon"],
    badge: i % 4 === 1 ? { type: 'sale', text: '-30%' } : i % 4 === 2 ? { type: 'new', text: 'New' } : null
  }
})
