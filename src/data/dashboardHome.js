export const profileCompletion = 75

export const profileStats = [
  { icon: 'fa-regular fa-eye text-button', value: 5, label: 'مشاهدة' },
  { icon: 'fa-regular fa-heart text-red-400', value: 10, label: 'إعجاب' },
]

export const applyStatus = {
  period: 'يناير 2025',
  items: [
    { label: 'قيد المراجعة', value: 8, color: '#2D534C' },
    { label: 'مقبول', value: 4, color: '#14D1B1' },
    { label: 'مرفوض', value: 3, color: '#21EAC8', danger: true },
  ],
}

export const jobSeries = [
  { key: 'views', label: 'مشاهدات الوظيفة', color: '#2D534C' },
  { key: 'applied', label: 'الوظائف المتقدم لها', color: '#21EAC8' },
]

export const jobStats = {
  week: {
    label: 'أسبوع',
    caption: 'عرض إحصائيات التوظيف لـ 19-25 يوليو',
    labels: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    views: [800, 1900, 2400, 2100, 4100, 3800, 5000],
    applied: [600, 1400, 1600, 1900, 3200, 4500, 4900],
  },
  month: {
    label: 'شهر',
    caption: 'إحصائيات شهر يوليو 2025',
    labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
    views: [5000, 8500, 7000, 12000],
    applied: [4000, 7000, 11000, 9000],
  },
  year: {
    label: 'سنة',
    caption: 'إحصائيات السنوات الأخيرة',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    views: [40000, 70000, 65000, 95000, 110000],
    applied: [30000, 55000, 60000, 80000, 105000],
  },
}

export const recentMessages = [
  { name: 'جولدن دكس', text: 'فرص مهنية مثيرة بانتظارك! نحن نوظف الآن...', unread: 5, badge: 'GOLD', bg: 'bg-black border border-gray-800 dark:border-card-dark' },
  {
    name: 'ماكدونالدز',
    text: 'نحن نبحث عن أفراد ديناميكيين للانضمام إلى فريقنا...',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg',
    bg: 'bg-[#FFBC0D]',
  },
  {
    name: 'ناسا',
    text: 'هل أنت مستعد لنقل مسيرتك المهنية إلى المستوى التالي؟',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg',
    bg: 'bg-[#0B3D91]',
  },
]

export const savedJobs = [
  { title: 'مطور واجهات Full-stack', meta: 'دوام كامل • دبي', icon: 'fa-laptop-code', deadline: 'يومين للتقديم' },
  { title: 'أخصائي تسويق رقمي', meta: 'عن بعد • الرياض', icon: 'fa-chart-line' },
  { title: 'محلل بيانات نظم', meta: 'دوام كامل • الدوحة', icon: 'fa-database', deadline: 'أسبوع للتقديم' },
  { title: 'مصمم هويات بصرية', meta: 'عمل حر • عن بعد', icon: 'fa-pen-nib' },
  { title: 'مدير مشاريع تقنية', meta: 'دوام كامل • القاهرة', icon: 'fa-list-check', deadline: '4 أيام للتقديم' },
  { title: 'مهندس أمن سيبراني', meta: 'دوام جزئي • الكويت', icon: 'fa-shield-halved' },
]
