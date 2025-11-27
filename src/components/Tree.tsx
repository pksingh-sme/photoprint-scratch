import React, { useState } from 'react'

interface TreeNode {
  id: string | number
  label: string
  children?: TreeNode[]
  icon?: React.ReactNode
  disabled?: boolean
}

interface TreeProps {
  nodes: TreeNode[]
  className?: string
  onSelect?: (node: TreeNode) => void
  defaultExpanded?: (string | number)[]
}

const Tree: React.FC<TreeProps> = ({ 
  nodes, 
  className = '',
  onSelect,
  defaultExpanded = []
}) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string | number>>(new Set(defaultExpanded))

  const toggleNode = (nodeId: string | number) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev)
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId)
      } else {
        newSet.add(nodeId)
      }
      return newSet
    })
  }

  const renderNode = (node: TreeNode, level = 0) => {
    const hasChildren = node.children && node.children.length > 0
    const isExpanded = expandedNodes.has(node.id)
    
    return (
      <div key={node.id}>
        <div 
          className={`flex items-center py-1 px-2 hover:bg-gray-100 rounded cursor-pointer ${
            node.disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          style={{ paddingLeft: `${level * 20 + 8}px` }}
          onClick={() => {
            if (node.disabled) return
            if (hasChildren) {
              toggleNode(node.id)
            }
            onSelect?.(node)
          }}
        >
          {hasChildren && (
            <span className="mr-1">
              {isExpanded ? (
                <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </span>
          )}
          {!hasChildren && (
            <span className="mr-1 w-4"></span>
          )}
          {node.icon && (
            <span className="mr-2">
              {node.icon}
            </span>
          )}
          <span className="text-sm text-gray-700">
            {node.label}
          </span>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {node.children?.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      <div className="p-2">
        {nodes.map(node => renderNode(node))}
      </div>
    </div>
  )
}

export default Tree