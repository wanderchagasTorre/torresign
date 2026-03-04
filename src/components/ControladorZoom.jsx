///components/ControladorZoom.jsx
export default function ControladorZoom({ zoom, onZoomChange }) {
  const handleZoomIn = () => {
    onZoomChange(Math.min(200, zoom + 10))
  }

  const handleZoomOut = () => {
    onZoomChange(Math.max(25, zoom - 10))
  }

  const handleReset = () => {
    onZoomChange(100)
  }

  const handleFitScreen = () => {
    onZoomChange(75)
  }

  const handleSliderChange = (e) => {
    onZoomChange(parseInt(e.target.value))
  }

  return (
    <div className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 border border-gib-olive-light rounded-lg">
      <button
        onClick={handleZoomOut}
        className="w-6 h-6 flex items-center justify-center hover:bg-gib-olive-light rounded transition text-sm font-bold text-gib-purple-dark"
        title="Diminuir zoom"
      >−</button>

      <button
        onClick={handleReset}
        className="px-2 py-0.5 text-xs font-semibold text-gib-purple-dark hover:bg-gib-olive-light rounded transition min-w-10 text-center"
        title="Clique para resetar para 100%"
      >
        {zoom}%
      </button>

      <button
        onClick={handleZoomIn}
        className="w-6 h-6 flex items-center justify-center hover:bg-gib-olive-light rounded transition text-sm font-bold text-gib-purple-dark"
        title="Aumentar zoom"
      >+</button>

      <div className="w-px h-4 bg-gray-300 mx-1" />

      <button
        onClick={handleFitScreen}
        className="w-6 h-6 flex items-center justify-center hover:bg-gib-olive-light rounded transition text-xs text-gray-500"
        title="Encaixar na tela (75%)"
      >⊡</button>
    </div>
  )
}