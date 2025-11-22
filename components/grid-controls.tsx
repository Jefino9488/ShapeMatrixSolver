"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface GridControlsProps {
  size: number
  onSizeChange: (size: number) => void
  onReset: () => void
  onSolve: () => void
  onShowAll: () => void
}

export function GridControls({ size, onSizeChange, onReset, onSolve, onShowAll }: GridControlsProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <label htmlFor="size-select" className="text-sm font-medium text-slate-700">
          Size:
        </label>
        <Select value={size.toString()} onValueChange={(value) => onSizeChange(Number.parseInt(value))}>
          <SelectTrigger id="size-select" className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">3×3</SelectItem>
            <SelectItem value="4">4×4</SelectItem>
            <SelectItem value="5">5×5</SelectItem>
            <SelectItem value="6">6×6</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={onReset} variant="outline">
        Reset Grid
      </Button>
      <Button onClick={onSolve} variant="default">
        Solve
      </Button>
      <Button onClick={onShowAll} variant="secondary">
        Show All Solutions
      </Button>
    </div>
  )
}
