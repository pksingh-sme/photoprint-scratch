import React, { useState } from 'react'

interface KanbanItem {
  id: string | number
  title: string
  description?: string
  status: string
}

interface KanbanColumn {
  id: string | number
  title: string
  status: string
}

interface KanbanBoardProps {
  items: KanbanItem[]
  columns: KanbanColumn[]
  onItemMove?: (itemId: string | number, newStatus: string) => void
  className?: string
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  items, 
  columns,
  onItemMove,
  className = ''
}) => {
  const [draggedItem, setDraggedItem] = useState<KanbanItem | null>(null)

  const handleDragStart = (e: React.DragEvent, item: KanbanItem) => {
    setDraggedItem(item)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault()
    if (draggedItem && draggedItem.status !== status) {
      onItemMove?.(draggedItem.id, status)
    }
    setDraggedItem(null)
  }

  return (
    <div className={`flex space-x-4 overflow-x-auto ${className}`}>
      {columns.map((column) => {
        const columnItems = items.filter(item => item.status === column.status)
        
        return (
          <div 
            key={column.id} 
            className="flex-shrink-0 w-72 bg-gray-100 rounded-lg"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <div className="p-3 border-b border-gray-200">
              <h3 className="font-medium text-gray-800">
                {column.title} <span className="text-gray-500">({columnItems.length})</span>
              </h3>
            </div>
            <div className="p-2 space-y-2 min-h-96">
              {columnItems.map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  className="bg-white p-3 rounded shadow cursor-move hover:shadow-md transition-shadow"
                >
                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                  {item.description && (
                    <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                  )}
                </div>
              ))}
              {columnItems.length === 0 && (
                <div className="h-32 flex items-center justify-center text-gray-400 text-sm">
                  Drop items here
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default KanbanBoard