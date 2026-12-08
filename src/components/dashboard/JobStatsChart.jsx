import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import { formatThousands, tooltip } from './charts'
import Panel from './Panel'

const tick = (size) => ({ color: '#9ca3af', font: { size, weight: 'bold' } })

const options = {
  maintainAspectRatio: false,
  interaction: { intersect: false, mode: 'index' },
  plugins: {
    tooltip: { ...tooltip, padding: 12, usePointStyle: true, backgroundColor: '#fff', titleColor: '#1f2937', bodyColor: '#4b5563', borderColor: '#f3f4f6', borderWidth: 1 },
  },
  scales: {
    x: { grid: { display: false }, ticks: tick(11) },
    y: { position: 'right', grid: { color: 'rgba(156,163,175,0.15)' }, border: { dash: [5, 5] }, ticks: { ...tick(10), callback: formatThousands } },
  },
}

function JobStatsChart({ stats, series }) {
  const [range, setRange] = useState('week')
  const current = stats[range]
  const data = {
    labels: current.labels,
    datasets: series.map((s) => ({
      label: s.label,
      data: current[s.key],
      borderColor: s.color,
      backgroundColor: s.color,
      pointHoverBackgroundColor: s.color,
      tension: 0.4,
      borderWidth: 3,
      pointRadius: 0,
      pointHoverRadius: 6,
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 2,
    })),
  }

  return (
    <Panel className="p-6 lg:col-span-2">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">إحصائيات الوظائف</h3>
          <p className="mt-1 text-xs text-gray-400 dark:text-card/50">{current.caption}</p>
        </div>
        <div className="flex rounded-xl border border-gray-100 bg-gray-50 p-1 dark:border-card-dark dark:bg-input-dark">
          {Object.entries(stats).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              aria-pressed={range === key}
              className={`cursor-pointer rounded-xl px-6 py-2 text-xs transition-all duration-300 ${range === key ? 'bg-button font-bold text-white shadow-sm' : 'text-gray-400 dark:text-card/40'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mr-2 mb-6 flex gap-6">
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-2 text-[11px] font-bold text-gray-500 dark:text-card/60">
            <span className="inline-block h-3 w-3 rounded-full shadow-sm" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
      <div className="relative h-[280px] w-full">
        <Line data={data} options={options} aria-label="إحصائيات الوظائف" />
      </div>
    </Panel>
  )
}

export default JobStatsChart
