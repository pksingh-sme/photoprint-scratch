import React from 'react'

interface StatProps {
  label: string
  value: string | number
  description?: string
  icon?: React.ReactNode
  trend?: 'up' | 'down'
  trendValue?: string
  className?: string
}

const Stat: React.FC<StatProps> = ({ 
  label, 
  value, 
  description,
  icon,
  trend,
  trendValue,
  className = ''
}) => {
  return (
    <div className={`bg-white overflow-hidden shadow rounded-lg ${className}`}>
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          {icon && (
            <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg">
              {icon}
            </div>
          )}
          <div className={icon ? 'ml-4' : ''}>
            <dt className="text-sm font-medium text-gray-500 truncate">
              {label}
            </dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">
              {value}
            </dd>
          </div>
        </div>
        {(description || (trend && trendValue)) && (
          <div className="mt-4 flex items-center">
            {description && (
              <div className="text-sm text-gray-500">
                {description}
              </div>
            )}
            {trend && trendValue && (
              <div className={`ml-auto flex items-baseline text-sm font-semibold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {trend === 'up' ? (
                  <svg className="self-center flex-shrink-0 h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="self-center flex-shrink-0 h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                <span className="sr-only">
                  {trend === 'up' ? 'Increased' : 'Decreased'} by
                </span>
                {trendValue}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Stat