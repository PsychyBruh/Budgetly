'use client'

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

interface ChartProps {
  data: { category: string; total: number }[]
}

export function Chart({ data }: ChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)

  const chartData = {
    labels: data.map((d) => d.category),
    datasets: [
      {
        data: data.map((d) => d.total),
        backgroundColor: [
          'rgba(251, 191, 36, 0.8)',   // Food - amber
          'rgba(59, 130, 246, 0.8)',   // Transport - blue
          'rgba(236, 72, 153, 0.8)',   // Entertainment - pink
          'rgba(99, 102, 241, 0.8)',   // Shopping - indigo
          'rgba(34, 197, 94, 0.8)',    // Health - green
          'rgba(107, 114, 128, 0.8)',  // Other - gray
        ],
        borderColor: [
          'rgba(251, 191, 36, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(236, 72, 153, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(107, 114, 128, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.raw
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${context.label}: $${value.toFixed(2)} (${percentage}%)`
          },
        },
      },
    },
    cutout: '60%',
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted">
        No expense data for the selected filters
      </div>
    )
  }

  return (
    <div style={{ height: '300px' }}>
      <Doughnut ref={chartRef} data={chartData} options={options} />
    </div>
  )
}