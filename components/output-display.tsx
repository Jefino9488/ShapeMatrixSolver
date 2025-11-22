interface OutputDisplayProps {
  output: string
}

export function OutputDisplay({ output }: OutputDisplayProps) {
  return <pre className="overflow-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100 shadow-inner">{output}</pre>
}
