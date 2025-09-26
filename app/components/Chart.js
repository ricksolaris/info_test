'use client'

import { useEffect, useRef } from 'react'

export default function BusinessChart() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      drawChart()
    }

    const drawChart = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      
      ctx.clearRect(0, 0, width, height)
      
      // 设置图表数据
      const data = [
        { label: 'Q1', value: 85, color: '#00d4ff' },
        { label: 'Q2', value: 92, color: '#667eea' },
        { label: 'Q3', value: 78, color: '#f093fb' },
        { label: 'Q4', value: 95, color: '#4facfe' }
      ]
      
      const barWidth = width / data.length * 0.6
      const maxValue = Math.max(...data.map(d => d.value))
      const chartHeight = height * 0.7
      
      // 绘制柱状图
      data.forEach((item, index) => {
        const x = (width / data.length) * index + (width / data.length - barWidth) / 2
        const barHeight = (item.value / maxValue) * chartHeight
        const y = height - barHeight - 30
        
        // 创建渐变
        const gradient = ctx.createLinearGradient(0, y, 0, height - 30)
        gradient.addColorStop(0, item.color + '80')
        gradient.addColorStop(1, item.color)
        
        // 绘制柱子
        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth, barHeight)
        
        // 绘制标签
        ctx.fillStyle = '#ffffff'
        ctx.font = '12px Inter, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(item.label, x + barWidth / 2, height - 10)
        
        // 绘制数值
        ctx.fillStyle = item.color
        ctx.font = 'bold 14px Inter, sans-serif'
        ctx.fillText(item.value + '%', x + barWidth / 2, y - 10)
      })
      
      
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef}
      className="w-full h-full"
      style={{ maxHeight: '200px' }}
    />
  )
}