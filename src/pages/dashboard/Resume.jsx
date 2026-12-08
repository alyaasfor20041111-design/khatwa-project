import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Panel from '../../components/dashboard/Panel'
import { BioSection, EducationSection, ExperienceSection, PersonalSection } from '../../components/resume/ProfileSections'
import ResumeSidebar from '../../components/resume/ResumeSidebar'
import { BenefitsSection, LanguagesSection, LinksSection, PreferencesSection, SkillsSection } from '../../components/resume/TagSections'
import Alert from '../../components/ui/Alert'
import Toast from '../../components/ui/Toast'
import { fullName } from '../../data/dashboard'
import { emptyResume, resumeUrl } from '../../data/resume'
import { useStoredState } from '../../hooks/useStoredState'
import { useToast } from '../../hooks/useToast'

function ProfileHeader({ user, onPhoto, onView, onDownload }) {
  const input = useRef(null)

  return (
    <Panel className="bg-white p-5 sm:p-6 dark:bg-surface-dark">
      <div className="flex flex-col-reverse items-center gap-6 sm:flex-row sm:gap-8">
        <div className="flex w-full flex-1 flex-col-reverse items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-right">
            <h3 className="text-xl font-bold text-primaryHeading dark:text-white">{fullName(user)}</h3>
            <p className="mt-1 text-sm text-gray-400 dark:text-card/60">مصمم واجهات (UI/UX) • طالب تقني</p>
          </div>
          <div className="flex w-full justify-center gap-3 sm:w-auto">
            <button type="button" onClick={onView} className="flex-1 cursor-pointer rounded-xl bg-button px-6 py-2.5 font-bold text-white transition-all duration-200 hover:bg-button-hover active:scale-95 sm:flex-none dark:text-button-text-dark">
              عرض السيرة
            </button>
            <button type="button" onClick={onDownload} className="flex-1 cursor-pointer rounded-xl border border-gray-100 px-6 py-2.5 font-bold text-button-title transition-all duration-200 hover:bg-gray-50 active:scale-95 sm:flex-none dark:border-card-dark dark:text-card dark:hover:bg-input-dark">
              تحميل PDF
            </button>
          </div>
        </div>
        <button type="button" onClick={() => input.current.click()} aria-label="تغيير الصورة الشخصية" className="group relative shrink-0 cursor-pointer">
          <span className="block h-24 w-24 overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 transition-all group-hover:border-button sm:h-28 sm:w-28 dark:border-card-dark dark:bg-input-dark">
            <img src={user.avatar} alt={fullName(user)} className="h-full w-full object-cover" />
          </span>
          <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-white bg-button text-[11px] text-white shadow-lg transition-transform group-hover:scale-110 dark:border-surface-dark">
            <i className="fa-solid fa-pen" />
          </span>
        </button>
        <input
          ref={input}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files[0]
            if (file) onPhoto(file)
            e.target.value = ''
          }}
        />
      </div>
    </Panel>
  )
}

function Resume() {
  const { user, setUser } = useOutletContext()
  const [stored, setResume] = useStoredState('khattwa-resume', emptyResume)
  const [alert, setAlert] = useState(null)
  const [toast, setToast] = useToast(2000)
  const resume = { ...emptyResume, ...stored }

  const update = (key) => (value) => setResume({ ...resume, [key]: value })

  const savePersonal = (personal) => {
    update('personal')(personal)
    setUser({ ...user, firstName: personal.firstName, lastName: personal.lastName, email: personal.email })
  }

  const changePhoto = (file) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (!setUser({ ...user, avatar: reader.result })) setAlert({ tone: 'error', title: 'الصورة كبيرة', text: 'تعذّر حفظ الصورة، جرّب صورة بحجم أصغر.' })
    }
    reader.readAsDataURL(file)
  }

  const upload = (file) => {
    update('fileName')(file.name)
    setAlert({ title: 'تم الرفع!', text: 'تم حفظ الملف في متصفحك بنجاح' })
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(resumeUrl)
    } catch {
      return setToast({ tone: 'error', message: 'تعذّر نسخ الرابط' })
    }
    update('linkCopied')(true)
    setToast({ message: 'تم نسخ الرابط' })
  }

  const download = () =>
    setAlert({
      tone: 'info',
      title: 'تحميل السيرة الذاتية',
      text: 'هل تريد البدء في تحميل ملف الـ PDF؟',
      confirm: 'نعم، تحميل الآن',
      cancel: 'إلغاء',
      onConfirm: () => setAlert({ title: 'تم البدء!', text: 'يتم الآن تحضير الملف للتحميل' }),
    })

  return (
    <div className="grid grid-cols-12 gap-6 p-4 sm:p-8 lg:gap-8">
      <div className="col-span-12 space-y-6 lg:col-span-8">
        <ProfileHeader
          user={user}
          onPhoto={changePhoto}
          onView={() => setAlert({ tone: 'info', title: 'عرض السيرة الذاتية', text: 'سيتم فتح ملف السيرة الذاتية في نافذة جديدة', confirm: 'موافق' })}
          onDownload={download}
        />
        <PersonalSection value={resume.personal} defaults={{ ...emptyPersonal, firstName: user.firstName, lastName: user.lastName, email: user.email }} onSave={savePersonal} notify={setAlert} />
        <BioSection value={resume.bio} onSave={update('bio')} />
        <SkillsSection value={resume.skills} onSave={update('skills')} />
        <ExperienceSection value={resume.experience} onSave={update('experience')} notify={setAlert} />
        <EducationSection value={resume.education} onSave={update('education')} notify={setAlert} />
        <LinksSection value={resume.links} onSave={update('links')} />
        <LanguagesSection value={resume.languages} onSave={update('languages')} />
        <PreferencesSection value={resume.prefs} onSave={update('prefs')} />
        <BenefitsSection value={resume.benefits} onSave={update('benefits')} />
      </div>
      <ResumeSidebar
        resume={resume}
        onUpload={upload}
        onRemoveFile={() => update('fileName')('')}
        onCopyLink={copyLink}
        onSubmit={() => setAlert({ title: 'أحسنت!', text: 'تم حفظ جميع البيانات بنجاح.' })}
      />
      <Alert alert={alert} onClose={() => setAlert(null)} />
      <Toast toast={toast} />
    </div>
  )
}

const emptyPersonal = { firstName: '', lastName: '', email: '', mobile: '', birthYear: '', city: '', marital: 'أعزب', gender: 'ذكر' }

export default Resume
