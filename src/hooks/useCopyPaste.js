import { useState, useCallback } from 'react'

export function useCopyPaste() {
  const [clipboard, setClipboard] = useState(null)
  const [historicoClipboard, setHistoricoClipboard] = useState([])

  // ==================== COPIAR ELEMENTO ====================
  const copiar = useCallback((campo) => {
    if (!campo) return false

    const elementoCopiado = {
      ...campo,
      id: null, // Será gerado novo ID ao colar
      timestamp: Date.now()
    }

    setClipboard(elementoCopiado)
    
    // Manter histórico (últimos 5 elementos)
    setHistoricoClipboard(prev => [
      elementoCopiado,
      ...prev.slice(0, 4)
    ])

    return true
  }, [])

  // ==================== COLAR ELEMENTO ====================
  const colar = useCallback((onColar) => {
    if (!clipboard) {
      console.warn('Nada para colar')
      return false
    }

    // Gerar novo elemento com ID único
    const novoId = `${clipboard.tipo.toLowerCase()}-${Date.now()}`
    const novoElemento = {
      ...clipboard,
      id: novoId,
      // Deslocar um pouco para não ficar exatamente no mesmo lugar
      x: (clipboard.x || 20) + 30,
      y: (clipboard.y || 20) + 30
    }

    // Remover timestamp do clone
    delete novoElemento.timestamp

    onColar(novoElemento)
    return true
  }, [clipboard])

  // ==================== DUPLICAR ELEMENTO ====================
  const duplicar = useCallback((campo, onColar) => {
    if (!campo) return false
    copiar(campo)
    return colar(onColar)
  }, [copiar, colar])

  // ==================== LIMPAR CLIPBOARD ====================
  const limpar = useCallback(() => {
    setClipboard(null)
  }, [])

  // ==================== RESTAURAR DO HISTÓRICO ====================
  const restaurarDoHistorico = useCallback((index, onColar) => {
    if (historicoClipboard[index]) {
      setClipboard(historicoClipboard[index])
      const novoId = `${historicoClipboard[index].tipo.toLowerCase()}-${Date.now()}`
      const novoElemento = {
        ...historicoClipboard[index],
        id: novoId,
        x: (historicoClipboard[index].x || 20) + 30,
        y: (historicoClipboard[index].y || 20) + 30
      }
      delete novoElemento.timestamp
      onColar(novoElemento)
      return true
    }
    return false
  }, [historicoClipboard])

  return {
    clipboard,
    historicoClipboard,
    copiar,
    colar,
    duplicar,
    limpar,
    restaurarDoHistorico,
    temAlgoCopiar: clipboard !== null
  }
}

export default useCopyPaste