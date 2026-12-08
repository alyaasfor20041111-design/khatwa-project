import { useEffect, useRef } from 'react'

function Modal({ open, onClose, title, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-labelledby="modal-title"
      className="m-auto w-full max-w-lg rounded-[2rem] border border-card bg-surface p-0 text-right shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm dark:border-border-dark dark:bg-surface-dark"
    >
      <div className="relative p-6 md:p-8">
        <button type="button" onClick={onClose} aria-label="إغلاق" className="absolute top-4 left-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-input text-primaryHeading transition-transform hover:scale-105 dark:bg-input-dark dark:text-button">
          <i className="fa-solid fa-xmark" />
        </button>
        <h2 id="modal-title" className="mb-4 pl-10 text-xl font-black text-primaryHeading md:text-2xl dark:text-dark-heading">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  )
}

export default Modal
