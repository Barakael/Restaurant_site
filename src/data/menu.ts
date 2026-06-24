export type MenuCategory = 'starters' | 'mains' | 'drinks'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  tags?: string[]
}

export const categoryLabels: Record<MenuCategory, string> = {
  starters: 'Starters',
  mains: 'Mains',
  drinks: 'Drinks',
}

export const menuItems: MenuItem[] = [
  {
    id: 'samosas',
    name: 'Crispy Samosas',
    description:
      'Golden fried samosas served with spicy chutney and fresh lime wedges.',
    price: 12000,
    category: 'starters',
    tags: ['Vegetarian'],
  },
  {
    id: 'biryani',
    name: 'Hot & Fresh Biryani',
    description:
      'Fragrant basmati rice with peas, carrots, and potato, garnished with herbs, lime, and onion.',
    price: 25000,
    category: 'mains',
  },
  {
    id: 'beef-stew',
    name: 'Beef Stew with Rice',
    description:
      'Slow-cooked beef in a rich sauce, served with steamed basmati rice and fresh herbs.',
    price: 22000,
    category: 'mains',
  },
  {
    id: 'grilled-chicken',
    name: 'Grilled Chicken & Chips',
    description:
      'Marinated grilled chicken with golden fries and a crisp cabbage salad.',
    price: 20000,
    category: 'mains',
  },
  {
    id: 'smoothie',
    name: 'Tropical Fruit Smoothie',
    description:
      'Fresh blended mango, pineapple, and banana — bright, creamy, and refreshing.',
    price: 10000,
    category: 'drinks',
    tags: ['Non-alcoholic'],
  },
]

export const categories = Object.keys(categoryLabels) as MenuCategory[]
