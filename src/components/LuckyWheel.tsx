import { useState, useRef } from 'react'
import './LuckyWheel.css'

interface Segment {
  id: number
  label: string
  color: string
  probability: number // Probabilidad personalizable (0-100)
}

// Configuración de segmentos y probabilidades
// Modifica las probabilidades aquí para cambiar las chances de cada segmento
// Las probabilidades no necesitan sumar 100, se normalizan automáticamente
// Orden: empezando desde el puntero (arriba) y yendo en sentido horario
const INITIAL_SEGMENTS: Segment[] = [
  { id: 1, label: 'Gero', color: '#ec6f81', probability: 100. }, // Rojo - Modifica este valor
  { id: 2, label: 'Juan', color: '#5cc1b1', probability: 0 }, // Teal - Modifica este valor
  { id: 3, label: 'Ferca', color: '#7acbcc', probability: 0 }, // Azul claro - Modifica este valor
  { id: 4, label: 'Mati', color: '#7ccabd', probability: 0 }, // Azul claro - Modifica este valor
  { id: 5, label: 'Santos', color: '#8bca9b', probability: 0 }, // Verde claro - Modifica este valor
  { id: 6, label: 'Sony', color: '#dad08b', probability: 0 }, // Amarillo/beige - Modifica este valor
  { id: 7, label: 'Nachi', color: '#ea9088', probability: 0 }, // Rosa/rojo claro - Modifica este valor
]

