import { useState, useEffect } from 'react'

export default function MenuContexto({
  posX,
  posY,
  campoSelecionado,
  selecionados = [],
  temAlgoCopiar,
  onCopiar,
  onColar,
  onDeletar,
  onAtivarModoDrag,
  onAgrupar,
  onDesagrupar,
  onFechar
}) {
  const [visivel, setVisivel] = useState(false)
  const [posicao, setPosicao] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (posX !== null && posY !== null) {
      setVisivel(true)
      setPosicao({ x: posX, y: posY })
    }
  }, [posX, posY])

  if (!visivel) return null

  const multiplos = selecionados.length > 1
  const temGrupo = campoSelecionado?.grupoLinha != null

  const fechar = () => { setVisivel(false); onFechar() }

  const handleCopiar = () => { if (campoSelecionado) { onCopiar(campoSelecionado); fechar() } }
  const handleColar = () => { onColar(); fechar() }
  const handleMover = () => { if (campoSelecionado) { onAtivarModoDrag(campoSelecionado.id); fechar() } }
  const handleDeletar = () => {
    if (campoSelecionado?.deletavel) {
      if (window.confirm(`Deletar "${campoSelecionado.nome}"?`)) { onDeletar(campoSelecionado.id); fechar() }
    }
  }
  const handleAgrupar = () => { onAgrupar(selecionados); fechar() }
  const handleDesagrupar = () => { onDesagrupar(campoSelecionado.grupoLinha); fechar() }

  const btn = (onClick, disabled, label, atalho, danger) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-left px-3 py-1 text-xs flex items-center justify-between transition ${
        disabled
          ? 'text-gray-300 cursor-not-allowed'
          : danger
          ? 'hover:bg-red-50 text-red-500 cursor-pointer'
          : 'hover:bg-gib-olive-light text-gib-purple-dark cursor-pointer'
      }`}
    >
      <span>{label}</span>
      {atalho && <span className="text-gray-400 ml-3">{atalho}</span>}
    </button>
  )

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={fechar} />

      <div
        className="fixed z-50 bg-white rounded shadow-lg border border-gib-olive-light overflow-hidden"
        style={{ left: posicao.x, top: posicao.y, minWidth: '140px' }}
      >
        {/* Cabeçalho */}
        {campoSelecionado && (
          <div className="px-3 py-1 bg-gib-olive-light border-b border-gib-olive-light">
            <div className="text-xs font-semibold text-gib-purple-dark truncate">
              {multiplos ? `${selecionados.length} campos` : (campoSelecionado.nome || campoSelecionado.tipo)}
            </div>
          </div>
        )}

        <div className="py-0.5">
          {btn(handleCopiar, !campoSelecionado || multiplos, 'Copiar', 'Ctrl+C')}
          {btn(handleColar, !temAlgoCopiar, 'Colar', 'Ctrl+V')}

          <div className="my-0.5 border-t border-gib-olive-light" />

          {btn(handleMover, !campoSelecionado || multiplos, 'Mover')}

          {/* Agrupar - só aparece com múltiplos selecionados */}
          {multiplos && btn(handleAgrupar, false, 'Agrupar linha')}

          {/* Desagrupar - só aparece se campo tem grupoLinha */}
          {!multiplos && temGrupo && btn(handleDesagrupar, false, 'Desagrupar linha')}

          <div className="my-0.5 border-t border-gib-olive-light" />

          {btn(handleDeletar, !campoSelecionado?.deletavel, 'Deletar', null, true)}
        </div>
      </div>
    </>
  )
}