import { createContext, useContext } from 'react'

export const TEMA_PADRAO = {
  primaria:   '#2C3E50',
  secundaria: '#E67E22',
  clara:      '#ECF0F1',
  fundo:      '#F8F9FA',
  texto:      '#2C3E50',
  borda:      '#BDC3C7'
}

export const TemaContext = createContext(TEMA_PADRAO)

export function useTema() {
  return useContext(TemaContext)
}