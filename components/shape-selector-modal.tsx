"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ShapeSymbol } from "@/components/shape-symbol"
import { SYMBOLS } from "@/lib/symbols"
import { X } from "lucide-react"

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
      <DialogContent className="w-[95vw] max-h-[90vh] overflow-y-auto p-4 sm:w-full sm:max-w-md sm:p-6 gap-4 sm:gap-6 rounded-lg sm:rounded-lg">
        <DialogHeader className="flex items-center justify-between">
          <DialogTitle className="text-xl sm:text-2xl">Select a Shape</DialogTitle>
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-gray-200 rounded-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4">
          {availableShapes.map((index) => (
            <Button
              key={index}
              onClick={() => handleSelectShape(index)}
              variant="outline"
              className="h-20 sm:h-24 flex flex-col items-center justify-center gap-2 hover:bg-slate-100 active:bg-slate-200 transition-colors tap-highlight-transparent"
              aria-label={`Select ${SYMBOLS[index]?.name || "shape"}`}
            >
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center">
                <ShapeSymbol symbolIndex={index} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                {SYMBOLS[index]?.name.charAt(0).toUpperCase() + SYMBOLS[index]?.name.slice(1)}
              </span>
            </Button>
          ))}
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Button onClick={handleClear} variant="secondary" className="w-full h-12 sm:h-10 text-base sm:text-sm">
            Clear Cell
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
