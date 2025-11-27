import React, { useState, useRef } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../services/api'
import { uploadFileToS3 } from '../services/s3Service'
import { generateId } from '../utils/idGenerator'
import { FacebookLogin, InstagramService, GooglePhotosService } from '../services/socialMediaService'

const PhotoLibrary: React.FC = () => {
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1506260408121-e353d10b87c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
  ])
  const [isUploading, setIsUploading] = useState(false)
  const [isFacebookLoading, setIsFacebookLoading] = useState(false)
  const [isInstagramLoading, setIsInstagramLoading] = useState(false)
  const [isGooglePhotosLoading, setIsGooglePhotosLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { addElement } = useStore()

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      // Upload directly to S3
      const key = `uploads/${generateId('image')}-${file.name}`
      const url = await uploadFileToS3(file, import.meta.env.VITE_AWS_S3_BUCKET_NAME, key)
      
      // Add the uploaded image to our library
      setImages(prev => [...prev, url])
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleImageDragStart = (e: React.DragEvent, imageUrl: string) => {
    e.dataTransfer.setData('text/plain', imageUrl)
  }

  const handleFacebookConnect = async () => {
    setIsFacebookLoading(true)
    try {
      // In a real implementation, this would connect to Facebook API
      // and fetch user photos
      const response = await FacebookLogin.login()
      const facebookPhotos = await FacebookLogin.getUserPhotos(response.accessToken)
      setImages(prev => [...prev, ...facebookPhotos])
      alert('Connected to Facebook and imported photos!')
    } catch (error) {
      console.error('Error connecting to Facebook:', error)
      alert('Failed to connect to Facebook')
    } finally {
      setIsFacebookLoading(false)
    }
  }

  const handleInstagramConnect = async () => {
    setIsInstagramLoading(true)
    try {
      // In a real implementation, this would connect to Instagram API
      // For demo purposes, we'll use mock data
      const mockAccessToken = 'mock-instagram-access-token'
      const instagramMedia = await InstagramService.getMedia(mockAccessToken)
      const instagramPhotos = instagramMedia.map((media: any) => media.media_url)
      setImages(prev => [...prev, ...instagramPhotos])
      alert('Connected to Instagram and imported photos!')
    } catch (error) {
      console.error('Error connecting to Instagram:', error)
      alert('Failed to connect to Instagram')
    } finally {
      setIsInstagramLoading(false)
    }
  }

  const handleGooglePhotosConnect = async () => {
    setIsGooglePhotosLoading(true)
    try {
      // In a real implementation, this would connect to Google Photos API
      // For demo purposes, we'll use mock data
      const mockAccessToken = 'mock-google-photos-access-token'
      const googleMedia = await GooglePhotosService.getMedia(mockAccessToken)
      const googlePhotos = googleMedia.map((media: any) => media.baseUrl)
      setImages(prev => [...prev, ...googlePhotos])
      alert('Connected to Google Photos and imported photos!')
    } catch (error) {
      console.error('Error connecting to Google Photos:', error)
      alert('Failed to connect to Google Photos')
    } finally {
      setIsGooglePhotosLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Photo Library</h3>
        <button
          onClick={handleUploadClick}
          disabled={isUploading}
          className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {images.map((image, index) => (
          <div
            key={index}
            draggable
            onDragStart={(e) => handleImageDragStart(e, image)}
            className="relative group cursor-move"
          >
            <img
              src={image}
              alt={`Library item ${index + 1}`}
              className="w-full h-32 object-cover rounded-lg border border-gray-200"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-lg transition-all duration-200 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Drag to canvas
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h4 className="text-md font-medium text-gray-900 mb-2">Social Media</h4>
        <div className="flex space-x-2">
          <button 
            onClick={handleFacebookConnect}
            disabled={isFacebookLoading}
            className="flex-1 py-2 px-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
          >
            {isFacebookLoading ? 'Connecting...' : 'Facebook'}
          </button>
          <button 
            onClick={handleInstagramConnect}
            disabled={isInstagramLoading}
            className="flex-1 py-2 px-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
          >
            {isInstagramLoading ? 'Connecting...' : 'Instagram'}
          </button>
          <button 
            onClick={handleGooglePhotosConnect}
            disabled={isGooglePhotosLoading}
            className="flex-1 py-2 px-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
          >
            {isGooglePhotosLoading ? 'Connecting...' : 'Google Photos'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default PhotoLibrary