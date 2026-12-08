const shapes = [
  "M12 28h5v8h-5zm10.5-8h5v16h-5zm10 5h5v11h-5",
  "M24 14c-6 0-10 5-10 11s4 11 10 11 10-5 10-11-4-11-10-11zm0 6a5 5 0 0 1 5 5 5 5 0 0 1-10 0 5 5 0 0 1 5-5z",
  "M12 26c4-8 8-8 12 0s8 8 12 0c2-4 4-4 6 0v6H12v-6z",
  "M14 30V18h4v12h-4zm8-6V18h4v12h-4zm8 4V18h4v12h-4",
  "M24 12l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1 3-8z",
  "M24 10l9 5v10l-9 5-9-5V15l9-5zm0 4.5L18 18v6l6 3.3 6-3.3v-6l-6-3.5z",
  "M24 14l-8 14h16L24 14zm0 5.2L27.8 26h-7.6L24 19.2z",
  "M26 12h-4l-2 10h8l-2-10zm-1 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  "M16 34V16h4v18h-4zm6-8V16h4v10h-4zm6-5V16h4v15h-4",
  "M18 24c0-4 2.5-6 6-6s6 2 6 6-2.5 7-6 7-6-3-6-7zm6-9a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  "M24 12l8 12-8 12-8-12 8-12z",
  "M24 13l2.2 6.2 6.6.5-5 4.4 1.5 6.4L24 23.5l-5.3 3.2 1.5-6.4-5-4.4 6.6-.5L24 13z"
]

function CompanyLogo({ id, className = 'h-14 w-14' }) {
  const gradient = `company-logo-${id}`

  return (
    <svg className={`shrink-0 rounded-2xl shadow-sm ring-1 ring-slate-900/10 ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5eead4" />
          <stop offset="0.45" stopColor="#44EDD1" />
          <stop offset="1" stopColor="#1e4d47" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${gradient})`} />
      <path fill="#fff" fillOpacity="0.92" d={shapes[(id - 1) % shapes.length]} />
    </svg>
  )
}

export default CompanyLogo
