import { useState, useEffect } from 'react'
import ControladorGrid from './ControladorGrid'
import ConfiguradorCampo from './ConfiguradorCampo'
import { useTema } from '../hooks/useTema'

export default function BarraInformacao({ 
  campoSelecionado, 
  onDeletar, 
  onSalvar,
  onConfigurar, 
  modelo, 
  orientacao, 
  onMudarOrientacao, 
  gridAtivo, 
  onToggleGrid,
  onCopiar,
  onColar,
  onDuplicar,
  temAlgoCopiar,
	backgroundUrl,
	backgroundAtivo,
	onToggleBackground,
	backgrounds,
	onCarregarBackgrounds,
	onUploadBackground,
	 onSelecionarBackground,
	  header,
	  onAtualizarHeader
	}) {
  const [painelAberto, setPainelAberto] = useState(null)
  const tema = useTema()
  
  useEffect(() => {
    if (campoSelecionado) {
      setPainelAberto('info')
    }
  }, [campoSelecionado?.id])

  const handleDeletarCampo = () => {
    if (campoSelecionado?.deletavel) {
      if (window.confirm(`Deletar "${campoSelecionado.nome}"?`)) {
        onDeletar(campoSelecionado.id)
        setPainelAberto(null)
      }
    }
  }

  const handleCopiar = () => {
    if (campoSelecionado && onCopiar) {
      onCopiar(campoSelecionado)
      setPainelAberto(null)
    }
  }

  const handleColar = () => {
    if (onColar) {
      onColar()
      setPainelAberto(null)
    }
  }

  const handleDuplicar = () => {
    if (campoSelecionado && onDuplicar) {
      onDuplicar(campoSelecionado)
      setPainelAberto(null)
    }
  }

  return (
    <>
      {/* Barra fina com Ícones */}
      <div style={{ width: '64px', background: '#fff', borderRight: `1px solid ${tema.borda}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '24px', paddingBottom: '24px', gap: '16px' }}>
        
        {/* Ícone: Configurar */}
        <button
          onClick={() => setPainelAberto(painelAberto === 'info' ? null : 'info')}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none', cursor: 'pointer',
            background: painelAberto === 'info' ? tema.primaria : tema.clara,
            color: painelAberto === 'info' ? '#fff' : tema.primaria
          }}
          title="Propriedades"
        >
          ⚙️
        </button>

        {/* Ícone: Copiar */}
        <button
          onClick={handleCopiar}
          disabled={!campoSelecionado}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none',
            background: campoSelecionado ? tema.clara : '#f5f5f5',
            color: campoSelecionado ? tema.primaria : '#ccc',
            cursor: campoSelecionado ? 'pointer' : 'not-allowed',
            opacity: campoSelecionado ? 1 : 0.5
          }}
          title={campoSelecionado ? 'Copiar (Ctrl+C)' : 'Selecione um elemento'}
        >
          📋
        </button>

        {/* Ícone: Colar */}
        <button
          onClick={handleColar}
          disabled={!temAlgoCopiar}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none',
            background: temAlgoCopiar ? tema.clara : '#f5f5f5',
            color: temAlgoCopiar ? tema.primaria : '#ccc',
            cursor: temAlgoCopiar ? 'pointer' : 'not-allowed',
            opacity: temAlgoCopiar ? 1 : 0.5
          }}
          title={temAlgoCopiar ? 'Colar (Ctrl+V)' : 'Nada para colar'}
        >
          📌
        </button>

        {/* Ícone: Duplicar */}
        <button
          onClick={handleDuplicar}
          disabled={!campoSelecionado}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none',
            background: campoSelecionado ? tema.clara : '#f5f5f5',
            color: campoSelecionado ? tema.primaria : '#ccc',
            cursor: campoSelecionado ? 'pointer' : 'not-allowed',
            opacity: campoSelecionado ? 1 : 0.5
          }}
          title={campoSelecionado ? 'Duplicar (Ctrl+D)' : 'Selecione um elemento'}
        >
          🔀
        </button>

        {/* Ícone: Deletar */}
        <button
          onClick={handleDeletarCampo}
          disabled={!campoSelecionado?.deletavel}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none',
            background: campoSelecionado?.deletavel ? '#fee2e2' : '#f5f5f5',
            color: campoSelecionado?.deletavel ? '#dc2626' : '#ccc',
            cursor: campoSelecionado?.deletavel ? 'pointer' : 'not-allowed'
          }}
          title="Deletar campo"
        >
          🗑️
        </button>

        {/* Ícone: Grid */}
        <ControladorGrid gridAtivo={gridAtivo} onToggleGrid={onToggleGrid} />

        {/* Ícone: Orientação */}
        <button
          onClick={() => setPainelAberto(painelAberto === 'orientacao' ? null : 'orientacao')}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none', cursor: 'pointer',
            background: painelAberto === 'orientacao' ? tema.primaria : tema.clara,
            color: painelAberto === 'orientacao' ? '#fff' : tema.primaria
          }}
          title="Alterar orientação"
        >
          📄
        </button>

        {/* Ícone: Header */}
        <button
          onClick={() => setPainelAberto(painelAberto === 'header' ? null : 'header')}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none', cursor: 'pointer',
            background: painelAberto === 'header' ? tema.primaria : tema.clara,
            color: painelAberto === 'header' ? '#fff' : tema.primaria
          }}
          title="Configurar Header"
        >
          🪪
        </button>

        {/* Ícone: Background */}
        <button
          onClick={() => setPainelAberto(painelAberto === 'background' ? null : 'background')}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none', cursor: 'pointer',
            background: painelAberto === 'background' ? tema.primaria : tema.clara,
            color: painelAberto === 'background' ? '#fff' : tema.primaria
          }}
          title="Background"
        >
          🖼️
        </button>

        {/* Ícone: Instruções */}
        <button
          onClick={() => setPainelAberto(painelAberto === 'ajuda' ? null : 'ajuda')}
          style={{
            width: '40px', height: '40px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', border: 'none', cursor: 'pointer',
            background: painelAberto === 'ajuda' ? tema.secundaria : tema.clara,
            color: painelAberto === 'ajuda' ? '#fff' : tema.secundaria
          }}
          title="Instruções"
        >
          💡
        </button>
      </div>

      {/* Painel de informações */}
      {painelAberto && (
        <div style={{ width: '288px', background: '#fff', borderRight: `1px solid ${tema.borda}`, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {painelAberto === 'info' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', color: tema.secundaria, margin: 0 }}>
                  {campoSelecionado ? `✏️ ${campoSelecionado.nome || 'Elemento'}` : 'Propriedades'}
                </h3>
              </div>

              {campoSelecionado ? (
                <>
                  <div style={{ padding: '8px', background: tema.clara, borderRadius: '8px', fontSize: '12px', color: '#555', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '8px' }}>
                    <div>X: <strong>{Math.round(campoSelecionado.x)}px</strong></div>
                    <div>Y: <strong>{Math.round(campoSelecionado.y)}px</strong></div>
                    <div>W: <strong>{Math.round(campoSelecionado.width)}px</strong></div>
                    <div>H: <strong>{Math.round(campoSelecionado.height)}px</strong></div>
                  </div>

                  <ConfiguradorCampo
                    campo={campoSelecionado}
                    onSalvar={onSalvar}
                    onDeletar={onDeletar}
                  />
                </>
              ) : (
                <div style={{ padding: '16px', background: tema.clara, borderRadius: '8px', textAlign: 'center', color: '#666', fontSize: '13px' }}>
                  🖱️ Selecione um campo no canvas
                </div>
              )}
            </>
          )}

          {painelAberto === 'orientacao' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', color: tema.secundaria, margin: 0 }}>Orientação</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  onClick={() => { onMudarOrientacao('retrato'); setPainelAberto(null) }}
                  style={{
                    width: '100%', padding: '16px', borderRadius: '8px',
                    fontWeight: '600', display: 'flex', alignItems: 'center', gap: '12px',
                    border: 'none', cursor: 'pointer',
                    background: orientacao === 'retrato' ? tema.primaria : tema.clara,
                    color: orientacao === 'retrato' ? '#fff' : tema.primaria
                  }}
                >
                  <span style={{ fontSize: '24px' }}>📄</span>
                  <div style={{ textAlign: 'left' }}>
                    <div>Retrato</div>
                    <div style={{ fontSize: '11px', fontWeight: '400', opacity: 0.75 }}>210 x 297mm</div>
                  </div>
                </button>

                <button
                  onClick={() => { onMudarOrientacao('paisagem'); setPainelAberto(null) }}
                  style={{
                    width: '100%', padding: '16px', borderRadius: '8px',
                    fontWeight: '600', display: 'flex', alignItems: 'center', gap: '12px',
                    border: 'none', cursor: 'pointer',
                    background: orientacao === 'paisagem' ? tema.primaria : tema.clara,
                    color: orientacao === 'paisagem' ? '#fff' : tema.primaria
                  }}
                >
                  <span style={{ fontSize: '24px' }}>📑</span>
                  <div style={{ textAlign: 'left' }}>
                    <div>Paisagem</div>
                    <div style={{ fontSize: '11px', fontWeight: '400', opacity: 0.75 }}>297 x 210mm</div>
                  </div>
                </button>

                <div style={{ padding: '12px', background: '#eff6ff', borderLeft: '4px solid #3b82f6', borderRadius: '4px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e3a5f', marginBottom: '4px' }}>💡 Dica</div>
                  <div style={{ fontSize: '11px', color: '#1e40af' }}>
                    Campos podem ficar desorganizados. Reorganize-os conforme necessário.
                  </div>
                </div>
              </div>
            </>
          )}

          {painelAberto === 'ajuda' && (
            <>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold section-title">Como Usar</h3>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500">
                <ul className="text-xs text-blue-900 space-y-2">
                  <li className="flex gap-2">
                    <span>1️⃣</span>
                    <span>Adicione campos pelo painel esquerdo</span>
                  </li>
                  <li className="flex gap-2">
                    <span>2️⃣</span>
                    <span>Clique no campo para selecioná-lo</span>
                  </li>
                  <li className="flex gap-2">
                    <span>3️⃣</span>
                    <span>Use os botões para copiar/colar/duplicar</span>
                  </li>
                  <li className="flex gap-2">
                    <span>4️⃣</span>
                    <span>Arraste para reposicionar</span>
                  </li>
                  <li className="flex gap-2">
                    <span>5️⃣</span>
                    <span>Redimensione pelos cantos</span>
                  </li>
                  <li className="flex gap-2">
                    <span>6️⃣</span>
                    <span>Clique em SALVAR quando terminar</span>
                  </li>
                </ul>
              </div>
			  
	<div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded">
					<div className="text-xs font-semibold text-amber-900 mb-2">⭐ Atalhos de Teclado</div>
					<div className="text-xs text-amber-800 space-y-1 font-mono">
					  <div><strong>Ctrl+C</strong> - Copiar</div>
					  <div><strong>Ctrl+V</strong> - Colar</div>
					  <div><strong>Delete</strong> - Deletar</div>
					  <div className="text-xs text-amber-700 mt-2">(Mac: use Cmd no lugar de Ctrl)</div>
					</div>
				  </div>
				  <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded">
					<div className="text-xs font-semibold text-amber-900 mb-2">⭐ Campos Obrigatórios</div>
					<div className="text-xs text-amber-800 space-y-1">
					  <div>✓ QR Code (automático)</div>
					  <div>✓ Assinatura (espaço fixo)</div>
					  <div>Estes não podem ser deletados</div>
					</div>
				  </div>
				  <div className="p-0.5 bg-gray-50 border border-gib-olive-light rounded text-center">
					<div className="text-xs font-semibold text-gib-purple-dark mb-1">Editor de Modelos</div>
					<div className="text-xs text-gray-500">GemCert v1.0</div>
				  </div>
				</>
			  )}

			{painelAberto === 'background' && (
			  <>
				<h3 className="text-sm font-bold section-title mb-3">Background</h3>

				{/* Toggle ligar/desligar */}
				<button
				  onClick={onToggleBackground}
				  className={`w-full p-3 rounded-lg font-semibold text-sm transition flex items-center gap-2 ${
					backgroundAtivo
					  ? 'bg-gib-purple-dark text-white'
					  : 'bg-gray-100 text-gray-500'
				  }`}
				>
				  {backgroundAtivo ? '✅ Background Ativo' : '⬜ Background Desativado'}
				</button>

				{/* Upload novo para biblioteca */}
				<label className="w-full btn-outline py-2 text-sm text-center cursor-pointer block">
				  📤 Adicionar à Biblioteca
				  <input type="file" accept="image/*" className="hidden"
					onChange={(e) => {
					  if (e.target.files[0]) onUploadBackground(e.target.files[0])
					}} />
				</label>

				{/* Biblioteca de backgrounds */}
				<div>
				  <div className="flex items-center justify-between mb-2">
					<span className="text-xs font-semibold text-gray-600">Biblioteca</span>
					<button
					  onClick={onCarregarBackgrounds}
					  className="text-xs text-gib-purple-dark hover:underline"
					>
					  🔄 Atualizar
					</button>
				  </div>

				  {backgrounds?.length === 0 && (
					<div className="p-3 bg-gray-50 rounded text-xs text-gray-500 text-center">
					  Nenhum background na biblioteca
					</div>
				  )}

				  <div className="grid grid-cols-2 gap-2">
					{backgrounds?.map((bg) => (
					  <div
						key={bg.path}
						onClick={() => onSelecionarBackground(bg.url)}
						className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition ${
						  backgroundUrl === bg.url
							? 'border-gib-purple-dark'
							: 'border-transparent hover:border-gib-olive-dark'
						}`}
						title={bg.nome}
					  >
						<img
						  src={bg.url}
						  alt={bg.nome}
						  className="w-full object-cover"
						  style={{ height: 60 }}
						/>
						{backgroundUrl === bg.url && (
						  <div className="absolute inset-0 bg-gib-purple-dark bg-opacity-30 flex items-center justify-center">
							<span className="text-white text-xs font-bold">✓</span>
						  </div>
						)}
					  </div>
					))}
				  </div>
				</div>

				{/* Preview atual */}
				{backgroundUrl && (
				  <div>
					<div className="text-xs font-semibold text-gray-600 mb-1">Atual</div>
					<img src={backgroundUrl} alt="Background atual"
					  className="w-full rounded-lg border border-gib-olive-light object-cover" style={{ maxHeight: 80 }} />
				  </div>
				)}
			  </>
			)}

