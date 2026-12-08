const unsplash = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`

export const featuredPosts = [
  { id: 1, title: 'فوائد العمل عن بعد', excerpt: 'العمل عن بعد يتيح مرونة كبيرة للموظفين ويزيد الإنتاجية ويقلل التكاليف، لكنه يتطلب انضباطاً ذاتياً عالياً.', category: 'نصائح مهنية', author: 'محمد علي', date: 'منذ يومين', image: unsplash('1522202176988-66273c2fd55f') },
  { id: 2, title: 'النمو الاقتصادي والعمل', excerpt: 'كيف تؤثر المتغيرات الاقتصادية العالمية على سوق العمل المحلي وكيف تستعد للوظائف المستقبلية.', category: 'اقتصاد', author: 'سارة أحمد', date: 'منذ 3 أيام', image: unsplash('1460925895917-afdab827c52f') },
  { id: 3, title: 'أهم رواد منصات العمل', excerpt: 'تعرف على الشخصيات الملهمة التي غيرت مفهوم التوظيف الرقمي في المنطقة العربية.', category: 'رواد الأعمال', author: 'خالد محمود', date: 'منذ أسبوع', image: unsplash('1521737604893-d14cc237f11d') },
]
