import { createBrowserRouter } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import BareLayout from './layouts/BareLayout'
import DashboardLayout from './layouts/DashboardLayout'
import NotFound from './pages/NotFound'
import Home from './pages/Home'
import About from './pages/About'
import Policy from './pages/Policy'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import HelpCenter from './pages/HelpCenter'
import Pricing from './pages/Pricing'
import Checkout from './pages/Checkout'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'
import Companies from './pages/Companies'
import CompanyProfile from './pages/CompanyProfile'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import ForgotPassword from './pages/auth/ForgotPassword'
import NewPassword from './pages/auth/NewPassword'
import Verify from './pages/auth/Verify'

const page = (path, file, title) => ({
  path,
  lazy: () => import(`./pages/dashboard/${file}.jsx`).then((m) => ({ Component: m.default })),
  handle: { title },
})

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/jobs', element: <Jobs /> },
      { path: '/jobs/:id', element: <JobDetails /> },
      { path: '/companies', element: <Companies /> },
      { path: '/companies/:id', element: <CompanyProfile /> },
      { path: '/pricing', element: <Pricing /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/blog', element: <Blog /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/help', element: <HelpCenter /> },
      { path: '/policy', element: <Policy /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      page('/dashboard', 'Dashboard', 'لوحة التحكم'),
      page('/dashboard/post-job', 'PostJob', 'نشر وظيفة'),
      page('/resume', 'Resume', 'سيرتي الذاتية'),
      page('/dashboard/notifications', 'Notifications', 'الإشعارات'),
      page('/dashboard/messages', 'Messages', 'الرسائل'),
      page('/dashboard/settings', 'Settings', 'إعدادات الحساب'),
      page('/dashboard/activity', 'Activity', 'النشاط'),
    ],
  },
  {
    element: <BareLayout />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/new-password', element: <NewPassword /> },
      { path: '/verify', element: <Verify /> },
    ],
  },
], { basename: import.meta.env.BASE_URL })
