import { TIPOS_CAMPO } from '../hooks/useModeloEditor'

const TIPOS_DISPONIVEIS = [
  {
    tipo: TIPOS_CAMPO.SELECT,
    label: 'Lista',
    icon: '📋',
    descricao: 'Caixa/opções'
  },
  {
    tipo: TIPOS_CAMPO.TEXTO,
    label: 'Texto',
    icon: '📝',
    descricao: 'Texto livre'
  },
  {
    tipo: TIPOS_CAMPO.NUMERO,
    label: 'Número',
    icon: '🔢',
    descricao: 'Campo numérico'
  },
  {
    tipo: TIPOS_CAMPO.DATA,
    label: 'Data',
    icon: '📅',
    descricao: 'Data'
  },
  {
    tipo: TIPOS_CAMPO.IMAGEM,
    label: 'Imagem',
    icon: '🖼️',
    descricao: 'Imagem'
  },
  {
    tipo: TIPOS_CAMPO.QR_CODE,
    label: 'QR Code',
    icon: '📲',
    descricao: 'QR Code de autenticidade',
    isAutenticidade: true
  },
  {
    tipo: TIPOS_CAMPO.ASSINATURA,
    label: 'Assinatura',
    icon: '✍️',
    descricao: 'Campo de assinatura',
    isAutenticidade: true
  },
  // NOVOS ELEMENTOS GRÁFICOS
  {
    tipo: TIPOS_CAMPO.LINHA,
    label: 'Linha',
    icon: '📏',
    descricao: 'Linha separadora',
    isGrafico: true
  },
  {
    tipo: TIPOS_CAMPO.RETANGULO,
    label: 'Retângulo',
    icon: '▭',
    descricao: 'Retângulo/Bordas',
    isGrafico: true
  }
]

export default function CamposPainel({
  onAdicionarCampo,
  camposNoModelo,
  CANVAS_WIDTH = 595,
  CANVAS_HEIGHT = 841,
  A4_WIDTH = 210,
  A4_HEIGHT = 297
}) {
  const camposNormais = TIPOS_DISPONIVEIS.filter(t => !t.isGrafico && !t.isAutenticidade)
  const camposGraficos = TIPOS_DISPONIVEIS.filter(t => t.isGrafico)
  const camposAutenticidade = TIPOS_DISPONIVEIS.filter(t => t.isAutenticidade)

return (
    <div className="w-48 bg-white border-r border-gib-olive-light p-3 overflow-y-auto flex flex-col gap-3">

      {/* Seção: Campos de Entrada */}
      <div>
        <h3 className="text-xs font-bold section-title mb-2">Campos de Entrada</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {camposNormais.map(item => (
            <button
              key={item.tipo}
              onClick={() => onAdicionarCampo(item.tipo)}
              title={item.descricao}
              className="flex items-center gap-1.5 p-2 rounded-lg border border-gib-olive-light hover:border-gib-purple-dark hover:bg-gib-olive-light transition-all text-left"
            >
              <span className="text-sm">{item.icon}</span>
              <span className="font-semibold text-xs text-gib-purple-dark truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gib-olive-light" />

      {/* Seção: Elementos Gráficos */}
      <div>
        <h3 className="text-xs font-bold section-title mb-2">Elementos Gráficos</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {camposGraficos.map(item => (
            <button
              key={item.tipo}
              onClick={() => onAdicionarCampo(item.tipo)}
              title={item.descricao}
              className="flex items-center gap-1.5 p-2 rounded-lg border transition-all text-left"
              style={{ borderColor: '#c9a8c9', backgroundColor: 'rgba(201, 168, 201, 0.05)' }}
            >
              <span className="text-sm">{item.icon}</span>
              <span className="font-semibold text-xs text-gib-purple-dark truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gib-olive-light" />

      {/* Seção: Autenticidade */}
      <div>
        <h3 className="text-xs font-bold section-title mb-2">Autenticidade</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {camposAutenticidade.map(item => (
            <button
              key={item.tipo}
              onClick={() => onAdicionarCampo(item.tipo)}
              title={item.descricao}
              className="flex items-center gap-1.5 p-2 rounded-lg border transition-all text-left"
              style={{ borderColor: '#6b4b6e', backgroundColor: 'rgba(107,75,110,0.05)' }}
            >
              <span className="text-sm">{item.icon}</span>
              <span className="font-semibold text-xs text-gib-purple-dark truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Resumo compacto */}
      <div className="text-xs text-gray-400 text-center">
        {camposNoModelo} campos · {Math.max(0, camposNoModelo - 2)} editáveis
      </div>

    </div>
  )
}