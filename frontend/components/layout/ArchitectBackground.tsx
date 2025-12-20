"use client"

import React, { useRef, useEffect, useCallback } from "react"
import { motion } from "framer-motion"

const ArchitectBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameId = useRef<number | null>(null)

  const draw = useCallback((ctx: CanvasRenderingContext2D, frameCount: number) => {
    const { width, height } = ctx.canvas

    // Clear canvas
    ctx.clearRect(0, 0, width, height)
    
    // Deep black background
    ctx.fillStyle = "hsl(0 0% 3%)"
    ctx.fillRect(0, 0, width, height)

    // AutoCAD-style grid with measurements
    const gridSize = 50
    const majorGridSize = 200
    
    // Draw major grid (thicker, more visible)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)"
    ctx.lineWidth = 0.8
    
    for (let x = 0; x <= width; x += majorGridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = 0; y <= height; y += majorGridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Draw minor grid (subtle)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)"
    ctx.lineWidth = 0.5
    
    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Draw coordinate numbers (AutoCAD-style)
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)"
    ctx.font = "10px 'Courier New', monospace"
    ctx.textAlign = "left"
    ctx.textBaseline = "top"
    
    // X-axis numbers
    for (let x = majorGridSize; x < width; x += majorGridSize) {
      ctx.fillText(x.toString(), x + 4, 4)
    }
    
    // Y-axis numbers
    ctx.textAlign = "right"
    ctx.textBaseline = "middle"
    for (let y = majorGridSize; y < height; y += majorGridSize) {
      ctx.fillText(y.toString(), majorGridSize - 4, y)
    }

    // Draw origin marker (0,0)
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)"
    ctx.font = "11px 'Courier New', monospace"
    ctx.textAlign = "left"
    ctx.textBaseline = "top"
    ctx.fillText("0,0", 4, 4)

    // Draw dimension lines (horizontal and vertical)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)"
    ctx.lineWidth = 0.6
    
    // Horizontal dimension lines with arrows
    const dimLineY = 30
    for (let x = majorGridSize; x < width - 50; x += majorGridSize * 2) {
      ctx.beginPath()
      ctx.moveTo(x, dimLineY)
      ctx.lineTo(x + majorGridSize, dimLineY)
      ctx.stroke()
      
      // Arrow heads
      ctx.beginPath()
      ctx.moveTo(x, dimLineY)
      ctx.lineTo(x + 5, dimLineY - 3)
      ctx.lineTo(x + 5, dimLineY + 3)
      ctx.closePath()
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)"
      ctx.fill()
      
      ctx.beginPath()
      ctx.moveTo(x + majorGridSize, dimLineY)
      ctx.lineTo(x + majorGridSize - 5, dimLineY - 3)
      ctx.lineTo(x + majorGridSize - 5, dimLineY + 3)
      ctx.closePath()
      ctx.fill()
      
      // Dimension text
      ctx.fillStyle = "rgba(255, 255, 255, 0.12)"
      ctx.font = "9px 'Courier New', monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "bottom"
      ctx.fillText(`${majorGridSize}`, x + majorGridSize / 2, dimLineY - 5)
    }

    // Vertical dimension lines with arrows
    const dimLineX = 30
    for (let y = majorGridSize; y < height - 50; y += majorGridSize * 2) {
      ctx.beginPath()
      ctx.moveTo(dimLineX, y)
      ctx.lineTo(dimLineX, y + majorGridSize)
      ctx.stroke()
      
      // Arrow heads
      ctx.beginPath()
      ctx.moveTo(dimLineX, y)
      ctx.lineTo(dimLineX - 3, y + 5)
      ctx.lineTo(dimLineX + 3, y + 5)
      ctx.closePath()
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)"
      ctx.fill()
      
      ctx.beginPath()
      ctx.moveTo(dimLineX, y + majorGridSize)
      ctx.lineTo(dimLineX - 3, y + majorGridSize - 5)
      ctx.lineTo(dimLineX + 3, y + majorGridSize - 5)
      ctx.closePath()
      ctx.fill()
      
      // Dimension text
      ctx.fillStyle = "rgba(255, 255, 255, 0.12)"
      ctx.font = "9px 'Courier New', monospace"
      ctx.textAlign = "right"
      ctx.textBaseline = "middle"
      ctx.fillText(`${majorGridSize}`, dimLineX - 5, y + majorGridSize / 2)
    }

    // Draw construction lines (diagonal, subtle)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.02)"
    ctx.lineWidth = 0.4
    ctx.setLineDash([5, 10])
    
    const diagonalOffset = (frameCount * 0.3) % (width + height)
    for (let i = -width; i < width + height; i += 150) {
      ctx.beginPath()
      ctx.moveTo(i + diagonalOffset, 0)
      ctx.lineTo(i + diagonalOffset - height, height)
      ctx.stroke()
    }
    
    ctx.setLineDash([])

    // Draw crosshair at center (AutoCAD-style)
    const centerX = width / 2
    const centerY = height / 2
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
    ctx.lineWidth = 0.8
    
    ctx.beginPath()
    ctx.moveTo(centerX - 20, centerY)
    ctx.lineTo(centerX + 20, centerY)
    ctx.moveTo(centerX, centerY - 20)
    ctx.lineTo(centerX, centerY + 20)
    ctx.stroke()
    
    // Center circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
    ctx.stroke()
    
    // Center coordinates
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)"
    ctx.font = "10px 'Courier New', monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    ctx.fillText(`${Math.round(centerX)},${Math.round(centerY)}`, centerX, centerY + 20)

    // Draw scale indicator (bottom right)
    const scaleX = width - 120
    const scaleY = height - 40
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
    ctx.lineWidth = 1
    
    // Scale line
    ctx.beginPath()
    ctx.moveTo(scaleX, scaleY)
    ctx.lineTo(scaleX + 50, scaleY)
    ctx.stroke()
    
    // Scale markers
    ctx.beginPath()
    ctx.moveTo(scaleX, scaleY - 3)
    ctx.lineTo(scaleX, scaleY + 3)
    ctx.moveTo(scaleX + 50, scaleY - 3)
    ctx.lineTo(scaleX + 50, scaleY + 3)
    ctx.stroke()
    
    // Scale text
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)"
    ctx.font = "9px 'Courier New', monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    ctx.fillText("50px", scaleX + 25, scaleY + 5)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    let frameCount = 0
    const animate = () => {
      frameCount++
      draw(ctx, frameCount)
      animationFrameId.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [draw])

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}

export default ArchitectBackground
