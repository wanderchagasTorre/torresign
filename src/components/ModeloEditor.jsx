import { useState, useEffect, useCallback } from 'react'
import useModeloEditor from '../hooks/useModeloEditor'
import { useCopyPaste } from '../hooks/useCopyPaste'
import CamposPainel from './CamposPainel'
import CanvasA4 from './CanvasA4'
import MenuContexto from './MenuContexto'
import BarraInformacao from './BarraInformacao'
import ControladorZoom from './ControladorZoom'
import { TemaContext, TEMA_PADRAO } from '../hooks/useTema'

// ==================== PREVIEW PADRÃO INTERNO ====================
const NUMERO_PREVIEW = 'DOC-2025-001'

const gerarDadosFicticios = (campos, previewData) => {
  if (previewData) return previewData
  const dados = {}
  campos.forEach(campo => {
    switch (campo.tipo) {
      case 'TEXTO':
        if (campo.subtipo === 'titulo') break
        dados[campo.id] = `Exemplo de ${campo.nome}`
        break
      case 'NUMERO':
        dados[campo.id] = '42'
        break
      case 'DATA':
        dados[campo.id] = new Date().toLocaleDateString('pt-BR')
        break
      case 'SELECT':
        dados[campo.id] = campo.opcoes?.[0] || 'Opção 1'
        break
      default:
        break
    }
  })
  return dados
}

