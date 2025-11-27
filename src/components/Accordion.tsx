import React, { useState } from 'react'

interface AccordionItem {
  id: string
  title: React.ReactNode
  content: React.ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  className?: string
  allowMultiple?: boolean
}

const Accordion: React.FC<AccordionProps> = ({ 
  items, 
  className = '',
  allowMultiple = false
}) => {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      if (openItems.includes(id)) {
        setOpenItems(openItems.filter(itemId => itemId !== id))
      } else {
        setOpenItems([...openItems, id])
      }
    } else {
      setOpenItems(openItems.includes(id) ? [] : [id])
    }
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <div key={item.id} className="border border-gray-200 rounded-lg">
          <button
            type="button"
            className="flex justify-between items-center w-full p-4 text-left font-medium text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg"
            onClick={() => toggleItem(item.id)}
            aria-expanded={openItems.includes(item.id)}
          >
            <span>{item.title}</span>
            <svg 
              className={`w-5 h-5 transition-transform duration-200 ${openItems.includes(item.id) ? 'transform rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {openItems.includes(item.id) && (
            <div className="p-4 bg-white rounded-lg">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default Accordion