import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react'
import { restaurant } from '../config/restaurant'
import { siteImages } from '../data/images'
import { ContactForm } from '../components/contact/ContactForm'
import { Button } from '../components/ui/Button'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(`Hello ${restaurant.name}, I have a question.`)

  return (
    <div className="px-4 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 overflow-hidden rounded-2xl shadow-md">
          <img
            src={siteImages.contact}
            alt="Restaurant team ready to welcome guests"
            className="h-48 w-full object-cover md:h-64"
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-brand-600">Contact</p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight text-neutral-900 md:text-5xl">
              Reach Out
            </h1>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Questions about reservations, private events, or dietary needs? Fill out the form and
              we'll open WhatsApp with your message ready to send.
            </p>

            <div className="mt-8 space-y-4">
              <div className="card flex items-start gap-3 rounded-xl p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-medium text-neutral-900">Address</p>
                  <p className="text-sm text-neutral-600">{restaurant.address}</p>
                </div>
              </div>
              <div className="card flex items-start gap-3 rounded-xl p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-medium text-neutral-900">Hours</p>
                  <p className="text-sm text-neutral-600">{restaurant.hours}</p>
                </div>
              </div>
              <div className="card flex items-start gap-3 rounded-xl p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-medium text-neutral-900">Phone</p>
                  <a
                    href={`tel:${restaurant.phone.replace(/\D/g, '')}`}
                    className="text-sm text-neutral-600 transition-colors hover:text-brand-600"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block"
            >
              <Button variant="secondary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  )
}
