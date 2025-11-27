import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import Sidebar from './components/Sidebar';
import PagesPanel from './components/PagesPanel';
import KeyboardHandler from './components/KeyboardHandler';
import Notifications from './components/Notifications';
import { useStore } from './store/useStore';
import { CanvasProvider } from './contexts/CanvasContext';
import { ZoomProvider } from './contexts/ZoomContext';

function App() {
  const location = useLocation();
  const { setProject } = useStore();
  const canvasRef = useRef<any>(null);

  useEffect(() => {
    // Check if we have template data in the location state
    if (location.state && location.state.template) {
      const { template } = location.state;
      if (template.data && template.data.pages) {
        setProject({
          name: `Template: ${template.name}`,
          pages: template.data.pages,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }
  }, [location.state]);

  return (
    <KeyboardHandler>
      <CanvasProvider>
        <ZoomProvider>
          <Layout>
            <div className="flex flex-col h-full">
              <Header />
              <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                  <Toolbar />
                  <div className="flex-1 flex flex-col overflow-hidden">
                    <Canvas ref={canvasRef} />
                    <PagesPanel />
                  </div>
                </div>
              </div>
            </div>
          </Layout>
          <Notifications />
        </ZoomProvider>
      </CanvasProvider>
    </KeyboardHandler>
  );
}

export default App;