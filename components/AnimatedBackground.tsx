'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Generate an array of objects to animate
  const shapes = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    size: Math.random() * 200 + 50,
    xOffset: Math.random() * 100,
    yOffset: Math.random() * 100,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * 5,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          style={{
            width: shape.size,
            height: shape.size,
            background: shape.id % 2 === 0 ? '#38bdf8' : '#bae6fd',
            top: `${shape.yOffset}%`,
            left: `${shape.xOffset}%`,
          }}
          animate={{
            x: [0, Math.random() * 400 - 200, 0],
            y: [0, Math.random() * 400 - 200, 0],
            scale: [1, Math.random() + 1, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: shape.delay,
          }}
        />
      ))}
      
      {/* Floating lines for an academic/data feel */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{
          background: 'linear-gradient(90deg, #0284c7 1px, transparent 1px) 0 0 / 100px 100px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '100px 100px'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </div>
  )
}
