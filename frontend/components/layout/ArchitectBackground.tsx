"use client"

import { useEffect, useRef } from "react"

export function ArchitectBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Grid settings
    const gridSize = 50
    const lineWidth = 0.5
    const gridColor = "rgba(255, 255, 255, 0.03)"
    const majorGridColor = "rgba(255, 255, 255, 0.05)"
    const majorGridSize = 200

    // Animated elements
    let animationFrame: number
    let time = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw major grid (every 4 units)
      ctx.strokeStyle = majorGridColor
      ctx.lineWidth = lineWidth * 1.5
      for (let x = 0; x < canvas.width; x += majorGridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += majorGridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Draw minor grid
      ctx.strokeStyle = gridColor
      ctx.lineWidth = lineWidth
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Draw diagonal construction lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)"
      ctx.lineWidth = 0.5
      const diagonalSpacing = 100
      const offset = (time * 0.1) % diagonalSpacing

      // Diagonal lines from top-left
      for (let i = -canvas.height; i < canvas.width; i += diagonalSpacing) {
        ctx.beginPath()
        ctx.moveTo(i + offset, 0)
        ctx.lineTo(i + offset + canvas.height, canvas.height)
        ctx.stroke()
      }

      // Diagonal lines from top-right
      for (let i = 0; i < canvas.width + canvas.height; i += diagonalSpacing) {
        ctx.beginPath()
        ctx.moveTo(i - offset, 0)
        ctx.lineTo(i - offset - canvas.height, canvas.height)
        ctx.stroke()
      }

      // Draw floating geometric shapes
      const shapes = 8
      for (let i = 0; i < shapes; i++) {
        const x = (canvas.width / shapes) * i + (canvas.width / shapes) / 2
        const y = canvas.height / 2 + Math.sin(time * 0.001 + i) * 100
        const size = 20 + Math.sin(time * 0.002 + i) * 10
        const rotation = time * 0.0005 + i

        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(rotation)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)"
        ctx.lineWidth = 1
        ctx.beginPath()
        
        // Draw hexagon
        for (let j = 0; j < 6; j++) {
          const angle = (Math.PI / 3) * j
          const px = Math.cos(angle) * size
          const py = Math.sin(angle) * size
          if (j === 0) {
            ctx.moveTo(px, py)
          } else {
            ctx.lineTo(px, py)
          }
        }
        ctx.closePath()
        ctx.stroke()
        ctx.restore()
      }

      // Draw measurement lines (like architectural drawings)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)"
      ctx.lineWidth = 0.5
      const measurementLines = 5
      for (let i = 0; i < measurementLines; i++) {
        const x = (canvas.width / (measurementLines + 1)) * (i + 1)
        ctx.beginPath()
        ctx.moveTo(x, canvas.height * 0.1)
        ctx.lineTo(x, canvas.height * 0.9)
        ctx.stroke()

        // Draw tick marks
        ctx.beginPath()
        ctx.moveTo(x - 5, canvas.height * 0.1)
        ctx.lineTo(x + 5, canvas.height * 0.1)
        ctx.moveTo(x - 5, canvas.height * 0.9)
        ctx.lineTo(x + 5, canvas.height * 0.9)
        ctx.stroke()
      }

      time += 16 // ~60fps
      animationFrame = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "normal" }}
    />
  )
}

