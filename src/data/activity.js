import { pexels, unsplash } from '../utils/media'

export const activityTabs = [
  { id: 'apply-status', label: 'حالة التقديم', icon: 'fa-clipboard-list' },
  { id: 'offered-job', label: 'العروض الوظيفية', icon: 'fa-file-invoice-dollar' },
  { id: 'saved-job', label: 'الوظائف المحفوظة', icon: 'fa-bookmark' },
  { id: 'followed-company', label: 'الشركات المتابعة', icon: 'fa-building' },
]

export const statusFilters = ['الكل', 'مقبول', 'قيد المراجعة', 'مرفوض', 'مقابلة']

export const statusStyles = {
  مقبول: 'border-button/30 text-button bg-button/5',
  مرفوض: 'border-red-200 text-red-500 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10',
  مقابلة: 'border-blue-200 text-blue-500 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10',
  'قيد المراجعة': 'border-orange-200 text-orange-500 bg-orange-50 dark:border-orange-500/30 dark:bg-orange-500/10',
  'عرض نشط': 'border-purple-200 text-purple-500 bg-purple-50 dark:border-purple-500/30 dark:bg-purple-500/10',
  محفوظة: 'border-gray-200 text-gray-500 bg-gray-50 dark:border-gray-500/30 dark:bg-gray-500/10',
  متابع: 'border-blue-200 text-blue-600 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10',
}

export const timelineSteps = [
  { title: 'تمت المقابلة التقنية', time: 'منذ 3 أيام', icon: 'fa-regular fa-circle-check text-gray-300 dark:text-card-dark', accent: 'border-r-button' },
  { title: 'تم القبول النهائي', time: 'الآن', icon: 'fa-solid fa-circle-check text-button', accent: 'border-r-green-500', note: 'تم قبول طلبك بنجاح، فريقنا سيتواصل معك.' },
]

export const activityItems = {
  'apply-status': [
    { id: 1, company: 'ديل للتكنولوجيا', role: 'مهندس بنية تحتية', status: 'مقبول', date: '2026-04-30', img: unsplash('1588702547919-26089e690ecc', 400), timeline: true },
    { id: 2, company: 'بيبسيكو', role: 'مدير سلسلة الإمداد', status: 'مرفوض', date: '2026-04-28', img: pexels('1267338', 400), timeline: true },
    { id: 3, company: 'مجموعة بي إم دبليو', role: 'مهندس أنظمة ذاتية القيادة', status: 'مقابلة', date: '2026-04-29', img: unsplash('1555215695-3004980ad54e', 400), timeline: true },
    { id: 7, company: 'أبل', role: 'مطور تطبيقات iOS', status: 'قيد المراجعة', date: '2026-04-27', img: unsplash('1611186871348-b1ce696e52c9', 400) },
    { id: 8, company: 'نتفليكس', role: 'مهندس برمجيات فيديو', status: 'مقبول', date: '2026-04-24', img: unsplash('1574375927938-d5a98e8ffe85', 400), timeline: true },
    { id: 60, company: 'أدوبي', role: 'مصمم واجهات مستخدم UX/UI', status: 'مقابلة', date: '2026-05-10', img: pexels('196644', 400), timeline: true },
    { id: 61, company: 'سبيس إكس', role: 'مهندس برمجيات طيران', status: 'قيد المراجعة', date: '2026-05-12', img: pexels('586030', 400) },
    { id: 62, company: 'سامسونج', role: 'مهندس تطوير أجهزة ذكية', status: 'مقبول', date: '2026-05-14', img: pexels('4065906', 400), timeline: true },
    { id: 63, company: 'أوراكل', role: 'مدير قواعد بيانات (DBA)', status: 'مرفوض', date: '2026-05-15', img: pexels('2881224', 400), timeline: true },
    { id: 64, company: 'فورد', role: 'مهندس ميكانيكا محركات', status: 'مقبول', date: '2026-05-16', img: pexels('190574', 400), timeline: true },
  ],
  'offered-job': [
    { id: 4, company: 'جوجل', role: 'مهندس خوارزميات بحث', status: 'عرض نشط', date: '2026-04-25', img: unsplash('1573164713714-d95e436ab8d6', 400) },
    { id: 12, company: 'سبوتيفاي', role: 'مهندس معالجة صوتيات', status: 'عرض نشط', date: '2026-04-22', img: unsplash('1614613535308-eb5fbd3d2c17', 400) },
    { id: 20, company: 'أمازون', role: 'مهندس حلول سحابية AWS', status: 'عرض نشط', date: '2026-04-21', img: pexels('1148820', 400) },
    { id: 30, company: 'إنفيديا (NVIDIA)', role: 'مهندس تعلم عميق (Deep Learning)', status: 'عرض نشط', date: '2026-05-01', img: pexels('8386440', 400) },
    { id: 32, company: 'أدوبي (Adobe)', role: 'مصمم تجربة مستخدم (UX Designer)', status: 'عرض نشط', date: '2026-05-03', img: pexels('196644', 400) },
    { id: 33, company: 'تيك توك', role: 'مهندس نظم توزيع محتوى (CDN)', status: 'عرض نشط', date: '2026-05-04', img: pexels('5077039', 400) },
  ],
  'saved-job': [
    { id: 5, company: 'أرامكو', role: 'مهندس بترول وكيمياء', status: 'محفوظة', date: '2026-04-20', img: pexels('257700', 400) },
    { id: 13, company: 'كراود سترايك', role: 'مهندس أمن سيبراني', status: 'محفوظة', date: '2026-04-19', img: pexels('60504', 400) },
    { id: 14, company: 'أوبر', role: 'محلل بيانات لوجستية', status: 'محفوظة', date: '2026-04-18', img: pexels('1051073', 400) },
    { id: 21, company: 'ميتا', role: 'مهندس واقع افتراضي', status: 'محفوظة', date: '2026-04-17', img: pexels('3761154', 400) },
    { id: 25, company: 'نيوم', role: 'مهندس طاقة متجددة', status: 'محفوظة', date: '2026-05-01', img: pexels('356036', 400) },
    { id: 26, company: 'تسلا', role: 'مهندس تصنيع روبوتات', status: 'محفوظة', date: '2026-05-03', img: pexels('2599244', 400) },
    { id: 27, company: 'مايكروسوفت', role: 'مطور ذكاء اصطناعي (AI)', status: 'محفوظة', date: '2026-05-05', img: pexels('373543', 400) },
    { id: 28, company: 'طيران الإمارات', role: 'محلل بيانات الطيران', status: 'محفوظة', date: '2026-05-06', img: pexels('2026324', 400) },
  ],
  'followed-company': [
    { id: 6, company: 'مايكروسوفت', role: 'تطوير البرمجيات', status: 'متابع', date: '2026-04-15', img: unsplash('1633419461186-7d40a38105ec', 400) },
    { id: 15, company: 'أدوبي', role: 'أدوات التصميم الرقمي', status: 'متابع', date: '2026-04-10', img: unsplash('1626785774573-4b799315345d', 400) },
    { id: 22, company: 'تسلا', role: 'تصنيع السيارات الكهربائية', status: 'متابع', date: '2026-04-05', img: unsplash('1617788138017-80ad40651399', 400) },
    { id: 23, company: 'سبيس إكس', role: 'استكشاف الفضاء والصواريخ', status: 'متابع', date: '2026-04-01', img: unsplash('1517976487492-5750f3195933', 400) },
  ],
}
