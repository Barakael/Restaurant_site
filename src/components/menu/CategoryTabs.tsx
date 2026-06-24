import type { MenuCategory } from '../../data/menu'
import { categoryLabels } from '../../data/menu'

interface CategoryTabsProps {
  categories: MenuCategory[]
  active: MenuCategory | 'all'
  onChange: (category: MenuCategory | 'all') => void
}

export function CategoryTabs({ categories, active, onChange }: CategoryTabsProps) {
  const tabs: Array<{ id: MenuCategory | 'all'; label: string }> = [
    { id: 'all', label: 'All' },
    ...categories.map((id) => ({ id, label: categoryLabels[id] })),
  ]

  return (
    <div className="sticky top-16 z-30 -mx-4 border-b border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur-md md:top-16 md:-mx-8 md:px-8">
      <div
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Menu categories"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`shrink-0 snap-start rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'card text-neutral-600 hover:border-brand-200 hover:text-brand-600'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
