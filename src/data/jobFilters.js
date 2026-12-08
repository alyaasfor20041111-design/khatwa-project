export const locations = ['الرياض', 'جدة', 'الدمام', 'القاهرة', 'أبوظبي', 'عمّان'].map((city) => ({ value: city, label: city }))

export const sortOptions = [
  { value: 'recent', label: 'الأحدث تاريخاً' },
  { value: 'salary', label: 'الأعلى راتباً' },
  { value: 'title', label: 'الاسم أبجدياً' },
]

export const filterGroups = [
  { key: 'languages', title: 'لغة العمل', type: 'checkbox', open: true, options: [{ value: 'ar', label: 'العربية' }, { value: 'en', label: 'الإنجليزية' }] },
  { key: 'posted', title: 'تاريخ النشر', type: 'radio', options: [{ value: 'any', label: 'أي تاريخ' }, { value: '1', label: 'آخر 24 ساعة' }, { value: '7', label: 'آخر 7 أيام' }, { value: '30', label: 'آخر 30 يوماً' }] },
  { key: 'education', title: 'المستوى التعليمي', type: 'checkbox', options: ['دبلوم', 'بكالوريوس', 'ماجستير'].map((v) => ({ value: v, label: v })) },
  { key: 'jobType', title: 'نوع الوظيفة', type: 'checkbox', options: ['دوام كامل', 'دوام جزئي', 'عقد'].map((v) => ({ value: v, label: v })) },
  { key: 'distance', title: 'المسافة', type: 'radio', options: [{ value: '10', label: 'أقل من 10 كم' }, { value: '50', label: 'أقل من 50 كم' }, { value: 'any', label: 'أي مسافة' }] },
  { key: 'workMode', title: 'أنماط العمل', type: 'checkbox', options: ['عن بُعد', 'حضوري', 'هجين'].map((v) => ({ value: v, label: v })) },
]

export const emptyFilters = { languages: [], posted: 'any', education: [], jobType: [], distance: 'any', workMode: [] }
