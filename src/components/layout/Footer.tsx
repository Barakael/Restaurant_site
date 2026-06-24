import { MapPin, Clock, Phone, Mail } from 'lucide-react'
import { restaurant } from '../../config/restaurant'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(`Hello ${restaurant.name}, I'd like to get in touch.`)

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-50 pb-24 md:pb-8">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="text-lg font-semibold text-neutral-900">{restaurant.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{restaurant.tagline}</p>
        </div>

        <div className="space-y-3 text-sm text-neutral-600">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
            {restaurant.address}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
            {restaurant.hours}
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <a
            href={`tel:${restaurant.phone.replace(/\D/g, '')}`}
            className="flex items-center gap-2 text-neutral-600 transition-colors hover:text-brand-600"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {restaurant.phone}
          </a>
          <a
            href={`mailto:${restaurant.email}`}
            className="flex items-center gap-2 text-neutral-600 transition-colors hover:text-brand-600"
          >
            <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {restaurant.email}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-neutral-200 px-4 py-4 text-center text-xs text-neutral-500 md:px-8">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </div>
    </footer>
  )
}
