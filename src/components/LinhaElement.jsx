// Componente para renderizar linha no canvas
const LABELS_TIPO = {
  LINHA_HORIZONTAL: 'Horizontal',
  LINHA_VERTICAL: 'Vertical',
  LINHA_DIAGONAL: 'Diagonal',
}

export default function LinhaElement({
  linha,
  selecionado,
  onSelecionar,
  onArrastarInicio,
  onRedimensionarInicio
}) {
  const cor_borda = selecionado ? '#6b4b6e' : '#e8edc4'
  const cor_bg = selecionado ? 'rgba(107, 75, 110, 0.1)' : 'rgba(232, 237, 196, 0.3)'

  // Estilos para diferentes tipos de linha
  const getLineStyle = () => {
    const base = {
      position: 'absolute',
      top: 0,
      left: 0,
    }

    if (linha.tipoLinha === 'LINHA_HORIZONTAL') {
      return {
        ...base,
        width: linha.length || 200,
        height: linha.espessura || 2,
        borderTop: `${linha.espessura || 2}px solid ${linha.cor || '#5a6844'}`,
        backgroundColor: 'transparent'
      }
    }
    if (linha.tipoLinha === 'LINHA_VERTICAL') {
      return {
        ...base,
        width: linha.espessura || 2,
        height: linha.length || 200,
        borderLeft: `${linha.espessura || 2}px solid ${linha.cor || '#5a6844'}`,
        backgroundColor: 'transparent'
      }
    }
    if (linha.tipoLinha === 'LINHA_DIAGONAL') {
      return {
        ...base,
        width: linha.length || 200,
        height: linha.length || 200,
        borderTop: `${linha.espessura || 2}px solid ${linha.cor || '#5a6844'}`,
        backgroundColor: 'transparent',
        transform: 'rotate(45deg)',
        transformOrigin: 'top left'
      }
    }

    // Fallback
    return {
      ...base,
      width: linha.length || 200,
      height: linha.espessura || 2,
      borderTop: `${linha.espessura || 2}px solid ${linha.cor || '#5a6844'}`,
      backgroundColor: 'transparent'
    }
  }

  return (
    <div
      className="absolute cursor-move transition-all"
      style={{
        left: linha.x,
        top: linha.y,
        width: linha.width,
        height: linha.height,
        border: `2px dashed ${cor_borda}`,
        backgroundColor: cor_bg,
        boxSizing: 'border-box',
        opacity: selecionado ? 1 : 0.7,
        minWidth: '40px',
        minHeight: '20px',
        zIndex: 1
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelecionar()
      }}
      onMouseDown={(e) => {
        if (!e.target.closest('.resize-handle')) {
          onArrastarInicio(linha.id, e)
        }
      }}
    >
      {/* Preview da linha - renderizado sem padding */}
      <div style={getLineStyle()} />

      {/* Handle de redimensionamento */}
      <div
        className="resize-handle absolute bottom-0 right-0 w-4 h-4 bg-gib-purple-dark cursor-se-resize rounded-tl"
        style={{
          opacity: selecionado ? 1 : 0
        }}
        onMouseDown={(e) => {
          e.stopPropagation()
          onRedimensionarInicio(linha.id, e)
        }}
        title="Redimensionar"
      />
    </div>
  )
}