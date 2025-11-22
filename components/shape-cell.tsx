"use client"

import { useState } from "react"
import { ShapeSymbol } from "@/components/shape-symbol"
import { ShapeSelectorModal } from "@/components/shape-selector-modal"

interface ShapeCellProps {
  value: number
  onClick: (shapeIndex: number) => void
  onRightClick: () => void
  gridSize: number
}

export function ShapeCell({ value, onClick, onRightClick, gridSize }: ShapeCellProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCellClick = () => {
    setIsModalOpen(true)
  }

  const handleSelectShape = (shapeIndex: number) => {
    onClick(shapeIndex)
  }

  return (
    <>
      <button
        onClick={handleCellClick}
        onContextMenu={(e) => {
          e.preventDefault()
          onRightClick()
        }}
        className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-lg bg-white shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95"
        aria-label={value === -1 ? "Empty cell" : `Cell with symbol ${value}`}
      >
        {value !== -1 && <ShapeSymbol symbolIndex={value} />}
      </button>

      <ShapeSelectorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectShape={handleSelectShape}
        gridSize={gridSize}
      />
    </>
  )
}
