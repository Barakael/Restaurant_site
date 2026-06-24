import { useState, type FormEvent } from 'react'
import { Button } from '../ui/Button'
import { Input, Textarea } from '../ui/Input'
import { formatContactMessage, isValidPhone, openWhatsApp } from '../../utils/whatsapp'

interface FormState {
  name: string
  phone: string
  location: string
  message: string
}

interface FormErrors {
  name?: string
  phone?: string
  message?: string
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    location: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.'
    } else if (!isValidPhone(form.phone)) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!validate()) return

    const message = formatContactMessage({
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location.trim() || undefined,
      message: form.message.trim(),
    })

    openWhatsApp(message)
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 rounded-2xl p-6 md:p-8">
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
        placeholder="+1 555 123 4567"
        autoComplete="tel"
        error={errors.phone}
      />
      <Input
        label="Location (optional)"
        value={form.location}
        onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
        placeholder="Your address or neighborhood"
        autoComplete="street-address"
      />
      <Textarea
        label="Message"
        value={form.message}
        onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
        placeholder="How can we help you?"
        error={errors.message}
      />
      <Button type="submit" className="w-full">
        Send via WhatsApp
      </Button>
    </form>
  )
}
