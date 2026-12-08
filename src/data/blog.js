import { square, unsplash } from '../utils/media'

export const featuredPosts = [
  { id: 1, title: 'فوائد العمل عن بعد', excerpt: 'العمل عن بعد يتيح مرونة كبيرة للموظفين ويزيد الإنتاجية ويقلل التكاليف، لكنه يتطلب انضباطاً ذاتياً عالياً.', category: 'نصائح مهنية', author: 'محمد علي', date: 'منذ يومين', image: unsplash('1522202176988-66273c2fd55f') },
  { id: 2, title: 'النمو الاقتصادي والعمل', excerpt: 'كيف تؤثر المتغيرات الاقتصادية العالمية على سوق العمل المحلي وكيف تستعد للوظائف المستقبلية.', category: 'اقتصاد', author: 'سارة أحمد', date: 'منذ 3 أيام', image: unsplash('1460925895917-afdab827c52f') },
  { id: 3, title: 'أهم رواد منصات العمل', excerpt: 'تعرف على الشخصيات الملهمة التي غيرت مفهوم التوظيف الرقمي في المنطقة العربية.', category: 'رواد الأعمال', author: 'خالد محمود', date: 'منذ أسبوع', image: unsplash('1521737604893-d14cc237f11d') },
]

export const blogSections = [
  { id: 'start', label: 'الكل', icon: 'fa-list' },
  { id: 'featured', label: 'مدونتنا', icon: 'fa-blog' },
  { id: 'first-job', label: 'أول وظيفة', icon: 'fa-briefcase' },
  { id: 'writers', label: 'أهم الكتاب', icon: 'fa-pen-fancy' },
  { id: 'posts', label: 'كل المنشورات', icon: 'fa-table-cells' },
]

const avatar = (name) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`

export const writers = [
  { name: 'محمد عليوي', role: 'رئيس قسم الآداب', photo: square('1539571696357-5a69c17a67c6', 128), avatar: avatar('Mohamed Ali') },
  { name: 'مرام جميل', role: 'دكتوراه في علم النفس', photo: square('1494790108377-be9c29b29330', 128), avatar: avatar('Maram Jamil') },
  { name: 'آية محمد', role: 'رئيس قسم المعلوماتية', photo: square('1438761681033-6461ffad8d80', 128), avatar: avatar('Aya Mohamed') },
  { name: 'علي لجسان', role: 'رئيس قسم الهندسة', photo: square('1507003211169-0a1dd7228f2d', 128), avatar: avatar('Ali Lajsan') },
]

const [mohamed, maram, aya, ali] = writers

export const posts = [
  { id: 1, title: 'المبادئ الأساسية في العمل عن بعد', excerpt: 'دليلك الشامل لتنظيم وقتك وبيئة عملك لضمان أعلى إنتاجية من المنزل.', category: 'العمل عن بعد', image: unsplash('1484417894907-623942c8ee29', 600), writer: mohamed },
  { id: 2, title: 'أسرار النجاح في بيئة العمل الرقمية', excerpt: 'كيف تبرز مهاراتك في الاجتماعات الافتراضية وتبني شبكة علاقات قوية تقنياً.', category: 'تطوير ذات', image: unsplash('1499750310107-5fef28a66643', 600), writer: maram },
  { id: 3, title: 'فن الإنتاجية في العمل من المنزل', excerpt: 'تقنيات مجربة للتخلص من التشتت والتركيز على المهام الكبرى خلال اليوم.', category: 'الإنتاجية', image: unsplash('1516321318423-f06f85e504b3', 600), writer: aya },
  { id: 4, title: 'أدوات رقمية لا غنى عنها في 2026', excerpt: 'مراجعة لأحدث التطبيقات التي ستجعل حياتك المهنية أكثر سهولة وتنظيماً.', category: 'التكنولوجيا', image: unsplash('1517245386807-bb43f82c33c4', 600), writer: ali },
  { id: 5, title: 'كيف تدير فريقك عن بُعد بنجاح؟', excerpt: 'استراتيجيات القيادة الحديثة لبناء الثقة وتحقيق الأهداف مع الفرق الافتراضية.', category: 'الإدارة', image: unsplash('1552664730-d307ca884978', 600), writer: mohamed },
  { id: 6, title: 'مستقبل البرمجة في عصر الذكاء الاصطناعي', excerpt: 'هل سيحل الذكاء الاصطناعي محل المبرمجين؟ نظرة واقعية وتوقعات مستقبلية.', category: 'البرمجة', image: unsplash('1553877522-43269d4ea984', 600), writer: aya },
  { id: 7, title: 'الصحة النفسية وتوازن العمل والحياة', excerpt: 'كيف تتجنب الاحتراق الوظيفي وتحافظ على شغفك في بيئة العمل المتسارعة.', category: 'نفسية', image: unsplash('1434030216411-0b793f4b4173', 600), writer: maram },
  { id: 8, title: 'التفكير التصميمي للمهندسين الجدد', excerpt: 'كيف تستخدم منهجية التفكير التصميمي لحل المشكلات المعقدة في مشاريعك.', category: 'هندسة', image: unsplash('1551434678-e076c223a692', 600), writer: ali },
  { id: 9, title: 'مهارات التعلم الذاتي في العصر الحديث', excerpt: 'أفضل المصادر والطرق لتعلم أي مهارة جديدة من الصفر وحتى الاحتراف في ظل التحول الرقمي السريع.', category: 'تعلم', image: 'https://picsum.photos/seed/learn1/600/400', writer: mohamed },
]
