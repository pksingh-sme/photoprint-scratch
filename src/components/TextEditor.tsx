import React, { useState } from 'react'

interface TextEditorProps {
  text: string
  onChange: (text: string) => void
}

const TextEditor: React.FC<TextEditorProps> = ({ text, onChange }) => {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="border border-gray-300 rounded-md p-3">
      {isEditing ? (
        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setIsEditing(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.shiftKey) {
              e.preventDefault()
              setIsEditing(false)
            }
          }}
          autoFocus
          className="w-full h-24 p-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <div 
          onClick={() => setIsEditing(true)}
          className="min-h-[60px] cursor-text p-2"
        >
          {text || <span className="text-gray-400 italic">Click to edit text...</span>}
        </div>
      )}
    </div>
  )
}

export default TextEditor