import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  header?: React.ReactNode
  footer?: React.ReactNode
  hoverable?: boolean
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '',
  header,
  footer,
  hoverable = false
}) => {
  return (
    <div className={`bg-white rounded-lg shadow ${hoverable ? 'hover:shadow-md transition-shadow' : ''} ${className}`}>
      {header && (
        <div className="px-4 py-3 border-b border-gray-200">
          {header}
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
      {footer && (
        <div className="px-4 py-3 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  )
}

export default Card