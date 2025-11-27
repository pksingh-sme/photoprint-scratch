import React from 'react'
import { useStore } from '../store/useStore'
import { generateElementId } from '../utils/idGenerator'
import { useZoom } from '../contexts/ZoomContext'

const Toolbar: React.FC = () => {
  const { undo, redo, undoStack, redoStack, addElement } = useStore()
  const { zoomLevel, handleZoomIn, handleZoomOut } = useZoom()

  const addTextElement = () => {
    const id = generateElementId('text')
    addElement({
      id,
      type: 'text',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      text: 'Double click to edit',
      fontSize: 24,
      fontFamily: 'Arial',
      fill: '#000000',
    })
  }

  const addShapeElement = (shapeType: 'rect' | 'circle') => {
    const id = generateElementId('shape')
    if (shapeType === 'rect') {
      addElement({
        id,
        type: 'shape',
        x: 100,
        y: 100,
        width: 150,
        height: 100,
        fill: '#3b82f6',
        stroke: '#1d4ed8',
        strokeWidth: 2,
        shape: 'rect'
      })
    } else {
      addElement({
        id,
        type: 'shape',
        x: 150,
        y: 150,
        width: 100,
        height: 100,
        fill: '#ef4444',
        stroke: '#dc2626',
        strokeWidth: 2,
        shape: 'circle'
      })
    }
  }

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center">
      <div className="flex space-x-1">
        <button
          onClick={undo}
          disabled={undoStack.length === 0}
          className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Undo"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        </button>
        <button
          onClick={redo}
          disabled={redoStack.length === 0}
          className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Redo"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
          </svg>
        </button>
      </div>

      <div className="mx-4 h-6 w-px bg-gray-300"></div>

      <div className="flex space-x-1">
        <button
          onClick={addTextElement}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Add Text"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
        </button>
        <button
          onClick={() => addShapeElement('rect')}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Add Rectangle"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
          </svg>
        </button>
        <button
          onClick={() => addShapeElement('circle')}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Add Circle"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12m-10 0a10 10 0 110 20 10 10 0 010-20" />
          </svg>
        </button>
      </div>

      <div className="mx-4 h-6 w-px bg-gray-300"></div>

      <div className="flex space-x-1">
        <button 
          onClick={handleZoomOut}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Zoom Out"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <span className="px-2 py-1 text-sm text-gray-700">{zoomLevel}%</span>
        <button 
          onClick={handleZoomIn}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Zoom In"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Toolbar