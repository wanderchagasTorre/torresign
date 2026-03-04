import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

export function useQRCode(value, options = {}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (value && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        value,
        {
          errorCorrectionLevel: 'H',
          type: 'image/png',
          quality: 0.95,
          margin: 1,
          width: 200,
          ...options
        },
        (error) => {
          if (error) console.error('Erro ao gerar QR Code:', error)
        }
      )
    }
  }, [value, options])

  return canvasRef
}

export default useQRCode
