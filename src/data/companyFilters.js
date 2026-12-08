export const countries = [
  { value: 'السعودية', label: 'المملكة العربية السعودية' },
  { value: 'الإمارات', label: 'الإمارات العربية المتحدة' },
  { value: 'مصر', label: 'جمهورية مصر العربية' },
  { value: 'الأردن', label: 'المملكة الأردنية' },
]

export const companySorts = [
  { value: 'popular', label: 'الأكثر شعبية' },
  { value: 'views', label: 'الأكثر مشاهدة' },
  { value: 'top', label: 'الأعلى تقييماً' },
  { value: 'success', label: 'الأكثر نجاحاً' },
]

export const companyFilterGroups = [
  {
    key: 'workplace',
    title: 'مزايا بيئة العمل',
    open: true,
    options: [
      { value: 'توازن العمل والحياة', label: 'توازن العمل والحياة' },
      { value: 'فرص وظيفية', label: 'فرص التطوير المهني' },
      { value: 'الثقافة والقيم', label: 'الثقافة الداخلية والقيم' },
      { value: 'الإدارة العليا', label: 'كفاءة الإدارة العليا' },
    ],
  },
  {
    key: 'gender',
    title: 'توزيع كادر العمل',
    options: [
      { value: 'ذكر', label: 'بيئة تدعم الذكور' },
      { value: 'أنثى', label: 'تمكين وتوازن الإناث' },
      { value: 'يفضّل عدم التحديد', label: 'تفضيل عدم التحديد' },
    ],
  },
  {
    key: 'size',
    title: 'حجم المنشأة',
    options: [
      { value: '1-10', label: '١–١٠ موظفين (ناشئة)' },
      { value: '11-50', label: '١١–٥٠ موظفاً (صغيرة)' },
      { value: '51-200', label: '٥١–٢٠٠ موظفاً (متوسطة)' },
      { value: '201-1000', label: '٢٠١–١٠٠٠ موظف (مؤسسة كبرى)' },
    ],
  },
]

export const emptyCompanyFilters = { workplace: [], gender: [], size: [] }
