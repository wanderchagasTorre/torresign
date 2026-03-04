import useQRCode from '../hooks/useQRCode'

export default function QRCodeComponent({ value, size = 200, label = 'QR Code' }) {
  const canvasRef = useQRCode(value, { width: size })

  return (
    <div className="text-center">
      <canvas ref={canvasRef} />
      {label && <p className="text-xs text-gray-600 mt-2">{label}</p>}
    </div>
  )
}
