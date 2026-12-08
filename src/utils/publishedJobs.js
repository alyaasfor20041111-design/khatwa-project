import { employmentTypes, experienceLevels } from '../data/postJob'
import { jobListings } from '../data/jobListings'

const PUBLISHED_KEY = 'khattwa-published-jobs'
const labelOf = (list, id) => list.find((item) => item.id === id)?.label

const readPublished = () => {
  try {
    const rows = JSON.parse(localStorage.getItem(PUBLISHED_KEY) || '[]')
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

export function publishJob(form) {
  const published = readPublished()
  const id = Math.max(jobListings.length, ...published.map((p) => p.id)) + 1
  localStorage.setItem(PUBLISHED_KEY, JSON.stringify([...published, { ...form, id, publishedAt: Date.now() }]))
  return id
}

function aboutCompany(sector, location, title, category) {
  const role = title ? `المسمى المعروض هو «${title}»` : 'تفاصيل الدور مبيّنة في أقسام الإعلان أعلاه'
  const categoryNote = category ? `، ضمن تصنيف «${category}»` : ''
  if (!sector)
    return 'لم يُرفق اسم جهة عمل واضح أو نبذة تعريفية عن الشركة مع هذا الإعلان. راجع «النظرة العامة» و«الوصف الوظيفي» لفهم ما يُتوقع من الدور، واستخدم التواصل عبر المنصة لطلب تفاصيل المنشأة قبل المضي قدمًا.'
  const place = location ? ` من موقع العمل المذكور (${location})` : ''
  return `«${sector}» جهة يُعلَن عن فرصة عمل لديها${place}. لم يُرفق وصف تعريفي مطوّل من صاحب العمل، لذا تعتمد القراءة الأولى على «النظرة العامة» و«الوصف الوظيفي». ${role}${categoryNote}. لأي معلومات إضافية استخدم التواصل عبر المنصة أو خطوة التقديم لطرح أسئلة محددة.`
}

function toJob(p) {
  const tags = p.employment.map((id) => labelOf(employmentTypes, id)).filter(Boolean)
  const location = [p.locCity, p.locCountry].map((x) => x.trim()).filter(Boolean).join('، ')
  const description = p.jobDescription.trim()
  const sector = p.sector.trim()
  const salaryValue = Number(p.salaryAmount) || 0

  return {
    id: p.id,
    title: p.jobTitle.trim() || 'وظيفة',
    company: sector || 'صاحب عمل',
    companyVerified: false,
    location: location || '—',
    salary: salaryValue && p.salaryDisplay ? `${salaryValue} ر.س / شهريًا` : 'حسب الاتفاق',
    roleIcon: 'default',
    tags: tags.length ? tags : ['دوام كامل'],
    posted: 'الآن',
    employmentType: tags[0] ?? 'دوام كامل',
    experience: labelOf(experienceLevels, p.experience) ?? 'غير محدد',
    overview: description.length > 220 ? `${description.slice(0, 220)}…` : description,
    description: [description],
    offers: ['راجع التفاصيل مع صاحب العمل عبر المنصة.'],
    aboutCompany: aboutCompany(sector, location, p.jobTitle.trim(), p.jobCategory),
    languages: ['ar'],
    postedDays: 0,
    education: [p.fieldEducation.trim() || 'غير محدد'],
    distanceKm: 0,
    salaryValue,
  }
}

export const getAllJobs = () => [...readPublished().reverse().map(toJob), ...jobListings]
