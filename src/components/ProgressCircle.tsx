import React from 'react'

interface ProgressCircleProps {
  value: number // 0-100
  size?: number
  strokeWidth?: number
  showPercentage?: boolean
  className?: string
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({ 
  value, 
  size = 120,
  strokeWidth = 8,
  showPercentage = false,
  className = ''
}) => {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (value / 100) * circumference

  return (
    <div className={`relative ${className}`}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-blue-600 transition-all duration-300 ease-in-out"
          strokeLinecap="round"
        />
      </svg>
      {showPercentage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-gray-900">
            {Math.round(value)}%
          </span>
        </div>
      )}
    </div>
  )
}

export default ProgressCircle