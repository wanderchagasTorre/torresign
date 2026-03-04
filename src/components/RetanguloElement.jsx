// Componente para renderizar retângulo no canvas
export default function RetanguloElement({
  retangulo,
  selecionado,
  onSelecionar,
  onArrastarInicio,
  onRedimensionarInicio
}) {
  const cor_borda = selecionado ? '#6b4b6e' : '#e8edc4'
  const cor_bg = selecionado ? 'rgba(107, 75, 110, 0.1)' : 'rgba(232, 237, 196, 0.3)'

  return (
    <div
      className="absolute cursor-move transition-all"
      style={{
        left: retangulo.x,
        top: retangulo.y,
        width: retangulo.width,
        height: retangulo.height,
        border: `2px dashed ${cor_borda}`,
        backgroundColor: cor_bg,
        padding: '4px',
        boxSizing: 'border-box',
        opacity: selecionado ? 1 : 0.7,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelecionar()
      }}
      onMouseDown={(e) => {
        if (!e.target.closest('.resize-handle')) {
          onArrastarInicio(retangulo.id, e)
        }
      }}
    >
      {/* Visualização do retângulo */}
      <div
        style={{
          width: '100%',
          height: '100%',
          border: `${retangulo.espessura}px solid ${retangulo.corBorda || '#5a6844'}`,
          backgroundColor: 'transparent',
          borderRadius: `${retangulo.raio || 0}px`,
          boxSizing: 'border-box'
        }}
      />

      {/* Info do retângulo */}
      <div
        className="text-xs text-gray-600 text-center"
        style={{
          position: 'absolute',
          bottom: '2px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '10px',
          whiteSpace: 'nowrap'
        }}
      >
        {Math.round(retangulo.width)} x {Math.round(retangulo.height)}
      </div>

      {/* Handle de redimensionamento */}
      <div
        className="resize-handle absolute bottom-0 right-0 w-4 h-4 bg-gib-purple-dark cursor-se-resize rounded-tl"
        style={{
          opacity: selecionado ? 1 : 0
        }}
        onMouseDown={(e) => {
          e.stopPropagation()
          onRedimensionarInicio(retangulo.id, e)
        }}
        title="Redimensionar"
      />
    </div>
  )
}