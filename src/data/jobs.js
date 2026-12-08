const unsplash = (id, w = 200) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

export const latestJobs = [
  { id: 1, title: 'Pizza Home', subtitle: 'محاسب مالي معتمد', badge: '$4500 - $6000', accent: 'emerald', logo: unsplash('1513104890138-7c749659a591'), tags: ['دوام كامل', 'خبرة 3 سنوات'], location: 'بيروت، لبنان', hours: '8 س / يومياً' },
  { id: 2, title: 'ليزات للأزياء', subtitle: 'مصمم أزياء عصري', badge: '$3000 - $5500', accent: 'purple', logo: unsplash('1539109136881-3be0616acf4b'), tags: ['عن بعد', 'ناشئ'], location: 'عمان، الأردن', hours: 'دوام مرن' },
  { id: 3, title: 'الحلم العقاري', subtitle: 'مستشار عقاري', badge: '$5000 + عمولة', accent: 'amber', logo: unsplash('1560518883-ce09059eeffa'), tags: ['دوام كامل', 'خبير'], location: 'دبي، الإمارات', hours: '10 ص - 6 م' },
  { id: 4, title: 'تيك سوليوشنز', subtitle: 'مطور Full-Stack', badge: '$6000 - $8500', accent: 'blue', logo: unsplash('1498050108023-c5249f4df085'), tags: ['عن بعد', 'خبير'], location: 'الدوحة، قطر', hours: '8 س / يومياً' },
  { id: 5, title: 'مستشفى النخبة', subtitle: 'طبيب أخصائي باطنة', badge: '$7000 - $9000', accent: 'rose', logo: unsplash('1519494026892-80bbd2d6fd0d'), tags: ['دوام كامل', 'خبير جداً'], location: 'الكويت العاصمة', hours: 'بنظام المناوبة' },
  { id: 6, title: 'وكالة كرييتف', subtitle: 'مدير حملات تسويقية', badge: '$2500 - $4000', accent: 'indigo', logo: unsplash('1551434678-e076c223a692'), tags: ['دوام جزئي', 'متوسط الخبرة'], location: 'مسقط، عمان', hours: '5 س / يومياً' },
]

export const featuredOffers = [
  { id: 7, title: 'كيكتنا', subtitle: 'مسؤول مبيعات', badge: 'متوفر الآن', accent: 'emerald', logo: unsplash('1578985545062-69928b1d9587', 400), tags: ['دوام جزئي', 'حديث الرفع'], location: 'عمان، الأردن', hours: '12 س / يومياً' },
  { id: 8, title: 'LPOV', subtitle: 'أخصائي مبيعات', badge: 'فرصة مميزة', accent: 'purple', logo: unsplash('1557838923-2985c318be48', 400), tags: ['دوام كامل', 'عمان'], location: 'عمان، الأردن', hours: '12 س / يومياً' },
  { id: 9, title: 'مزايا', subtitle: 'محاسب مالي', badge: 'مطلوب فوراً', accent: 'amber', logo: unsplash('1460925895917-afdab827c52f', 400), tags: ['دوام كامل', 'خبير'], location: 'عمان، الأردن', hours: '12 س / يومياً' },
]
