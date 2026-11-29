import { useState } from 'react'

const COUNT = 14

function makePetals() {
  return Array.from({ length: COUNT }, (_, i) => ({
    id: i,
    left: `${Math.round(Math.random() * 90)}%`,
    duration: `${10 + Math.random() * 10}s`,
    delay: `${-Math.random() * 15}s`, // negative = already mid-fall on load
    scale: 0.7 + Math.random() * 0.9,
  }))
}

export default function Petals() {
  // Generated once, so petals don't jump around on re-render
  const [petals] = useState(makePetals)

  // The CSS reduced-motion rule stops the animation, which would leave
  // petals frozen on screen, so don't render them at all in that case.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            scale: p.scale,
          }}
        />
      ))}
    </div>
  )
}