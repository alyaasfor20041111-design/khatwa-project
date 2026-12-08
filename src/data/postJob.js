export const jobCategories = ['تصميم وتجربة مستخدم', 'تطوير برمجيات', 'تسويق']
export const orgLevels = ['متوسطة', 'صغيرة', 'كبيرة']
export const countries = ['السعودية', 'الإمارات العربية المتحدة', 'قطر', 'الكويت', 'البحرين', 'عُمان', 'مصر', 'الأردن', 'لبنان', 'العراق', 'المغرب', 'تونس', 'الجزائر', 'فلسطين', 'اليمن', 'سوريا', 'السودان', 'ليبيا', 'أخرى']

export const employmentTypes = [
  { id: 'emp-ft', label: 'دوام كامل' },
  { id: 'emp-pt', label: 'دوام جزئي' },
  { id: 'emp-rm', label: 'عن بُعد' },
  { id: 'emp-in', label: 'تدريب تعاوني' },
]

export const benefits = [
  { id: 'bf-pr', label: 'فرص ترقية' },
  { id: 'bf-tr', label: 'مواصلات' },
  { id: 'bf-fl', label: 'ساعات مرنة' },
  { id: 'bf-in', label: 'تأمين طبي' },
]

export const genders = [
  { id: 'f', label: 'أنثى' },
  { id: 'm', label: 'ذكر' },
  { id: 'a', label: 'لا يهم' },
]

export const experienceLevels = [
  { id: 'ex-0', label: 'بدون خبرة' },
  { id: 'ex-1', label: 'أقل من سنة' },
  { id: 'ex-13', label: '1–3 سنوات' },
  { id: 'ex-3', label: 'أكثر من 3 سنوات' },
]

export const completionRequirements = [
  { id: 'cr-bg', label: 'التحقق من الخلفية مطلوب' },
  { id: 'cr-dis', label: 'توظيف ذوي الإعاقة ممكن' },
]

export const softSkills = [
  { id: 'ss-conflict', label: 'حل النزاعات' },
  { id: 'ss-team', label: 'العمل الجماعي' },
  { id: 'ss-present', label: 'العرض والتقديم' },
]

export const languageLevels = ['ممتاز', 'جيد جدًا', 'جيد']
export const skillLevels = ['متوسط', 'متقدم']
export const travelOptions = ['نادرًا', 'أحيانًا', 'متكرر']

export const DESCRIPTION_MAX = 512

const emptyJob = {
  jobTitle: '',
  jobCategory: jobCategories[0],
  sector: '',
  orgLevel: orgLevels[0],
  employment: [],
  locCountry: '',
  locCity: '',
  salaryAmount: '',
  salaryDisplay: false,
  benefits: [],
  ageMin: '18',
  ageMax: '',
  gender: 'a',
  experience: 'ex-1',
  completion: ['cr-dis'],
  fieldStudy: '',
  fieldEducation: '',
  language: '',
  languageLevel: languageLevels[0],
  skill: '',
  skillLevel: skillLevels[0],
  softSkills: ['ss-team'],
  workHours: '',
  travel: travelOptions[0],
  jobDescription: '',
}

export const newJob = emptyJob

export const sampleJob = {
  ...emptyJob,
  jobTitle: 'مصمم واجهات مستخدم',
  locCountry: 'السعودية',
  locCity: 'الرياض',
  salaryDisplay: true,
  ageMin: '21',
  gender: 'f',
}
