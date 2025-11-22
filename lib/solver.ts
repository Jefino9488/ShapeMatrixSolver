import { SYMBOLS } from "@/lib/symbols"

function valid(grid: number[][], r: number, c: number, val: number, N: number): boolean {
  // Check row
  for (let j = 0; j < N; j++) {
    if (grid[r][j] === val) return false
  }
  // Check column
  for (let i = 0; i < N; i++) {
    if (grid[i][c] === val) return false
  }
  return true
}

function findEmpty(grid: number[][], N: number): [number, number] | null {
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (grid[i][j] === -1) return [i, j]
    }
  }
  return null
}

function copyGrid(g: number[][]): number[][] {
  return g.map((r) => r.slice())
}

export function solveOnce(initial: number[][], N: number): number[][] | null {
  const g = copyGrid(initial)
  const symbols = Array.from({ length: N }, (_, i) => i)

  function backtrack(): boolean {
    const loc = findEmpty(g, N)
    if (!loc) return true
    const [r, c] = loc
    for (const s of symbols) {
      if (valid(g, r, c, s, N)) {
        g[r][c] = s
        if (backtrack()) return true
        g[r][c] = -1
      }
    }
    return false
  }

  if (backtrack()) return g
  return null
}

export function solveAll(initial: number[][], N: number, limit = 1000): number[][][] {
  const results: number[][][] = []
  const g = copyGrid(initial)
  const symbols = Array.from({ length: N }, (_, i) => i)

  function backtrack(): void {
    if (results.length >= limit) return
    const loc = findEmpty(g, N)
    if (!loc) {
      results.push(copyGrid(g))
      return
    }
    const [r, c] = loc
    for (const s of symbols) {
      if (valid(g, r, c, s, N)) {
        g[r][c] = s
        backtrack()
        g[r][c] = -1
      }
    }
  }

  backtrack()
  return results
}

export function formatSolution(sol: number[][]): string {
  return sol.map((row) => row.map((v) => (v < 0 ? "." : SYMBOLS[v].name[0].toUpperCase())).join(" ")).join("\n")
}
