export function Mark({
  size = 26,
  className,
}: {
  size?: number
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M8.6 5c0 8 3.4 11.6 7.4 14.6 4-3 7.4-6.6 7.4-14.6" />
      <circle cx="8.6" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="23.4" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <path d="M16 19.6v2.6" />
      <circle cx="16" cy="25.4" r="3.6" />
    </svg>
  )
}
