import React from 'react'

interface ListItem {
  id: string | number
  content: React.ReactNode
  href?: string
}

interface ListProps {
  items: ListItem[]
  className?: string
  itemClassName?: string
  divided?: boolean
  hoverable?: boolean
}

const List: React.FC<ListProps> = ({ 
  items, 
  className = '',
  itemClassName = '',
  divided = false,
  hoverable = false
}) => {
  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      <ul className="divide-y divide-gray-200">
        {items.map((item, index) => (
          <li 
            key={item.id} 
            className={`${divided ? '' : 'py-4'} ${hoverable ? 'hover:bg-gray-50' : ''} ${itemClassName}`}
          >
            {item.href ? (
              <a href={item.href} className="block px-4 py-4 sm:px-6">
                {item.content}
              </a>
            ) : (
              <div className="px-4 py-4 sm:px-6">
                {item.content}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default List