// ==================== MODAL PREVIEW INTERNO ====================
function ModalPreview({ isOpen, onClose, children }) {
  if (!isOpen) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl p-6 max-w-7xl w-full mx-4 max-h-screen overflow-auto"
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

// ==================== PREVIEW PADRÃO ====================
function PreviewPadrao({ modelo, dadosCertificado, logoUrl }) {
  if (!modelo) return null

  const PIXELS_PER_MM = 2.83
  const canvasWidth  = modelo.A4_WIDTH  * PIXELS_PER_MM
  const canvasHeight = modelo.A4_HEIGHT * PIXELS_PER_MM
  const h = modelo.header || {}

  const background = !h.cor_inicio || h.cor_inicio === h.cor_fim
    ? (h.cor_inicio || '#ffffff')
    : `linear-gradient(135deg, ${h.cor_inicio} 0%, ${h.cor_inicio} 35%, ${h.cor_fim} 100%)`

  const value = (campo) => dadosCertificado?.[campo.id] || ''

  // ── TIPOS QUE PARTICIPAM DO REFLOW ──────────────────────────
  const TIPOS_REFLOW = ['TEXTO', 'NUMERO', 'DATA', 'SELECT', 'NUMERO_CERTIFICADO']

  const isReflow = (campo) =>
    TIPOS_REFLOW.includes(campo.tipo) &&
    campo.coluna != null &&
    !(campo.tipo === 'TEXTO' && campo.subtipo === 'titulo')

  // ── CONSTRUIR ESTRUTURA DE COLUNAS ──────────────────────────
  const donosGrupo = {}
  if (modelo.campos) {
    modelo.campos.forEach(campo => {
      if (campo.grupoLinha) {
        if (!donosGrupo[campo.grupoLinha] || campo.x < donosGrupo[campo.grupoLinha].x) {
          donosGrupo[campo.grupoLinha] = campo
        }
      }
    })
  }

  const isReflowAtivo = (campo) => {
    if (!isReflow(campo)) return false
    if (campo.grupoLinha && donosGrupo[campo.grupoLinha]?.id !== campo.id) return false
    return true
  }

  const colunas = {}

  if (modelo.campos) {
    const camposReflow = modelo.campos
      .filter(isReflowAtivo)
      .sort((a, b) => a.y - b.y)

    camposReflow.forEach(campo => {
      const col = campo.coluna
      if (!colunas[col]) colunas[col] = { campos: [], linhas: [] }
      colunas[col].campos.push(campo)
    })

    Object.keys(colunas).forEach(col => {
      const camposCol = colunas[col].campos
      const linhas = []

      camposCol.forEach(campo => {
        if (campo.grupoLinha) {
          const camposGrupo = modelo.campos
            .filter(c => c.grupoLinha === campo.grupoLinha)
            .sort((a, b) => (a.x || 0) - (b.x || 0))
          linhas.push({ tipo: 'grupo', grupoLinha: campo.grupoLinha, campos: camposGrupo, y: campo.y })
        } else {
          linhas.push({ tipo: 'campo', campo })
        }
      })

      colunas[col].linhas = linhas
    })
  }

  // ── RENDER DE UM CAMPO EM MODO REFLOW ───────────────────────
  const renderCampoReflow = (campo, widthOverride) => {
    const val = value(campo)
    const fontSize = `${campo.tamanhoFonte || 11}px`

    return (
      <div key={campo.id} style={{
        width: widthOverride || '100%',
        fontSize,
        fontFamily: campo.fonteFamilia || 'sans-serif',
        color: campo.corTexto || '#2d2d2d',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '4px',
        padding: '2px 0',
        boxSizing: 'border-box'
      }}>
        <span style={{ fontWeight: 600, flexShrink: 0 }}>{campo.nome}:</span>
        <span>{val || `[${campo.placeholder || campo.nome}]`}</span>
      </div>
    )
  }

  // ── RENDER DE UM CAMPO EM MODO ABSOLUTO ─────────────────────
  const renderCampo = (campo) => {
    // Campos reflow são renderizados pelo sistema de colunas
    if (isReflowAtivo(campo)) return null
    // Membros de grupo que não são donos também são tratados pelo sistema de colunas
    if (campo.grupoLinha && isReflow(campo)) return null

    const val = value(campo)

    // ── TÍTULO ──
    if (campo.tipo === 'TEXTO' && campo.subtipo === 'titulo') {
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          fontSize: `${campo.tamanhoFonte || 16}px`, fontWeight: 'bold',
          color: campo.corTexto || '#2d2d2d',
          fontFamily: campo.fonteFamilia || 'serif',
          display: 'flex', alignItems: 'center', zIndex: 5
        }}>
          {campo.nome}
        </div>
      )
    }

    // ── TEXTO / NUMERO / DATA / SELECT sem coluna (posição fixa) ──
    if (['TEXTO', 'NUMERO', 'DATA', 'SELECT', 'NUMERO_CERTIFICADO'].includes(campo.tipo)) {
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          fontSize: `${campo.tamanhoFonte || 11}px`,
          fontFamily: campo.fonteFamilia || 'sans-serif',
          color: campo.corTexto || '#2d2d2d',
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '2px 4px', boxSizing: 'border-box', zIndex: 5
        }}>
          <span style={{ fontWeight: 600, flexShrink: 0 }}>{campo.nome}:</span>
          <span>{val || `[${campo.placeholder || campo.nome}]`}</span>
        </div>
      )
    }

    // ── IMAGEM ──
    if (campo.tipo === 'IMAGEM') {
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          border: '1px dashed #ccc', backgroundColor: '#f9f9f9',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', color: '#999', zIndex: 4
        }}>
          🖼️ {campo.nome}
        </div>
      )
    }

    // ── ASSINATURA ──
    if (campo.tipo === 'ASSINATURA') {
      const imgUrl = dadosCertificado?.[campo.id]
      return imgUrl ? (
        <img key={campo.id} src={imgUrl} alt="Assinatura" style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          objectFit: 'contain', zIndex: 4
        }} />
      ) : (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          border: '1px dashed #ccc', backgroundColor: '#f9f9f9',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', color: '#999', fontFamily: 'sans-serif', zIndex: 4
        }}>
          ✍️ Assinatura
        </div>
      )
    }

    // ── QR CODE ──
    if (campo.tipo === 'QR_CODE') {
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          border: '1px dashed #ccc', backgroundColor: '#f9f9f9',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', color: '#999', zIndex: 4
        }}>
          ▦ QR Code
        </div>
      )
    }

    // ── LINHA ──
    if (campo.tipo === 'LINHA') {
      const getLineStyle = () => {
        const base = { position: 'absolute', zIndex: 2 }
        if (campo.tipoLinha === 'LINHA_VERTICAL') {
          return { ...base, width: campo.espessura || 2, height: campo.length || 200, borderLeft: `${campo.espessura || 2}px solid ${campo.cor || '#5a6844'}`, backgroundColor: 'transparent' }
        }
        if (campo.tipoLinha === 'LINHA_DIAGONAL') {
          return { ...base, width: campo.length || 200, height: campo.length || 200, borderTop: `${campo.espessura || 2}px solid ${campo.cor || '#5a6844'}`, backgroundColor: 'transparent', transform: 'rotate(45deg)', transformOrigin: 'top left' }
        }
        return { ...base, width: campo.length || campo.width, height: campo.espessura || 2, borderTop: `${campo.espessura || 2}px solid ${campo.cor || '#5a6844'}`, backgroundColor: 'transparent' }
      }
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height, zIndex: 2
        }}>
          <div style={getLineStyle()} />
        </div>
      )
    }

    // ── RETANGULO ──
    if (campo.tipo === 'RETANGULO') {
      return (
        <div key={campo.id} style={{
          position: 'absolute', left: campo.x, top: campo.y,
          width: campo.width, height: campo.height,
          border: `${campo.espessura || 2}px solid ${campo.corBorda || '#5a6844'}`,
          borderRadius: `${campo.raio || 0}px`,
          boxSizing: 'border-box', zIndex: 3
        }} />
      )
    }

    return null
  }

  return (
    <div style={{
      position: 'relative',
      width: canvasWidth,
      height: canvasHeight,
      backgroundColor: '#ffffff',
      backgroundImage: modelo.background_ativo && modelo.background_url
        ? `url(${modelo.background_url})` : 'none',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      border: '1px solid #ddd',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      fontFamily: 'sans-serif',
      overflow: 'hidden'
    }}>

      {/* ── Header ── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 80, display: 'flex', alignItems: 'center', padding: '0 24px', gap: '16px' }}>
        <div style={{ position: 'absolute', inset: 0, background, opacity: h.opacidade ?? 0.6, zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
          {h.mostrar_logo && logoUrl && (
            <img src={logoUrl} alt="Logo" style={{ height: '48px', width: 'auto' }} />
          )}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {h.mostrar_nome && h.nome_empresa && (
              <div style={{
                textAlign: h.nome_alinhamento || 'left',
                fontSize: `${h.nome_tamanho || 14}px`,
                fontFamily: h.nome_fonte || 'serif',
                color: h.nome_cor || '#333',
                fontWeight: 'bold'
              }}>
                {h.nome_empresa}
              </div>
            )}
            {h.mostrar_subtitulo && h.subtitulo && (
              <div style={{
                textAlign: h.subtitulo_alinhamento || 'left',
                fontSize: `${h.subtitulo_tamanho || 11}px`,
                fontFamily: h.subtitulo_fonte || 'serif',
                color: h.subtitulo_cor || '#333',
                opacity: 0.75
              }}>
                {h.subtitulo}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Campos absolutos + Colunas reflow ── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>

        {/* Campos em posição fixa (absolutos) */}
        {modelo.campos?.map(campo => renderCampo(campo))}

        {/* Campos em reflow por colunas */}
        {Object.keys(colunas).map(col => {
          const { linhas } = colunas[col]
          if (!linhas || linhas.length === 0) return null

          const primeiroItem = linhas[0]
          const xCol = primeiroItem.tipo === 'campo'
            ? primeiroItem.campo.x
            : primeiroItem.campos[0].x
          const yCol = primeiroItem.tipo === 'campo'
            ? primeiroItem.campo.y
            : primeiroItem.y
          const wCol = primeiroItem.tipo === 'campo'
            ? primeiroItem.campo.width
            : primeiroItem.campos.reduce((acc, c) => acc + (c.width || 0), 0)

          return (
            <div
              key={`coluna-${col}`}
              style={{
                position: 'absolute',
                left: xCol,
                top: yCol,
                width: wCol,
                display: 'flex',
                flexDirection: 'column',
                zIndex: 5
              }}
            >
              {linhas.map((linha) => {
                if (linha.tipo === 'campo') {
                  return renderCampoReflow(linha.campo)
                }
                return (
                  <div
                    key={`grupo-${linha.grupoLinha}`}
                    style={{ display: 'flex', flexDirection: 'row', width: '100%' }}
                  >
                    {linha.campos.map(c => renderCampoReflow(c, c.width))}
                  </div>
                )
              })}
            </div>
          )
        })}

      </div>
    </div>
  )
}

