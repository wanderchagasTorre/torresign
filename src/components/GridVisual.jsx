// Componente para renderizar grid visual no canvas
export default function GridVisual({ 
  CANVAS_WIDTH, 
  CANVAS_HEIGHT, 
  GRID_SIZE = 10,
  gridAtivo = true 
}) {
  if (!gridAtivo) return null

  // Calcular pontos do grid
  const horizontalLines = Math.ceil(CANVAS_HEIGHT / GRID_SIZE)
  const verticalLines = Math.ceil(CANVAS_WIDTH / GRID_SIZE)

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      style={{
        zIndex: 1
      }}
    >
      {/* Linhas Horizontais */}
      {Array.from({ length: horizontalLines }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="0"
          y1={i * GRID_SIZE}
          x2={CANVAS_WIDTH}
          y2={i * GRID_SIZE}
          stroke="#e8edc4"
          strokeWidth="0.5"
          opacity="0.6"
        />
      ))}

      {/* Linhas Verticais */}
      {Array.from({ length: verticalLines }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={i * GRID_SIZE}
          y1="0"
          x2={i * GRID_SIZE}
          y2={CANVAS_HEIGHT}
          stroke="#e8edc4"
          strokeWidth="0.5"
          opacity="0.6"
        />
      ))}

      {/* Pontos de intersecção (a cada 50px) */}
      {Array.from({ length: Math.ceil(CANVAS_HEIGHT / (GRID_SIZE * 5)) }).map((_, yi) => 
        Array.from({ length: Math.ceil(CANVAS_WIDTH / (GRID_SIZE * 5)) }).map((_, xi) => (
          <circle
            key={`dot-${xi}-${yi}`}
            cx={xi * GRID_SIZE * 5}
            cy={yi * GRID_SIZE * 5}
            r="1.5"
            fill="#c9a8c9"
            opacity="0.4"
          />
        ))
      )}
    </svg>
  )
}