{painelAberto === 'header' && (
            <>
              <h3 className="text-sm font-bold section-title mb-3">Header</h3>
			  <button
                onClick={() => onAtualizarHeader({
                  nome_empresa: 'GemCert',
                  subtitulo: 'Gemologist Institute of Brazil',
                  cor_inicio: '#ffffff',
                  cor_fim: '#6b4b6e',
                  opacidade: 0.6,
                  mostrar_logo: true,
                  mostrar_nome: true,
                  mostrar_subtitulo: true,
                  logo_alinhamento: 'esquerda',
                  nome_alinhamento: 'esquerda',
                  subtitulo_alinhamento: 'esquerda',
                  nome_tamanho: 14,
                  subtitulo_tamanho: 11,
                  nome_fonte: "'Playfair Display', serif",
                  subtitulo_fonte: "'Playfair Display', serif",
                  nome_cor: '#5a6844',
                  subtitulo_cor: '#5a6844'
                })}
                className="w-full text-xs text-gray-400 hover:text-red-500 transition text-center py-1"
              >
                ↺ Restaurar padrão
              </button>

              {/* Fundo */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-gray-600">Cor Inicial</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={header?.cor_inicio || '#ffffff'}
                    onChange={e => onAtualizarHeader({ cor_inicio: e.target.value })}
                    className="w-10 h-7 border border-gib-olive-light rounded cursor-pointer p-0.5" />
                  <span className="text-xs text-gray-400">{header?.cor_inicio || '#ffffff'}</span>
                </div>

                <label className="block text-xs font-semibold text-gray-600">Cor Final</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={header?.cor_fim || '#6b4b6e'}
                    onChange={e => onAtualizarHeader({ cor_fim: e.target.value })}
                    className="w-10 h-7 border border-gib-olive-light rounded cursor-pointer p-0.5" />
                  <span className="text-xs text-gray-400">{header?.cor_fim || '#6b4b6e'}</span>
                </div>
				
				<label className="block text-xs font-semibold text-gray-600">Transparência: {Math.round((header?.opacidade ?? 0.6) * 100)}%</label>
                <input type="range" min="0" max="100" step="5"
                  value={Math.round((header?.opacidade ?? 0.6) * 100)}
                  onChange={e => onAtualizarHeader({ opacidade: parseInt(e.target.value) / 100 })}
                  className="w-full" />
				
              </div>

              <hr className="border-gib-olive-light" />

              {/* Logo */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-600">Logomarca</label>
                  <input type="checkbox" checked={header?.mostrar_logo ?? true}
                    onChange={e => onAtualizarHeader({ mostrar_logo: e.target.checked })}
                    className="w-4 h-4" />
                </div>
                {header?.mostrar_logo !== false && (
                  <div className="flex gap-1">
                    {['esquerda', 'centro', 'direita'].map(al => (
                      <button key={al}
                        onClick={() => onAtualizarHeader({ logo_alinhamento: al })}
                        className={`flex-1 text-xs py-1 rounded transition ${
                          (header?.logo_alinhamento || 'esquerda') === al
                            ? 'bg-gib-purple-dark text-white'
                            : 'bg-gray-100 hover:bg-gib-olive-light text-gray-600'
                        }`}>
                        {al === 'esquerda' ? '⬅' : al === 'centro' ? '↔' : '➡'}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <hr className="border-gib-olive-light" />

              {/* Texto 1 — Nome */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-600">Texto 1 (Nome)</label>
                  <input type="checkbox" checked={header?.mostrar_nome ?? true}
                    onChange={e => onAtualizarHeader({ mostrar_nome: e.target.checked })}
                    className="w-4 h-4" />
                </div>
                {header?.mostrar_nome !== false && (
                  <>
                    <div className="flex gap-1">
                      {['esquerda', 'centro', 'direita'].map(al => (
                        <button key={al}
                          onClick={() => onAtualizarHeader({ nome_alinhamento: al })}
                          className={`flex-1 text-xs py-1 rounded transition ${
                            (header?.nome_alinhamento || 'esquerda') === al
                              ? 'bg-gib-purple-dark text-white'
                              : 'bg-gray-100 hover:bg-gib-olive-light text-gray-600'
                          }`}>
                          {al === 'esquerda' ? '⬅' : al === 'centro' ? '↔' : '➡'}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Tamanho</label>
                      <select value={header?.nome_tamanho || 14}
                        onChange={e => onAtualizarHeader({ nome_tamanho: parseInt(e.target.value) })}
                        className="flex-1 p-1 border border-gib-olive-light rounded text-xs">
                        {[10,11,12,14,16,18,20,24].map(s => <option key={s} value={s}>{s}px</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Fonte</label>
                      <select value={header?.nome_fonte || "'Playfair Display', serif"}
                        onChange={e => onAtualizarHeader({ nome_fonte: e.target.value })}
                        className="flex-1 p-1 border border-gib-olive-light rounded text-xs">
                        <option value="'Playfair Display', serif">Playfair</option>
                        <option value="'Montserrat', sans-serif">Montserrat</option>
                        <option value="'Georgia', serif">Georgia</option>
                        <option value="'Arial', sans-serif">Arial</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Cor</label>
                      <input type="color" value={header?.nome_cor || '#5a6844'}
                        onChange={e => onAtualizarHeader({ nome_cor: e.target.value })}
                        className="w-10 h-7 border border-gib-olive-light rounded cursor-pointer p-0.5" />
                    </div>
                  </>
                )}
              </div>

              <hr className="border-gib-olive-light" />

              {/* Texto 2 — Subtítulo */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-600">Texto 2 (Subtítulo)</label>
                  <input type="checkbox" checked={header?.mostrar_subtitulo ?? true}
                    onChange={e => onAtualizarHeader({ mostrar_subtitulo: e.target.checked })}
                    className="w-4 h-4" />
                </div>
                {header?.mostrar_subtitulo !== false && (
                  <>
                    <input type="text" value={header?.subtitulo || 'Gemologist Institute of Brazil'}
                      onChange={e => onAtualizarHeader({ subtitulo: e.target.value })}
                      className="w-full p-1.5 border border-gib-olive-light rounded text-xs" />
                    <div className="flex gap-1">
                      {['esquerda', 'centro', 'direita'].map(al => (
                        <button key={al}
                          onClick={() => onAtualizarHeader({ subtitulo_alinhamento: al })}
                          className={`flex-1 text-xs py-1 rounded transition ${
                            (header?.subtitulo_alinhamento || 'esquerda') === al
                              ? 'bg-gib-purple-dark text-white'
                              : 'bg-gray-100 hover:bg-gib-olive-light text-gray-600'
                          }`}>
                          {al === 'esquerda' ? '⬅' : al === 'centro' ? '↔' : '➡'}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Tamanho</label>
                      <select value={header?.subtitulo_tamanho || 11}
                        onChange={e => onAtualizarHeader({ subtitulo_tamanho: parseInt(e.target.value) })}
                        className="flex-1 p-1 border border-gib-olive-light rounded text-xs">
                        {[8,9,10,11,12,14,16].map(s => <option key={s} value={s}>{s}px</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Fonte</label>
                      <select value={header?.subtitulo_fonte || "'Playfair Display', serif"}
                        onChange={e => onAtualizarHeader({ subtitulo_fonte: e.target.value })}
                        className="flex-1 p-1 border border-gib-olive-light rounded text-xs">
                        <option value="'Playfair Display', serif">Playfair</option>
                        <option value="'Montserrat', sans-serif">Montserrat</option>
                        <option value="'Georgia', serif">Georgia</option>
                        <option value="'Arial', sans-serif">Arial</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-16">Cor</label>
                      <input type="color" value={header?.subtitulo_cor || '#5a6844'}
                        onChange={e => onAtualizarHeader({ subtitulo_cor: e.target.value })}
                        className="w-10 h-7 border border-gib-olive-light rounded cursor-pointer p-0.5" />
                    </div>
                  </>
                )}
              </div>
            </>
          )}
		  
        </div>
      )}
    </>
  )
}