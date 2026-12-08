export const notificationFilters = [
  { value: 'all', label: 'الكل' },
  { value: 'new-job', label: 'وظيفة جديدة' },
  { value: 'message', label: 'الرسائل' },
  { value: 'apply-result', label: 'نتائج التقديم' },
]

export const categoryBadges = {
  message: { label: 'رسالة', className: 'border-red-100 bg-red-50 text-red-500 dark:border-red-500/20 dark:bg-red-500/10' },
  'apply-result': { label: 'نتائج التقديم', className: 'border-green-100 bg-green-50 text-green-500 dark:border-green-500/20 dark:bg-green-500/10' },
  'new-job': { label: 'وظيفة جديدة', className: 'border-blue-100 bg-blue-50 text-blue-500 dark:border-blue-500/20 dark:bg-blue-500/10' },
}

export const notifications = [
  { id: 1, category: 'message', starred: false, time: '22:14 AM', text: ['بدأت', { bold: 'Prime Works Ltd' }, 'بمتابعة ملفك الشخصي. قم بزيارة صفحتهم لمشاهدة أحدث الوظائف.'] },
  { id: 2, category: 'apply-result', starred: true, time: '21:30 PM', text: ['تم إرسال سيرتك الذاتية بنجاح لشركة', { bold: 'Tech Nova Inc.' }, 'سنتواصل معك قريباً عبر البريد.'] },
  { id: 3, category: 'message', starred: false, time: '20:45 PM', text: ['ملفك الشخصي مكتمل تقريباً! أضف بضع تفاصيل لزيادة ظهورك أمام الشركات بنسبة', { accent: '50%' }, '.'] },
  { id: 4, category: 'apply-result', starred: false, time: '19:20 PM', text: ['خبر رائع! شركة', { bold: 'Global Solutions' }, 'ترغب في تحديد موعد مقابلة معك لوظيفة مصمم.'] },
  { id: 5, category: 'new-job', starred: false, time: '18:15 PM', text: ['فرصة مثيرة! تم نشر وظيفة', { bold: "'Digital Marketing Specialist'" }, 'في Bright Solutions Group.'] },
  { id: 6, category: 'message', starred: true, time: '17:40 PM', text: ['لديك عرض وظيفي مباشر من', { bold: 'Innova Tech' }, '. يرجى مراجعة تفاصيل العرض في صندوق الوارد.'] },
  { id: 7, category: 'new-job', starred: false, time: '01:10 AM', text: ['بدأ التوظيف لوظيفة', { bold: "'HR Specialist'" }, 'في مجموعة المجد التجارية. التقديم متاح لنهاية الأسبوع.'] },
  { id: 8, category: 'apply-result', starred: false, time: '16:10 PM', text: ['نأسف، قررت شركة', { bold: 'Creative Agency' }, 'المضي قدماً مع مرشح آخر. نتمنى لك التوفيق.'] },
  { id: 9, category: 'message', starred: false, time: '14:55 PM', text: ['تنبيه أمني: تم تسجيل الدخول لحسابك من متصفح جديد في', { bold: 'القاهرة، مصر' }, '. هل كنت أنت؟'] },
  { id: 10, category: 'new-job', starred: false, time: '12:00 AM', text: ['تعلن', { bold: 'CyberGuard Security' }, 'عن حاجتها لـ', { accent: "'Cybersecurity Analyst'" }, '. انضم لأقوى فريق أمني.'] },
  { id: 11, category: 'apply-result', starred: false, time: '12:30 PM', text: ['شركة', { bold: 'NextGen Labs' }, 'أرسلت لك اختباراً تقنياً. لديك', { accent: '48 ساعة' }, 'لإكماله. بالتوفيق!'] },
  { id: 12, category: 'message', starred: false, time: '11:15 AM', text: ['نصيحة: تحديث مهاراتك في البرمجة يزيد من فرص توظيفك بنسبة', { accent: '30%' }, 'خلال هذا الشهر.'] },
  { id: 13, category: 'new-job', starred: false, time: '04:00 AM', text: ['شركة كبرى تطلب', { bold: "'Full Stack Engineer'" }, 'للعمل', { accent: 'عن بعد' }, 'بنظام الدوام الكامل. لا تفوت الفرصة!'] },
  { id: 14, category: 'apply-result', starred: true, time: '09:00 AM', text: ['رائع! تم تأهلك للمقابلة النهائية مع المدير التنفيذي لشركة', { bold: 'Prime Works' }, '.'] },
  { id: 15, category: 'message', starred: false, time: '07:45 AM', text: ['شكراً لزيارتك معرض التوظيف الافتراضي. تم إرسال كتيب الشركات المشاركة إلى بريدك.'] },
  { id: 16, category: 'new-job', starred: false, time: '05:15 AM', text: ['وظيفة', { bold: "'Technical Project Manager'" }, 'شاغرة الآن في', { bold: 'Visionary Systems' }, '. اطلع على المهام وقدم الآن.'] },
]
