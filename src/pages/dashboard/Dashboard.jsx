import { Link, useOutletContext } from 'react-router-dom'
import ApplyStatusCard from '../../components/dashboard/ApplyStatusCard'
import JobStatsChart from '../../components/dashboard/JobStatsChart'
import Panel from '../../components/dashboard/Panel'
import { fullName } from '../../data/dashboard'
import { applyStatus, jobSeries, jobStats, profileCompletion, profileStats, recentMessages, savedJobs } from '../../data/dashboardHome'

function ProfileCard() {
  const { user } = useOutletContext()

  return (
    <Panel className="flex flex-col items-center gap-6 p-6 md:flex-row lg:col-span-2">
      <img src={user.avatar} alt={fullName(user)} className="h-24 w-24 shrink-0 rounded-full object-cover shadow-sm" />
      <div className="w-full flex-1 text-center sm:text-right">
        <h2 className="text-lg font-bold text-primaryHeading dark:text-white">
          <span className="text-button">{profileCompletion}%</span> من ملفك الشخصي مكتمل
        </h2>
        <p className="mb-4 text-xs text-gray-400 dark:text-card/60">أنت على وشك الانتهاء! القليل من الجهد الإضافي لتحقيق المثالية.</p>
        <div className="mb-4 h-2 w-full rounded-full bg-gray-100 dark:bg-input-dark">
          <div className="h-2 rounded-full bg-button transition-all duration-1000" style={{ width: `${profileCompletion}%` }} />
        </div>
        <Link to="/resume" className="group text-sm font-bold text-button transition duration-200 hover:text-button-hover">
          أكمل ملفك الشخصي <i className="fa-solid fa-heart text-[12px] transition-transform duration-300 group-hover:scale-125 group-hover:text-red-400" />
        </Link>
      </div>
      <div className="flex shrink-0 gap-4">
        {profileStats.map((stat) => (
          <div key={stat.label} className="min-w-[80px] rounded border border-gray-100 bg-input p-2 text-center dark:border-card-dark dark:bg-input-dark">
            <i className={`${stat.icon} mb-1 block`} />
            <span className="block font-bold text-gray-700 dark:text-card">{stat.value}</span>
            <span className="text-[10px] text-gray-400 dark:text-card/40">{stat.label}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function MessagesPreview() {
  return (
    <Panel className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-50 p-5 dark:border-card-dark">
        <h3 className="text-base font-bold text-gray-800 dark:text-white">الرسائل</h3>
        <Link to="/dashboard/messages" className="text-xs font-bold text-button transition duration-200 hover:text-button-hover">
          المزيد <i className="fas fa-chevron-left mr-1" />
        </Link>
      </div>
      <ul className="custom-scrollbar h-[380px] divide-y divide-gray-50 overflow-y-auto dark:divide-card-dark">
        {recentMessages.map((msg) => (
          <li key={msg.name}>
            <Link to="/dashboard/messages" className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50 dark:hover:bg-input-dark">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm ${msg.bg}`}>
                {msg.logo ? <img src={msg.logo} alt={msg.name} className="h-7 w-7 object-contain" /> : <span className="text-[10px] font-bold text-white">{msg.badge}</span>}
              </span>
              <span className="min-w-0 flex-1">
                <span className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-800 dark:text-card">{msg.name}</span>
                  <span className="text-[10px] text-gray-400 dark:text-card/40">منذ 15 دقيقة</span>
                </span>
                <span className="block truncate text-[11px] text-gray-500 dark:text-card/60">{msg.text}</span>
              </span>
              {msg.unread && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">{msg.unread}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function SavedJobs() {
  return (
    <Panel className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-bold text-primaryHeading dark:text-white">الوظائف المحفوظة</h3>
        <Link to="/jobs" className="text-xs font-bold text-button transition duration-200 hover:text-button-hover">
          عرض الكل
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {savedJobs.map((job) => (
          <li key={job.title} className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition-all hover:border-button dark:border-card-dark">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 dark:border-card-dark dark:bg-input-dark">
              <i className={`fa-solid ${job.icon} text-xl text-button`} />
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-700 dark:text-card">{job.title}</h4>
              <p className="text-[10px] text-gray-400 dark:text-card/40">{job.meta}</p>
            </div>
            <span
              className={`rounded-lg px-2 py-1 text-[9px] font-bold ${job.deadline ? 'bg-red-50 text-red-500 dark:bg-red-500/10' : 'bg-green-50 text-green-500 dark:bg-green-500/10'}`}
            >
              {job.deadline ?? 'متاح الآن'}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function Dashboard() {
  return (
    <div className="space-y-6 p-4 md:p-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ProfileCard />
        <ApplyStatusCard {...applyStatus} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <JobStatsChart stats={jobStats} series={jobSeries} />
        <MessagesPreview />
      </div>
      <SavedJobs />
    </div>
  )
}

export default Dashboard
