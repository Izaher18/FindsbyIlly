export const categories = [
  {
    slug: "home-living",
    name: "Home & Living",
    description:
      "Soft layers, clever storage and a few well-chosen objects for rooms you actually live in.",
    alt: "Olive cushions and a linen sofa in a sunlit living room",
  },
  {
    slug: "tech-gadgets",
    name: "Tech & Gadgets",
    description:
      "Everyday electronics and useful accessories, from your morning commute to a quiet evening with music.",
    alt: "Silver headphones beside a laptop",
  },
  {
    slug: "desk-setups",
    name: "Desk Setups",
    description:
      "Lighting, organization and workspace essentials for a clear desk, whether you have a home office or just a corner.",
    alt: "Oak writing desk with a laptop, plant and adjustable lamp",
  },
  {
    slug: "fashion-accessories",
    name: "Fashion & Accessories",
    description: "Everyday bags, finishing touches and wearable staples that work across your wardrobe.",
    alt: "Cognac leather bag and sunglasses on linen",
  },
  {
    slug: "travel-essentials",
    name: "Travel Essentials",
    description:
      "Make better use of your carry-on and keep the things you reach for in transit close at hand.",
    alt: "Ivory suitcase and tan weekend bag ready for travel",
  },
  {
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    description:
      "Compact prep tools, versatile cookware and thoughtful details for the table, even in the smallest kitchens.",
    alt: "Wood cutting boards and ceramics in a warm neutral kitchen",
  },
  {
    slug: "college-essentials",
    name: "College Essentials",
    description:
      "Space-conscious dorm finds and campus staples to take you from an early lecture to laundry night.",
    alt: "A study nook next to a neatly made dorm bed",
  },
  {
    slug: "health-fitness",
    name: "Health & Fitness",
    description:
      "Simple gear for stretching, moving and making a little space for your routine at home or away.",
    alt: "Rolled green yoga mat, water bottle and towel",
  },
  {
    slug: "gifts",
    name: "Gifts",
    description:
      "Considered gifts for new chapters, small celebrations and the people whose routines you know by heart.",
    alt: "Gifts wrapped in kraft paper and satin ribbon",
  },
  {
    slug: "beauty-care",
    name: "Beauty & Personal Care",
    description: "A considered edit of vanity, grooming and travel accessories for your daily rituals.",
    alt: "A tabletop mirror and wooden hairbrush on marble",
  },
];

export const categoryFor = (slug: string) => categories.find((c) => c.slug === slug);
export const cover = (slug: string) => `/images/${slug}.webp`;
