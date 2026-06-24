import { restaurant } from '../config/restaurant'
import type { MenuItem } from '../data/menu'
import { formatPrice } from './formatPrice'

export function buildWhatsAppUrl(message: string, phone = restaurant.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}

export function formatOrderMessage(
  item: MenuItem,
  customer: { name: string; phone: string; location: string },
): string {
  return [
    `New Order — ${restaurant.name}`,
    '',
    `Item: ${item.name} — ${formatPrice(item.price)}`,
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Location: ${customer.location}`,
    '',
    'Sent from website',
  ].join('\n')
}

export function formatContactMessage(customer: {
  name: string
  phone: string
  message: string
  location?: string
}): string {
  const lines = [
    `General Inquiry — ${restaurant.name}`,
    '',
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
  ]

  if (customer.location?.trim()) {
    lines.push(`Location: ${customer.location}`)
  }

  lines.push('', 'Message:', customer.message, '', 'Sent from website')

  return lines.join('\n')
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}
