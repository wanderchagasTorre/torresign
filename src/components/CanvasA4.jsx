import { useRef } from 'react'
import CampoElement from './CampoElement'
import LinhaElement from './LinhaElement'
import RetanguloElement from './RetanguloElement'
import GridVisual from './GridVisual'
import HeaderDocumento from './HeaderDocumento'


export default function CanvasA4({
  campos,
  selecionado,
  selecionados = [],
  onSelecionarCampo,
  onLimparSelecao,
  onArrastarInicio,
  onArrastar,
  onArrastarFim,
  onRedimensionarInicio,
  onRedimensionar,
  onRedimensionarFim,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  A4_WIDTH,
  A4_HEIGHT,
  zoom = 100,
  gridAtivo = true,
  GRID_SIZE = 10,
  modoDrag = null,
  onAtualizarCampoDrag,
  onDesativarModoDrag,
  backgroundUrl,
  backgroundAtivo,
  header,
  logoUrl
}) {
  const PIXELS_PER_MM = 2.83
  const RULER_WIDTH = 40
  const RULER_HEIGHT = 32

  const canvasRef = useRef(null)

  const toCanvasCoords = (clientX, clientY) => {
    if (!canvasRef.current) return { x: clientX, y: clientY }
    const rect = canvasRef.current.getBoundingClientRect()
    const escala = zoom / 100
    const x = (clientX - rect.left) / escala
    const y = (clientY - rect.top) / escala
    return { x, y }
  }

  const renderRulerMarksH = () => {
    const marks = Math.ceil(CANVAS_WIDTH / (10 * PIXELS_PER_MM)) + 1

    return Array.from({ length: marks }).map((_, i) => {
      const mm = i * 10
      const pos = mm * PIXELS_PER_MM
      const isMajor = mm % 50 === 0

      return (
        <div
          key={`h-${i}`}
          className="absolute top-0 flex flex-col items-center"
          style={{ left: pos, height: '100%' }}
        >
          <div 
            className="bg-gray-400"
            style={{
              width: '1px',
              height: isMajor ? '6px' : '2px',
              marginTop: '2px'
            }}
          />
          {isMajor && (
            <span className="text-xs text-gray-600 mt-0.5 font-medium">
              {mm}
            </span>
          )}
        </div>
      )
    })
  }

  const renderRulerMarksV = () => {
    const marks = Math.ceil(CANVAS_HEIGHT / (10 * PIXELS_PER_MM)) + 1

    return Array.from({ length: marks }).map((_, i) => {
      const mm = i * 10
      const pos = mm * PIXELS_PER_MM
      const isMajor = mm % 50 === 0

      return (
        <div
          key={`v-${i}`}
          className="absolute left-0 flex items-center"
          style={{ top: pos, width: '100%' }}
        >
          <div 
            className="bg-gray-400"
            style={{
              height: '1px',
              width: isMajor ? '6px' : '2px',
              marginLeft: '2px'
            }}
          />
          {isMajor && (
            <span className="text-xs text-gray-600 ml-1 font-medium">
              {mm}
            </span>
          )}
        </div>
      )
    })
  }

  return (
    <div style={{ flex: 1, overflow: 'auto', background: '#f3f4f6', padding: '16px', minHeight: 0 }}>
      <div 
        className="flex flex-col" 
        style={{ 
          width: 'fit-content',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top left',
          transition: 'transform 0.1s ease-out'
        }}
      >
        {/* Régua Horizontal */}
        <div className="flex" style={{ marginLeft: RULER_WIDTH + 8 }}>
          <div
            className="bg-gray-50 border-b border-gray-300 relative"
            style={{ width: CANVAS_WIDTH, height: RULER_HEIGHT }}
          >
            {renderRulerMarksH()}
          </div>
        </div>

        <div style={{ height: '8px' }} />

        <div className="flex">
          {/* Régua Vertical */}
          <div
            className="bg-gray-50 border-r border-gray-300 relative"
            style={{ width: RULER_WIDTH, height: CANVAS_HEIGHT }}
          >
            {renderRulerMarksV()}
          </div>

          <div style={{ width: '8px' }} />

          {/* Canvas A4 */}
          <div
            ref={canvasRef}
            className="bg-white relative"
            style={{
              width: CANVAS_WIDTH,
              height: CANVAS_HEIGHT,
              aspectRatio: `${A4_WIDTH} / ${A4_HEIGHT}`,
              border: '1px solid #ddd',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              position: 'relative',
              overflow: 'hidden',
              backgroundImage: backgroundAtivo && backgroundUrl ? `url(${backgroundUrl})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
            onClick={(e) => {
              if (e.target === canvasRef.current) {
                onLimparSelecao && onLimparSelecao()
              }
            }}
            onMouseMove={(e) => {
              if (modoDrag) {
                const { x, y } = toCanvasCoords(e.clientX, e.clientY)
                onAtualizarCampoDrag(modoDrag, x, y)
              }
              const coords = toCanvasCoords(e.clientX, e.clientY)
              onArrastar(e, coords)
              onRedimensionar(e)
            }}
            onMouseUp={() => {
              onArrastarFim()
              onRedimensionarFim()
              if (modoDrag) onDesativarModoDrag()
            }}
            onMouseLeave={() => {
              onArrastarFim()
              onRedimensionarFim()
            }}
            onContextMenu={(e) => {
              if (modoDrag) {
                e.preventDefault()
                onDesativarModoDrag()
              }
            }}
          >
            <GridVisual 
              CANVAS_WIDTH={CANVAS_WIDTH}
              CANVAS_HEIGHT={CANVAS_HEIGHT}
              GRID_SIZE={GRID_SIZE}
              gridAtivo={gridAtivo}
            />

            <HeaderDocumento header={header} logoUrl={logoUrl} />

		 {campos.map(campo => {
		  const estaSelecionado = selecionado === campo.id
		  const estaNoGrupo = selecionados.includes(campo.id)

		  if (campo.tipo === 'TEXTO' && campo.subtipo === 'titulo') {
			return (
			  <div
				key={campo.id}
				style={{
				  position: 'absolute',
				  left: campo.x,
				  top: campo.y,
				  fontSize: `${campo.tamanhoFonte || 16}px`,
				  fontWeight: 'bold',
				  color: '#2d2d2d',
				  cursor: 'move',
				  border: estaSelecionado
					? '2px dashed #6b4b6e'
					: estaNoGrupo
					? '2px dashed #5a6844'
					: 'none',
				  padding: '4px',
				  zIndex: 1,
				  whiteSpace: 'nowrap',
				  backgroundColor: estaNoGrupo && !estaSelecionado ? 'rgba(90,104,68,0.06)' : 'transparent'
				}}
				onClick={(e) => {
				  e.stopPropagation()
				  onSelecionarCampo(campo.id, e.ctrlKey || e.metaKey)
				}}
				onMouseDown={(e) => {
				  if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
					const coords = toCanvasCoords(e.clientX, e.clientY)
					onArrastarInicio(campo.id, e, coords)
				  }
				}}
			  >
				{campo.nome}
			  </div>
			)
		  }

		  if (campo.tipo === 'LINHA') {
			return (
			  <LinhaElement
				key={campo.id}
				linha={campo}
				selecionado={estaSelecionado}
				noGrupo={estaNoGrupo}
				onSelecionar={(e) => onSelecionarCampo(campo.id, e?.ctrlKey || e?.metaKey)}
				onArrastarInicio={(id, e) => {
				  const coords = toCanvasCoords(e.clientX, e.clientY)
				  onArrastarInicio(id, e, coords)
				}}
				onRedimensionarInicio={onRedimensionarInicio}
			  />
			)
		  }

		  if (campo.tipo === 'RETANGULO') {
			return (
			  <RetanguloElement
				key={campo.id}
				retangulo={campo}
				selecionado={estaSelecionado}
				noGrupo={estaNoGrupo}
				onSelecionar={(e) => onSelecionarCampo(campo.id, e?.ctrlKey || e?.metaKey)}
				onArrastarInicio={(id, e) => {
				  const coords = toCanvasCoords(e.clientX, e.clientY)
				  onArrastarInicio(id, e, coords)
				}}
				onRedimensionarInicio={onRedimensionarInicio}
			  />
			)
		  }

		  return (
			<CampoElement
			  key={campo.id}
			  campo={campo}
			  selecionado={estaSelecionado}
			  noGrupo={estaNoGrupo}
			  onSelecionar={(e) => onSelecionarCampo(campo.id, e?.ctrlKey || e?.metaKey)}
			  onArrastarInicio={(id, e) => {
				const coords = toCanvasCoords(e.clientX, e.clientY)
				onArrastarInicio(id, e, coords)
			  }}
			  onRedimensionarInicio={onRedimensionarInicio}
			/>
		  )
		})}

            <div className="absolute bottom-2 right-2 text-xs text-gray-400">
              A4 ({A4_WIDTH}mm × {A4_HEIGHT}mm)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}