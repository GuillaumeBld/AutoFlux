"use client"

import React, { useRef, useEffect, useCallback } from "react"
import { motion } from "framer-motion"

interface AIAgent {
  x: number
  y: number
  vx: number
  vy: number
  targetX: number
  targetY: number
  id: number
  color: string
  drawingPath: Array<{ x: number; y: number }>
  isDrawing: boolean
  task: "wall" | "room" | "dimension" | "annotation"
  progress: number
  currentBuildingPart: number
}

interface BuildingPart {
  type: "wall" | "room" | "dimension" | "annotation"
  points: Array<{ x: number; y: number }>
  agentId: number
  opacity: number
  timestamp: number
  completed: boolean
}

// Building blueprint structure
const BUILDING_STRUCTURE = {
  // Outer walls
  outerWalls: [
    { x: 200, y: 200, width: 600, height: 400 }, // Main building
  ],
  // Inner walls (rooms)
  innerWalls: [
    { x: 200, y: 350, width: 600, height: 0 }, // Horizontal wall
    { x: 500, y: 200, width: 0, height: 400 }, // Vertical wall
    { x: 200, y: 500, width: 300, height: 0 }, // Room divider
  ],
  // Rooms
  rooms: [
    { x: 200, y: 200, width: 300, height: 150, label: "Room 1" },
    { x: 500, y: 200, width: 300, height: 150, label: "Room 2" },
    { x: 200, y: 350, width: 300, height: 250, label: "Room 3" },
    { x: 500, y: 350, width: 300, height: 250, label: "Room 4" },
  ],
  // Dimensions
  dimensions: [
    { start: { x: 200, y: 180 }, end: { x: 800, y: 180 }, value: "6000mm" }, // Top
    { start: { x: 180, y: 200 }, end: { x: 180, y: 600 }, value: "4000mm" }, // Left
  ],
}

const ArchitectBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameId = useRef<number | null>(null)
  const agentsRef = useRef<AIAgent[]>([])
  const buildingPartsRef = useRef<BuildingPart[]>([])
  const completedPartsRef = useRef<Set<string>>(new Set())
  const marioRef = useRef<{
    x: number
    y: number
    vx: number
    visible: boolean
    frame: number
    jumpFrame: number
  }>({
    x: 0,
    y: 0,
    vx: 2,
    visible: false,
    frame: 0,
    jumpFrame: 0,
  })
  const keySequenceRef = useRef<string[]>([])
  const tapSequenceRef = useRef<number[]>([])
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null)

  const draw = useCallback((ctx: CanvasRenderingContext2D, frameCount: number) => {
    const { width, height } = ctx.canvas

    // Clear canvas
    ctx.clearRect(0, 0, width, height)
    
    // Deep black background
    ctx.fillStyle = "hsl(0 0% 3%)"
    ctx.fillRect(0, 0, width, height)

    // AutoCAD-style grid
    const gridSize = 50
    const majorGridSize = 200
    
    const gridOffsetX = (frameCount * 0.1) % gridSize
    const gridOffsetY = (frameCount * 0.1) % gridSize

    // Draw major grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)"
    ctx.lineWidth = 0.8
    
    for (let x = -gridOffsetX; x <= width; x += majorGridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = -gridOffsetY; y <= height; y += majorGridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Draw minor grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)"
    ctx.lineWidth = 0.5
    
    for (let x = -gridOffsetX; x <= width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = -gridOffsetY; y <= height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Initialize AI agents if empty
    if (agentsRef.current.length === 0) {
      const numAgents = 6
      // Grey shades for agents
      const greyShades = [
        "rgba(200, 200, 200, 0.7)", // Light grey
        "rgba(180, 180, 180, 0.7)", // Medium-light grey
        "rgba(160, 160, 160, 0.7)", // Medium grey
        "rgba(140, 140, 140, 0.7)", // Medium-dark grey
        "rgba(120, 120, 120, 0.7)", // Dark grey
        "rgba(100, 100, 100, 0.7)", // Darker grey
      ]
      
      // Create building parts queue
      const allParts: Array<{ type: "wall" | "room" | "dimension" | "annotation", data: any, id: string }> = []
      
      // Outer walls
      BUILDING_STRUCTURE.outerWalls.forEach((wall, i) => {
        allParts.push({
          type: "wall",
          data: wall,
          id: `outer-wall-${i}`
        })
      })
      
      // Inner walls
      BUILDING_STRUCTURE.innerWalls.forEach((wall, i) => {
        allParts.push({
          type: "wall",
          data: wall,
          id: `inner-wall-${i}`
        })
      })
      
      // Rooms
      BUILDING_STRUCTURE.rooms.forEach((room, i) => {
        allParts.push({
          type: "room",
          data: room,
          id: `room-${i}`
        })
      })
      
      // Dimensions
      BUILDING_STRUCTURE.dimensions.forEach((dim, i) => {
        allParts.push({
          type: "dimension",
          data: dim,
          id: `dimension-${i}`
        })
      })
      
      for (let i = 0; i < numAgents; i++) {
        const tasks: ("wall" | "room" | "dimension" | "annotation")[] = ["wall", "room", "dimension", "annotation"]
        agentsRef.current.push({
          id: i,
          x: width / 2 + (Math.random() - 0.5) * 100,
          y: height / 2 + (Math.random() - 0.5) * 100,
          vx: 0,
          vy: 0,
          targetX: width / 2,
          targetY: height / 2,
          color: greyShades[i],
          drawingPath: [],
          isDrawing: false,
          task: tasks[i % 4],
          progress: 0,
          currentBuildingPart: i % allParts.length,
        })
      }
    }

    // Update AI agents to draw building
    agentsRef.current.forEach((agent) => {
      // Get current building part to work on
      const allParts: Array<{ type: string, data: any, id: string }> = []
      BUILDING_STRUCTURE.outerWalls.forEach((w, i) => allParts.push({ type: "wall", data: w, id: `outer-wall-${i}` }))
      BUILDING_STRUCTURE.innerWalls.forEach((w, i) => allParts.push({ type: "wall", data: w, id: `inner-wall-${i}` }))
      BUILDING_STRUCTURE.rooms.forEach((r, i) => allParts.push({ type: "room", data: r, id: `room-${i}` }))
      BUILDING_STRUCTURE.dimensions.forEach((d, i) => allParts.push({ type: "dimension", data: d, id: `dimension-${i}` }))
      
      const part = allParts[agent.currentBuildingPart % allParts.length]
      const partId = part.id
      
      // If part is completed, move to next
      if (completedPartsRef.current.has(partId)) {
        agent.currentBuildingPart = (agent.currentBuildingPart + 1) % allParts.length
        agent.isDrawing = false
        agent.progress = 0
        agent.drawingPath = []
      }
      
      const currentPart = allParts[agent.currentBuildingPart % allParts.length]
      
      if (!agent.isDrawing) {
        // Move to start position of building part
        let targetX = width / 2
        let targetY = height / 2
        
        if (currentPart.type === "wall") {
          targetX = currentPart.data.x + currentPart.data.width / 2
          targetY = currentPart.data.y + currentPart.data.height / 2
        } else if (currentPart.type === "room") {
          targetX = currentPart.data.x + currentPart.data.width / 2
          targetY = currentPart.data.y + currentPart.data.height / 2
        } else if (currentPart.type === "dimension") {
          targetX = (currentPart.data.start.x + currentPart.data.end.x) / 2
          targetY = (currentPart.data.start.y + currentPart.data.end.y) / 2
        }
        
        agent.targetX = targetX
        agent.targetY = targetY
        
        // Check if close enough to start drawing
        const dx = agent.targetX - agent.x
        const dy = agent.targetY - agent.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 30) {
          agent.isDrawing = true
          agent.drawingPath = []
          agent.progress = 0
        }
      }
      
      // Move towards target
      const dx = agent.targetX - agent.x
      const dy = agent.targetY - agent.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      if (distance > 2) {
        agent.vx += dx * 0.015
        agent.vy += dy * 0.015
      }
      
      agent.x += agent.vx
      agent.y += agent.vy
      agent.vx *= 0.95
      agent.vy *= 0.95
      
      // Drawing behavior
      if (agent.isDrawing) {
        agent.progress += 0.015
        
        const partData = currentPart.data
        
        if (currentPart.type === "wall") {
          // Draw wall rectangle
          const wallPoints = [
            { x: partData.x, y: partData.y },
            { x: partData.x + partData.width, y: partData.y },
            { x: partData.x + partData.width, y: partData.y + partData.height },
            { x: partData.x, y: partData.y + partData.height },
          ]
          
          const progressPoints = Math.floor(agent.progress * 4)
          agent.drawingPath = wallPoints.slice(0, Math.min(progressPoints + 1, 4))
          
          if (agent.progress >= 1) {
            buildingPartsRef.current.push({
              type: "wall",
              points: wallPoints,
              agentId: agent.id,
              opacity: 0.4,
              timestamp: frameCount,
              completed: true,
            })
            completedPartsRef.current.add(currentPart.id)
            agent.isDrawing = false
            agent.progress = 0
            agent.currentBuildingPart = (agent.currentBuildingPart + 1) % allParts.length
          }
        } else if (currentPart.type === "room") {
          // Draw room outline
          const roomPoints = [
            { x: partData.x, y: partData.y },
            { x: partData.x + partData.width, y: partData.y },
            { x: partData.x + partData.width, y: partData.y + partData.height },
            { x: partData.x, y: partData.y + partData.height },
          ]
          
          const progressPoints = Math.floor(agent.progress * 4)
          agent.drawingPath = roomPoints.slice(0, Math.min(progressPoints + 1, 4))
          
          if (agent.progress >= 1) {
            buildingPartsRef.current.push({
              type: "room",
              points: roomPoints,
              agentId: agent.id,
              opacity: 0.25,
              timestamp: frameCount,
              completed: true,
            })
            completedPartsRef.current.add(currentPart.id)
            agent.isDrawing = false
            agent.progress = 0
            agent.currentBuildingPart = (agent.currentBuildingPart + 1) % allParts.length
          }
        } else if (currentPart.type === "dimension") {
          // Draw dimension line
          if (agent.progress >= 1) {
            buildingPartsRef.current.push({
              type: "dimension",
              points: [partData.start, partData.end],
              agentId: agent.id,
              opacity: 0.3,
              timestamp: frameCount,
              completed: true,
            })
            completedPartsRef.current.add(currentPart.id)
            agent.isDrawing = false
            agent.progress = 0
            agent.currentBuildingPart = (agent.currentBuildingPart + 1) % allParts.length
          }
        }
      }
    })

    // Draw completed building parts
    buildingPartsRef.current.forEach((part) => {
      const age = frameCount - part.timestamp
      const opacity = Math.min(part.opacity, part.opacity * (1 - age / 1200)) // Fade over 20 seconds
      const agent = agentsRef.current.find(a => a.id === part.agentId)
      const color = agent?.color.replace("0.7", opacity.toString()) || `rgba(255, 255, 255, ${opacity})`
      
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      
      if (part.type === "wall" && part.points.length >= 4) {
        // Draw wall rectangle
        ctx.beginPath()
        ctx.moveTo(part.points[0].x, part.points[0].y)
        ctx.lineTo(part.points[1].x, part.points[1].y)
        ctx.lineTo(part.points[2].x, part.points[2].y)
        ctx.lineTo(part.points[3].x, part.points[3].y)
        ctx.closePath()
        ctx.stroke()
      } else if (part.type === "room" && part.points.length >= 4) {
        // Draw room outline (dashed)
        ctx.setLineDash([8, 4])
        ctx.beginPath()
        ctx.moveTo(part.points[0].x, part.points[0].y)
        ctx.lineTo(part.points[1].x, part.points[1].y)
        ctx.lineTo(part.points[2].x, part.points[2].y)
        ctx.lineTo(part.points[3].x, part.points[3].y)
        ctx.closePath()
        ctx.stroke()
        ctx.setLineDash([])
      } else if (part.type === "dimension" && part.points.length >= 2) {
        // Draw dimension line with arrows
        ctx.beginPath()
        ctx.moveTo(part.points[0].x, part.points[0].y)
        ctx.lineTo(part.points[1].x, part.points[1].y)
        ctx.stroke()
        
        const dx = part.points[1].x - part.points[0].x
        const dy = part.points[1].y - part.points[0].y
        const angle = Math.atan2(dy, dx)
        
        // Arrow at start
        ctx.beginPath()
        ctx.moveTo(part.points[0].x, part.points[0].y)
        ctx.lineTo(
          part.points[0].x + Math.cos(angle - Math.PI / 6) * 10,
          part.points[0].y + Math.sin(angle - Math.PI / 6) * 10
        )
        ctx.moveTo(part.points[0].x, part.points[0].y)
        ctx.lineTo(
          part.points[0].x + Math.cos(angle + Math.PI / 6) * 10,
          part.points[0].y + Math.sin(angle + Math.PI / 6) * 10
        )
        ctx.stroke()
        
        // Arrow at end
        ctx.beginPath()
        ctx.moveTo(part.points[1].x, part.points[1].y)
        ctx.lineTo(
          part.points[1].x - Math.cos(angle - Math.PI / 6) * 10,
          part.points[1].y - Math.sin(angle - Math.PI / 6) * 10
        )
        ctx.moveTo(part.points[1].x, part.points[1].y)
        ctx.lineTo(
          part.points[1].x - Math.cos(angle + Math.PI / 6) * 10,
          part.points[1].y - Math.sin(angle + Math.PI / 6) * 10
        )
        ctx.stroke()
        
        // Find dimension value from BUILDING_STRUCTURE
        const dim = BUILDING_STRUCTURE.dimensions.find(d => 
          d.start.x === part.points[0].x && d.start.y === part.points[0].y
        )
        if (dim) {
          const midX = (part.points[0].x + part.points[1].x) / 2
          const midY = (part.points[0].y + part.points[1].y) / 2
          
          ctx.fillStyle = color
          ctx.font = "10px 'Courier New', monospace"
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          
          // Background for text
          const textWidth = ctx.measureText(dim.value).width
          ctx.fillStyle = `rgba(0, 0, 0, ${opacity * 2})`
          ctx.fillRect(midX - textWidth / 2 - 4, midY - 8, textWidth + 8, 16)
          
          ctx.fillStyle = color
          ctx.fillText(dim.value, midX, midY)
        }
      }
    })

    // Draw AI agents
    agentsRef.current.forEach((agent) => {
      // Draw agent (glowing grey dot)
      const glowSize = 8 + Math.sin(frameCount * 0.1 + agent.id) * 2
      
      // Outer glow
      const gradient = ctx.createRadialGradient(agent.x, agent.y, 0, agent.x, agent.y, glowSize)
      gradient.addColorStop(0, agent.color)
      gradient.addColorStop(0.5, agent.color.replace("0.7", "0.3"))
      gradient.addColorStop(1, agent.color.replace("0.7", "0"))
      
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(agent.x, agent.y, glowSize, 0, Math.PI * 2)
      ctx.fill()
      
      // Core
      ctx.fillStyle = agent.color.replace("0.7", "0.9")
      ctx.beginPath()
      ctx.arc(agent.x, agent.y, 3, 0, Math.PI * 2)
      ctx.fill()
      
      // Draw current drawing path
      if (agent.isDrawing && agent.drawingPath.length > 1) {
        ctx.strokeStyle = agent.color.replace("0.7", "0.6")
        ctx.lineWidth = 1.5
        ctx.setLineDash([4, 4])
        ctx.beginPath()
        ctx.moveTo(agent.drawingPath[0].x, agent.drawingPath[0].y)
        for (let i = 1; i < agent.drawingPath.length; i++) {
          ctx.lineTo(agent.drawingPath[i].x, agent.drawingPath[i].y)
        }
        if (agent.drawingPath.length < 4) {
          ctx.lineTo(agent.x, agent.y)
        }
        ctx.stroke()
        ctx.setLineDash([])
      }
      
      // Draw progress indicator
      if (agent.isDrawing) {
        const indicatorSize = 12
        ctx.strokeStyle = agent.color.replace("0.7", "0.5")
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(agent.x, agent.y - 20, indicatorSize, 0, Math.PI * 2)
        ctx.stroke()
        
        // Progress arc
        ctx.beginPath()
        ctx.arc(
          agent.x,
          agent.y - 20,
          indicatorSize,
          -Math.PI / 2,
          -Math.PI / 2 + agent.progress * Math.PI * 2
        )
        ctx.stroke()
      }
    })

    // Draw coordinate numbers
    const numberOpacity = 0.1 + Math.sin(frameCount * 0.02) * 0.1
    ctx.fillStyle = `rgba(255, 255, 255, ${numberOpacity})`
    ctx.font = "10px 'Courier New', monospace"
    ctx.textAlign = "left"
    ctx.textBaseline = "top"
    
    for (let x = majorGridSize; x < width; x += majorGridSize) {
      const offsetX = Math.sin(frameCount * 0.01 + x * 0.001) * 2
      ctx.fillText(x.toString(), x + 4 + offsetX, 4)
    }
    
    ctx.textAlign = "right"
    ctx.textBaseline = "middle"
    for (let y = majorGridSize; y < height; y += majorGridSize) {
      const offsetY = Math.cos(frameCount * 0.01 + y * 0.001) * 2
      ctx.fillText(y.toString(), majorGridSize - 4, y + offsetY)
    }

    // Draw origin marker
    const originPulse = 0.15 + Math.sin(frameCount * 0.05) * 0.1
    ctx.fillStyle = `rgba(255, 255, 255, ${originPulse})`
    ctx.font = "11px 'Courier New', monospace"
    ctx.textAlign = "left"
    ctx.textBaseline = "top"
    ctx.fillText("0,0", 4, 4)

    // Draw center crosshair
    const centerX = width / 2
    const centerY = height / 2
    const crosshairPulse = 0.08 + Math.sin(frameCount * 0.03) * 0.05
    ctx.strokeStyle = `rgba(255, 255, 255, ${crosshairPulse})`
    ctx.lineWidth = 0.8
    
    const crosshairSize = 20 + Math.sin(frameCount * 0.02) * 5
    ctx.beginPath()
    ctx.moveTo(centerX - crosshairSize, centerY)
    ctx.lineTo(centerX + crosshairSize, centerY)
    ctx.moveTo(centerX, centerY - crosshairSize)
    ctx.lineTo(centerX, centerY + crosshairSize)
    ctx.stroke()

    // Draw Mario Easter egg
    if (marioRef.current.visible) {
      const mario = marioRef.current
      mario.frame++
      
      mario.x += mario.vx
      
      if (mario.x < 50 || mario.x > width - 50) {
        mario.vx *= -1
        mario.x = Math.max(50, Math.min(width - 50, mario.x))
      }
      
      mario.jumpFrame++
      const jumpHeight = Math.abs(Math.sin(mario.jumpFrame * 0.1)) * 15
      const marioY = height - 100 - jumpHeight
      
      const size = 20
      ctx.save()
      ctx.translate(mario.x, marioY)
      
      ctx.fillStyle = "#E52521"
      ctx.fillRect(-size / 2, -size / 2, size, size * 0.7)
      
      ctx.fillStyle = "#FFDBAC"
      ctx.fillRect(-size / 2, -size, size, size * 0.6)
      
      ctx.fillStyle = "#E52521"
      ctx.fillRect(-size / 2, -size * 1.2, size, size * 0.3)
      ctx.fillStyle = "#FFFFFF"
      ctx.font = "8px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("M", 0, -size * 1.05)
      
      ctx.fillStyle = "#000000"
      ctx.fillRect(-size / 4, -size * 0.9, 3, 3)
      ctx.fillRect(size / 4 - 3, -size * 0.9, 3, 3)
      
      ctx.fillStyle = "#8B4513"
      ctx.fillRect(-size / 3, -size * 0.7, size * 0.6, 4)
      
      ctx.fillStyle = "#FFDBAC"
      const armOffset = Math.sin(mario.frame * 0.2) * 5
      ctx.fillRect(-size / 2 - 4, -size / 4 + armOffset, 4, size * 0.4)
      ctx.fillRect(size / 2, -size / 4 - armOffset, 4, size * 0.4)
      
      ctx.fillStyle = "#0000FF"
      ctx.fillRect(-size / 2, size * 0.2, size * 0.4, size * 0.3)
      ctx.fillRect(size / 2 - size * 0.4, size * 0.2, size * 0.4, size * 0.3)
      
      ctx.restore()
      
      const textPulse = 0.8 + Math.sin(mario.frame * 0.1) * 0.2
      ctx.fillStyle = `rgba(255, 255, 0, ${textPulse})`
      ctx.font = "bold 16px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "bottom"
      ctx.strokeStyle = "rgba(0, 0, 0, 0.8)"
      ctx.lineWidth = 3
      ctx.strokeText("FREE MARIO", mario.x, marioY - size * 1.5)
      ctx.fillText("FREE MARIO", mario.x, marioY - size * 1.5)
      
      for (let i = 0; i < 5; i++) {
        const coinX = mario.x + (i - 2) * 30 + Math.sin(mario.frame * 0.1 + i) * 10
        const coinY = marioY - 50 + Math.cos(mario.frame * 0.1 + i) * 10
        const coinRotation = mario.frame * 0.1 + i
        
        ctx.save()
        ctx.translate(coinX, coinY)
        ctx.rotate(coinRotation)
        
        ctx.fillStyle = "#FFD700"
        ctx.beginPath()
        ctx.arc(0, 0, 8, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = "#FFA500"
        ctx.lineWidth = 1
        ctx.stroke()
        
        ctx.fillStyle = "#FFA500"
        ctx.font = "10px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText("$", 0, 0)
        
        ctx.restore()
      }
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      agentsRef.current = []
      buildingPartsRef.current = []
      completedPartsRef.current.clear()
      if (marioRef.current.visible) {
        marioRef.current.x = 50
        marioRef.current.y = canvas.height - 100
      }
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    const activateMario = () => {
      marioRef.current.visible = true
      marioRef.current.x = 50
      marioRef.current.y = canvas.height - 100
      marioRef.current.vx = 2
      marioRef.current.frame = 0
      marioRef.current.jumpFrame = 0
    }

    const handleKeyPress = (e: KeyboardEvent) => {
      const konamiCode = [
        "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
        "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
        "KeyB", "KeyA"
      ]
      
      keySequenceRef.current.push(e.code)
      if (keySequenceRef.current.length > konamiCode.length) {
        keySequenceRef.current.shift()
      }
      
      if (keySequenceRef.current.length === konamiCode.length) {
        const matches = keySequenceRef.current.every((key, i) => key === konamiCode[i])
        if (matches) {
          activateMario()
          keySequenceRef.current = []
        }
      }
      
      if (e.key.toLowerCase() === "m" || e.key.toLowerCase() === "a" || 
          e.key.toLowerCase() === "r" || e.key.toLowerCase() === "i" || 
          e.key.toLowerCase() === "o") {
        const lastKeys = keySequenceRef.current.slice(-5).map(k => k.replace("Key", "").toLowerCase())
        if (lastKeys.join("") === "mario") {
          activateMario()
        }
      }
    }

    const handleClick = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX
      const clientY = 'touches' in e ? e.touches[0]?.clientY : e.clientY
      
      if (clientX && clientY && clientX < 100 && clientY < 100) {
        activateMario()
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch && touch.clientX < 100 && touch.clientY < 100) {
        const now = Date.now()
        tapSequenceRef.current.push(now)
        tapSequenceRef.current = tapSequenceRef.current.filter(time => now - time < 2000)
        
        if (tapSequenceRef.current.length >= 5) {
          activateMario()
          tapSequenceRef.current = []
        }
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current) return
      
      const touch = e.touches[0]
      if (!touch) return
      
      const deltaY = touchStartRef.current.y - touch.clientY
      const deltaTime = Date.now() - touchStartRef.current.time
      
      if (deltaY > 50 && deltaTime < 300) {
        keySequenceRef.current.push("SWIPE_UP")
        if (keySequenceRef.current.length > 3) {
          keySequenceRef.current.shift()
        }
        
        if (keySequenceRef.current.length === 3 && 
            keySequenceRef.current.every(k => k === "SWIPE_UP")) {
          activateMario()
          keySequenceRef.current = []
        }
      }
      
      touchStartRef.current = null
    }

    const handleTouchStartForSwipe = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) {
        touchStartRef.current = {
          x: touch.clientX,
          y: touch.clientY,
          time: Date.now()
        }
      }
    }

    let lastTapTime = 0
    const handleDoubleTap = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (!touch) return
      
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const tapX = touch.clientX
      const tapY = touch.clientY
      
      const distance = Math.sqrt(
        Math.pow(tapX - centerX, 2) + Math.pow(tapY - centerY, 2)
      )
      
      if (distance < 100) {
        const currentTime = Date.now()
        if (currentTime - lastTapTime < 300) {
          activateMario()
        }
        lastTapTime = currentTime
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    window.addEventListener("click", handleClick as EventListener)
    window.addEventListener("touchstart", handleClick as EventListener)
    window.addEventListener("touchstart", handleTouchStart)
    window.addEventListener("touchstart", handleTouchStartForSwipe)
    window.addEventListener("touchstart", handleDoubleTap)
    window.addEventListener("touchmove", handleTouchMove)

    let frameCount = 0
    const animate = () => {
      frameCount++
      draw(ctx, frameCount)
      animationFrameId.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      window.removeEventListener("keydown", handleKeyPress)
      window.removeEventListener("click", handleClick as EventListener)
      window.removeEventListener("touchstart", handleClick as EventListener)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchstart", handleTouchStartForSwipe)
      window.removeEventListener("touchstart", handleDoubleTap)
      window.removeEventListener("touchmove", handleTouchMove)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [draw])

  return (
    <div 
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      <motion.canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
    </div>
  )
}

export default ArchitectBackground
