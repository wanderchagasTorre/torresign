import { useState, useCallback, useRef } from 'react'

const PIXELS_PER_MM = 2.83

export const TIPOS_CAMPO = {
  SELECT: 'SELECT',
  TEXTO: 'TEXTO',
  NUMERO: 'NUMERO',
  DATA: 'DATA',
  IMAGEM: 'IMAGEM',
  QR_CODE: 'QR_CODE',
  ASSINATURA: 'ASSINATURA',
  LINHA: 'LINHA',
  RETANGULO: 'RETANGULO'
}

export function useModeloEditor(modeloInicial = null) {
  // ==================== VALIDAR MODELO INICIAL ====================
  const HEADER_PADRAO = {
    nome_empresa: '',
    subtitulo: '',
    cor_inicio: '#ffffff',
    cor_fim: '#cccccc',
    mostrar_logo: true,
    mostrar_nome: true,
    mostrar_subtitulo: true,
    logo_alinhamento: 'esquerda',
    nome_alinhamento: 'esquerda',
    subtitulo_alinhamento: 'esquerda',
    nome_tamanho: 14,
    subtitulo_tamanho: 11,
    nome_fonte: 'serif',
    subtitulo_fonte: 'serif',
    nome_cor: '#333333',
    opacidade: 0.6,
    subtitulo_cor: '#333333'
  }

  const modeloValidado = modeloInicial ? {
    ...modeloInicial,
    header: modeloInicial.header ? { ...HEADER_PADRAO, ...modeloInicial.header } : HEADER_PADRAO
  } : {
    id: Math.random().toString(36).substr(2, 9),
    nome: 'Novo Modelo',
    icon: '📄',
    tipo: 'Custom',
    orientacao: 'retrato',
    A4_WIDTH: 210,
    A4_HEIGHT: 297,
    campos: [],
    logo_url: null,
    background_url: null,
    background_ativo: false,
    nome_empresa: '',
    header: HEADER_PADRAO
  }

  const orientacaoInicial = modeloValidado.orientacao || 'retrato'

  // ==================== CALCULAR DIMENSOES ====================
  const getDimensoes = (orientacao) => {
    if (orientacao === 'paisagem') {
      return {
        A4_WIDTH: 297,
        A4_HEIGHT: 210,
        CANVAS_WIDTH: 297 * PIXELS_PER_MM,
        CANVAS_HEIGHT: 210 * PIXELS_PER_MM
      }
    } else {
      return {
        A4_WIDTH: 210,
        A4_HEIGHT: 297,
        CANVAS_WIDTH: 210 * PIXELS_PER_MM,
        CANVAS_HEIGHT: 297 * PIXELS_PER_MM
      }
    }
  }

  const dimensoes = getDimensoes(orientacaoInicial)
  const CANVAS_WIDTH = dimensoes.CANVAS_WIDTH
  const CANVAS_HEIGHT = dimensoes.CANVAS_HEIGHT
  const GRID_SIZE = 10

  const garantirCampos = (campos) => {
    return campos || []
  }

  // ==================== ESTADOS ====================
  const [orientacao, setOrientacao] = useState(orientacaoInicial)
  const [gridAtivo, setGridAtivo] = useState(true)
  const [zoom, setZoom] = useState(100)
  const [selecionado, setSelecionado] = useState(null)
  const [selecionados, setSelecionados] = useState([])
  const selecionadosRef = useRef([])
  const modeloRef = useRef({ ...modeloValidado, campos: garantirCampos(modeloValidado.campos) })
  const [arrastando, setArrastando] = useState(null)
  const [configurando, setConfigurando] = useState(null)
  const [redimensionando, setRedimensionando] = useState(null)
  const [modoDrag, setModoDrag] = useState(null)

  const [modelo, setModeloState] = useState({
    ...modeloValidado,
    campos: garantirCampos(modeloValidado.campos)
  })

  // Helper que mantém modeloRef sempre sincronizado com o estado
  const setModelo = useCallback((updater) => {
    setModeloState(prev => {
      const novo = typeof updater === 'function' ? updater(prev) : updater
      modeloRef.current = novo
      return novo
    })
  }, [])

  // ==================== HISTÓRICO DESFAZER ====================
  const historico = useRef([])

  const historizarModelo = useCallback((modeloAtual) => {
    historico.current.push(JSON.parse(JSON.stringify(modeloAtual)))
    if (historico.current.length > 50) historico.current.shift()
  }, [])

  const desfazer = useCallback(() => {
    if (historico.current.length === 0) return
    const estadoAnterior = historico.current.pop()
    setModeloState(estadoAnterior)
    modeloRef.current = estadoAnterior
  }, [])

  console.log('useModeloEditor inicializado com modelo:', {
    nome: modelo.nome,
    orientacao: modelo.orientacao,
    totalCampos: modelo.campos.length,
    campos: modelo.campos.map(c => ({ id: c.id, nome: c.nome, tipo: c.tipo }))
  })

  // ==================== SNAP TO GRID ====================
  const snapToGrid = useCallback((valor) => {
    if (!gridAtivo) return valor
    return Math.round(valor / GRID_SIZE) * GRID_SIZE
  }, [gridAtivo])

  // ==================== SELEÇÃO MÚLTIPLA ====================
  const selecionarCampo = useCallback((id, multiSelect = false) => {
    if (multiSelect) {
      setSelecionados(prev => {
        let novos
        if (prev.includes(id)) {
          novos = prev.filter(s => s !== id)
          setSelecionado(novos.length > 0 ? novos[novos.length - 1] : null)
        } else {
          novos = [...prev, id]
          setSelecionado(id)
        }
        selecionadosRef.current = novos
        return novos
      })
    } else {
      setSelecionado(id)
      setSelecionados([id])
      selecionadosRef.current = [id]
    }
  }, [])

  const limparSelecao = useCallback(() => {
    setSelecionado(null)
    setSelecionados([])
    selecionadosRef.current = []
  }, [])

  // ==================== ADICIONAR CAMPO ====================
  const adicionarCampo = useCallback((tipo) => {
    const novoId = tipo.toLowerCase() + '-' + Date.now()
    
    let tamanho = { width: 150, height: 40 }
    
    if (tipo === TIPOS_CAMPO.IMAGEM) {
      tamanho = { width: 300, height: 200 }
    } else if (tipo === TIPOS_CAMPO.SELECT) {
      tamanho = { width: 200, height: 40 }
    } else if (tipo === TIPOS_CAMPO.DATA) {
      tamanho = { width: 180, height: 40 }
    }
	
	if (tipo === TIPOS_CAMPO.QR_CODE) {
      tamanho = { width: 80, height: 80 }
    }

    if (tipo === TIPOS_CAMPO.ASSINATURA) {
      tamanho = { width: 160, height: 60 }
    }

    let novoCampo = {
      id: novoId,
      tipo: tipo,
      x: 20,
      y: Math.min(20 + (modelo.campos.length * 60), CANVAS_HEIGHT - 60),
      width: tamanho.width,
      height: tamanho.height,
      obrigatorio: false,
      deletavel: true
    }

    if (tipo !== TIPOS_CAMPO.LINHA && tipo !== TIPOS_CAMPO.RETANGULO) {
      novoCampo.nome = 'Campo ' + (modelo.campos.length + 1)
    }

    if (tipo === TIPOS_CAMPO.SELECT) {
      novoCampo.opcoes = ['Opcao 1', 'Opcao 2', 'Opcao 3']
    }

    if (tipo === TIPOS_CAMPO.TEXTO) {
      novoCampo.subtipo = 'input'
      novoCampo.placeholder = 'Digite aqui...'
    }

    if (tipo === TIPOS_CAMPO.DATA) {
      novoCampo.formato = 'DD/MM/YYYY'
      novoCampo.placeholder = 'DD/MM/YYYY'
    }

    if (tipo === TIPOS_CAMPO.LINHA) {
      novoCampo.length = 200
      novoCampo.tipoLinha = 'LINHA_HORIZONTAL'
      novoCampo.cor = '#5a6844'
      novoCampo.espessura = 2
      novoCampo.width = 200
      novoCampo.height = 10
    }

    if (tipo === TIPOS_CAMPO.RETANGULO) {
      novoCampo.corBorda = '#5a6844'
      novoCampo.corFundo = '#ffffff'
      novoCampo.espessura = 2
      novoCampo.raio = 0
    }

    setModelo(prev => ({
      ...prev,
      campos: [...prev.campos, novoCampo]
    }))

    setSelecionado(novoId)
    setSelecionados([novoId])
    selecionadosRef.current = [novoId]
return novoId
  }, [modelo.campos.length, setModelo])

  // ==================== DELETAR CAMPO ====================
  const deletarCampo = useCallback((id) => {
    const campo = modeloRef.current.campos.find(c => c.id === id)
    if (campo && !campo.deletavel) {
      alert('Este campo eh obrigatorio e nao pode ser deletado!')
      return
    }

    setModelo(prev => ({
      ...prev,
      campos: prev.campos.filter(c => c.id !== id)
    }))

    if (selecionado === id) setSelecionado(null)
    setSelecionados(prev => {
      const novos = prev.filter(s => s !== id)
      selecionadosRef.current = novos
      return novos
    })
  }, [selecionado, setModelo])

  // ==================== DELETAR MÚLTIPLOS ====================
  const deletarSelecionados = useCallback(() => {
    if (selecionadosRef.current.length === 0) return

    const deletaveis = selecionadosRef.current.filter(id => {
      const campo = modeloRef.current.campos.find(c => c.id === id)
      return campo && campo.deletavel
    })

    if (deletaveis.length === 0) return

    historizarModelo(modeloRef.current)
    setModelo(prev => ({
      ...prev,
      campos: prev.campos.filter(c => !deletaveis.includes(c.id))
    }))

    setSelecionado(null)
    setSelecionados([])
    selecionadosRef.current = []
  }, [historizarModelo, setModelo])

  // ==================== AGRUPAR LINHA ====================
  const agruparLinha = useCallback((ids) => {
    if (!ids || ids.length < 2) return
    const grupoId = 'gl-' + Date.now()
    historizarModelo(modeloRef.current)
    setModelo(prev => ({
      ...prev,
      campos: prev.campos.map(c =>
        ids.includes(c.id) ? { ...c, grupoLinha: grupoId } : c
      )
    }))
  }, [historizarModelo, setModelo])

  // ==================== DESAGRUPAR LINHA ====================
  const desagruparLinha = useCallback((grupoId) => {
    if (!grupoId) return
    historizarModelo(modeloRef.current)
    setModelo(prev => ({
      ...prev,
      campos: prev.campos.map(c => {
        if (c.grupoLinha === grupoId) {
          const { grupoLinha, ...resto } = c
          return resto
        }
        return c
      })
    }))
  }, [historizarModelo, setModelo])

  // ==================== ATUALIZAR CAMPO ====================
  const atualizarCampo = useCallback((id, updates) => {
    setModelo(prev => {
      historizarModelo(prev)
      return {
        ...prev,
        campos: prev.campos.map(c => {
          if (c.id === id) {
            if (c.tipo === TIPOS_CAMPO.LINHA && updates.width) {
              return Object.assign({}, c, updates, { length: updates.width })
            }
            return Object.assign({}, c, updates)
          }
          return c
        })
      }
    })
  }, [historizarModelo, setModelo])

  // ==================== DRAG & DROP ====================
  const iniciarArrastar = useCallback((id, e, coords) => {
    // Usar modeloRef para garantir posição atualizada do campo
    const campo = modeloRef.current.campos.find(c => c.id === id)

    if (!selecionadosRef.current.includes(id)) {
      setSelecionado(id)
      setSelecionados([id])
      selecionadosRef.current = [id]
    }

    setArrastando({
      id: id,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: coords ? coords.x - campo.x : 0,
      offsetY: coords ? coords.y - campo.y : 0,
      campo: campo,
      usarCoords: !!coords
    })
    setSelecionado(id)
  }, [])

  const arrastar = useCallback((e, coords) => {
    if (!arrastando) return
    if (!coords) return

    const dimensoesAtuais = getDimensoes(orientacao)

    let novaX = Math.max(0, Math.min(coords.x - arrastando.offsetX, dimensoesAtuais.CANVAS_WIDTH - arrastando.campo.width))
    let novaY = Math.max(0, Math.min(coords.y - arrastando.offsetY, dimensoesAtuais.CANVAS_HEIGHT - arrastando.campo.height))

    novaX = snapToGrid(novaX)
    novaY = snapToGrid(novaY)
console.log('🔍 arrastar - selecionadosRef:', selecionadosRef.current, '| arrastando.id:', arrastando.id)
    if (selecionadosRef.current.length > 1 && selecionadosRef.current.includes(arrastando.id)) {
      const deltaX = novaX - arrastando.campo.x
      const deltaY = novaY - arrastando.campo.y

      setModelo(prev => ({
        ...prev,
        campos: prev.campos.map(c => {
          if (selecionadosRef.current.includes(c.id)) {
            return { ...c, x: Math.max(0, c.x + deltaX), y: Math.max(0, c.y + deltaY) }
          }
          return c
        })
      }))

      setArrastando(prev => ({
        ...prev,
        campo: Object.assign({}, prev.campo, { x: novaX, y: novaY })
      }))
    } else {
      atualizarCampo(arrastando.id, { x: novaX, y: novaY })
      setArrastando(prev => ({
        ...prev,
        campo: Object.assign({}, prev.campo, { x: novaX, y: novaY })
      }))
    }
  }, [arrastando, atualizarCampo, snapToGrid, orientacao, getDimensoes, setModelo])

  const pararArrastar = useCallback(() => {
    setArrastando(null)
  }, [])

  // ==================== REDIMENSIONAR ====================
  const iniciarRedimensionar = useCallback((id, e) => {
    e.stopPropagation()
    const campo = modeloRef.current.campos.find(c => c.id === id)
    
    setRedimensionando({
      id: id,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: campo.width,
      startHeight: campo.height
    })
  }, [])

  const redimensionar = useCallback((e) => {
    if (!redimensionando) return

    const escala = zoom / 100
    const deltaX = (e.clientX - redimensionando.startX) / escala
    const deltaY = (e.clientY - redimensionando.startY) / escala

    let novaWidth = Math.max(30, redimensionando.startWidth + deltaX)
    let novaHeight = Math.max(10, redimensionando.startHeight + deltaY)

    novaWidth = snapToGrid(novaWidth)
    novaHeight = snapToGrid(novaHeight)

    atualizarCampo(redimensionando.id, { width: novaWidth, height: novaHeight })
  }, [redimensionando, atualizarCampo, snapToGrid])

  const pararRedimensionar = useCallback(() => {
    setRedimensionando(null)
  }, [])

  // ==================== SALVAR MODELO ====================
  const salvarModelo = useCallback(() => {
    if (!modelo.nome || modelo.nome.trim() === '') {
      alert('Aviso: Nome do modelo eh obrigatorio!')
      return false
    }

    if (modelo.campos.length < 2) {
      alert('Aviso: Modelo deve ter pelo menos 2 campos')
      return false
    }

    console.log('Modelo a salvar:', modelo)
    return true
  }, [modelo])

  // ==================== ATUALIZAR NOME DO MODELO ====================
  const atualizarNomeModelo = useCallback((nome) => {
    setModelo(prev => Object.assign({}, prev, { nome: nome }))
  }, [setModelo])

  // ==================== MUDAR ORIENTACAO ====================
  const mudarOrientacao = useCallback((novaOrientacao) => {
    console.log('Mudando orientacao para:', novaOrientacao)
    setOrientacao(novaOrientacao)
    setZoom(100)
  }, [])

  // ==================== ATIVAR MODO DRAG ====================
  const ativarModoDrag = useCallback((id) => {
    setModoDrag(id)
    setSelecionado(id)
  }, [])

  // ==================== DESATIVAR MODO DRAG ====================
  const desativarModoDrag = useCallback(() => {
    setModoDrag(null)
  }, [])

// ==================== ATUALIZAR HEADER ====================
  const atualizarHeader = useCallback((novoHeader) => {
    setModelo(prev => ({
      ...prev,
      header: { ...prev.header, ...novoHeader }
    }))
  }, [setModelo])

  const dimensoesAtuais = getDimensoes(orientacao)

  return {
    modelo: modelo,
    selecionado: selecionado,
    selecionados: selecionados,
    configurando: configurando,
    arrastando: arrastando,
    redimensionando: redimensionando,
    zoom: zoom,
    orientacao: orientacao,
    gridAtivo: gridAtivo,
    modoDrag: modoDrag,
    setSelecionado: setSelecionado,
    setSelecionados: setSelecionados,
    selecionarCampo: selecionarCampo,
    limparSelecao: limparSelecao,
    setConfigurando: setConfigurando,
    setZoom: setZoom,
    setGridAtivo: setGridAtivo,
    mudarOrientacao: mudarOrientacao,
    adicionarCampo: adicionarCampo,
    deletarCampo: deletarCampo,
    deletarSelecionados: deletarSelecionados,
    agruparLinha: agruparLinha,
    desagruparLinha: desagruparLinha,
    atualizarCampo: atualizarCampo,
    atualizarNomeModelo: atualizarNomeModelo,
    salvarModelo: salvarModelo,
    desfazer: desfazer,
    iniciarArrastar: iniciarArrastar,
    arrastar: arrastar,
    pararArrastar: pararArrastar,
    iniciarRedimensionar: iniciarRedimensionar,
    redimensionar: redimensionar,
    pararRedimensionar: pararRedimensionar,
    ativarModoDrag: ativarModoDrag,
    desativarModoDrag: desativarModoDrag,
    TIPOS_CAMPO: TIPOS_CAMPO,
    GRID_SIZE: GRID_SIZE,
    CANVAS_WIDTH: dimensoesAtuais.CANVAS_WIDTH,
    CANVAS_HEIGHT: dimensoesAtuais.CANVAS_HEIGHT,
    A4_WIDTH: dimensoesAtuais.A4_WIDTH,
    A4_HEIGHT: dimensoesAtuais.A4_HEIGHT,
	 atualizarHeader: atualizarHeader,
    setModelo: setModelo
  }
}

export default useModeloEditor