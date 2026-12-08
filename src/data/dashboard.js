import avatar from '../assets/images/resume/profile.png'

export const currentUser = { firstName: 'أحمد', lastName: 'العلي', email: 'ahmedalali@gmail.com', avatar }

export const fullName = (user) => `${user.firstName} ${user.lastName}`

export const dashboardLinks = [
  { to: '/dashboard', label: 'لوحة التحكم', icon: 'fa-border-all' },
  { to: '/dashboard/post-job', label: 'نشر وظيفة', icon: 'fa-briefcase' },
  { to: '/resume', label: 'ملفي الشخصي', icon: 'fa-user' },
  { to: '/dashboard/notifications', label: 'الإشعارات', icon: 'fa-bell', badge: 3 },
  { to: '/dashboard/messages', label: 'الرسائل', icon: 'fa-comment-dots', badge: 5 },
  { to: '/dashboard/settings', label: 'إعدادات الحساب', icon: 'fa-sliders' },
  { to: '/dashboard/activity', label: 'النشاط', icon: 'fa-chart-line' },
]
