export function Instructions() {
  return (
    <div className="mb-6 rounded-lg bg-blue-50 p-4 text-sm text-slate-700">
      <strong className="font-semibold text-slate-900">How to use:</strong> Click a cell to cycle through symbols (empty
      → symbol1 → symbol2 ...). Right-click to clear a cell. The solver assumes each row and each column must contain
      all symbols exactly once (Latin-square constraint). Press <em className="font-medium">Solve</em> to auto-fill
      blanks (one solution) or <em className="font-medium">Show All Solutions</em> to list all solutions.
    </div>
  )
}
