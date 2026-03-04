// Botão toggle para ativar/desativar grid
export default function ControladorGrid({ gridAtivo, onToggleGrid }) {
  return (
    <button
      onClick={() => onToggleGrid(!gridAtivo)}
      className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition ${
        gridAtivo
          ? 'bg-gib-olive-dark text-white'
          : 'bg-gray-100 hover:bg-gib-olive-light text-gib-olive-dark'
      }`}
      title={gridAtivo ? 'Desativar grid e snap-to-grid' : 'Ativar grid e snap-to-grid'}
    >
      ⊞
    </button>
  )
}