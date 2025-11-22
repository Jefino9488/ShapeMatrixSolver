import { SYMBOLS } from "@/lib/symbols"

interface ShapeSymbolProps {
  symbolIndex: number
}

export function ShapeSymbol({ symbolIndex }: ShapeSymbolProps) {
  const symbol = SYMBOLS[symbolIndex]
  if (!symbol) return null

  const { name, color, path } = symbol

  return (
    <svg width="40" height="40" viewBox="0 0 100 100" aria-label={name} role="img">
      <g transform="translate(50 50)">
        <path d={path} fill={color} />
      </g>
    </svg>
  )
}
