import React from 'react'
import { useStore } from '../store/useStore'

const PagesPanel: React.FC = () => {
  const { project, currentPageIndex, setCurrentPageIndex, addPage, removePage } = useStore()

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-900">Pages</h3>
        <button
          onClick={addPage}
          className="p-1 text-gray-500 hover:text-gray-700"
          title="Add Page"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {project.pages.map((page, index) => (
          <div
            key={page.id}
            className={`flex-shrink-0 relative group ${
              index === currentPageIndex
                ? 'ring-2 ring-blue-500'
                : 'hover:ring-1 hover:ring-gray-300'
            }`}
          >
            <div
              className="w-16 h-20 bg-white border border-gray-300 rounded cursor-pointer flex items-center justify-center"
              onClick={() => setCurrentPageIndex(index)}
            >
              <span className="text-xs text-gray-500">{index + 1}</span>
            </div>
            
            {project.pages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removePage(index)
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Remove Page"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PagesPanel