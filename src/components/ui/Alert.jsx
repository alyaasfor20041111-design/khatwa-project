import Modal from './Modal'

const tones = {
  success: { icon: 'fa-circle-check', color: 'text-button', button: 'bg-button-hover' },
  warning: { icon: 'fa-triangle-exclamation', color: 'text-amber-500', button: 'bg-button-hover' },
  info: { icon: 'fa-circle-info', color: 'text-sky-500', button: 'bg-button-hover' },
  danger: { icon: 'fa-triangle-exclamation', color: 'text-red-500', button: 'bg-red-500' },
  error: { icon: 'fa-circle-xmark', color: 'text-rose-500', button: 'bg-rose-500' },
}

function Alert({ alert, onClose }) {
  const tone = tones[alert?.tone ?? 'success']

  const confirm = () => {
    onClose()
    alert?.onConfirm?.()
  }

  return (
    <Modal open={Boolean(alert)} onClose={onClose} title={alert?.title}>
      <div className="text-center">
        <i className={`fa-solid ${tone.icon} mb-4 text-5xl ${tone.color}`} />
        <p className="mb-6 text-text-muted dark:text-text-muted-dark">{alert?.text}</p>
        <div className="flex gap-3">
          <button type="button" onClick={confirm} className={`flex-1 cursor-pointer rounded-xl px-8 py-3 font-bold text-white transition hover:opacity-90 ${tone.button}`}>
            {alert?.confirm ?? 'حسناً'}
          </button>
          {alert?.cancel && (
            <button type="button" onClick={onClose} className="flex-1 cursor-pointer rounded-xl bg-gray-400 px-8 py-3 font-bold text-white transition hover:opacity-90">
              {alert.cancel}
            </button>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default Alert
