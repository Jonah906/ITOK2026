import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import echo from '../lib/echo'

const EMOJI_LIST = ['❤️', '🎉', '😍', '👏', '💍', '💐']

function ReactionBubble({ emoji, id }) {
  return (
    <span
      key={id}
      className="reaction-pop fixed text-3xl pointer-events-none select-none"
      style={{ left: `${20 + Math.random() * 60}%`, bottom: '120px' }}
    >
      {emoji}
    </span>
  )
}

export default function LivePage() {
  const { token } = useParams()
  const navigate = useNavigate()

  const [guest, setGuest] = useState(null)
  const [wedding, setWedding] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [viewers, setViewers] = useState(0)
  const [reactions, setReactions] = useState([])
  const [verified, setVerified] = useState(null) // null=loading, false=invalid, true=ok
  const chatEndRef = useRef(null)

  // Verify token
  useEffect(() => {
    api.get(`/stream/verify/${token}`)
      .then(r => { setGuest(r.data); setVerified(true) })
      .catch(() => setVerified(false))
  }, [token])

  // Load wedding & chat
  useEffect(() => {
    if (!verified) return
    api.get('/wedding').then(r => setWedding(r.data))
    api.get('/chat').then(r => setMessages(r.data))
  }, [verified])

  // Real-time via Echo
  useEffect(() => {
    if (!verified) return

    const channel = echo.channel('wedding')

    channel.listen('MessageSent', e => {
      setMessages(prev => [...prev, e.chat])
    })

    channel.listen('ReactionSent', e => {
      const id = Date.now() + Math.random()
      setReactions(prev => [...prev, { emoji: e.emoji, id }])
      setTimeout(() => setReactions(prev => prev.filter(r => r.id !== id)), 1300)
    })

    // Presence for viewer count
    const presence = echo.join('wedding-presence')
      .here(members => setViewers(members.length))
      .joining(() => setViewers(v => v + 1))
      .leaving(() => setViewers(v => Math.max(0, v - 1)))

    return () => {
      echo.leaveChannel('wedding')
      echo.leaveChannel('wedding-presence')
    }
  }, [verified])

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async e => {
    e.preventDefault()
    if (!text.trim()) return
    const msg = text.trim()
    setText('')
    try {
      const res = await api.post('/chat', { token, message: msg })
      setMessages(prev => [...prev, res.data])
    } catch {}
  }

  const sendReaction = async emoji => {
    try {
      await api.post('/chat/react', { token, emoji })
      const id = Date.now() + Math.random()
      setReactions(prev => [...prev, { emoji, id }])
      setTimeout(() => setReactions(prev => prev.filter(r => r.id !== id)), 1300)
    } catch {}
  }

  // States
  if (verified === null) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--wine-dark)' }}>
        <div className="text-center animate-fadeInUp">
          <div className="text-5xl mb-4 animate-float">💍</div>
          <p className="font-serif text-xl" style={{ color: 'var(--gold-soft)' }}>Verifying your invitation...</p>
        </div>
      </div>
    )
  }

  if (verified === false) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ background: 'var(--wine-dark)' }}>
        <div className="text-center max-w-sm animate-fadeInUp">
          <div className="text-5xl mb-6">🚫</div>
          <h2 className="font-serif text-3xl text-white mb-4">Invalid Link</h2>
          <p className="leading-6 mb-8" style={{ color: 'var(--gold-soft)' }}>This stream link is not valid. Please check your email or RSVP again.</p>
          <button onClick={() => navigate('/rsvp')}
            className="px-8 py-3 text-white font-semibold uppercase tracking-widest text-sm rounded-full transition-all"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
            RSVP Now
          </button>
        </div>
      </div>
    )
  }

  const isLive = wedding?.live
  const streamUrl = wedding?.stream_url

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--wine-dark)' }}>
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-4 backdrop-blur"
        style={{ background: 'rgba(35,14,24,0.97)', borderBottom: '1px solid rgba(232,201,138,0.1)' }}>
        <div className="flex items-center gap-3">
          <span className="font-serif text-lg" style={{ color: 'var(--gold-soft)' }}>
            {wedding?.bride_name || 'Amara'} &amp; {wedding?.groom_name || 'Elijah'}
          </span>
          {isLive && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full"
              style={{ background: 'rgba(139,69,96,0.3)', border: '1px solid rgba(139,69,96,0.5)' }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--gold)' }} />
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--gold-soft)' }}>Live</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--gold-soft)', opacity: 0.7 }}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <span>{viewers} watching</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Stream Player */}
        <div className="flex-1 flex flex-col bg-black">
          {isLive && streamUrl ? (
            <div className="flex-1 relative">
              <iframe
                src={streamUrl}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Wedding Live Stream"
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center px-6 text-center min-h-[300px]">
              <div className="text-6xl mb-6 animate-float">🕊️</div>
              <h2 className="font-serif text-3xl text-white mb-3">
                {isLive === false ? 'Stream Starting Soon' : 'Loading...'}
              </h2>
              <p className="max-w-xs leading-6" style={{ color: 'var(--gold-soft)', opacity: 0.7 }}>
                The ceremony will begin shortly. Stay here and enjoy the celebration with other guests.
              </p>
              <div className="mt-8 flex gap-3">
                {EMOJI_LIST.slice(0, 4).map((e, i) => (
                  <span key={i} className="text-2xl animate-float" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chat Panel */}
        <div className="w-full lg:w-80 xl:w-96 flex flex-col"
          style={{ height: '600px', maxHeight: '70vh', background: 'rgba(35,14,24,0.98)', borderLeft: '1px solid rgba(232,201,138,0.08)' }}>

          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(232,201,138,0.08)' }}>
            <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--gold)' }}>Live Chat</p>
            <p className="text-sm font-serif mt-0.5" style={{ color: 'var(--gold-soft)' }}>
              Chatting as <span className="font-semibold text-white">{guest?.name}</span>
            </p>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.rsvp?.name === guest?.name ? 'items-end' : 'items-start'}`}>
                <span className="text-xs mb-1" style={{ color: 'var(--gold)', opacity: 0.8 }}>{msg.rsvp?.name || 'Guest'}</span>
                <div className="px-3 py-2 rounded-2xl text-sm max-w-[85%] break-words"
                  style={msg.rsvp?.name === guest?.name
                    ? { background: 'var(--wine)', color: 'white', borderBottomRightRadius: '4px' }
                    : { background: 'rgba(232,201,138,0.08)', color: 'rgba(255,255,255,0.75)', borderBottomLeftRadius: '4px' }
                  }>
                  {msg.message}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="px-4 py-2 flex gap-2" style={{ borderTop: '1px solid rgba(232,201,138,0.08)' }}>
            {EMOJI_LIST.map(emoji => (
              <button key={emoji} onClick={() => sendReaction(emoji)}
                className="text-xl hover:scale-125 transition-transform duration-150 cursor-pointer">
                {emoji}
              </button>
            ))}
          </div>

          <form onSubmit={sendMessage} className="px-4 py-3 flex gap-2"
            style={{ borderTop: '1px solid rgba(232,201,138,0.08)' }}>
            <input value={text} onChange={e => setText(e.target.value)}
              placeholder="Send a message..." maxLength={300}
              className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
              style={{ background: 'rgba(232,201,138,0.06)', border: '1px solid rgba(232,201,138,0.15)', color: 'rgba(255,255,255,0.85)' }}
            />
            <button type="submit" disabled={!text.trim()}
              className="px-4 py-2 text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
              ➤
            </button>
          </form>
        </div>
      </div>

      {/* Floating Reactions */}
      {reactions.map(({ emoji, id }) => <ReactionBubble key={id} emoji={emoji} id={id} />)}
    </div>
  )
}
