import Modal from './Modal'

const tones = {
  success: { icon: 'fa-circle-check', color: 'text-button', button: 'bg-button-hover' },
  warning: { icon: 'fa-triangle-exclamation', color: 'text-amber-500', button: 'bg-button-hover' },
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
        <button type="button" onClick={confirm} className={`w-full cursor-pointer rounded-xl px-8 py-3 font-bold text-white transition hover:opacity-90 ${tone.button}`}>
          {alert?.confirm ?? 'حسناً'}
        </button>
      </div>
    </Modal>
  )
}

export default Alert
