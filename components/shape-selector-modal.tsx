"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ShapeSymbol } from "@/components/shape-symbol"
import { SYMBOLS } from "@/lib/symbols"

interface ShapeSelectorModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectShape: (shapeIndex: number) => void
  gridSize: number
}

export function ShapeSelectorModal({ isOpen, onClose, onSelectShape, gridSize }: ShapeSelectorModalProps) {
  const availableShapes = Array.from({ length: gridSize }, (_, i) => i)

  const handleSelectShape = (index: number) => {
    onSelectShape(index)
    onClose()
  }

  const handleClear = () => {
    onSelectShape(-1)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-md gap-6 sm:rounded-lg">
        <DialogHeader>
          <DialogTitle>Select a Shape</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
          {availableShapes.map((index) => (
            <Button
              key={index}
              onClick={() => handleSelectShape(index)}
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
              aria-label={`Select ${SYMBOLS[index]?.name || "shape"}`}
            >
              <div className="flex h-12 w-12 items-center justify-center">
                <ShapeSymbol symbolIndex={index} />
              </div>
              <span className="text-xs font-medium text-slate-600">
                {SYMBOLS[index]?.name.charAt(0).toUpperCase() + SYMBOLS[index]?.name.slice(1)}
              </span>
            </Button>
          ))}
        </div>

        <Button onClick={handleClear} variant="secondary" className="w-full">
          Clear Cell
        </Button>
      </DialogContent>
    </Dialog>
  )
}
