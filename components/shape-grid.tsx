"use client"

import { ShapeCell } from "@/components/shape-cell"

interface ShapeGridProps {
  grid: number[][]
  size: number
  onCellClick: (row: number, col: number, shapeIndex: number) => void
  onCellRightClick: (row: number, col: number) => void
}

export function ShapeGrid({ grid, size, onCellClick, onCellRightClick }: ShapeGridProps) {
  return (
    <div className="mb-8 inline-block rounded-xl bg-slate-200 p-6 shadow-lg">
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
        {grid.map((row, rowIndex) =>
          row.map((value, colIndex) => (
            <ShapeCell
              key={`${rowIndex}-${colIndex}`}
              value={value}
              onClick={(shapeIndex) => onCellClick(rowIndex, colIndex, shapeIndex)}
              onRightClick={() => onCellRightClick(rowIndex, colIndex)}
              gridSize={size}
            />
          )),
        )}
      </div>
    </div>
  )
}
