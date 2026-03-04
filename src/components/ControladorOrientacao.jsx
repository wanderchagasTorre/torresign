// Caminho: /src/Modelos/Editor/components/ControladorOrientacao.jsx
import { useState } from 'react'

export default function ControladorOrientacao({ 
  orientacao, 
  onMudarOrientacao,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  A4_WIDTH,
  A4_HEIGHT 
}) {
  const [mostrarInfo, setMostrarInfo] = useState(false)

  const isRetrato = A4_HEIGHT > A4_WIDTH
  const isPaisagem = A4_WIDTH > A4_HEIGHT

  return (
    <div className="flex flex-col gap-3 p-4 bg-white rounded-lg border border-gib-olive-light">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold section-title">Orientação</h4>
        <button
          onClick={() => setMostrarInfo(!mostrarInfo)}
          className="text-xs text-gib-purple-dark hover:bg-gib-olive-light px-2 py-1 rounded"
        >
          ℹ️
        </button>
      </div>

      {/* Botões de Orientação */}
      <div className="flex gap-2">
        <button
          onClick={() => onMudarOrientacao('retrato')}
          className={`flex-1 p-3 rounded-lg transition border-2 ${
            isRetrato
              ? 'border-gib-purple-dark bg-gib-olive-light'
              : 'border-gib-olive-light hover:border-gib-purple-dark'
          }`}
        >
          <div className="text-2xl mb-1">📄</div>
          <div className="text-xs font-semibold">Retrato</div>
          <div className="text-xs text-gray-600">{A4_HEIGHT}mm × {A4_WIDTH}mm</div>
        </button>

        <button
          onClick={() => onMudarOrientacao('paisagem')}
          className={`flex-1 p-3 rounded-lg transition border-2 ${
            isPaisagem
              ? 'border-gib-purple-dark bg-gib-olive-light'
              : 'border-gib-olive-light hover:border-gib-purple-dark'
          }`}
        >
          <div className="text-2xl mb-1">📑</div>
          <div className="text-xs font-semibold">Paisagem</div>
          <div className="text-xs text-gray-600">{A4_WIDTH}mm × {A4_HEIGHT}mm</div>
        </button>
      </div>

      {/* Informações */}
      {mostrarInfo && (
        <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded text-xs text-blue-900">
          <strong>💡 Dica:</strong> Escolha a orientação que melhor se adequa ao seu modelo de certificado. Você pode alterar isso a qualquer momento.
        </div>
      )}

      {/* Dimensões Atuais */}
      <div className="p-2 bg-gib-olive-light rounded text-xs">
        <div className="font-semibold text-gib-purple-dark mb-2">Dimensões A4 Atuais:</div>
        <div className="space-y-1 text-gray-700">
          <div>Canvas: {Math.round(CANVAS_WIDTH)}px × {Math.round(CANVAS_HEIGHT)}px</div>
          <div>Proporção: {(CANVAS_WIDTH / CANVAS_HEIGHT).toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
