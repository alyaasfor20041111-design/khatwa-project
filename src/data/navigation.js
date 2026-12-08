export const mainLinks = [
  { to: '/', label: 'الرئيسية', icon: 'fa-house' },
  { to: '/jobs', label: 'البحث عن وظيفة', icon: 'fa-magnifying-glass' },
  { to: '/companies', label: 'الشركات', icon: 'fa-building' },
  { to: '/resume', label: 'إنشاء سيرة ذاتية', icon: 'fa-file-invoice' },
  { to: '/pricing', label: 'الأسعار', icon: 'fa-tags' },
  { to: '/blog', label: 'المدونة', icon: 'fa-blog' },
  { to: '/about', label: 'حول خطوة', icon: 'fa-circle-info' },
]

export const supportLinks = [
  { to: '/policy', label: 'السياسة والخصوصية', icon: 'fa-shield-halved' },
  { to: '/dashboard', label: 'صاحب عمل', icon: 'fa-briefcase' },
  { to: '/contact', label: 'التواصل معنا', icon: 'fa-phone' },
  { to: '/help', label: 'مركز المساعدة', icon: 'fa-headset' },
]

export const footerColumns = [
  {
    title: 'الشركة',
    links: [
      { to: '/about', label: 'عن خطوة' },
      { to: '/about', label: 'فريق العمل' },
      { to: '/jobs', label: 'الوظائف المتاحة' },
      { label: 'الصحافة' },
    ],
  },
  {
    title: 'الخدمات',
    links: [
      { to: '/jobs', label: 'البحث عن وظيفة' },
      { to: '/resume', label: 'بناء سيرة ذاتية' },
      { label: 'تحليل الملف الشخصي' },
      { to: '/companies', label: 'لأصحاب الشركات' },
    ],
  },
  {
    title: 'الدعم',
    links: [
      { to: '/help', label: 'مركز المساعدة' },
      { to: '/contact', label: 'تواصل معنا' },
      { to: '/help', label: 'الأسئلة الشائعة' },
      { label: 'المجتمع' },
    ],
  },
]

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'fa-linkedin-in' },
  { label: 'X', href: 'https://x.com', icon: 'fa-x-twitter' },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: 'fa-instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com', icon: 'fa-tiktok' },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: 'fa-youtube' },
  { label: 'Discord', href: 'https://discord.com', icon: 'fa-discord' },
]

export const quickContacts = [
  { label: 'واتساب الدعم', href: 'https://wa.me/', icon: 'fa-whatsapp', className: 'bg-green-500/10 text-green-600 hover:bg-green-500 dark:text-green-400' },
  { label: 'قناة التليجرام', href: 'https://t.me/', icon: 'fa-telegram', className: 'bg-blue-500/10 text-blue-600 hover:bg-blue-500 dark:text-blue-400' },
]

export const legalLinks = [
  { to: '/policy', label: 'Privacy Policy' },
  { label: 'Terms of Service' },
  { label: 'Cookies' },
]
