import React from 'react'

interface HelpModalProps {
  isOpen: boolean
  onClose: () => void
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  const shortcuts = [
    { keys: ['Ctrl', 'Z'], description: 'Undo' },
    { keys: ['Ctrl', 'Shift', 'Z'], description: 'Redo' },
    { keys: ['Ctrl', 'S'], description: 'Save project' },
    { keys: ['Delete'], description: 'Delete selected element' },
    { keys: ['Ctrl', 'D'], description: 'Duplicate selected element' },
    { keys: ['Ctrl', 'A'], description: 'Select all elements' },
    { keys: ['T'], description: 'Add text element' },
    { keys: ['R'], description: 'Add rectangle' },
    { keys: ['C'], description: 'Add circle' },
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Photo PrintQ Editor Help
                </h3>
                <div className="mt-2">
                  <div className="prose max-w-none">
                    <h4 className="text-md font-medium text-gray-900 mb-2">Getting Started</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 mb-4">
                      <li>Upload images using the Library tab</li>
                      <li>Drag images from the library to the canvas</li>
                      <li>Add text using the toolbar</li>
                      <li>Apply templates from the Templates tab</li>
                      <li>Manage pages using the page controls at the bottom</li>
                    </ul>

                    <h4 className="text-md font-medium text-gray-900 mb-2">Keyboard Shortcuts</h4>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {shortcuts.map((shortcut, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                          <span className="text-sm text-gray-600">{shortcut.description}</span>
                          <div className="flex space-x-1">
                            {shortcut.keys.map((key, keyIndex) => (
                              <kbd key={keyIndex} className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded-md">
                                {key}
                              </kbd>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-md font-medium text-gray-900 mb-2">Tips</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                      <li>Double-click text elements to edit content</li>
                      <li>Use the Layers panel to manage element order</li>
                      <li>Hold Shift while resizing to maintain aspect ratio</li>
                      <li>Use the grid for precise alignment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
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

export default HelpModal