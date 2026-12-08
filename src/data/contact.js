const tile = 'pointer-events-auto absolute inline-flex items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-slate-200/90 transition hover:-translate-y-1 hover:shadow-xl dark:bg-surface-dark dark:ring-border-dark'

export const floatingSocials = [
  { label: 'Instagram', href: 'https://www.instagram.com', icon: 'fa-instagram text-xl text-[#E1306C]', className: `${tile} top-5 left-[10rem] z-20 h-10 w-10 -rotate-12` },
  { label: 'Telegram', href: 'https://t.me', icon: 'fa-telegram text-lg text-[#229ED9]', className: `${tile} top-[5.25rem] left-3 z-30 h-9 w-9 rotate-[11deg]` },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: 'fa-youtube text-2xl text-[#FF0000]', className: `${tile} top-[9.5rem] left-[11.5rem] z-[25] h-11 w-11 -rotate-[5deg]` },
  { label: 'WhatsApp', href: 'https://wa.me/', icon: 'fa-whatsapp text-lg text-[#25D366]', className: `${tile} top-[15.75rem] left-4 z-40 h-9 w-9 rotate-[6deg]` },
  { label: 'Facebook', href: 'https://www.facebook.com', icon: 'fa-facebook-f text-xl text-[#1877F2]', className: `${tile} right-2 bottom-[5.75rem] h-10 w-10 -rotate-[9deg]` },
]

export const contactDetails = [
  { icon: 'fa-location-dot', text: '1500 Marilla St, Dallas, TX 75201' },
  { icon: 'fa-envelope', text: 'support@khotwa.com', href: 'mailto:support@khotwa.com' },
]

export const contactFields = [
  { name: 'firstName', label: 'الاسم الأول', placeholder: 'أحمد', type: 'text', half: true },
  { name: 'lastName', label: 'اسم العائلة', placeholder: 'العلي', type: 'text', half: true },
  { name: 'email', label: 'البريد الإلكتروني', placeholder: 'name@example.com', type: 'email' },
  { name: 'subject', label: 'الموضوع', placeholder: 'كيف يمكننا مساعدتك؟', type: 'text' },
]
