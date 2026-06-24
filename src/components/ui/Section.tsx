import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`px-4 py-16 md:px-8 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {(title || subtitle) && (
          <header className="mb-10 max-w-2xl">
            {title && (
              <h2 className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base leading-relaxed text-neutral-600 md:text-lg">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
