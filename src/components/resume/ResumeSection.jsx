import EditButton from '../dashboard/EditButton'
import SectionCard from '../dashboard/SectionCard'

function ResumeSection({ title, icon, emptyText, addLabel, hasData, editing, onEdit, form, children }) {
  const showEdit = hasData && !editing

  return (
    <SectionCard title={title} icon={`fa-solid ${icon}`} action={showEdit && <EditButton label={`تعديل ${title}`} onClick={onEdit} />}>
      {editing && form}
      {!editing && hasData && children}
      {!editing && !hasData && (
        <button type="button" onClick={onEdit} className="group w-full cursor-pointer rounded-xl border-2 border-dashed border-gray-100 p-8 text-center transition-all hover:border-button dark:border-card-dark">
          <span className="mb-3 block text-xs font-bold text-gray-400 dark:text-card/40">{emptyText}</span>
          <span className="mx-auto flex items-center justify-center gap-2 text-sm font-bold text-button">
            <i className="fa-solid fa-plus text-xs" /> {addLabel}
          </span>
        </button>
      )}
    </SectionCard>
  )
}

export default ResumeSection
