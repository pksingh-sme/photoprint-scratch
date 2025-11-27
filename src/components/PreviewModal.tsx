import React, { useState, useRef } from 'react'
import { useStore } from '../store/useStore'
import { ExportService } from '../services/exportService'
import { Stage, Layer, Rect, Circle, Image as KonvaImage, Text } from 'react-konva'
import useImage from 'use-image'

interface PreviewModalProps {
  isOpen: boolean
  onClose: () => void
}

const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose }) => {
  const { project } = useStore()
  const [currentPageIndex, setCurrentPageIndex] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null)

  if (!isOpen) return null

  const handleDownloadPDF = async () => {
    try {
      await ExportService.exportProjectToPDF(project)
      alert(`Project "${project.name}" downloaded as PDF successfully!`)
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Failed to export as PDF')
    }
  }

  const handleDownloadPNG = async () => {
    try {
      await ExportService.exportProjectToPNG(project)
      alert(`Project "${project.name}" downloaded as PNG successfully!`)
    } catch (error) {
      console.error('Error exporting PNG:', error)
      alert('Failed to export as PNG')
    }
  }

  const nextPage = () => {
    if (currentPageIndex < project.pages.length - 1) {
      setFlipping(true)
      setFlipDirection('next')
      setTimeout(() => {
        setCurrentPageIndex(currentPageIndex + 1)
        setFlipping(false)
      }, 300)
    }
  }

  const prevPage = () => {
    if (currentPageIndex > 0) {
      setFlipping(true)
      setFlipDirection('prev')
      setTimeout(() => {
        setCurrentPageIndex(currentPageIndex - 1)
        setFlipping(false)
      }, 300)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Preview: {project.name}
                </h3>
                <div className="mt-2">
                  <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 relative overflow-hidden">
                    {/* Page flip animation container */}
                    <div className={`relative w-full h-96 transition-transform duration-300 ${flipping ? (flipDirection === 'next' ? '-translate-x-full' : 'translate-x-full') : ''}`}>
                      {/* Current page preview */}
                      <div className="absolute inset-0 bg-white border border-gray-200 rounded shadow-sm flex flex-col items-center justify-center">
                        <h4 className="text-xl font-semibold mb-4">Page {currentPageIndex + 1}</h4>
                        <div className="w-64 h-80 bg-gradient-to-br from-blue-50 to-indigo-100 border border-gray-300 rounded flex items-center justify-center">
                          <span className="text-gray-500">Page Content Preview</span>
                        </div>
                        <p className="mt-4 text-sm text-gray-500">{project.pages[currentPageIndex]?.elements.length || 0} elements</p>
                      </div>
                    </div>
                    
                    {/* Page navigation */}
                    <div className="flex justify-between mt-4">
                      <button 
                        onClick={prevPage}
                        disabled={currentPageIndex === 0}
                        className={`px-4 py-2 rounded ${currentPageIndex === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                      >
                        Previous
                      </button>
                      <span className="self-center text-gray-600">
                        Page {currentPageIndex + 1} of {project.pages.length}
                      </span>
                      <button 
                        onClick={nextPage}
                        disabled={currentPageIndex === project.pages.length - 1}
                        className={`px-4 py-2 rounded ${currentPageIndex === project.pages.length - 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadPNG}
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Download PNG
            </button>
            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PreviewModal