import { TIPOS_CAMPO } from '../hooks/useModeloEditor'

const ICONS_TIPO = {
  SELECT: '📋',
  TEXTO: '📝',
  NUMERO: '🔢',
  DATA: '📅',
  IMAGEM: '🖼️',
  QR_CODE: '📲',
  ASSINATURA: '✏️'
}

const LABELS_TIPO = {
  SELECT: 'Seleção',
  TEXTO: 'Texto',
  NUMERO: 'Número',
  DATA: 'Data',
  IMAGEM: 'Imagem',
  QR_CODE: 'QR Code',
  ASSINATURA: 'Assinatura'
}

export default function CampoElement({
  campo,
  selecionado,
  noGrupo = false,
  onSelecionar,
  onArrastarInicio,
  onRedimensionarInicio
}) {
  const cor_borda = selecionado ? '#6b4b6e' : noGrupo ? '#5a6844' : '#e8edc4'
  const cor_bg = selecionado
    ? 'rgba(107, 75, 110, 0.05)'
    : noGrupo
    ? 'rgba(90, 104, 68, 0.08)'
    : 'rgba(232, 237, 196, 0.5)'

  return (
    <div
      className="absolute cursor-move transition-all"
      style={{
        left: campo.x,
        top: campo.y,
        width: campo.width,
        height: campo.height,
        border: `2px dashed ${cor_borda}`,
        backgroundColor: cor_bg,
        borderRadius: '6px',
        padding: '4px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: selecionado || noGrupo ? 1 : 0.8,
        zIndex: 10
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelecionar(e)
      }}
	onMouseDown={(e) => {
  if (!e.target.closest('.resize-handle') && !e.ctrlKey && !e.metaKey) {
    onArrastarInicio(campo.id, e)
  }
}}
    >
      {/* Header do campo */}
      <div className="flex items-center justify-between gap-1 w-full overflow-hidden">
        <div className="flex items-center gap-1 min-w-0">
          <span className="text-sm">{ICONS_TIPO[campo.tipo]}</span>
          <div className="text-xs font-semibold text-gib-purple-dark truncate flex-1 min-w-0">
		  {campo.nome}
		</div>
        </div>
        {campo.obrigatorio && (
          <span className="text-xs font-bold text-red-600 flex-shrink-0">*</span>
        )}
        {!campo.deletavel && (
          <span className="text-xs font-bold text-amber-600 flex-shrink-0" title="Obrigatório">
            ⭐
          </span>
        )}
      </div>



      {/* Handle de redimensionamento - canto inferior direito */}
      <div
        className="resize-handle absolute bottom-0 right-0 w-4 h-4 bg-gib-purple-dark cursor-se-resize rounded-tl"
        style={{
          borderBottomRightRadius: '4px',
          opacity: selecionado ? 1 : 0
        }}
        onMouseDown={(e) => {
          e.stopPropagation()
          onRedimensionarInicio(campo.id, e)
        }}
        title="Redimensionar"
      />
    </div>
  )
}