function LuckyWheel() {
  const [segments] = useState<Segment[]>(INITIAL_SEGMENTS)
  const [isSpinning, setIsSpinning] = useState(false)
  const [drawn, setDrawn] = useState(0)
  const [repeat] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const spinTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const drawnIncrementedRef = useRef(false)

  // Calcular probabilidades acumuladas para el sorteo
  const getWeightedRandom = (): number => {
    const total = segments.reduce((sum, seg) => sum + seg.probability, 0)
    const random = Math.random() * total
    let cumulative = 0

    for (let i = 0; i < segments.length; i++) {
      cumulative += segments[i].probability
      if (random <= cumulative) {
        return i
      }
    }
    return segments.length - 1
  }

  // Función no usada actualmente - se mantiene por si se necesita en el futuro
  // const getWinnerFromRotation = (finalRotation: number): number => {
  //   const segmentAngle = 360 / segments.length
  //   const normalizedRotation = ((finalRotation % 360) + 360) % 360
  //   const segmentIndex = Math.floor(normalizedRotation / segmentAngle)
  //   return (segmentIndex + segments.length) % segments.length
  // }

  const spin = () => {
    if (isSpinning) {
      console.log('🚫 SPIN BLOQUEADO: Ya está girando')
      return
    }

    console.log('🎯 === SPIN INICIADO ===')
    console.log('Drawn actual:', drawn)
    console.log('Drawn incrementado ref:', drawnIncrementedRef.current)
    
    // Reset el flag de incremento para este nuevo giro
    drawnIncrementedRef.current = false
    
    // Limpiar timeout anterior si existe
    if (spinTimeoutRef.current) {
      console.log('🧹 Limpiando timeout anterior')
      clearTimeout(spinTimeoutRef.current)
      spinTimeoutRef.current = null
    }

    setIsSpinning(true)
    const selectedIndex = getWeightedRandom()
    console.log('✅ Selected Index (aleatorio):', selectedIndex)
    console.log('✅ Selected Segment:', segments[selectedIndex].label)

    // Calcular rotación: cada segmento ocupa 360/7 = ~51.43 grados
    const segmentAngle = 360 / segments.length
    // El puntero está en la parte superior (-90 grados desde el inicio)
    // El primer segmento empieza en -90 grados, así que el centro del segmento seleccionado está en:
    // -90 + (selectedIndex * segmentAngle) + (segmentAngle / 2)
    // Para que el segmento quede bajo el puntero, necesitamos rotar la rueda para que
    // el centro del segmento quede en -90 grados (arriba)
    const segmentCenterAngle = -90 + (selectedIndex * segmentAngle) + (segmentAngle / 2)
    const targetRotation = -segmentCenterAngle
    
    console.log('📐 Cálculos de rotación:')
    console.log('  Segment Angle:', segmentAngle)
    console.log('  Segment Center Angle:', segmentCenterAngle)
    console.log('  Target Rotation:', targetRotation)
    
    setRotation((prevRotation) => {
      console.log('🔄 === SET ROTATION EJECUTADO ===')
      console.log('  Previous Rotation:', prevRotation)
      console.log('  Drawn incrementado ref en setRotation:', drawnIncrementedRef.current)
      
      // Rotar desde la posición actual, agregar 5 vueltas completas, luego ajustar
      const finalRotation = prevRotation + 360 * 5 + targetRotation
      console.log('  Final Rotation calculada:', finalRotation)
      
      // Calcular el ganador real basándose en la rotación final
      // Esto asegura que el ganador sea el segmento que realmente queda bajo el puntero
      spinTimeoutRef.current = setTimeout(() => {
        console.log('⏰ === TIMEOUT EJECUTADO ===')
        console.log('  Drawn incrementado ref en timeout:', drawnIncrementedRef.current)
        console.log('  Drawn actual antes de incrementar:', drawn)
        
        setIsSpinning(false)
        
        // Solo incrementar drawn una vez, incluso si el timeout se ejecuta múltiples veces
        if (!drawnIncrementedRef.current) {
          drawnIncrementedRef.current = true
          console.log('✅ INCREMENTANDO DRAWN (primera vez)')
          setDrawn((prev) => {
            const newValue = prev + 1
            console.log(`  Drawn: ${prev} -> ${newValue}`)
            return newValue
          })
        } else {
          console.log('❌ DRAWN YA FUE INCREMENTADO - IGNORANDO')
        }
        
        // Usar directamente el selectedIndex ya que ese es el que se calculó para quedar bajo el puntero
        const winnerIndex = selectedIndex
        
        // DEBUG: Logs para ver qué se está calculando
        console.log('🏆 === DEBUG GANADOR ===')
        console.log('  Selected Index (aleatorio):', selectedIndex)
        console.log('  Selected Segment:', segments[selectedIndex].label)
        console.log('  Final Rotation:', finalRotation)
        console.log('  Normalized Rotation:', ((finalRotation % 360) + 360) % 360)
        console.log('  Segment Center Angle:', segmentCenterAngle)
        console.log('  Target Rotation:', targetRotation)
        console.log('  Winner Index (usando selectedIndex):', winnerIndex)
        console.log('  Winner Segment:', segments[winnerIndex].label)
        console.log('  Segment Angle:', segmentAngle)
        console.log('========================')
        
        setWinner(segments[winnerIndex].label)
        setShowResult(true)
        spinTimeoutRef.current = null
      }, 3000)
      
      console.log('  Timeout creado, ID:', spinTimeoutRef.current)
      
      return finalRotation
    })
    
    console.log('🎯 === SPIN FINALIZADO (función) ===')
  }


  const handleReplay = () => {
    setShowResult(false)
    setWinner(null)
  }

  const handleHome = () => {
    setShowResult(false)
    setWinner(null)
    // Aquí puedes agregar lógica para volver a la pantalla principal
  }

  if (showResult && winner) {
    return (
      <div className="lucky-wheel-container">
        {/* Línea horizontal superior */}
        <div className="top-line">
          <div className="top-line-red"></div>
          <div className="top-line-teal"></div>
        </div>

        {/* Título */}
        <h1 className="title">
          <span className="title-lucky">LUCKY</span>
          <span className="title-wheel"> WHEEL</span>
        </h1>

        {/* Estadísticas */}
        <div className="stats">
          <span className="stat-item">Drawn: {drawn}</span>
          <span className="stat-item">Repeat: {repeat ? 'Yes' : 'No'}</span>
        </div>

        {/* Pantalla de resultado */}
        <div className="result-screen">
          <div className="result-text">RESULT IS...</div>
          <div className="result-winner">{winner}</div>
          <div className="result-buttons">
            <button className="result-button replay-button" onClick={handleReplay}>
              replay
            </button>
            <button className="result-button home-result-button" onClick={handleHome}>
              home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="lucky-wheel-container">
      {/* Línea horizontal superior */}
      <div className="top-line">
        <div className="top-line-red"></div>
        <div className="top-line-teal"></div>
      </div>

      {/* Título */}
      <h1 className="title">
        <span className="title-lucky">LUCKY</span>
        <span className="title-wheel"> WHEEL</span>
      </h1>

      {/* Estadísticas */}
      <div className="stats">
        <span className="stat-item">Drawn: {drawn}</span>
        <span className="stat-item">Repeat: {repeat ? 'Yes' : 'No'}</span>
      </div>

      {/* Rueda */}
      <div className="wheel-wrapper">
        <div className="pointer"></div>
        <div
          ref={wheelRef}
          className={`wheel ${isSpinning ? 'spinning' : ''}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {segments.map((segment, index) => {
            // Cada segmento ocupa 360/7 grados
            // El primer segmento debe empezar desde -90 grados (arriba) para que quede bajo el puntero
            const segmentAngle = 360 / segments.length
            const angle = -90 + (segmentAngle * index)
            // Calcular el ángulo del centro del segmento (posición en la ruleta 0-360)
            const centerAngle = angle + (segmentAngle / 2)
            // Normalizar el ángulo a 0-360 grados
            const normalizedCenterAngle = ((centerAngle % 360) + 360) % 360
            // Calcular el porcentaje de posición (0-1, donde 0 = arriba, 0.5 = abajo, 1 = arriba de nuevo)
            const positionPercent = normalizedCenterAngle / 360
            // Aplicar ese porcentaje a 360 grados para obtener el ángulo de rotación
            // Ejemplo: si está a 180° (mitad de abajo) = 50% de 360 = 180 grados
            const rotationFromPosition = positionPercent * 360
            // El texto debe apuntar hacia el centro de la rueda
            // El ángulo base es compensar la rotación del segmento (-angle)
            // Luego aplicamos la rotación basada en la posición del segmento en la ruleta
            // Y ajustamos para que apunte hacia el centro (que está a 90° desde arriba del segmento)
            const textRotation = -angle + rotationFromPosition + 0
            return (
              <div
                key={segment.id}
                className="segment"
                style={{
                  transform: `rotate(${angle}deg)`,
                  backgroundColor: segment.color,
                }}
              >
                <span 
                  className="segment-label"
                  style={{
                    transform: `rotate(${textRotation}deg)`
                  }}
                >
                  {segment.label}
                </span>
              </div>
            )
          })}
        </div>
        <button
          className="spin-button"
          onClick={spin}
          disabled={isSpinning}
        >
          SPIN
        </button>
      </div>

      {/* Botones de navegación */}
      <div className="nav-buttons">
        <button className="nav-button back-button">back</button>
        <button className="nav-button home-button">home</button>
      </div>
    </div>
  )
}

export default LuckyWheel

