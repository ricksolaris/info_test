'use client'

import { useEffect, useRef, useState } from 'react'

export default function BusinessChart() {
  const canvasRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isSmallMobile, setIsSmallMobile] = useState(false)

  // 在组件挂载时检测设备类型，并在窗口大小改变时更新
  useEffect(() => {
    const checkDeviceSize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsSmallMobile(window.innerWidth < 480)
    }
    
    checkDeviceSize()
    window.addEventListener('resize', checkDeviceSize)
    
    return () => {
      window.removeEventListener('resize', checkDeviceSize)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    const resizeCanvas = () => {
      // 确保canvas容器有合适的尺寸
      const container = canvas.parentElement
      if (container && container.clientWidth) {
        canvas.width = container.clientWidth * window.devicePixelRatio
        canvas.height = container.clientHeight * window.devicePixelRatio
      } else {
        canvas.width = canvas.offsetWidth * window.devicePixelRatio
        canvas.height = canvas.offsetHeight * window.devicePixelRatio
      }
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      drawChart()
    }

    const drawChart = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      
      // 确保至少有最小尺寸
      // 根据设备尺寸设置不同的最小尺寸
      const minWidth = isSmallMobile ? 150 : isMobile ? 200 : 300
      const minHeight = isSmallMobile ? 100 : isMobile ? 150 : 200
      const chartWidth = Math.max(width, minWidth)
      const chartHeight = Math.max(height, minHeight)
      
      ctx.clearRect(0, 0, chartWidth, chartHeight)
      
      // 设置图表数据
      const data = [
        { label: 'Q1', value: 85, color: '#00d4ff' },
        { label: 'Q2', value: 92, color: '#667eea' },
        { label: 'Q3', value: 78, color: '#f093fb' },
        { label: 'Q4', value: 95, color: '#4facfe' }
      ]
      
      // 根据设备尺寸调整柱状图宽度
      const barWidth = chartWidth / data.length * (isSmallMobile ? 0.4 : isMobile ? 0.5 : 0.6)
      const maxValue = Math.max(...data.map(d => d.value))
      const usableHeight = chartHeight * 0.7
      
      // 根据设备尺寸调整字体大小
      const labelFontSize = isSmallMobile ? 8 : isMobile ? 10 : 12
      const valueFontSize = isSmallMobile ? 10 : isMobile ? 12 : 14
      
      // 绘制柱状图
      data.forEach((item, index) => {
        const x = (chartWidth / data.length) * index + (chartWidth / data.length - barWidth) / 2
        const barHeight = (item.value / maxValue) * usableHeight
        // 为手机端调整底部间距
        const bottomSpacing = isSmallMobile ? 20 : isMobile ? 25 : 30
        const y = chartHeight - barHeight - bottomSpacing
        
        // 创建渐变
        const gradient = ctx.createLinearGradient(0, y, 0, chartHeight - bottomSpacing)
        gradient.addColorStop(0, item.color + '80')
        gradient.addColorStop(1, item.color)
        
        // 绘制柱子
        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth, barHeight)
        
        // 绘制标签
        ctx.fillStyle = '#ffffff'
        ctx.font = `${labelFontSize}px Inter, sans-serif`
        ctx.textAlign = 'center'
        ctx.fillText(item.label, x + barWidth / 2, chartHeight - 10)
        
        // 绘制数值 - 手机端显示更紧凑
        ctx.fillStyle = item.color
        ctx.font = `bold ${valueFontSize}px Inter, sans-serif`
        ctx.fillText(item.value + '%', x + barWidth / 2, Math.max(y - (isSmallMobile ? 2 : 5), valueFontSize + 5))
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
      style={{ 
        // 为小屏幕设置更小的高度
        maxHeight: isSmallMobile ? '120px' : isMobile ? '150px' : '200px',
        minHeight: isSmallMobile ? '100px' : '120px',
        width: '100%'
      }}
    />
  )
}