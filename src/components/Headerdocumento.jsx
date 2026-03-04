// HeaderDocumento.jsx
// Componente de cabeçalho do documento — versão desacoplada para TorreSign UI
// Sem dependência de Firebase ou contexto de autenticação

const ALINHAMENTO = {
  esquerda: 'flex-start',
  centro: 'center',
  direita: 'flex-end'
}

export default function HeaderDocumento({ header, logoUrl }) {
  const h = header || {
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
    subtitulo_cor: '#333333',
    opacidade: 0.6
  }

  const background = h.cor_inicio === h.cor_fim
    ? h.cor_inicio
    : `linear-gradient(135deg, ${h.cor_inicio} 0%, ${h.cor_inicio} 35%, ${h.cor_fim} 100%)`

  return (
    <div className="absolute top-0 left-0 right-0 h-20 flex items-center px-6 gap-4">
      {/* Fundo com opacidade isolada */}
      <div style={{
        position: 'absolute', inset: 0,
        background,
        opacity: h.opacidade ?? 0.6,
        zIndex: 0
      }} />
      {/* Conteúdo sem opacidade */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '1rem', width: '100%' }}>

        {/* Logo — recebida via prop logoUrl */}
        {h.mostrar_logo && logoUrl && (
          <div style={{ display: 'flex', justifyContent: ALINHAMENTO[h.logo_alinhamento || 'esquerda'] }}>
            <img src={logoUrl} alt="Logo" style={{ height: '3rem', width: 'auto' }} />
          </div>
        )}

        {/* Textos */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {h.mostrar_nome && h.nome_empresa && (
            <div style={{
              textAlign: h.nome_alinhamento || 'left',
              fontSize: `${h.nome_tamanho || 14}px`,
              fontFamily: h.nome_fonte || 'serif',
              color: h.nome_cor || '#333333',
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
              color: h.subtitulo_cor || '#333333',
              opacity: 0.75
            }}>
              {h.subtitulo}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}