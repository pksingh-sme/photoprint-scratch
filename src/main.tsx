import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import PhotoEditorDashboard from './components/PhotoEditorDashboard'
import ProjectsDashboard from './components/ProjectsDashboard'
import TemplatesGallery from './components/TemplatesGallery'
import Login from './components/Login'
import ErrorBoundary from './components/ErrorBoundary'
import { ThemeProvider } from './contexts/ThemeContext'
import './index.css'

// Simple test component to verify routing
const TestComponent: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-600">Routing is working!</h1>
      <p className="mt-4 text-lg">If you see this, routing is functioning correctly.</p>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/test" element={<TestComponent />} />
            <Route path="/" element={<PhotoEditorDashboard />} />
            <Route path="/projects" element={<ProjectsDashboard />} />
            <Route path="/editor" element={<App />} />
            <Route path="/templates" element={<TemplatesGallery />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)