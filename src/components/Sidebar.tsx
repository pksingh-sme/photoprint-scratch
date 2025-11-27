import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import PhotoLibrary from './PhotoLibrary'
import TemplatesPanel from './TemplatesPanel'
import LayersPanel from './LayersPanel'
import TextEditorPanel from './TextEditorPanel'

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'library' | 'templates' | 'layers' | 'properties'>('library')
  const { project, currentPageIndex } = useStore()
  const currentPage = project.pages[currentPageIndex]

  // Find the selected element (if any)
  const selectedElementId = currentPage.elements.find(el => el.selected)?.id || null

  return (
    <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="flex border-b border-gray-200">
        <button
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'library'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('library')}
        >
          Library
        </button>
        <button
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'templates'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('templates')}
        >
          Templates
        </button>
        <button
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'layers'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('layers')}
        >
          Layers
        </button>
        {selectedElementId && (
          <button
            className={`flex-1 py-3 px-4 text-sm font-medium ${
              activeTab === 'properties'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('properties')}
          >
            Properties
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'library' && <PhotoLibrary />}
        {activeTab === 'templates' && <TemplatesPanel />}
        {activeTab === 'layers' && <LayersPanel elements={currentPage.elements} />}
        {activeTab === 'properties' && <TextEditorPanel elementId={selectedElementId} />}
      </div>
    </aside>
  )
}

export default Sidebar