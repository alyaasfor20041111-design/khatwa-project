import { ArcElement, CategoryScale, Chart, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js'

Chart.register(ArcElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip)

export const tooltip = { rtl: true, padding: 10, titleAlign: 'right', bodyAlign: 'right' }
export const formatThousands = (value) => (value >= 1000 ? `${value / 1000}k` : value)
