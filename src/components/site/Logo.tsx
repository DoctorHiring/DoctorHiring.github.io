/**
 * The brand's original logo: the emblem drawn for the first site, with its
 * wordmark. No frame or ring — the ring on the old header was CSS, never art.
 */
export function Logo({
  tone = 'dark',
  size = 30,
  className,
}: {
  tone?: 'dark' | 'white'
  size?: number
  className?: string
}) {
  return (
    <span className={`logo-lock${tone === 'white' ? ' is-white' : ''}${className ? ` ${className}` : ''}`}>
      <img
        className="logo-mark"
        src={tone === 'white' ? '/assets/logo-emblem-white.png' : '/assets/logo-emblem-dark.png'}
        alt=""
        style={{ height: `${size}px`, width: 'auto' }}
        aria-hidden="true"
        decoding="async"
      />
      <span className="logo-word">
        Doctor <span className="logo-word-accent">Hiring</span>
      </span>
    </span>
  )
}
