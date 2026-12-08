import { useRef } from 'react'
import { completionTasks, resumeUrl } from '../../data/resume'
import Panel from '../dashboard/Panel'

const RADIUS = 64
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const card = 'rounded-2xl bg-white p-6 text-center dark:bg-surface-dark'

function QualityCard({ resume }) {
  const score = completionTasks.reduce((sum, task) => sum + (task.done(resume) ? task.points : 0), 0)
  const pending = completionTasks.filter((task) => !task.done(resume)).slice(0, 3)

  return (
    <Panel className={`${card} p-8`}>
      <h3 className="mb-6 text-sm font-bold text-primaryHeading dark:text-white">جودة السيرة الذاتية</h3>
      <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 144 144" aria-hidden="true">
          <circle cx="72" cy="72" r={RADIUS} fill="transparent" strokeWidth="10" className="stroke-gray-100 dark:stroke-input-dark" />
          <circle
            cx="72"
            cy="72"
            r={RADIUS}
            fill="transparent"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - score / 100)}
            className="stroke-button transition-all duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-3xl font-bold text-primaryHeading dark:text-white">{score}%</span>
      </div>
      <p className="mt-8 mb-4 text-[10px] leading-relaxed font-medium text-gray-400 dark:text-card/40">
        {score === 100 ? 'سيرتك الذاتية مكتملة بالكامل، أحسنت!' : `سيرتك الذاتية مكتملة بنسبة ${score}% لنقم بتحسينها!`}
      </p>
      <ul className="space-y-2 text-right">
        {pending.map((task) => (
          <li key={task.key} className="flex items-center gap-2 rounded-lg border border-button/5 bg-button/5 p-2 text-[10px] font-bold text-button">
            <span className="rounded bg-button px-1.5 py-0.5 text-[9px] text-white dark:text-button-text-dark">+{task.points}%</span>
            {task.text}
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function UploadCard({ fileName, onUpload, onRemove }) {
  const input = useRef(null)
  const pick = () => input.current.click()

  return (
    <Panel className={card}>
      <h3 className="mb-1 text-sm font-bold text-primaryHeading dark:text-white">رفع سيرتك الذاتية</h3>
      <p className="mb-6 text-[10px] text-gray-400 dark:text-card/40">{fileName ? 'تم إرفاق ملف السيرة الذاتية' : 'يمكنك إرفاق ملف سيرة ذاتية منفصل هنا'}</p>
      <input
        ref={input}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0]
          if (file) onUpload(file)
          e.target.value = ''
        }}
      />
      {fileName ? (
        <div className="relative rounded-2xl border border-button/20 bg-button/5 p-4 text-right dark:bg-button/10">
          <button type="button" onClick={onRemove} aria-label="إزالة الملف" className="absolute -top-2 -left-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-500 text-[10px] text-white shadow-sm transition-colors hover:bg-red-600">
            <i className="fa-solid fa-xmark" />
          </button>
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-file-pdf text-2xl text-red-500" />
            <p className="truncate text-[11px] font-bold text-primaryHeading dark:text-white">{fileName}</p>
          </div>
        </div>
      ) : (
        <button type="button" onClick={pick} className="group w-full cursor-pointer rounded-2xl border-2 border-dashed border-gray-100 bg-input/30 p-8 transition-all hover:border-button dark:border-card-dark dark:bg-input-dark/30">
          <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-input-dark">
            <i className="fa-solid fa-cloud-arrow-up text-xl text-button" />
          </span>
          <span className="block text-[10px] font-bold text-primaryHeading dark:text-white">اسحب الملف أو اختر من الجهاز</span>
          <span className="mt-1 block text-[9px] text-gray-300 dark:text-gray-500">PDF (الحد الأقصى 10MB)</span>
        </button>
      )}
      <button type="button" onClick={pick} className="mt-4 w-full cursor-pointer rounded-xl border border-gray-100 py-3 text-xs font-bold text-button transition-all hover:bg-gray-50 dark:border-card-dark dark:hover:bg-input-dark">
        {fileName ? 'استبدال الملف' : 'اختيار ملف'}
      </button>
    </Panel>
  )
}

function LinkCard({ onCopy }) {
  return (
    <Panel className={card}>
      <h3 className="mb-4 text-sm font-bold text-primaryHeading dark:text-white">رابط سيرتك الذاتية</h3>
      <div className="mb-4 inline-block rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-inner dark:border-card-dark dark:bg-input-dark">
        <i className="fa-solid fa-qrcode text-6xl text-primaryHeading dark:text-white" />
      </div>
      <p className="mb-6 text-[11px] font-bold text-button" dir="ltr">
        {resumeUrl}
      </p>
      <button type="button" onClick={onCopy} className="w-full cursor-pointer rounded-xl border border-gray-100 bg-white py-3 text-xs font-bold text-gray-600 transition-all hover:bg-gray-50 dark:border-card-dark dark:bg-input-dark dark:text-card/60">
        نسخ الرابط
      </button>
    </Panel>
  )
}

function ResumeSidebar({ resume, onUpload, onRemoveFile, onCopyLink, onSubmit }) {
  const ready = Boolean(resume.fileName) && resume.linkCopied

  return (
    <aside className="col-span-12 space-y-6 lg:col-span-4">
      <QualityCard resume={resume} />
      <UploadCard fileName={resume.fileName} onUpload={onUpload} onRemove={onRemoveFile} />
      <LinkCard onCopy={onCopyLink} />
      <button
        type="button"
        onClick={onSubmit}
        disabled={!ready}
        title={ready ? undefined : 'ارفع ملف السيرة وانسخ الرابط أولاً'}
        className="w-full rounded-xl bg-button py-3 font-bold text-white shadow-sm shadow-button/20 transition-all enabled:cursor-pointer enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:opacity-60 dark:text-button-text-dark dark:disabled:bg-card-dark dark:disabled:text-gray-500"
      >
        حفظ ومتابعة
      </button>
    </aside>
  )
}

export default ResumeSidebar
