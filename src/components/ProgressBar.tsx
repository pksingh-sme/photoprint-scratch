import React from 'react'

interface ProgressBarProps {
  value: number // 0-100
  max?: number
  className?: string
  showPercentage?: boolean
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  value, 
  max = 100,
  className = '',
  showPercentage = false
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={`flex items-center ${className}`}>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {showPercentage && (
        <span className="ml-2 text-sm text-gray-600 min-w-10">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  )
}

export default ProgressBar