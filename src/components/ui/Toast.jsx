const tones = {
  success: { icon: 'fa-check text-green-500', bg: 'bg-green-50 dark:bg-green-500/10' },
  error: { icon: 'fa-xmark text-red-500', bg: 'bg-red-50 dark:bg-red-500/10' },
  info: { icon: 'fa-info text-button', bg: 'bg-button/10' },
}

function Toast({ toast }) {
  const tone = tones[toast?.tone ?? 'success']

  return (
    <div
      role="status"
      className={`fixed top-10 left-1/2 z-[110] -translate-x-1/2 transition-all duration-500 ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-10 opacity-0'}`}
    >
      <div className="flex items-center gap-4 rounded-xl border border-gray-50 bg-white px-8 py-4 shadow-2xl dark:border-border-dark dark:bg-surface-dark">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${tone.bg}`}>
          <i className={`fa-solid ${tone.icon} animate-bounce text-lg`} />
        </span>
        <div>
          {toast?.title && <h4 className="text-sm font-bold text-primaryHeading dark:text-white">{toast.title}</h4>}
          <p className={toast?.title ? 'text-[11px] text-gray-400' : 'text-sm font-bold text-primaryHeading dark:text-white'}>{toast?.message}</p>
        </div>
      </div>
    </div>
  )
}

export default Toast
