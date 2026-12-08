function FloatingInput({ id, label, type = 'text', value, onChange, error }) {
  return (
    <div className="group relative z-0 w-full">
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder=" "
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className="peer block w-full appearance-none border-0 border-b-2 border-button/20 bg-transparent px-0 py-3 text-primaryHeading focus:border-button focus:ring-0 focus:outline-none dark:border-white/10 dark:text-white"
      />
      <label
        htmlFor={id}
        className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 text-lg font-bold text-primaryHeading duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:right-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-button dark:text-white/60"
      >
        {label}
      </label>
      {error && <p className="mt-2 text-xs font-bold text-red-500">{error}</p>}
    </div>
  )
}

export default FloatingInput
