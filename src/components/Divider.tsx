import React from 'react'

interface DividerProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
  children?: React.ReactNode
}

const Divider: React.FC<DividerProps> = ({ 
  orientation = 'horizontal',
  className = '',
  children
}) => {
  if (orientation === 'vertical') {
    return (
      <div className={`inline-block h-full border-l border-gray-200 ${className}`}>
        {children}
      </div>
    )
  }

  if (children) {
    return (
      <div className={`flex items-center ${className}`}>
        <div className="flex-grow border-t border-gray-200"></div>
        <span className="flex-shrink mx-4 text-sm text-gray-500">
          {children}
        </span>
        <div className="flex-grow border-t border-gray-200"></div>
      </div>
    )
  }

  return (
    <div className={`border-t border-gray-200 ${className}`}></div>
  )
}

export default Divider