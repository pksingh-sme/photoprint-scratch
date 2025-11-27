import React, { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'

interface TextEditorPanelProps {
  elementId: string | null
}

const TextEditorPanel: React.FC<TextEditorPanelProps> = ({ elementId }) => {
  const { project, currentPageIndex, updateElement } = useStore()
  const [text, setText] = useState('')
  const [fontSize, setFontSize] = useState(24)
  const [fontFamily, setFontFamily] = useState('Arial')
  const [fill, setFill] = useState('#000000')
  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUnderline, setIsUnderline] = useState(false)

  const currentPage = project.pages[currentPageIndex]
  const element = elementId ? currentPage.elements.find(el => el.id === elementId) : null

  useEffect(() => {
    if (element && element.type === 'text') {
      setText(element.text || '')
      setFontSize(element.fontSize || 24)
      setFontFamily(element.fontFamily || 'Arial')
      setFill(element.fill || '#000000')
      setIsBold(element.fontWeight === 'bold')
      setIsItalic(element.fontStyle === 'italic')
      setIsUnderline(element.textDecoration === 'underline')
    }
  }, [element])

  useEffect(() => {
    if (elementId && element) {
      updateElement(elementId, {
        text,
        fontSize,
        fontFamily,
        fill,
        fontWeight: isBold ? 'bold' : 'normal',
        fontStyle: isItalic ? 'italic' : 'normal',
        textDecoration: isUnderline ? 'underline' : 'none'
      })
    }
  }, [text, fontSize, fontFamily, fill, isBold, isItalic, isUnderline])

  if (!elementId || !element || element.type !== 'text') {
    return null
  }

  return (
    <div className="p-4 border-t border-gray-200">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Text Properties</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Text Content</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
          <input
            type="number"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            min="8"
            max="100"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="Arial">Arial</option>
            <option value="Helvetica">Helvetica</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Georgia">Georgia</option>
            <option value="Verdana">Verdana</option>
            <option value="Courier New">Courier New</option>
          </select>
        </div>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
        <div className="flex items-center">
          <input
            type="color"
            value={fill}
            onChange={(e) => setFill(e.target.value)}
            className="w-10 h-10 border border-gray-300 rounded-md"
          />
          <span className="ml-2 text-sm text-gray-500">{fill}</span>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={() => setIsBold(!isBold)}
          className={`px-3 py-1 text-sm rounded ${isBold ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          <strong>B</strong>
        </button>
        <button
          onClick={() => setIsItalic(!isItalic)}
          className={`px-3 py-1 text-sm rounded ${isItalic ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          <em>I</em>
        </button>
        <button
          onClick={() => setIsUnderline(!isUnderline)}
          className={`px-3 py-1 text-sm rounded ${isUnderline ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          <u>U</u>
        </button>
      </div>
    </div>
  )
}

export default TextEditorPanel