const brands = [
  [['instagram'], 'fa-brands fa-instagram text-pink-500'],
  [['facebook', 'fb.com'], 'fa-brands fa-facebook text-blue-700'],
  [['linkedin'], 'fa-brands fa-linkedin text-blue-600'],
  [['twitter', 'x.com'], 'fa-brands fa-x-twitter text-black dark:text-white'],
  [['tiktok'], 'fa-brands fa-tiktok text-black dark:text-white'],
  [['github'], 'fa-brands fa-github text-gray-800 dark:text-white'],
  [['drive.google'], 'fa-brands fa-google-drive text-yellow-500'],
  [['figma'], 'fa-brands fa-figma text-purple-500'],
  [['behance'], 'fa-brands fa-behance text-blue-500'],
  [['dribbble'], 'fa-brands fa-dribbble text-pink-400'],
  [['youtube', 'youtu.be'], 'fa-brands fa-youtube text-red-600'],
  [['whatsapp', 'wa.me'], 'fa-brands fa-whatsapp text-green-500'],
  [['telegram', 't.me'], 'fa-brands fa-telegram text-blue-400'],
]

export const normalizeUrl = (url) => (url.startsWith('http') ? url : `https://${url}`)

export function linkIcon(url) {
  const u = url.toLowerCase()
  return brands.find(([keys]) => keys.some((k) => u.includes(k)))?.[1] ?? 'fa-solid fa-link text-button'
}

export function linkName(url) {
  if (url.includes('drive.google')) return 'Google Drive'
  try {
    const domain = new URL(url).hostname.replace('www.', '').split('.')[0]
    return domain.charAt(0).toUpperCase() + domain.slice(1)
  } catch {
    return 'رابط'
  }
}
