// The app's loading screen: the SDH square is put together from small bricks. The
// styles are in index.html (.brick-load), because the startup screen needs them
// before any script. Default: full size. size="sm": inside a page or panel (appears
// only if the wait is longer than a moment). size="xs": beside a line of text.
import React from 'react'

const BRICKS = Array.from({ length: 21 }, (_, i) => <i key={i} />)

export default function BrickLoader({ label = 'Loading...', size = '', className = '' }) {
  if (size === 'xs') return <span className="brick-load xs" aria-hidden="true">{BRICKS}</span>
  return (
    <div role="status" data-brick-loader className={size === 'sm' ? `brick-wait ${className}` : className}>
      <div className={`brick-load ${size}`} aria-hidden="true">{BRICKS}</div>
      <p>{label}</p>
    </div>
  )
}
