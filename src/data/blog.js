const unsplash = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`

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
const portrait = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=128&h=128&q=80`

export const writers = [
  { name: 'محمد عليوي', role: 'رئيس قسم الآداب', photo: portrait('1539571696357-5a69c17a67c6'), avatar: avatar('Mohamed Ali') },
  { name: 'مرام جميل', role: 'دكتوراه في علم النفس', photo: portrait('1494790108377-be9c29b29330'), avatar: avatar('Maram Jamil') },
  { name: 'آية محمد', role: 'رئيس قسم المعلوماتية', photo: portrait('1438761681033-6461ffad8d80'), avatar: avatar('Aya Mohamed') },
  { name: 'علي لجسان', role: 'رئيس قسم الهندسة', photo: portrait('1507003211169-0a1dd7228f2d'), avatar: avatar('Ali Lajsan') },
]

const [mohamed, maram, aya, ali] = writers
const photo = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=600`

export const posts = [
  { id: 1, title: 'المبادئ الأساسية في العمل عن بعد', excerpt: 'دليلك الشامل لتنظيم وقتك وبيئة عملك لضمان أعلى إنتاجية من المنزل.', category: 'العمل عن بعد', image: photo('1484417894907-623942c8ee29'), writer: mohamed },
  { id: 2, title: 'أسرار النجاح في بيئة العمل الرقمية', excerpt: 'كيف تبرز مهاراتك في الاجتماعات الافتراضية وتبني شبكة علاقات قوية تقنياً.', category: 'تطوير ذات', image: photo('1499750310107-5fef28a66643'), writer: maram },
  { id: 3, title: 'فن الإنتاجية في العمل من المنزل', excerpt: 'تقنيات مجربة للتخلص من التشتت والتركيز على المهام الكبرى خلال اليوم.', category: 'الإنتاجية', image: photo('1516321318423-f06f85e504b3'), writer: aya },
  { id: 4, title: 'أدوات رقمية لا غنى عنها في 2026', excerpt: 'مراجعة لأحدث التطبيقات التي ستجعل حياتك المهنية أكثر سهولة وتنظيماً.', category: 'التكنولوجيا', image: photo('1517245386807-bb43f82c33c4'), writer: ali },
  { id: 5, title: 'كيف تدير فريقك عن بُعد بنجاح؟', excerpt: 'استراتيجيات القيادة الحديثة لبناء الثقة وتحقيق الأهداف مع الفرق الافتراضية.', category: 'الإدارة', image: photo('1552664730-d307ca884978'), writer: mohamed },
  { id: 6, title: 'مستقبل البرمجة في عصر الذكاء الاصطناعي', excerpt: 'هل سيحل الذكاء الاصطناعي محل المبرمجين؟ نظرة واقعية وتوقعات مستقبلية.', category: 'البرمجة', image: photo('1553877522-43269d4ea984'), writer: aya },
  { id: 7, title: 'الصحة النفسية وتوازن العمل والحياة', excerpt: 'كيف تتجنب الاحتراق الوظيفي وتحافظ على شغفك في بيئة العمل المتسارعة.', category: 'نفسية', image: photo('1434030216411-0b793f4b4173'), writer: maram },
  { id: 8, title: 'التفكير التصميمي للمهندسين الجدد', excerpt: 'كيف تستخدم منهجية التفكير التصميمي لحل المشكلات المعقدة في مشاريعك.', category: 'هندسة', image: photo('1551434678-e076c223a692'), writer: ali },
  { id: 9, title: 'مهارات التعلم الذاتي في العصر الحديث', excerpt: 'أفضل المصادر والطرق لتعلم أي مهارة جديدة من الصفر وحتى الاحتراف في ظل التحول الرقمي السريع.', category: 'تعلم', image: 'https://picsum.photos/seed/learn1/600/400', writer: mohamed },
]
