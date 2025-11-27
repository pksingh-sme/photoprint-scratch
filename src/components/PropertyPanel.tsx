import React from 'react'
import { Element } from '../store/useStore'

interface PropertyPanelProps {
  element: Element | null
  onUpdate: (updates: Partial<Element>) => void
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ element, onUpdate }) => {
  if (!element) {
    return (
      <div className="p-4 text-gray-500">
        <p>Select an element to edit its properties</p>
      </div>
    )
  }

  const handlePositionChange = (field: 'x' | 'y', value: string) => {
    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      onUpdate({ [field]: numValue })
    }
  }

  const handleSizeChange = (field: 'width' | 'height', value: string) => {
    const numValue = parseFloat(value)
    if (!isNaN(numValue) && numValue > 0) {
      onUpdate({ [field]: numValue })
    }
  }

  const handleRotationChange = (value: string) => {
    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      onUpdate({ rotation: numValue })
    }
  }

  return (
    <div className="p-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Properties</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">X</label>
              <input
                type="number"
                value={element.x}
                onChange={(e) => handlePositionChange('x', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Y</label>
              <input
                type="number"
                value={element.y}
                onChange={(e) => handlePositionChange('y', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Width</label>
              <input
                type="number"
                value={element.width}
                onChange={(e) => handleSizeChange('width', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Height</label>
              <input
                type="number"
                value={element.height}
                onChange={(e) => handleSizeChange('height', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rotation</label>
          <input
            type="number"
            value={element.rotation || 0}
            onChange={(e) => handleRotationChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        {element.type === 'text' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text Content</label>
            <textarea
              value={element.text || ''}
              onChange={(e) => onUpdate({ text: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
              rows={3}
            />
          </div>
        )}

        {element.type === 'image' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image Source</label>
            <input
              type="text"
              value={element.src || ''}
              readOnly
              className="w-full p-2 border border-gray-300 rounded-md text-sm bg-gray-100"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default PropertyPanel