import type { CSSProperties } from 'react'

export function OrchidIllustration() {
  return (
    <div
      aria-hidden="true"
      className="orchid-illustration"
      style={
        {
          '--orchid-image': `url(${import.meta.env.BASE_URL}orchid.svg)`,
        } as CSSProperties
      }
    >
      <span className="orchid-layer orchid-burgundy" />
      <span className="orchid-layer orchid-gold" />
    </div>
  )
}
