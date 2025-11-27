import React from 'react'
import { useStore } from '../store/useStore'
import { ExportService } from '../services/exportService'
import { useCanvas } from '../contexts/CanvasContext'

const ExportPanel: React.FC = () => {
  const { project } = useStore()
  const { canvasRef } = useCanvas()

  const handleExportPDF = async () => {
    if (!canvasRef.current) {
      alert('No canvas found to export')
      return
    }

    try {
      // Get the actual Konva stage from the canvas ref
      const stage = canvasRef.current.getStage()
      if (!stage) {
        alert('No stage found to export')
        return
      }

      const blob = await ExportService.exportToPDF(stage, project.name)
      ExportService.downloadFile(blob, `${project.name}.pdf`)
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Failed to export PDF')
    }
  }

  const handleExportPNG = async () => {
    if (!canvasRef.current) {
      alert('No canvas found to export')
      return
    }

    try {
      // Get the actual Konva stage from the canvas ref
      const stage = canvasRef.current.getStage()
      if (!stage) {
        alert('No stage found to export')
        return
      }

      const dataURL = await ExportService.exportToImage(stage, { format: 'png' })
      ExportService.downloadImage(dataURL, `${project.name}.png`)
    } catch (error) {
      console.error('Error exporting PNG:', error)
      alert('Failed to export PNG')
    }
  }

  const handleShare = () => {
    // In a real implementation, this would share the project
    alert(`Sharing project "${project.name}"...`)
    console.log('Sharing project:', project)
  }

  return (
    <div className="p-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Export & Share</h3>
      
      <div className="space-y-3">
        <button
          onClick={handleExportPDF}
          className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export as PDF
        </button>
        
        <button
          onClick={handleExportPNG}
          className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Export as PNG
        </button>
        
        <button
          onClick={handleShare}
          className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share Project
        </button>
      </div>
    </div>
  )
}

export default ExportPanel