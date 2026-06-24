import { Link } from 'react-router-dom'
import { ChefHat, Leaf, Sparkles, ArrowRight, MessageCircle } from 'lucide-react'
import { restaurant } from '../config/restaurant'
import { siteImages } from '../data/images'
import { Button } from '../components/ui/Button'
import { Section } from '../components/ui/Section'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const philosophy = [
  {
    icon: ChefHat,
    title: 'Kitchen Craft',
    description:
      'Every dish is prepared with precision — seasonal ingredients, careful technique, and passion in every plate.',
  },
  {
    icon: Leaf,
    title: 'Honest Ingredients',
    description:
      'We source from trusted local purveyors, letting quality produce and sustainable seafood speak for themselves.',
  },
  {
    icon: Sparkles,
    title: 'Warm Atmosphere',
    description:
      'A bright, welcoming dining room designed for unhurried conversation, great food, and memorable evenings.',
  },
]

export function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(`Hello ${restaurant.name}, I'd like to place an order.`)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={siteImages.hero}
            alt="Elegant restaurant dining room"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 md:px-8 md:pt-24">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brand-600">
            Welcome
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            <span className="text-gradient">{restaurant.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 md:text-xl">
            {restaurant.tagline}. A destination for thoughtful plates, crafted cocktails, and
            evenings spent in refined comfort.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/menu">
              <Button>
                View Menu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </section>

      <Section
        title="Our Philosophy"
        subtitle="Three pillars that guide everything from the pass to the plate."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {philosophy.map(({ icon: Icon, title, description }) => (
            <article key={title} className="card rounded-2xl p-6">
              <div className="mb-4 inline-flex rounded-xl bg-brand-50 p-3">
                <Icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-neutral-50">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
            <img
              src={siteImages.kitchen}
              alt="Chef preparing food in the kitchen"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
              Where fire meets flavor
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Our kitchen balances bold technique with fresh ingredients. Smoked meats alongside
              vibrant seafood, rich sauces over crisp vegetables — every contrast is intentional,
              every plate a study in balance.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-500">
              The menu changes with the seasons, but our commitment to elegance and simplicity
              remains constant.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="aspect-[3/2] overflow-hidden rounded-2xl shadow-md">
            <img
              src={siteImages.dining}
              alt="Restaurant interior with tables set for dining"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="card flex flex-col justify-center rounded-2xl p-8 md:p-10">
            <p className="text-sm font-medium uppercase tracking-widest text-brand-600">Visit Us</p>
            <h2 className="mt-3 text-2xl font-medium text-neutral-900 md:text-3xl">
              {restaurant.address}
            </h2>
            <p className="mt-2 text-neutral-600">{restaurant.hours}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Order via WhatsApp
                </Button>
              </a>
              <Link to="/menu">
                <Button variant="secondary">Browse Menu</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
