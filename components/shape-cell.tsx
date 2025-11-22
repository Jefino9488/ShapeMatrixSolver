"use client"

import { ShapeSymbol } from "@/components/shape-symbol"

interface ShapeCellProps {
  value: number
  onClick: () => void
  onRightClick: () => void
}

export function ShapeCell({ value, onClick, onRightClick }: ShapeCellProps) {
  return (
    <button
      onClick={onClick}
      onContextMenu={(e) => {
        e.preventDefault()
        onRightClick()
      }}
      className="flex h-16 w-16 items-center justify-center rounded-lg bg-white shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95"
      aria-label={value === -1 ? "Empty cell" : `Cell with symbol ${value}`}
    >
      {value !== -1 && <ShapeSymbol symbolIndex={value} />}
    </button>
  )
}
