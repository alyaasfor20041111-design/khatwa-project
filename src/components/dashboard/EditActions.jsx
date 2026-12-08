function EditActions({ saveLabel = 'حفظ', onCancel, divided }) {
  return (
    <div className={`flex justify-end gap-2 pt-2 ${divided ? 'border-t border-gray-50 pt-4 dark:border-card-dark' : ''}`}>
      <button type="button" onClick={onCancel} className="cursor-pointer px-3 text-xs font-bold text-gray-400 transition duration-200 hover:text-gray-300 dark:text-card/40 dark:hover:text-white">
        إلغاء
      </button>
      <button type="submit" className="cursor-pointer rounded-xl bg-button px-6 py-2.5 text-xs font-bold text-white shadow-sm shadow-button/20 transition duration-200 hover:bg-button-hover active:scale-95 dark:text-button-text-dark">
        {saveLabel}
      </button>
    </div>
  )
}

export default EditActions
