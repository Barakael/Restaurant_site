import { useMemo, useState } from 'react'
import { categories, menuItems, type MenuCategory, type MenuItem } from '../data/menu'
import { siteImages } from '../data/images'
import { CategoryTabs } from '../components/menu/CategoryTabs'
import { MenuCard } from '../components/menu/MenuCard'
import { OrderModal } from '../components/menu/OrderModal'

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return menuItems
    return menuItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={siteImages.dining}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white" />
        </div>

        <div className="relative px-4 pt-10 md:px-8 md:pt-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-medium uppercase tracking-widest text-brand-600">Daily Menu</p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight text-neutral-900 md:text-5xl">
              Today's Selection
            </h1>
            <p className="mt-3 max-w-xl text-neutral-600">
              Browse our seasonal offerings and order directly through WhatsApp.
            </p>
          </div>
        </div>
      </div>

      <CategoryTabs
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="bg-neutral-50 px-4 py-8 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} onOrder={setSelectedItem} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-neutral-500">No items in this category today.</p>
        )}
      </div>

      <OrderModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  )
}
