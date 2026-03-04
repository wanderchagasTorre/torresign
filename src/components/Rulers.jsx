// Caminho: /src/Modelos/Editor/components/Rulers.jsx
export default function Rulers({ CANVAS_WIDTH, CANVAS_HEIGHT, A4_WIDTH, A4_HEIGHT }) {
  const PIXELS_PER_MM = 2.83
  
  // Calcular marcas em mm
  const horizontalMarks = []
  const verticalMarks = []
  
  for (let i = 0; i <= A4_WIDTH; i += 10) {
    horizontalMarks.push({ mm: i, px: i * PIXELS_PER_MM })
  }
  
  for (let i = 0; i <= A4_HEIGHT; i += 10) {
    verticalMarks.push({ mm: i, px: i * PIXELS_PER_MM })
  }

  return (
    <>
      {/* Régua Horizontal - Fixa no topo */}
      <div
        className="absolute top-0 left-0 h-8 bg-gray-100 border-b border-gray-300"
        style={{ 
          width: CANVAS_WIDTH,
          zIndex: 40
        }}
      >
        {/* Container das marcas */}
        <div className="relative w-full h-full">
          {horizontalMarks.map((mark, i) => (
            <div
              key={`h-${i}`}
              className="absolute top-0 flex flex-col items-center"
              style={{ 
                left: mark.px,
                height: '100%',
              }}
            >
              {/* Marca pequena */}
              <div 
                className="bg-gray-400"
                style={{
                  width: '1px',
                  height: mark.mm % 50 === 0 ? '6px' : '3px',
                  marginTop: mark.mm % 50 === 0 ? '2px' : '5px'
                }}
              />
              {/* Número a cada 50mm */}
              {mark.mm % 50 === 0 && (
                <span className="text-xs text-gray-600 mt-0.5 font-medium">
                  {mark.mm}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Régua Vertical - Fixa à esquerda */}
      <div
        className="absolute top-0 left-0 w-8 bg-gray-100 border-r border-gray-300"
        style={{ 
          height: CANVAS_HEIGHT,
          zIndex: 40
        }}
      >
        {/* Container das marcas */}
        <div className="relative w-full h-full">
          {verticalMarks.map((mark, i) => (
            <div
              key={`v-${i}`}
              className="absolute left-0 flex items-center"
              style={{ 
                top: mark.px,
                width: '100%',
              }}
            >
              {/* Marca pequena */}
              <div 
                className="bg-gray-400"
                style={{
                  height: '1px',
                  width: mark.mm % 50 === 0 ? '6px' : '3px',
                  marginLeft: mark.mm % 50 === 0 ? '2px' : '5px'
                }}
              />
              {/* Número a cada 50mm */}
              {mark.mm % 50 === 0 && (
                <span className="text-xs text-gray-600 ml-0.5 font-medium">
                  {mark.mm}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Canto superior esquerdo (intersecção) */}
      <div
        className="absolute top-0 left-0 bg-gray-100 border-b border-r border-gray-300"
        style={{
          width: '32px',
          height: '32px',
          zIndex: 50
        }}
      />
    </>
  )
}
