const unsplash = (id, w = 200) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

export const latestJobs = [
  { id: 1, company: 'Pizza Home', title: 'محاسب مالي معتمد', badge: '$4500 - $6000', accent: 'emerald', logo: unsplash('1513104890138-7c749659a591'), type: 'دوام كامل', level: 'خبرة 3 سنوات', location: 'بيروت، لبنان', hours: '8 س / يومياً' },
  { id: 2, company: 'ليزات للأزياء', title: 'مصمم أزياء عصري', badge: '$3000 - $5500', accent: 'purple', logo: unsplash('1539109136881-3be0616acf4b'), type: 'عن بعد', level: 'ناشئ', location: 'عمان، الأردن', hours: 'دوام مرن' },
  { id: 3, company: 'الحلم العقاري', title: 'مستشار عقاري', badge: '$5000 + عمولة', accent: 'amber', logo: unsplash('1560518883-ce09059eeffa'), type: 'دوام كامل', level: 'خبير', location: 'دبي، الإمارات', hours: '10 ص - 6 م' },
  { id: 4, company: 'تيك سوليوشنز', title: 'مطور Full-Stack', badge: '$6000 - $8500', accent: 'blue', logo: unsplash('1498050108023-c5249f4df085'), type: 'عن بعد', level: 'خبير', location: 'الدوحة، قطر', hours: '8 س / يومياً' },
  { id: 5, company: 'مستشفى النخبة', title: 'طبيب أخصائي باطنة', badge: '$7000 - $9000', accent: 'rose', logo: unsplash('1519494026892-80bbd2d6fd0d'), type: 'دوام كامل', level: 'خبير جداً', location: 'الكويت العاصمة', hours: 'بنظام المناوبة' },
  { id: 6, company: 'وكالة كرييتف', title: 'مدير حملات تسويقية', badge: '$2500 - $4000', accent: 'indigo', logo: unsplash('1551434678-e076c223a692'), type: 'دوام جزئي', level: 'متوسط الخبرة', location: 'مسقط، عمان', hours: '5 س / يومياً' },
]

export const featuredOffers = [
  { id: 7, company: 'كيكتنا', title: 'مسؤول مبيعات', badge: 'متوفر الآن', accent: 'emerald', logo: unsplash('1578985545062-69928b1d9587', 400), type: 'دوام جزئي', level: 'حديث الرفع', location: 'عمان، الأردن', hours: '12 س / يومياً' },
  { id: 8, company: 'LPOV', title: 'أخصائي مبيعات', badge: 'فرصة مميزة', accent: 'purple', logo: unsplash('1557838923-2985c318be48', 400), type: 'دوام كامل', level: 'عمان', location: 'عمان، الأردن', hours: '12 س / يومياً' },
  { id: 9, company: 'مزايا', title: 'محاسب مالي', badge: 'مطلوب فوراً', accent: 'amber', logo: unsplash('1460925895917-afdab827c52f', 400), type: 'دوام كامل', level: 'خبير', location: 'عمان، الأردن', hours: '12 س / يومياً' },
]
