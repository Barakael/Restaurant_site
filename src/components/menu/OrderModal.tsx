import { useEffect, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { MenuItem } from '../../data/menu'
import { menuImages } from '../../data/images'
import { Button } from '../ui/Button'
import { Input, Textarea } from '../ui/Input'
import { formatPrice } from '../../utils/formatPrice'
import { formatOrderMessage, isValidPhone, openWhatsApp } from '../../utils/whatsapp'

interface OrderModalProps {
  item: MenuItem | null
  onClose: () => void
}

interface FormState {
  name: string
  phone: string
  location: string
}

interface FormErrors {
  name?: string
  phone?: string
  location?: string
}

export function OrderModal({ item, onClose }: OrderModalProps) {
  const [form, setForm] = useState<FormState>({ name: '', phone: '', location: '' })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (!item) return

    setForm({ name: '', phone: '', location: '' })
    setErrors({})
    document.body.style.overflow = 'hidden'

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [item, onClose])

  if (!item) return null

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.'
    } else if (!isValidPhone(form.phone)) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.location.trim()) nextErrors.location = 'Please enter your delivery or pickup location.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!validate()) return

    const message = formatOrderMessage(item, {
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
    })

    openWhatsApp(message)
    onClose()
  }

  const imageUrl = menuImages[item.id]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
        aria-label="Close order form"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-2xl md:rounded-3xl"
        style={{ paddingBottom: 'max(0px, env(safe-area-inset-bottom))' }}
      >
        {imageUrl && (
          <div className="h-40 w-full overflow-hidden md:h-48">
            <img src={imageUrl} alt={item.name} className="h-full w-full object-cover" />
          </div>
        )}

        <div className="p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-600">Order via WhatsApp</p>
              <h2 id="order-modal-title" className="mt-1 text-xl font-semibold text-neutral-900">
                {item.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-neutral-500">{formatPrice(item.price)}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Jane Doe"
              autoComplete="name"
              error={errors.name}
            />
            <Input
              label="Phone number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="+255 788 681 422"
              autoComplete="tel"
              error={errors.phone}
            />
            <Textarea
              label="Delivery or pickup location"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
              placeholder="123 Main St, Apt 4 — or pickup at restaurant"
              error={errors.location}
            />

            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Send to WhatsApp
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
