import { useState } from 'react'
import { Link } from 'react-router-dom'
import googleIcon from '../../assets/images/login-signup/google.svg'
import { inputClass, linkClass } from './styles'

export function AuthInput({ id, label, required, type = 'text', ...props }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-bold text-primaryHeading">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input id={id} name={id} type={isPassword && visible ? 'text' : type} required={required} className={inputClass} {...props} />
        {isPassword && (
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} className="absolute top-1/2 left-4 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-button">
            <i className={`fa-regular ${visible ? 'fa-eye' : 'fa-eye-slash'}`} />
          </button>
        )}
      </div>
    </div>
  )
}

export function SubmitButton({ children, className = '' }) {
  return (
    <button type="submit" className={`w-full cursor-pointer rounded-xl bg-button py-3 font-bold text-white transition duration-200 hover:bg-button-hover ${className}`}>
      {children}
    </button>
  )
}

export function TextButton({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="mt-3 w-full cursor-pointer text-center font-secondary text-xs text-gray-400 transition-colors duration-200 hover:text-button-hover">
      {children}
    </button>
  )
}

export function OutlineButton({ children, onClick, icon }) {
  return (
    <>
      <div className="relative flex items-center py-4">
        <div className="flex-grow border-t border-gray-100" />
        <span className="mx-4 flex-shrink text-sm text-gray-300">أو</span>
        <div className="flex-grow border-t border-gray-100" />
      </div>
      <button type="button" onClick={onClick} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 font-bold text-primaryHeading transition duration-200 hover:bg-gray-50">
        {icon === 'google' && <img src={googleIcon} alt="" className="h-5 w-5" />}
        {children}
      </button>
    </>
  )
}

export function AuthPrompt({ text, to, link }) {
  return (
    <p className="mt-8 text-center font-secondary text-secondary text-gray-500">
      {text}{' '}
      <Link to={to} className={linkClass}>
        {link}
      </Link>
    </p>
  )
}
