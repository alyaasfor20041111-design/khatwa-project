import { useState } from 'react'
import { conversations as initial } from '../../data/messages'

function ConversationItem({ chat, active, onSelect }) {
  const last = chat.messages.at(-1)

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={active}
        className={`flex w-full cursor-pointer items-center gap-3 border-r-4 border-b border-b-gray-50/50 p-4 text-right transition-all dark:border-b-border-dark/10 ${
          active ? 'border-r-button bg-card/50 dark:bg-input-dark/60' : 'border-r-transparent hover:bg-input/50 dark:hover:bg-input-dark/30'
        }`}
      >
        <span className="relative min-w-[48px] shrink-0">
          <img src={chat.logo} alt={chat.company} className="h-12 w-12 rounded-full border-2 border-white bg-white object-contain shadow-sm dark:border-border-dark dark:bg-card" />
          <span className={`absolute bottom-0 left-0 h-3 w-3 rounded-full border-2 border-white dark:border-surface-dark ${chat.online ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="mb-1 flex items-center justify-between">
            <span className="truncate text-sm font-bold text-primaryHeading dark:text-white">{chat.company}</span>
            <span className="shrink-0 text-[9px] font-medium text-gray-400 dark:text-card/40">{chat.time}</span>
          </span>
          <span className={`block truncate text-[11px] ${chat.unread ? 'font-bold text-button-title dark:text-card/80' : 'text-gray-400 dark:text-card/40'}`}>{last.text}</span>
        </span>
        {chat.unread > 0 && <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-lg">{chat.unread}</span>}
      </button>
    </li>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 text-center lg:p-12">
      <div className="mb-6 flex h-24 w-24 animate-pulse items-center justify-center rounded-full bg-input md:h-32 md:w-32 dark:bg-input-dark/60">
        <i className="fa-solid fa-comments text-4xl text-button/30 md:text-5xl dark:text-icon/20" />
      </div>
      <h2 className="mb-2 text-lg font-bold text-primaryHeading md:text-xl dark:text-white">ابدأ محادثاتك المهنية</h2>
      <p className="max-w-sm text-xs leading-relaxed text-button-title md:text-sm dark:text-card/60">اختر شركة من القائمة اليمنى لعرض الرسائل ومتابعة حالة طلبات التوظيف الخاصة بك.</p>
    </div>
  )
}

function Thread({ chat, onSend, onBack }) {
  const [text, setText] = useState('')

  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  return (
    <div className="flex h-full flex-1 flex-col">
      <div className="flex items-center gap-3 border-b border-gray-50 p-4 dark:border-border-dark/20">
        <button type="button" onClick={onBack} aria-label="رجوع" className="cursor-pointer text-gray-400 md:hidden">
          <i className="fa-solid fa-arrow-right" />
        </button>
        <img src={chat.logo} alt="" className="h-10 w-10 rounded-full bg-white object-contain dark:bg-card" />
        <div>
          <p className="text-sm font-bold text-primaryHeading dark:text-white">{chat.company}</p>
          <p className="text-[10px] text-gray-400">{chat.online ? 'متصل الآن' : 'غير متصل'}</p>
        </div>
      </div>
      <ul className="custom-scrollbar flex-1 space-y-3 overflow-y-auto p-6">
        {chat.messages.map((m, i) => (
          <li key={i} className={`flex ${m.from === 'me' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${m.from === 'me' ? 'rounded-br-sm bg-button text-white dark:text-button-text-dark' : 'rounded-bl-sm bg-input text-primaryHeading dark:bg-input-dark dark:text-card'}`}>
              <p>{m.text}</p>
              <p className="mt-1 text-[9px] opacity-60">{m.time}</p>
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={send} className="flex items-center gap-2 border-t border-gray-50 p-4 dark:border-border-dark/20">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اكتب رسالتك..."
          aria-label="اكتب رسالتك"
          className="flex-1 rounded-xl border border-gray-50 bg-input p-2.5 text-sm outline-none focus:border-icon focus:ring-2 focus:ring-icon/10 dark:border-border-dark/30 dark:bg-input-dark/60 dark:text-white"
        />
        <button type="submit" aria-label="إرسال" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-button text-white transition hover:bg-button-hover">
          <i className="fa-solid fa-paper-plane" />
        </button>
      </form>
    </div>
  )
}

function Messages() {
  const [chats, setChats] = useState(initial)
  const [activeId, setActiveId] = useState(null)
  const [query, setQuery] = useState('')
  const active = chats.find((c) => c.id === activeId)
  const visible = chats.filter((c) => c.company.toLowerCase().includes(query.trim().toLowerCase()))

  const select = (id) => {
    setActiveId(id)
    setChats(chats.map((c) => (c.id === id ? { ...c, unread: 0 } : c)))
  }

  const send = (text) => {
    const time = new Date().toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })
    setChats(chats.map((c) => (c.id === activeId ? { ...c, time: 'الآن', messages: [...c.messages, { from: 'me', text, time }] } : c)))
  }

  return (
    <div className="relative flex h-[calc(100vh-80px)] flex-1 overflow-hidden border border-gray-100 transition-colors duration-300 dark:border-border-dark/20">
      <div className={`h-full w-full min-w-[320px] flex-col border-l border-gray-50 bg-white transition-all md:flex md:w-1/3 dark:border-border-dark/20 dark:bg-surface-dark ${active ? 'hidden' : 'flex'}`}>
        <div className="border-b border-gray-50 bg-white/50 p-5 dark:border-border-dark/20 dark:bg-surface-dark/50">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المحادثات..."
              aria-label="ابحث في المحادثات"
              className="w-full rounded-xl border border-gray-50 bg-input p-2.5 pr-10 pl-4 text-sm outline-none focus:border-icon focus:ring-2 focus:ring-icon/10 dark:border-border-dark/30 dark:bg-input-dark/60 dark:text-white"
            />
            <i className="fa-solid fa-magnifying-glass absolute top-3.5 right-3 text-xs text-gray-300 dark:text-card/30" />
          </div>
        </div>
        <ul className="custom-scrollbar flex-1 overflow-y-auto">
          {visible.map((chat) => (
            <ConversationItem key={chat.id} chat={chat} active={chat.id === activeId} onSelect={() => select(chat.id)} />
          ))}
        </ul>
      </div>

      <div className={`flex-1 flex-col border-r border-gray-50 bg-white transition-colors md:flex dark:border-border-dark/20 dark:bg-bg-dark ${active ? 'flex' : 'hidden'}`}>
        {active ? <Thread key={active.id} chat={active} onSend={send} onBack={() => setActiveId(null)} /> : <EmptyState />}
      </div>
    </div>
  )
}

export default Messages
