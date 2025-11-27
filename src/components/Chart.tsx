import React from 'react'

interface ChartDataPoint {
  label: string
  value: number
  color?: string
}

interface ChartProps {
  data: ChartDataPoint[]
  type?: 'bar' | 'line' | 'pie' | 'doughnut'
  className?: string
  height?: number
  showLegend?: boolean
  showGrid?: boolean
}

const Chart: React.FC<ChartProps> = ({ 
  data, 
  type = 'bar',
  className = '',
  height = 300,
  showLegend = true,
  showGrid = true
}) => {
  // Colors for charts
  const defaultColors = [
    '#3B82F6', '#10B981', '#EF4444', '#F59E0B', 
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
  ]

  // Get max value for scaling
  const maxValue = Math.max(...data.map(item => item.value), 0)
  
  // Bar chart
  const renderBarChart = () => {
    const barWidth = 40
    const spacing = 20
    const chartWidth = data.length * (barWidth + spacing)
    
    return (
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${height}`}>
          {showGrid && (
            <>
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
                <line
                  key={index}
                  x1="0"
                  y1={height * ratio}
                  x2={chartWidth}
                  y2={height * ratio}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
              ))}
            </>
          )}
          
          {/* Bars */}
          {data.map((item, index) => {
            const barHeight = (item.value / maxValue) * (height - 40)
            const x = index * (barWidth + spacing) + spacing
            const y = height - barHeight - 20
            const color = item.color || defaultColors[index % defaultColors.length]
            
            return (
              <g key={index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={color}
                  rx="4"
                />
                <text
                  x={x + barWidth / 2}
                  y={height - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#6B7280"
                >
                  {item.label}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#6B7280"
                >
                  {item.value}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    )
  }
  
  // Line chart
  const renderLineChart = () => {
    const pointRadius = 4
    const spacing = 60
    const chartWidth = data.length * spacing
    const padding = 20
    
    // Generate points
    const points = data.map((item, index) => {
      const x = index * spacing + padding
      const y = height - (item.value / maxValue) * (height - 40) - 20
      return { x, y, item }
    })
    
    // Generate path for line
    const pathData = points.map((point, index) => {
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    }).join(' ')
    
    return (
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth + padding * 2} ${height}`}>
          {showGrid && (
            <>
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
                <line
                  key={index}
                  x1="0"
                  y1={height * ratio}
                  x2={chartWidth + padding * 2}
                  y2={height * ratio}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
              ))}
            </>
          )}
          
          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          
          {/* Points */}
          {points.map((point, index) => {
            const color = point.item.color || defaultColors[index % defaultColors.length]
            
            return (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={pointRadius}
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={point.x}
                  y={height - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#6B7280"
                >
                  {point.item.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    )
  }
  
  // Pie chart
  const renderPieChart = () => {
    const radius = Math.min(150, height / 2 - 20)
    const centerX = 150
    const centerY = height / 2
    const total = data.reduce((sum, item) => sum + item.value, 0)
    
    let startAngle = 0
    
    return (
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" viewBox={`0 0 300 ${height}`}>
          {data.map((item, index) => {
            const sliceAngle = (item.value / total) * 360
            const endAngle = startAngle + sliceAngle
            const color = item.color || defaultColors[index % defaultColors.length]
            
            // Convert angles to radians
            const startAngleRad = (startAngle - 90) * Math.PI / 180
            const endAngleRad = (endAngle - 90) * Math.PI / 180
            
            // Calculate coordinates
            const x1 = centerX + radius * Math.cos(startAngleRad)
            const y1 = centerY + radius * Math.sin(startAngleRad)
            const x2 = centerX + radius * Math.cos(endAngleRad)
            const y2 = centerY + radius * Math.sin(endAngleRad)
            
            // Large arc flag
            const largeArcFlag = sliceAngle > 180 ? 1 : 0
            
            // Path data
            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ')
            
            startAngle = endAngle
            
            return (
              <path
                key={index}
                d={pathData}
                fill={color}
                stroke="white"
                strokeWidth="2"
              />
            )
          })}
          
          {/* Center label for doughnut */}
          {type === 'doughnut' && (
            <circle
              cx={centerX}
              cy={centerY}
              r={radius * 0.6}
              fill="white"
            />
          )}
        </svg>
      </div>
    )
  }
  
  // Render chart based on type
  const renderChart = () => {
    switch (type) {
      case 'bar':
        return renderBarChart()
      case 'line':
        return renderLineChart()
      case 'pie':
      case 'doughnut':
        return renderPieChart()
      default:
        return renderBarChart()
    }
  }
  
  return (
    <div className={className}>
      <div className="bg-white rounded-lg shadow p-4">
        {renderChart()}
        
        {showLegend && (
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {data.map((item, index) => {
              const color = item.color || defaultColors[index % defaultColors.length]
              
              return (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded mr-2" 
                    style={{ backgroundColor: color }}
                  ></div>
                  <span className="text-sm text-gray-700">
                    {item.label} ({item.value})
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Chart