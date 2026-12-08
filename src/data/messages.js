import schlumberger from '../assets/images/chats/chat1.jpg'
import woodplc from '../assets/images/chats/chat2.jpg'
import aramco from '../assets/images/chats/chat4.webp'

export const conversations = [
  {
    id: 1,
    company: 'Schlumberger',
    logo: schlumberger,
    online: true,
    time: 'منذ دقيقة',
    unread: 4,
    messages: [
      { from: 'them', text: 'مرحباً أحمد، شكراً لتقديمك على وظيفة Business Analyst.', time: '10:02' },
      { from: 'them', text: "تم تحديث طلبك لوظيفة 'Business Analyst' إلى مرحلة المقابلة الأولى.", time: '10:03' },
    ],
  },
  {
    id: 2,
    company: 'Woodplc',
    logo: woodplc,
    online: false,
    time: '8 دقائق',
    unread: 0,
    messages: [{ from: 'them', text: "نود المتابعة بخصوص طلبك المقدم لـ 'Product Manager'، هل ما زلت مهتماً بالفرصة؟", time: '09:55' }],
  },
  {
    id: 3,
    company: 'أرامكو السعودية',
    logo: aramco,
    online: true,
    time: '15 دقيقة',
    unread: 5,
    messages: [{ from: 'them', text: 'وصلتك رسالة جديدة من منسق التوظيف بخصوص موعد المقابلة.', time: '09:48' }],
  },
]
