import { Doughnut } from 'react-chartjs-2'
import { tooltip } from './charts'
import Panel from './Panel'

const options = {
  cutout: '75%',
  maintainAspectRatio: false,
  animation: { animateRotate: true, duration: 2000 },
  plugins: { tooltip: { ...tooltip, backgroundColor: '#2D534C' } },
}

function ApplyStatusCard({ period, items }) {
  const total = items.reduce((sum, item) => sum + item.value, 0)
  const data = {
    labels: items.map((item) => item.label),
    datasets: [{ data: items.map((item) => item.value), backgroundColor: items.map((item) => item.color), borderWidth: 2, borderColor: '#fff', hoverOffset: 8 }],
  }

  return (
    <Panel className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <h3 className="text-lg font-bold text-primaryHeading dark:text-white">حالة التقديم</h3>
        <span className="text-xs font-medium text-gray-400 dark:text-card/40">{period}</span>
      </div>
      <div className="flex items-center justify-between gap-6">
        <ul className="flex-1 space-y-4">
          {items.map((item) => (
            <li key={item.label} className={`flex items-center gap-3 text-xs font-bold ${item.danger ? 'text-red-400' : 'text-gray-600 dark:text-card/80'}`}>
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
              <span className="text-gray-400 dark:text-card/40">{item.value}</span>
            </li>
          ))}
        </ul>
        <div className="relative h-32 w-32 shrink-0">
          <Doughnut data={data} options={options} aria-label="حالة التقديم" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl leading-none font-bold text-primaryHeading dark:text-white">{total}</span>
            <span className="mt-2 text-[10px] font-bold text-gray-400 dark:text-card/40">الإجمالي</span>
          </div>
        </div>
      </div>
    </Panel>
  )
}

export default ApplyStatusCard
