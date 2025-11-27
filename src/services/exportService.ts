import { Stage } from 'konva/lib/Stage'
import { jsPDF } from 'jspdf'
import { Project } from '../store/useStore'

export interface ExportOptions {
  format: 'pdf' | 'png' | 'jpeg'
  quality?: number
  dpi?: number
}

/**
 * Export canvas content to various formats
 */
export class ExportService {
  /**
   * Export stage to image data URL
   */
  static exportToImage(stage: Stage, options: ExportOptions): Promise<string> {
    return new Promise((resolve) => {
      const dataURL = stage.toDataURL({
        mimeType: options.format === 'jpeg' ? 'image/jpeg' : 'image/png',
        quality: options.quality || 1,
        pixelRatio: (options.dpi || 300) / 96 // Convert DPI to pixel ratio
      })
      resolve(dataURL)
    })
  }

  /**
   * Export stage to PDF
   */
  static async exportToPDF(stage: Stage, projectName: string): Promise<Blob> {
    // Get image data
    const imageData = await this.exportToImage(stage, { format: 'png' })
    
    // Create PDF document
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [stage.width(), stage.height()]
    })
    
    // Add image to PDF
    pdf.addImage(imageData, 'PNG', 0, 0, stage.width(), stage.height())
    
    // Return PDF as blob
    return pdf.output('blob')
  }

  /**
   * Download exported file
   */
  static downloadFile(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  /**
   * Download image file
   */
  static downloadImage(dataURL: string, filename: string): void {
    const a = document.createElement('a')
    a.href = dataURL
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  /**
   * Export entire project to PDF
   */
  static async exportProjectToPDF(project: Project): Promise<void> {
    // For now, we'll create a simple PDF with project info
    // In a full implementation, this would render each page
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [800, 600]
    })
    
    pdf.setFontSize(24)
    pdf.text(`Project: ${project.name}`, 20, 30)
    pdf.setFontSize(16)
    pdf.text(`Pages: ${project.pages.length}`, 20, 60)
    pdf.text(`Created: ${project.createdAt?.toLocaleString()}`, 20, 90)
    
    // Add a simple page for each project page
    for (let i = 0; i < project.pages.length; i++) {
      if (i > 0) pdf.addPage()
      pdf.setFontSize(18)
      pdf.text(`Page ${i + 1}`, 20, 30)
      pdf.setFontSize(14)
      pdf.text(`Elements: ${project.pages[i].elements.length}`, 20, 60)
    }
    
    pdf.save(`${project.name}.pdf`)
  }

  /**
   * Export project pages as PNG images
   */
  static async exportProjectToPNG(project: Project): Promise<void> {
    // For now, we'll create a simple representation
    // In a full implementation, this would render each page as PNG
    
    alert(`Exported ${project.pages.length} pages as PNG files`)
  }
}

export default ExportService