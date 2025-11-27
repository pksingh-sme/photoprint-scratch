import React from 'react'
import Stat from './Stat'
import Chart from './Chart'
import Card from './Card'
import Table from './Table'

interface DashboardProps {
  title?: string
  subtitle?: string
  stats?: {
    label: string
    value: string | number
    description?: string
    icon?: React.ReactNode
    trend?: 'up' | 'down'
    trendValue?: string
  }[]
  charts?: {
    title: string
    data: any[]
    type?: 'bar' | 'line' | 'pie' | 'doughnut'
  }[]
  tables?: {
    title: string
    columns: any[]
    data: any[]
  }[]
  className?: string
}

const Dashboard: React.FC<DashboardProps> = ({ 
  title = 'Dashboard',
  subtitle,
  stats = [],
  charts = [],
  tables = [],
  className = ''
}) => {
  return (
    <div className={className}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      
      {/* Stats */}
      {stats.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          {stats.map((stat, index) => (
            <Stat
              key={index}
              label={stat.label}
              value={stat.value}
              description={stat.description}
              icon={stat.icon}
              trend={stat.trend}
              trendValue={stat.trendValue}
            />
          ))}
        </div>
      )}
      
      {/* Charts */}
      {charts.length > 0 && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 mb-6">
          {charts.map((chart, index) => (
            <Card
              key={index}
              header={<h3 className="text-lg font-medium text-gray-900">{chart.title}</h3>}
            >
              <Chart
                data={chart.data}
                type={chart.type}
                height={300}
              />
            </Card>
          ))}
        </div>
      )}
      
      {/* Tables */}
      {tables.length > 0 && (
        <div className="space-y-6">
          {tables.map((table, index) => (
            <Card
              key={index}
              header={<h3 className="text-lg font-medium text-gray-900">{table.title}</h3>}
            >
              <Table
                columns={table.columns}
                data={table.data}
                hoverable
              />
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard