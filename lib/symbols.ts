export interface Symbol {
  name: string
  color: string
  path: string
}

export const SYMBOLS: Symbol[] = [
  {
    name: "circle",
    color: "#6b8b00",
    path: "M 0,0 m -28,0 a 28,28 0 1,0 56,0 a 28,28 0 1,0 -56,0",
  },
  {
    name: "triangle",
    color: "#0a53c6",
    path: "M 0,-34 L 30,24 L -30,24 Z",
  },
  {
    name: "square",
    color: "#d72626",
    path: "M -28,-28 L 28,-28 L 28,28 L -28,28 Z",
  },
  {
    name: "star",
    color: "#ff8c00",
    path: "M 0,-34 L 8,-6 L 34,-6 L 12,8 L 20,34 L 0,18 L -20,34 L -12,8 L -34,-6 L -8,-6 Z",
  },
  {
    name: "diamond",
    color: "#7b1fa2",
    path: "M 0,-36 L 28,0 L 0,36 L -28,0 Z",
  },
  {
    name: "pentagon",
    color: "#009688",
    path: "M 0,-36 L 34,-6 L 20,30 L -20,30 L -34,-6 Z",
  },
]
