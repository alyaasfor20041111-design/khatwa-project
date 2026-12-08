export const personalFields = [
  { key: 'firstName', label: 'الاسم الأول' },
  { key: 'lastName', label: 'الكنية' },
  { key: 'email', label: 'البريد الإلكتروني', type: 'email' },
  { key: 'mobile', label: 'رقم الهاتف', type: 'tel' },
  { key: 'birthYear', label: 'سنة الميلاد' },
  { key: 'city', label: 'المدينة' },
]

export const personalChoices = [
  { key: 'marital', label: 'الحالة الاجتماعية', options: ['متزوج', 'أعزب'] },
  { key: 'gender', label: 'الجنس', options: ['ذكر', 'أنثى'] },
]

export const degrees = ['دكتوراه', 'ماجستير', 'بكالوريوس']

export const contractTypes = ['دوام كامل', 'دوام جزئي', 'عن بعد', 'تدريب']
export const seniorityLevels = ['مبتدئ', 'أخصائي', 'مدير']

export const benefitOptions = [
  { value: 'فرصة ترقية', label: 'فرصة ترقية (Promotion Opportunity)' },
  { value: 'مواصلات', label: 'توفير مواصلات (Transportation Service)' },
  { value: 'ساعات عمل مرنة', label: 'ساعات عمل مرنة (Flexible Hours)' },
  { value: 'تأمين', label: 'تأمين (Insurance)' },
]

export const resumeUrl = 'khatwa.com/u/LF-8752322'

export const emptyResume = {
  personal: null,
  bio: '',
  skills: [],
  experience: null,
  education: null,
  links: [],
  languages: [],
  prefs: { categories: [], contracts: [], seniority: [] },
  benefits: [],
  fileName: '',
  linkCopied: false,
}

export const completionTasks = [
  { key: 'personal', text: 'أضف معلوماتك الشخصية', points: 15, done: (r) => Boolean(r.personal) },
  { key: 'bio', text: 'اكتب نبذة عنك', points: 10, done: (r) => Boolean(r.bio) },
  { key: 'skills', text: 'أضف مهاراتك المهنية', points: 10, done: (r) => r.skills.length > 0 },
  { key: 'experience', text: 'أضف الخبرة العملية', points: 15, done: (r) => Boolean(r.experience) },
  { key: 'education', text: 'أضف مؤهلك العلمي', points: 10, done: (r) => Boolean(r.education) },
  { key: 'links', text: 'أضف روابط أعمالك', points: 5, done: (r) => r.links.length > 0 },
  { key: 'languages', text: 'أضف اللغات', points: 5, done: (r) => r.languages.length > 0 },
  { key: 'prefs', text: 'حدد تفضيلات الوظيفة', points: 5, done: (r) => Object.values(r.prefs).some((list) => list.length) },
  { key: 'benefits', text: 'اختر المميزات المفضلة', points: 5, done: (r) => r.benefits.length > 0 },
  { key: 'file', text: 'ارفع ملف السيرة الذاتية', points: 15, done: (r) => Boolean(r.fileName) },
  { key: 'link', text: 'انسخ رابط سيرتك', points: 5, done: (r) => r.linkCopied },
]
