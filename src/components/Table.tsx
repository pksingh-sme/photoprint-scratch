import React from 'react'

interface TableColumn {
  key: string
  title: string
  render?: (value: any, record: any, index: number) => React.ReactNode
}

interface TableProps {
  columns: TableColumn[]
  data: any[]
  className?: string
  striped?: boolean
  hoverable?: boolean
}

const Table: React.FC<TableProps> = ({ 
  columns, 
  data, 
  className = '',
  striped = false,
  hoverable = false
}) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={`bg-white divide-y divide-gray-200 ${striped ? 'even:bg-gray-50' : ''}`}>
          {data.map((record, index) => (
            <tr 
              key={index} 
              className={`
                ${striped && index % 2 === 0 ? 'bg-gray-50' : ''}
                ${hoverable ? 'hover:bg-gray-100' : ''}
              `}
            >
              {columns.map((column) => (
                <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {column.render 
                    ? column.render(record[column.key], record, index) 
                    : record[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table