const rotation = { right: undefined, down: 'rotate(90 8 8)', up: 'rotate(-90 8 8)' }

export function Arrow({ direction = 'right' }: { direction?: keyof typeof rotation }) {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
      <path
        d="M1.8 8h12M9 3.2 13.8 8 9 12.8"
        transform={rotation[direction]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