// ==================== COMPONENTE PRINCIPAL ====================
export default function ModeloEditor({
  modeloInicial,
  onSalvar,
  onVoltar,
  onUploadBackground,
  onListarBackgrounds,
  onSelecionarBackground,
  backgrounds = [],
  logoUrl,
  PreviewComponent,
  previewData,
  tema
}) {
  const temaAtivo = { ...TEMA_PADRAO, ...tema }
  const editor = useModeloEditor(modeloInicial)
  const copypaste = useCopyPaste()

  // ==================== ESTADO LOCAL ====================
  const [menuPosicao, setMenuPosicao] = useState({ x: null, y: null })
  const [salvando, setSalvando] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [zoomPreview, setZoomPreview] = useState(100)
  const [backgroundsLocais, setBackgroundsLocais] = useState(backgrounds)

  const campoSelecionado = editor.modelo.campos.find(c => c.id === editor.selecionado)

  // ==================== HANDLER: PREVIEW ====================
  const handleAbrirPreview = useCallback(() => {
    setZoomPreview(100)
    setIsPreviewOpen(true)
  }, [])

  // ==================== HANDLER: SALVAR CAMPO ====================
  const handleSalvarCampo = (dadosCampo) => {
    editor.atualizarCampo(dadosCampo.id, dadosCampo)
    editor.setConfigurando(null)
  }

  // ==================== HANDLER: DELETAR CAMPO ====================
  const handleDeletarCampo = (id) => {
    editor.deletarCampo(id)
    editor.setConfigurando(null)
  }

  // ==================== HANDLER: COPIAR ====================
  const handleCopiar = useCallback((campo) => {
    if (!campo) return
    copypaste.copiar(campo)
  }, [copypaste])

  // ==================== HANDLER: COLAR ====================
  const handleColar = useCallback(() => {
    if (!copypaste.temAlgoCopiar) return
    copypaste.colar((novoElemento) => {
      editor.modelo.campos.push(novoElemento)
      editor.setSelecionado(novoElemento.id)
    })
  }, [copypaste, editor])

  // ==================== HANDLER: DRAG ====================
  const handleDesativarModoDrag = useCallback(() => {
    editor.desativarModoDrag()
  }, [editor])

  const handleAtualizarCampoDrag = useCallback((campoId, x, y) => {
    const campo = editor.modelo.campos.find(c => c.id === campoId)
    if (!campo) return
    const posX = Math.max(0, Math.min(x, editor.CANVAS_WIDTH - campo.width))
    const posY = Math.max(0, Math.min(y, editor.CANVAS_HEIGHT - campo.height))
    editor.atualizarCampo(campoId, {
      x: editor.gridAtivo ? editor.GRID_SIZE * Math.round(posX / editor.GRID_SIZE) : posX,
      y: editor.gridAtivo ? editor.GRID_SIZE * Math.round(posY / editor.GRID_SIZE) : posY
    })
  }, [editor])

  // ==================== HANDLER: BACKGROUND ====================
  const handleUploadBackground = useCallback(async (arquivo) => {
    if (!onUploadBackground) return
    const url = await onUploadBackground(arquivo)
    if (url) {
      editor.setModelo(prev => ({ ...prev, background_url: url, background_ativo: true }))
    }
  }, [onUploadBackground, editor])

  const handleSelecionarBackground = useCallback((url) => {
    if (onSelecionarBackground) onSelecionarBackground(url)
    editor.setModelo(prev => ({ ...prev, background_url: url, background_ativo: true }))
  }, [onSelecionarBackground, editor])

  const handleToggleBackground = useCallback(() => {
    editor.setModelo(prev => ({ ...prev, background_ativo: !prev.background_ativo }))
  }, [editor])

  const handleCarregarBackgrounds = useCallback(async () => {
    if (!onListarBackgrounds) return
    const lista = await onListarBackgrounds()
    if (lista) setBackgroundsLocais(lista)
  }, [onListarBackgrounds])

  // ==================== HANDLER: SALVAR MODELO ====================
  const handleSalvarModelo = useCallback(async () => {
    if (!editor.salvarModelo()) return
    setSalvando(true)
    setTimeout(() => {
      if (onSalvar) {
        const modeloCompleto = {
          ...editor.modelo,
          orientacao: editor.orientacao,
          A4_WIDTH: editor.A4_WIDTH,
          A4_HEIGHT: editor.A4_HEIGHT
        }
        onSalvar(modeloCompleto)
      }
      setSalvando(false)
    }, 800)
  }, [editor, onSalvar])

  // ==================== ATALHOS DE TECLADO ====================
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
      const ctrlKey = isMac ? e.metaKey : e.ctrlKey

      if (ctrlKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault()
        if (campoSelecionado) handleCopiar(campoSelecionado)
      }
      if (ctrlKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault()
        if (copypaste.temAlgoCopiar) handleColar()
      }
      if (ctrlKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault()
        if (campoSelecionado) {
          copypaste.duplicar(campoSelecionado, (novoElemento) => {
            editor.modelo.campos.push(novoElemento)
            editor.setSelecionado(novoElemento.id)
          })
        }
      }
      if (e.key === 'Delete') {
        e.preventDefault()
        if (editor.selecionados.length > 1) {
          editor.deletarSelecionados()
        } else if (campoSelecionado && campoSelecionado.deletavel) {
          editor.deletarCampo(campoSelecionado.id)
        }
      }
      if (ctrlKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault()
        editor.desfazer()
      }
      if (ctrlKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault()
        handleSalvarModelo()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [campoSelecionado, copypaste, editor, handleCopiar, handleColar, handleSalvarModelo])

  // ==================== HANDLER: MENU CONTEXTUAL ====================
  const handleCanvasContextMenu = useCallback((e) => {
    e.preventDefault()
    setMenuPosicao({ x: e.clientX, y: e.clientY })
  }, [])

  // ==================== DADOS PREVIEW ====================
  const dadosPreview = gerarDadosFicticios(editor.modelo.campos, previewData)
  const modeloPreview = {
    ...editor.modelo,
    orientacao: editor.orientacao,
    A4_WIDTH: editor.A4_WIDTH,
    A4_HEIGHT: editor.A4_HEIGHT
  }

  // ==================== RENDER ====================
  return (
    <TemaContext.Provider value={temaAtivo}>
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: temaAtivo.fundo, overflow: 'hidden' }}>

      {/* ========== HEADER DA BARRA DE FERRAMENTAS ========== */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0d8', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>

        {/* Esquerda: Voltar */}
        {onVoltar && (
          <button
            onClick={onVoltar}
            disabled={salvando}
            style={{ fontSize: '14px', color: '#666', background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: '8px' }}
          >
            ← Voltar
          </button>
        )}

        {/* Centro: Nome do modelo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
          <input
            type="text"
            value={editor.modelo.nome}
            onChange={(e) => editor.atualizarNomeModelo(e.target.value)}
            disabled={salvando}
            style={{ fontSize: '18px', fontWeight: 'bold', border: 'none', outline: 'none', textAlign: 'center', background: 'transparent' }}
            placeholder="Nome do modelo..."
          />
          {editor.selecionados.length > 1 && (
            <span style={{ fontSize: '12px', color: '#6b4b6e', fontWeight: '600' }}>
              {editor.selecionados.length} campos selecionados
            </span>
          )}
        </div>

        {/* Direita: Zoom + Ações */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ControladorZoom
            zoom={editor.zoom}
            onZoomChange={editor.setZoom}
          />
          <button
            onClick={handleAbrirPreview}
            disabled={salvando}
            style={{ fontSize: '13px', padding: '6px 16px', border: '1px solid #ccc', borderRadius: '8px', background: '#fff', cursor: 'pointer' }}
          >
            🔍 Preview
          </button>
          <button
            onClick={handleSalvarModelo}
            disabled={salvando}
            style={{ fontSize: '13px', padding: '6px 16px', borderRadius: '8px', background: '#2c3e50', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            {salvando ? 'Salvando...' : '💾 Salvar'}
          </button>
        </div>
      </div>

      {/* ========== EDITOR PRINCIPAL ========== */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }} onContextMenu={handleCanvasContextMenu}>

        {/* Painel Lateral Esquerdo */}
        <CamposPainel
          onAdicionarCampo={(tipo) => {
            const id = editor.adicionarCampo(tipo)
            if (id) editor.ativarModoDrag(id)
          }}
          camposNoModelo={editor.modelo.campos.length}
          CANVAS_WIDTH={editor.CANVAS_WIDTH}
          CANVAS_HEIGHT={editor.CANVAS_HEIGHT}
          A4_WIDTH={editor.A4_WIDTH}
          A4_HEIGHT={editor.A4_HEIGHT}
        />

        {/* Canvas Central */}
        <CanvasA4
          campos={editor.modelo.campos}
          selecionado={editor.selecionado}
          selecionados={editor.selecionados}
          onSelecionarCampo={editor.selecionarCampo}
          onLimparSelecao={editor.limparSelecao}
          onArrastarInicio={editor.iniciarArrastar}
          onArrastar={editor.arrastar}
          onArrastarFim={editor.pararArrastar}
          onRedimensionarInicio={editor.iniciarRedimensionar}
          onRedimensionar={editor.redimensionar}
          onRedimensionarFim={editor.pararRedimensionar}
          CANVAS_WIDTH={editor.CANVAS_WIDTH}
          CANVAS_HEIGHT={editor.CANVAS_HEIGHT}
          A4_WIDTH={editor.A4_WIDTH}
          A4_HEIGHT={editor.A4_HEIGHT}
          zoom={editor.zoom}
          gridAtivo={editor.gridAtivo}
          GRID_SIZE={editor.GRID_SIZE}
          modoDrag={editor.modoDrag}
          onAtualizarCampoDrag={handleAtualizarCampoDrag}
          onDesativarModoDrag={handleDesativarModoDrag}
          backgroundUrl={editor.modelo.background_url}
          backgroundAtivo={editor.modelo.background_ativo}
          header={editor.modelo.header}
          logoUrl={logoUrl}
        />

        {/* Barra Lateral Direita */}
        <BarraInformacao
          campoSelecionado={campoSelecionado}
          onSalvar={handleSalvarCampo}
          onDeletar={handleDeletarCampo}
          modelo={editor.modelo}
          orientacao={editor.orientacao}
          onMudarOrientacao={editor.mudarOrientacao}
          gridAtivo={editor.gridAtivo}
          onToggleGrid={editor.setGridAtivo}
          onCopiar={handleCopiar}
          onColar={handleColar}
          temAlgoCopiar={copypaste.temAlgoCopiar}
          backgroundUrl={editor.modelo.background_url}
          backgroundAtivo={editor.modelo.background_ativo}
          onToggleBackground={handleToggleBackground}
          backgrounds={backgroundsLocais}
          onCarregarBackgrounds={handleCarregarBackgrounds}
          onUploadBackground={handleUploadBackground}
          onSelecionarBackground={handleSelecionarBackground}
          header={editor.modelo.header}
          onAtualizarHeader={editor.atualizarHeader}
        />
      </div>

      {/* ========== MENU CONTEXTUAL ========== */}
      <MenuContexto
        posX={menuPosicao.x}
        posY={menuPosicao.y}
        campoSelecionado={campoSelecionado}
        selecionados={editor.selecionados}
        temAlgoCopiar={copypaste.temAlgoCopiar}
        onCopiar={handleCopiar}
        onColar={handleColar}
        onDeletar={handleDeletarCampo}
        onAtivarModoDrag={editor.ativarModoDrag}
        onAgrupar={editor.agruparLinha}
        onDesagrupar={editor.desagruparLinha}
        onFechar={() => setMenuPosicao({ x: null, y: null })}
      />

      {/* ========== MODAL PREVIEW ========== */}
      <ModalPreview isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5', padding: '16px', borderRadius: '8px' }}>
            <button
              onClick={() => setZoomPreview(prev => Math.max(25, prev - 10))}
              style={{ padding: '4px 16px', border: '1px solid #ccc', borderRadius: '6px', cursor: 'pointer' }}
            >
              − Menor
            </button>
            <span style={{ fontSize: '14px', fontWeight: '600', minWidth: '60px', textAlign: 'center' }}>{zoomPreview}%</span>
            <button
              onClick={() => setZoomPreview(prev => Math.min(200, prev + 10))}
              style={{ padding: '4px 16px', border: '1px solid #ccc', borderRadius: '6px', cursor: 'pointer' }}
            >
              + Maior
            </button>
          </div>
          <div style={{ background: '#f0f0f0', borderRadius: '8px', padding: '24px', maxHeight: '70vh', overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
            <div style={{ zoom: `${zoomPreview / 100}`, transformOrigin: 'top center' }}>
              {PreviewComponent ? (
                <PreviewComponent
                  modelo={modeloPreview}
                  dadosCertificado={dadosPreview}
                  numeroCertificado={NUMERO_PREVIEW}
                />
              ) : (
                <PreviewPadrao
                  modelo={modeloPreview}
                  dadosCertificado={dadosPreview}
                  logoUrl={logoUrl}
                />
              )}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setIsPreviewOpen(false)}
              style={{ padding: '8px 24px', background: '#2c3e50', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              ✓ Fechar
            </button>
          </div>
        </div>
      </ModalPreview>

    </div>
    </TemaContext.Provider>
  )
}