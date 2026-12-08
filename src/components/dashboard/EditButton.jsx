function EditButton({ onClick, label }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="cursor-pointer text-button transition duration-200 hover:text-button-hover dark:text-icon">
      <i className="fa-regular fa-pen-to-square text-lg" />
    </button>
  )
}

export default EditButton
