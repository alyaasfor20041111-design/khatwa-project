import { useState } from 'react'
import { truncate } from '../../utils/jobs'

function ExpandableText({ text, max, more = 'المزيد', className = '' }) {
  const [open, setOpen] = useState(false)
  const short = truncate(text, max)
  const hasMore = short !== text.trim()

  return (
    <>
      <p className={className}>{open ? text : short}</p>
      {hasMore && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-2 cursor-pointer text-sm font-bold text-button-hover hover:underline focus:outline-none dark:text-button">
          {open ? 'إظهار أقل' : more}
        </button>
      )}
    </>
  )
}

export default ExpandableText
