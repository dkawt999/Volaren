export function Sparkle({ x, y, size, color, opacity }) {
  return (
    <path
      d="M0 -10 C1 -3 3 -1 10 0 C3 1 1 3 0 10 C-1 3 -3 1 -10 0 C-3 -1 -1 -3 0 -10 Z"
      fill={color}
      opacity={opacity}
      transform={`translate(${x} ${y}) scale(${size})`}
    />
  )
}

export function LogoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <Sparkle x={10} y={10} size={1} color="#4B44C7" opacity={1} />
    </svg>
  )
}
