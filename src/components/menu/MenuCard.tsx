import type { MenuItem } from '../../data/menu'
import { menuImages } from '../../data/images'
import { formatPrice } from '../../utils/formatPrice'
import { Button } from '../ui/Button'

interface MenuCardProps {
  item: MenuItem
  onOrder: (item: MenuItem) => void
}

export function MenuCard({ item, onOrder }: MenuCardProps) {
  const imageUrl = menuImages[item.id]

  return (
    <article className="card group flex flex-col overflow-hidden rounded-2xl transition-shadow hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium text-neutral-900">{item.name}</h3>
          <span className="shrink-0 text-lg font-semibold text-brand-600">{formatPrice(item.price)}</span>
        </div>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600">{item.description}</p>

        {item.tags && item.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-brand-100 bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <Button className="w-full" onClick={() => onOrder(item)}>
          Order
        </Button>
      </div>
    </article>
  )
}
