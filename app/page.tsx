"use client"

import { useState } from "react"
import { GridControls } from "@/components/grid-controls"
import { ShapeGrid } from "@/components/shape-grid"
import { Instructions } from "@/components/instructions"
import { OutputDisplay } from "@/components/output-display"
import { solveOnce, solveAll, formatSolution } from "@/lib/solver"

export default function Home() {
  const [size, setSize] = useState(3)
  const [grid, setGrid] = useState<number[][]>(Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => -1)))
  const [output, setOutput] = useState("Grid reset. Click cells to add symbols.")

  const handleSizeChange = (newSize: number) => {
    setSize(newSize)
    const newGrid = Array.from({ length: newSize }, () => Array.from({ length: newSize }, () => -1))
    setGrid(newGrid)
    setOutput("Grid reset. Click cells to add symbols.")
  }

  const handleReset = () => {
    const newGrid = Array.from({ length: size }, () => Array.from({ length: size }, () => -1))
    setGrid(newGrid)
    setOutput("Grid reset. Click cells to add symbols.")
  }

  const handleSolve = () => {
    setOutput("Solving...")
    const solution = solveOnce(grid, size)
    if (!solution) {
      setOutput("No solution found.")
      return
    }
    setGrid(solution.map((r) => r.slice()))
    setOutput("Solution applied (first found).")
  }

  const handleShowAll = () => {
    setOutput("Searching all solutions...")
    const solutions = solveAll(grid, size, 1000)
    if (solutions.length === 0) {
      setOutput("No solutions found.")
      return
    }
    setOutput(`Found ${solutions.length} solution(s). Showing first.\n\n${formatSolution(solutions[0])}`)
    setGrid(solutions[0].map((r) => r.slice()))
  }

  const handleCellClick = (row: number, col: number) => {
    const newGrid = grid.map((r) => r.slice())
    const maxSymbols = size
    let value = newGrid[row][col]
    value = (value + 1) % (maxSymbols + 1)
    if (value === maxSymbols) value = -1
    newGrid[row][col] = value
    setGrid(newGrid)
  }

  const handleCellRightClick = (row: number, col: number) => {
    const newGrid = grid.map((r) => r.slice())
    newGrid[row][col] = -1
    setGrid(newGrid)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 md:p-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-slate-900">Shape Matrix Solver</h1>

        <GridControls
          size={size}
          onSizeChange={handleSizeChange}
          onReset={handleReset}
          onSolve={handleSolve}
          onShowAll={handleShowAll}
        />

        <ShapeGrid grid={grid} size={size} onCellClick={handleCellClick} onCellRightClick={handleCellRightClick} />

        <Instructions />

        <OutputDisplay output={output} />
      </div>
    </main>
  )
}
