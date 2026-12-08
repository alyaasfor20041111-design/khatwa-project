import { useState } from 'react'
import Modal from '../ui/Modal'

function RatingModal({ open, onClose, onSubmit }) {
  const [rating, setRating] = useState(0)

  const submit = (e) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <Modal open={open} onClose={onClose} title="اكتب تعليقك!">
      <form onSubmit={submit} className="text-center">
        <div className="mb-6 flex justify-center gap-1" role="radiogroup" aria-label="التقييم">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} نجوم`}
              onClick={() => setRating(value)}
              className={`cursor-pointer text-2xl transition-all duration-200 hover:scale-125 ${value <= rating ? 'text-yellow-400' : 'text-gray-200 hover:text-yellow-200 dark:text-card-dark'}`}
            >
              <i className="fa-solid fa-star" />
            </button>
          ))}
        </div>
        <textarea
          rows="5"
          placeholder="اكتب تعليقك حول هذه الشركة..."
          aria-label="تعليقك"
          className="mb-8 w-full resize-none rounded-2xl border border-gray-100 bg-white p-4 text-sm text-gray-600 outline-none transition-all placeholder:text-gray-300 focus:border-button focus:ring-2 focus:ring-button/10 dark:border-border-dark dark:bg-input-dark dark:text-white"
        />
        <button type="submit" className="w-full cursor-pointer rounded-xl bg-button py-3.5 font-bold text-white transition-all duration-200 hover:bg-button-hover dark:text-button-text-dark">
          إرسال
        </button>
      </form>
    </Modal>
  )
}

export default RatingModal
