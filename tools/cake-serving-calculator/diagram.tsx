import type { Plan } from "./core/cake"

const fill =
  "fill-amber-100 stroke-amber-900 dark:fill-amber-950 dark:stroke-amber-300"
export function Diagram({ plan, label }: { plan: Plan; label: string }) {
  if (plan.kind === "grid") {
    const { width, height, columns, rows } = plan
    return (
      <svg
        role="img"
        aria-label={label}
        className={fill + " mx-auto max-h-64 w-full"}
        viewBox={`0 0 ${width} ${height}`}
        strokeWidth={Math.max(width, height) / 340}
      >
        <rect width={width} height={height} />
        {Array.from({ length: columns - 1 }, (_, i) => {
          const x = (width * (i + 1)) / columns
          return <line key={i} x1={x} x2={x} y2={height} />
        })}
        {Array.from({ length: rows - 1 }, (_, i) => {
          const y = (height * (i + 1)) / rows
          return <line key={i} y1={y} y2={y} x2={width} />
        })}
      </svg>
    )
  }
  const n = plan.rings.length
  return (
    <svg
      role="img"
      aria-label={label}
      className={fill + " mx-auto w-full max-w-64"}
      viewBox="-102 -102 204 204"
      strokeWidth={0.72}
    >
      {[...plan.rings].reverse().map((count, i) => {
        const outer = (100 * (n - i)) / n
        const inner = (100 * (n - i - 1)) / n
        return (
          <g key={i}>
            <circle
              r={outer}
              className={
                i % 2 ? "fill-orange-200 dark:fill-amber-900" : undefined
              }
            />
            {count > 1 &&
              Array.from({ length: count }, (_, j) => (
                <line
                  key={j}
                  y1={-inner}
                  y2={-outer}
                  transform={`rotate(${(360 * j) / count})`}
                />
              ))}
          </g>
        )
      })}
    </svg>
  )
}
