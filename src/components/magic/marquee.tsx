import * as React from 'react'
import { cn } from '../../lib/utils'

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const track = (
    <div className="marquee-track" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee-item" key={i}>
          {item}
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn('marquee', className)} role="presentation">
      {track}
      {track}
    </div>
  )
}
