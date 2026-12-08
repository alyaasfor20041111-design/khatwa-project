import { useState } from 'react'
import { categoryBadges, notificationFilters, notifications as initial } from '../../data/notifications'

const segmentClass = { bold: 'font-bold dark:text-white', accent: 'font-bold text-icon' }

function RichText({ parts }) {
  return parts.map((part, i) => {
    const space = i > 0 && !/^[.,،]/.test(typeof part === 'string' ? part : '') ? ' ' : ''
    if (typeof part === 'string') return space + part
    const [type, text] = Object.entries(part)[0]
    return (
      <span key={i}>
        {space}
        <span className={segmentClass[type]}>{text}</span>
      </span>
    )
  })
}

function NotificationItem({ item, onToggleStar }) {
  const badge = categoryBadges[item.category]

  return (
    <li
      className={`flex animate-fade-in items-start gap-4 p-6 transition-all duration-300 ${
        item.starred ? 'bg-card/30 hover:bg-card/50 dark:bg-surface-dark/40 dark:hover:bg-surface-dark/70' : 'hover:bg-gray-50 dark:hover:bg-surface-dark/40'
      }`}
    >
      <input type="checkbox" aria-label="تحديد التنبيه" className="mt-1 h-4 w-4 rounded border-gray-300 bg-transparent accent-icon dark:border-card-dark" />
      <div className="flex-1">
        <p className="mb-2 text-sm leading-relaxed text-primaryHeading dark:text-card">
          <RichText parts={item.text} />
        </p>
        <span className={`inline-block rounded border px-3 py-1 text-[10px] font-bold ${badge.className}`}>{badge.label}</span>
      </div>
      <div className="flex flex-col items-end gap-4">
        <div className="flex gap-3 text-gray-300 dark:text-card/30">
          <button
            type="button"
            onClick={onToggleStar}
            aria-pressed={item.starred}
            aria-label="تمييز التنبيه"
            className={`cursor-pointer transition ${item.starred ? 'text-yellow-400 hover:scale-110' : 'hover:text-yellow-400'}`}
          >
            <i className={`${item.starred ? 'fa-solid' : 'fa-regular'} fa-star`} />
          </button>
          <button type="button" aria-label="عرض كرسالة" className="cursor-pointer transition-colors hover:text-icon">
            <i className="fa-regular fa-envelope" />
          </button>
        </div>
        <span className="text-[10px] text-gray-400 dark:text-card/40">{item.time}</span>
      </div>
    </li>
  )
}

function Notifications() {
  const [items, setItems] = useState(initial)
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? items : items.filter((item) => item.category === filter)

  const toggleStar = (id) => setItems(items.map((item) => (item.id === id ? { ...item, starred: !item.starred } : item)))

  return (
    <div className="min-h-full">
      <div className="border-b border-gray-50 p-6 transition-colors dark:border-card-dark">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className="fa-regular fa-bell text-xl text-primaryHeading dark:text-white" />
            <h2 className="text-lg font-bold text-primaryHeading dark:text-white">
              لديك <span className="text-icon">{visible.length} تنبيهات</span> اليوم
            </h2>
          </div>
          <button type="button" aria-label="المزيد" className="cursor-pointer text-gray-400 transition-colors hover:text-gray-600 dark:text-card/40 dark:hover:text-white">
            <i className="fa-solid fa-ellipsis" />
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {notificationFilters.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={filter === option.value}
              className={`cursor-pointer rounded-xl px-6 py-2 text-sm font-bold text-button-title transition-all duration-300 hover:bg-button ${
                filter === option.value ? 'bg-button shadow-sm' : 'bg-input dark:bg-input-dark dark:text-card dark:hover:text-button-text-dark'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-gray-50 dark:divide-card-dark">
        {visible.map((item) => (
          <NotificationItem key={`${filter}-${item.id}`} item={item} onToggleStar={() => toggleStar(item.id)} />
        ))}
      </ul>
    </div>
  )
}

export default Notifications
