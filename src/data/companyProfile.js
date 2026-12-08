const face = (id, size = '128&h=128') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${size}&q=80`
const logo = (id, w = 400) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

export const profileTabs = [
  { id: 'cp-about', label: 'عن الشركة' },
  { id: 'cp-people', label: 'فريق العمل' },
  { id: 'cp-overview', label: 'نظرة عامة' },
  { id: 'cp-jobs', label: 'وظائف الشركة' },
]

export const companyProfile = {
  cover: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2560&q=90',
  city: 'الرياض',
  staff: '1000+ موظف نشط',
  email: 'careers@khatwa.app',
  phone: '+1 98462346',
  about: 'شريك موثوق على منصة خطوة لربط المواهب بفرص العمل. نركّز على بيئة عمل مرنة، وتقنيات حديثة، وفريقاً يؤمن بالابتكار والجودة في كل مشروع يخدم مستقبل التحول الرقمي الشامل.',
  gallery: [
    { src: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'فريق عمل', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem]' },
    { src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'اجتماع قاعة', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem]' },
    { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=90', alt: 'العمل على المكتب', size: 'h-56 md:h-72 lg:h-80 rounded-[2.5rem] sm:col-span-2' },
    { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000', alt: 'نقاش عمل جماعي', size: 'h-72 md:h-96 lg:h-[30rem] rounded-[3rem] sm:col-span-2 lg:col-span-4' },
  ],
  team: [
    { name: 'أحمد المحمود', role: 'مطوّر برمجيات أول', photo: face('1560250097-0b93528c311a') },
    { name: 'سارة القحطاني', role: 'رئيسة تصميم المنتج', photo: face('1573496359142-b8d87734a5a2') },
    { name: 'وائل الغامدي', role: 'مصمّم تجربة مستخدم', photo: face('1472099645785-5658abf4ff4e') },
    { name: 'عبدالله المالكي', role: 'رئيس الهندسة البرمجية', photo: face('1506794778202-cad84cf45f1d') },
  ],
  reviews: [
    { name: 'ماريا خطاب', role: 'محاسبة مالية', rating: 4.0, likes: 42, dislikes: 2, image: face('1494790108377-be9c29b29330', '150&h=150'), text: 'بيئة العمل محفزة جداً والمشاريع ضخمة وتكسبك خبرة حقيقية. واجهنا بعض الضغط في تسليم الربع الأول بسبب حجم العمل، لكن التعاون بين أفراد الفريق دائماً ينقذ الموقف.' },
    { name: 'ابراهيم عيسى', role: 'مهندس تقني أول', rating: 4.8, likes: 108, dislikes: 5, featured: true, image: face('1507003211169-0a1dd7228f2d', '150&h=150'), text: 'من أفضل الشركات التي تقدم مساراً وظيفياً واضحاً للمطورين. هنا لا تقوم بالعمل الروتيني فقط، بل هناك مساحة واسعة للابتكار، واقتراح الحلول التقنية الحديثة، وبناء علاقات مهنية ممتازة.' },
    { name: 'أحمد إبراهيم', role: 'مدير منتج', rating: 4.6, likes: 64, dislikes: 1, image: face('1500648767791-00dcc994a43e', '150&h=150'), text: 'تتميز الشركة بنظام إدارة مرن وشفافية عالية جداً في مشاركة الأهداف والنتائج مع الموظفين. الاهتمام بالتوازن بين الحياة المهنية والشخصية رائع، والتواصل هنا يعتمد على الثقة المتبادلة.' },
  ],
  jobs: [
    { id: 1, title: 'مهندس ضمان الجودة', badge: 'متاح التقديم', accent: 'emerald', logo: logo('1600132806370-bf17e65e942f'), tags: ['دوام كامل', 'عن بُعد', 'خبير'], location: 'الرياض، السعودية', salary: '12,500 ر.س' },
    { id: 2, title: 'مطوّر واجهات أمامية', badge: 'فرصة مميزة', accent: 'purple', logo: logo('1555066931-4365d14bab8c'), tags: ['دوام كامل', 'مختلط'], location: 'جدة، السعودية', salary: '14,000 ر.س' },
    { id: 3, title: 'مُصمّم منتجات', badge: 'مطلوب فوراً', accent: 'amber', logo: logo('1586717791821-3f44a563fa4c', 200), tags: ['دوام كامل', 'في الموقع'], location: 'الدمام، السعودية', salary: '11,200 ر.س' },
    { id: 4, title: 'محلل بيانات', badge: 'مرفوع حديثاً', accent: 'blue', logo: logo('1460925895917-afdab827c52f'), tags: ['دوام كامل', 'عن بُعد'], location: 'الرياض، السعودية', salary: '13,800 ر.س' },
    { id: 5, title: 'مدير منتج رقمي', badge: 'طلب عاجل', accent: 'rose', logo: logo('1522071820081-009f0129c71c'), tags: ['دوام كامل', 'مختلط', 'قيادي'], location: 'الخبر، السعودية', salary: '18,000 ر.س' },
    { id: 6, title: 'مهندس DevOps', badge: 'فرصة نادرة', accent: 'cyan', logo: logo('1667372393119-3d4c48d07fc9'), tags: ['دوام كامل', 'عن بُعد'], location: 'الرياض، السعودية', salary: '16,500 ر.س' },
  ],
}
