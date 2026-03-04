import { useState, useEffect } from 'react'

import { TIPOS_CAMPO } from '../hooks/useModeloEditor'

export default function ConfiguradorCampo({
  campo,
  onSalvar,
  onDeletar
}) {
  const [formData, setFormData] = useState(campo || {})
  const [novaOpcao, setNovaOpcao] = useState('')

  useEffect(() => {
    if (campo) {
      setFormData(campo)
      setNovaOpcao('')
    }
  }, [campo])

  if (!campo) return null

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const adicionarOpcao = () => {
    if (novaOpcao.trim()) {
      setFormData(prev => ({
        ...prev,
        opcoes: [...(prev.opcoes || []), novaOpcao]
      }))
      setNovaOpcao('')
    }
  }

  const removerOpcao = (index) => {
    setFormData(prev => ({
      ...prev,
      opcoes: prev.opcoes.filter((_, i) => i !== index)
    }))
  }

  const handleSalvar = () => {
    if (!formData.nome && formData.tipo !== TIPOS_CAMPO.LINHA && formData.tipo !== TIPOS_CAMPO.RETANGULO) {
      alert('⚠️ Nome do campo é obrigatório!')
      return
    }

    if (formData.tipo === TIPOS_CAMPO.SELECT && formData.opcoes?.length === 0) {
      alert('⚠️ Campo SELECT precisa ter pelo menos 1 opção!')
      return
    }

    onSalvar(formData)
  }

  const handleDeletar = () => {
    if (window.confirm(`Deseja deletar "${formData.nome || 'este elemento'}"?`)) {
      onDeletar(formData.id)
    }
  }

  const isElementoGrafico = [TIPOS_CAMPO.LINHA, TIPOS_CAMPO.RETANGULO].includes(formData.tipo)

  return (
    <div className="space-y-3">

        {/* Nome do Campo (não para gráficos) */}
        {!isElementoGrafico && (
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-600">Nome do Campo *</label>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-sm"
              placeholder="Ex: Cor, Peso, etc"
            />
          </div>
        )}

		{/* Tipo de Campo (badge) */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500">Tipo:</span>
          <span className="text-xs font-semibold px-2 py-0.5 bg-gib-olive-light text-gib-purple-dark rounded-full">
            {formData.tipo}
          </span>
        </div>

        {/* ========== SUBTIPO PARA TEXTO ========== */}
        {formData.tipo === TIPOS_CAMPO.TEXTO && (
          <div>
            <label className="block text-xs font-semibold mb-2 text-gray-600">Subtipo de Texto</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="subtipo"
                  value="input"
                  checked={formData.subtipo === 'input'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-xs">Input (campo para preenchimento)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="subtipo"
                  value="titulo"
                  checked={formData.subtipo === 'titulo'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-xs">Título (apenas exibe texto)</span>
              </label>
            </div>
          </div>
        )}

        {/* ========== CONFIGURAÇÕES PARA LINHA ========== */}
        {formData.tipo === TIPOS_CAMPO.LINHA && (
          <>
            {/* Tipo de Linha */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Tipo de Linha</label>
              <select
                name="tipoLinha"
                value={formData.tipoLinha || 'LINHA_HORIZONTAL'}
                onChange={handleChange}
                className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
              >
                <option value="LINHA_HORIZONTAL">Horizontal ─</option>
                <option value="LINHA_VERTICAL">Vertical │</option>
                <option value="LINHA_DIAGONAL">Diagonal ╲</option>
              </select>
            </div>

            {/* Cor */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Cor</label>
              <input
                type="color"
                name="cor"
                value={formData.cor || '#5a6844'}
                onChange={handleChange}
                className="w-full h-8 p-1 border border-gib-olive-light rounded-lg cursor-pointer"
              />
            </div>

            {/* Espessura */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Espessura: {formData.espessura || 2}px</label>
              <input
                type="range"
                name="espessura"
                min="1"
                max="10"
                step="1"
                value={formData.espessura || 2}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            {/* Comprimento (LENGTH) */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Comprimento: {Math.round(formData.length || 200)}px</label>
              <input
                type="range"
                name="length"
                min="50"
                max="500"
                step="10"
                value={formData.length || 200}
                onChange={handleChange}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-1">Comprimento da linha em pixels</div>
            </div>

            {/* Info para usuário */}
            <div className="text-xs text-gray-400 italic">💡 Comprimento curto (50px) a longo (500px)</div>
          </>
        )}

        {/* ========== CONFIGURAÇÕES PARA RETÂNGULO ========== */}
        {formData.tipo === TIPOS_CAMPO.RETANGULO && (
          <>
            {/* Cor da Borda */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Cor da Borda</label>
              <input
                type="color"
                name="corBorda"
                value={formData.corBorda || '#5a6844'}
                onChange={handleChange}
                className="w-full h-8 p-1 border border-gib-olive-light rounded-lg cursor-pointer"
              />
            </div>

            {/* Espessura */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Espessura da Borda: {formData.espessura || 2}px</label>
              <input
                type="range"
                name="espessura"
                min="1"
                max="10"
                step="1"
                value={formData.espessura || 2}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            {/* Raio de Borda */}
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Raio de Borda: {formData.raio || 0}px</label>
              <input
                type="range"
                name="raio"
                min="0"
                max="50"
                step="1"
                value={formData.raio || 0}
                onChange={handleChange}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-1">0 = cantos retos, maior = cantos arredondados</div>
            </div>

            {/* Info: Fundo Transparente */}
            <div className="text-xs text-gray-400 italic">✔ Fundo sempre transparente</div>
          </>
        )}

        {/* ========== CONFIGURAÇÕES PARA CAMPOS NORMAIS ========== */}
        {formData.tipo === TIPOS_CAMPO.SELECT && (
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-600">Opções Disponíveis *</label>
            
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={novaOpcao}
                onChange={(e) => setNovaOpcao(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && adicionarOpcao()}
                placeholder="Nova opção..."
                className="flex-1 p-2 border-2 border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-sm"
              />
              <button
                onClick={adicionarOpcao}
                className="btn-primary px-4 py-2 text-sm"
              >
                ➕ Adicionar
              </button>
            </div>

            <div className="space-y-2">
              {formData.opcoes?.map((opcao, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gib-olive-light rounded">
                  <span className="text-sm">{opcao}</span>
                  <button
                    onClick={() => removerOpcao(index)}
                    className="text-red-600 hover:text-red-800 font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {formData.opcoes?.length === 0 && (
              <div className="text-xs text-gray-500 p-2 italic">
                Nenhuma opção adicionada ainda
              </div>
            )}
			<div className="mt-4">
			  <label className="block text-sm font-semibold mb-2">Coluna (reflow)</label>
			  <div className="flex items-center gap-3">
				<input
				  type="number"
				  name="coluna"
				  value={formData.coluna ?? ''}
				  onChange={handleChange}
				  min={1}
				  max={10}
				  className="w-24 p-3 border-2 border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-sm"
				  placeholder="—"
				/>
				<span className="text-xs text-gray-500">Deixe vazio para posição fixa.</span>
			  </div>
			</div>
			
          </div>
		  
        )}

        {/* ========== CONFIGURAÇÕES PARA TEXTO ========== */}
        {formData.tipo === TIPOS_CAMPO.TEXTO && (
          <div>
            {/* Placeholder - APENAS para INPUT */}
            {formData.subtipo === 'input' && (
              <div className="mb-4">
                <label className="block text-xs font-semibold mb-1 text-gray-600">Placeholder</label>
                <input
                  type="text"
                  name="placeholder"
                  value={formData.placeholder || ''}
                  onChange={handleChange}
                  className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
                  placeholder="Ex: Digite aqui..."
                />
              </div>
            )}

            {/* Tamanho de Fonte - para TÍTULO e INPUT */}
            {(formData.subtipo === 'titulo' || formData.subtipo === 'input') && (
              <div className="mb-4">
                <label className="block text-xs font-semibold mb-1 text-gray-600">Tamanho da Fonte</label>
                <select
                  name="tamanhoFonte"
                  value={formData.tamanhoFonte || (formData.subtipo === 'titulo' ? 16 : 11)}
                  onChange={handleChange}
                  className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
                >
                  <option value={8}>8px</option>
                  <option value={9}>9px</option>
                  <option value={10}>10px</option>
                  <option value={11}>11px</option>
                  <option value={12}>12px</option>
                  <option value={14}>14px</option>
                  <option value={16}>16px</option>
                  <option value={18}>18px</option>
                  <option value={20}>20px</option>
                  <option value={24}>24px</option>
                  <option value={28}>28px</option>
                  <option value={32}>32px</option>
                </select>
              </div>
            )}
			{/* Tipo de Fonte - para TÍTULO e INPUT */}
			{(formData.subtipo === 'titulo' || formData.subtipo === 'input') && (
			  <div className="mb-4">
				<label className="block text-xs font-semibold mb-1 text-gray-600">Tipo de Fonte</label>
				<select
				  name="fonteFamilia"
				  value={formData.fonteFamilia || (formData.subtipo === 'titulo' ? "'Playfair Display', serif" : "'Montserrat', sans-serif")}
				  onChange={handleChange}
				  className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
				>
				  <option value="'Playfair Display', serif">Playfair Display (Serifada)</option>
				  <option value="'Montserrat', sans-serif">Montserrat (Sem Serifa)</option>
				  <option value="'Georgia', serif">Georgia (Serifada)</option>
				  <option value="'Arial', sans-serif">Arial (Sem Serifa)</option>
				  <option value="'Courier New', monospace">Courier New (Monoespaçada)</option>
				</select>
			  </div>
			)}

			{/* Cor do Texto - para TÍTULO e INPUT */}
			{(formData.subtipo === 'titulo' || formData.subtipo === 'input') && (
			  <div className="mb-4">
				<label className="block text-xs font-semibold mb-1 text-gray-600">Cor do Texto</label>
				<div className="flex items-center gap-3">
				  <input
					type="color"
					name="corTexto"
					value={formData.corTexto || '#2d2d2d'}
					onChange={handleChange}
					className="w-10 h-7 border border-gib-olive-light rounded cursor-pointer p-0.5"
				  />
				  <span className="text-xs text-gray-400">{formData.corTexto || '#2d2d2d'}</span>
				</div>
			  </div>
			)}

            {/* Coluna de reflow - APENAS para INPUT */}
            {formData.subtipo === 'input' && (
              <div className="mb-4">
                <label className="block text-xs font-semibold mb-1 text-gray-600">Coluna (reflow)</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    name="coluna"
                    value={formData.coluna ?? ''}
                    onChange={handleChange}
                    min={1}
                    max={10}
                    className="w-16 p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
                    placeholder="—"
                  />
                  <span className="text-xs text-gray-500">Colunas iguais se alinham. Vazio = fixo.</span>
                </div>
              </div>
            )}
          </div>
        )}

        {formData.tipo === TIPOS_CAMPO.DATA && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1 text-gray-600">Formato de Data</label>
              <select
                name="formato"
                value={formData.formato || 'DD/MM/YYYY'}
                onChange={handleChange}
                className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="DD/MM/YY">DD/MM/YY</option>
                <option value="DD-MM-YYYY">DD-MM-YYYY</option>
              </select>
            </div>

            <div>
               <label className="block text-xs font-semibold mb-1 text-gray-600">Placeholder</label>
              <input
                type="text"
                name="placeholder"
                value={formData.placeholder || ''}
                onChange={handleChange}
                className="w-full p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-sm"
                placeholder="Ex: DD/MM/YYYY"
              />
            </div>

            <div>
               <label className="block text-xs font-semibold mb-1 text-gray-600">Coluna (reflow)</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  name="coluna"
                  value={formData.coluna ?? ''}
                  onChange={handleChange}
                  min={1}
                  max={10}
                  className="w-16 p-2 border border-gib-olive-light rounded-lg focus:outline-none focus:border-gib-purple-dark text-xs"
                  placeholder="—"
                />
                <span className="text-xs text-gray-500">Deixe vazio para posição fixa.</span>
              </div>
            </div>
          </div>
        )}

        {/* Obrigatoriedade (não para gráficos) */}
        {!isElementoGrafico && formData.tipo !== TIPOS_CAMPO.QR_CODE && formData.tipo !== TIPOS_CAMPO.ASSINATURA && (
          <div className="flex items-center gap-2 p-2 bg-gib-olive-light rounded-lg">
            <input
              type="checkbox"
              id="obrigatorio"
              name="obrigatorio"
              checked={formData.obrigatorio}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label htmlFor="obrigatorio" className="text-xs font-semibold cursor-pointer">
              Campo obrigatório
            </label>
          </div>
        )}

        {/* Info: Campo Obrigatório */}
        {(formData.tipo === TIPOS_CAMPO.QR_CODE || formData.tipo === TIPOS_CAMPO.ASSINATURA) && (
          <div className="text-xs text-amber-700 italic">⭐ Campo obrigatório — não pode ser deletado</div>
        )}

        {/* Botões de Ação */}
		 <div className="pt-3 border-t">
          <button
            onClick={handleSalvar}
            className="w-full btn-primary py-2 text-sm"
          >
            ✅ Aplicar Mudanças
          </button>
        </div>

        {/* Botão Deletar */}
        {formData.deletavel && (
          <button
            onClick={handleDeletar}
            className="w-full text-red-600 hover:text-red-800 py-1 text-xs font-semibold transition text-center"
          >
            🗑️ Deletar
          </button>
        )}

      </div>
  )
}