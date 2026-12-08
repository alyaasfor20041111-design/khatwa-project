import { pexels, square, unsplash } from '../utils/media'

export const profileTabs = [
  { id: 'cp-about', label: 'عن الشركة' },
  { id: 'cp-people', label: 'فريق العمل' },
  { id: 'cp-overview', label: 'نظرة عامة' },
  { id: 'cp-jobs', label: 'وظائف الشركة' },
]

export const companyProfile = {
  cover: unsplash('1497366754035-f200968a6e72', 2560),
  city: 'الرياض',
  staff: '1000+ موظف نشط',
  email: 'careers@khatwa.app',
  phone: '+1 98462346',
  about: 'شريك موثوق على منصة خطوة لربط المواهب بفرص العمل. نركّز على بيئة عمل مرنة، وتقنيات حديثة، وفريقاً يؤمن بالابتكار والجودة في كل مشروع يخدم مستقبل التحول الرقمي الشامل.',
  gallery: [
    { src: pexels('3184292', 1600), alt: 'فريق عمل', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem]' },
    { src: pexels('3184465', 1600), alt: 'اجتماع قاعة', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem]' },
    { src: unsplash('1552664730-d307ca884978', 1600), alt: 'العمل على المكتب', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem] sm:col-span-2' },
    { src: unsplash('1523240795612-9a054b0db644', 2000), alt: 'نقاش عمل جماعي', size: 'h-72 md:h-96 lg:h-[30rem] rounded-[3rem] sm:col-span-2 lg:col-span-4' },
  ],
  team: [
    { name: 'أحمد المحمود', role: 'مطوّر برمجيات أول', photo: square('1560250097-0b93528c311a', 128) },
    { name: 'سارة القحطاني', role: 'رئيسة تصميم المنتج', photo: square('1573496359142-b8d87734a5a2', 128) },
    { name: 'وائل الغامدي', role: 'مصمّم تجربة مستخدم', photo: square('1472099645785-5658abf4ff4e', 128) },
    { name: 'عبدالله المالكي', role: 'رئيس الهندسة البرمجية', photo: square('1506794778202-cad84cf45f1d', 128) },
  ],
  reviews: [
    { name: 'ماريا خطاب', role: 'محاسبة مالية', rating: 4.0, likes: 42, dislikes: 2, image: square('1494790108377-be9c29b29330', 150), text: 'بيئة العمل محفزة جداً والمشاريع ضخمة وتكسبك خبرة حقيقية. واجهنا بعض الضغط في تسليم الربع الأول بسبب حجم العمل، لكن التعاون بين أفراد الفريق دائماً ينقذ الموقف.' },
    { name: 'ابراهيم عيسى', role: 'مهندس تقني أول', rating: 4.8, likes: 108, dislikes: 5, featured: true, image: square('1507003211169-0a1dd7228f2d', 150), text: 'من أفضل الشركات التي تقدم مساراً وظيفياً واضحاً للمطورين. هنا لا تقوم بالعمل الروتيني فقط، بل هناك مساحة واسعة للابتكار، واقتراح الحلول التقنية الحديثة، وبناء علاقات مهنية ممتازة.' },
    { name: 'أحمد إبراهيم', role: 'مدير منتج', rating: 4.6, likes: 64, dislikes: 1, image: square('1500648767791-00dcc994a43e', 150), text: 'تتميز الشركة بنظام إدارة مرن وشفافية عالية جداً في مشاركة الأهداف والنتائج مع الموظفين. الاهتمام بالتوازن بين الحياة المهنية والشخصية رائع، والتواصل هنا يعتمد على الثقة المتبادلة.' },
  ],
  jobs: [
    { id: 1, title: 'مهندس ضمان الجودة', badge: 'متاح التقديم', accent: 'emerald', logo: unsplash('1600132806370-bf17e65e942f', 400), tags: ['دوام كامل', 'عن بُعد', 'خبير'], location: 'الرياض، السعودية', salary: '12,500 ر.س' },
    { id: 2, title: 'مطوّر واجهات أمامية', badge: 'فرصة مميزة', accent: 'purple', logo: unsplash('1555066931-4365d14bab8c', 400), tags: ['دوام كامل', 'مختلط'], location: 'جدة، السعودية', salary: '14,000 ر.س' },
    { id: 3, title: 'مُصمّم منتجات', badge: 'مطلوب فوراً', accent: 'amber', logo: unsplash('1586717791821-3f44a563fa4c', 200), tags: ['دوام كامل', 'في الموقع'], location: 'الدمام، السعودية', salary: '11,200 ر.س' },
    { id: 4, title: 'محلل بيانات', badge: 'مرفوع حديثاً', accent: 'blue', logo: unsplash('1460925895917-afdab827c52f', 400), tags: ['دوام كامل', 'عن بُعد'], location: 'الرياض، السعودية', salary: '13,800 ر.س' },
    { id: 5, title: 'مدير منتج رقمي', badge: 'طلب عاجل', accent: 'rose', logo: unsplash('1522071820081-009f0129c71c', 400), tags: ['دوام كامل', 'مختلط', 'قيادي'], location: 'الخبر، السعودية', salary: '18,000 ر.س' },
    { id: 6, title: 'مهندس DevOps', badge: 'فرصة نادرة', accent: 'cyan', logo: unsplash('1667372393119-3d4c48d07fc9', 400), tags: ['دوام كامل', 'عن بُعد'], location: 'الرياض، السعودية', salary: '16,500 ر.س' },
  ],
}
