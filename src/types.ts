export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: 'Classic' | 'Premium' | 'Seasonal' | 'Vegan';
  image: string;
  description: string;
  color: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Vanilla Bean",
    price: 4.50,
    category: 'Classic',
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&q=80&w=400",
    description: "Pure Madagascar vanilla beans infused in rich cream.",
    color: "bg-[#FFF9C4]"
  },
  {
    id: 2,
    name: "Mint Choco Chip",
    price: 5.00,
    category: 'Classic',
    image: "https://images.unsplash.com/photo-1505394033343-430c7b736e34?auto=format&fit=crop&q=80&w=400",
    description: "Cool mint ice cream with dark chocolate chunks.",
    color: "bg-[#E0F2F1]"
  },
  {
    id: 3,
    name: "Strawberry Swirl",
    price: 5.50,
    category: 'Premium',
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=400",
    description: "Fresh garden strawberries swirled into creamy goodness.",
    color: "bg-[#FCE4EC]"
  },
  {
    id: 4,
    name: "Dark Chocolate",
    price: 5.50,
    category: 'Classic',
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=400",
    description: "70% cocoa Belgian chocolate for the true connoisseur.",
    color: "bg-[#EFEBE9]"
  },
  {
    id: 5,
    name: "Mango Sorbet",
    price: 6.00,
    category: 'Vegan',
    image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&q=80&w=400",
    description: "Alphonso mangoes blended into a refreshing dairy-free treat.",
    color: "bg-[#FFF3E0]"
  },
  {
    id: 6,
    name: "Pistachio Dream",
    price: 6.50,
    category: 'Premium',
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=400",
    description: "Roasted Mediterranean pistachios with a hint of sea salt.",
    color: "bg-[#F1F8E9]"
  },
  {
    id: 7,
    name: "Salted Caramel",
    price: 5.50,
    category: 'Premium',
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&q=80&w=400",
    description: "Buttery caramel with a perfect balance of sea salt.",
    color: "bg-[#FFF8E1]"
  },
  {
    id: 8,
    name: "Lavender Honey",
    price: 7.00,
    category: 'Seasonal',
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=400",
    description: "Fragrant culinary lavender infused with local wild honey.",
    color: "bg-[#F3E5F5]"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    rating: 5,
    comment: "The best ice cream I've ever had! The Lavender Honey is a game changer.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 4,
    comment: "Super creamy and the flavors are so authentic. Love the mint choco chip!",
    avatar: "https://i.pravatar.cc/150?u=michael"
  },
  {
    id: 3,
    name: "Emma Wilson",
    rating: 5,
    comment: "Beautiful shop and even better ice cream. The vegan options are incredible.",
    avatar: "https://i.pravatar.cc/150?u=emma"
  }
];
