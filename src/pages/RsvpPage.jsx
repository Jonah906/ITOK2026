import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'

const inp = {
  width: '100%', padding: '12px 16px', borderRadius: '12px',
  border: '1px solid var(--cream-border)', background: 'var(--cream)',
  color: 'var(--text-heading)', fontFamily: 'inherit', fontSize: '14px',
  outline: 'none', transition: 'border-color .2s, box-shadow .2s',
}
const focusIn  = e => { e.target.style.borderColor = 'var(--gold)';        e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.15)' }
const focusOut = e => { e.target.style.borderColor = 'var(--cream-border)'; e.target.style.boxShadow = 'none' }

export default function RsvpPage() {
  const [form,   setForm]   = useState({ name: '', email: '', phone: '', guests: 1, attendance: 'virtual' })
  const [status, setStatus] = useState(null)
  const [error,  setError]  = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async e => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      await api.post('/rsvp', form)
      setStatus('success')
    } catch (err) {
      const errs = err.response?.data?.errors
      setError(errs ? Object.values(errs).flat().join(' ') : (err.response?.data?.message || 'Something went wrong. Please try again.'))
      setStatus('error')
    }
  }

  /* ── Success screen ── */
  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 animate-fadeIn"
        style={{ background: 'var(--cream)' }}>
        <div className="text-center max-w-md animate-scaleIn">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mx-auto mb-8 shadow-lg animate-float"
            style={{ background: 'linear-gradient(135deg, var(--gold-soft), var(--gold))' }}>
            💌
          </div>
          <h1 className="font-serif text-5xl font-light mb-4" style={{ color: 'var(--text-heading)' }}>You're In!</h1>
          <div className="w-20 h-px mx-auto mb-6"
            style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
          <p className="leading-7 mb-2" style={{ color: 'var(--wine)' }}>Your RSVP has been confirmed! 🎉</p>
          <p className="text-sm leading-7 mb-10" style={{ color: 'var(--text-muted)' }}>
            Your exclusive live stream link has been sent to your email. Check your inbox!
          </p>
          <div className="flex justify-center gap-4 mb-10">
            {['💍','🌸','🕊️','💐','✨'].map((e, i) => (
              <span key={i} className="text-2xl animate-floatSlow" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
            ))}
          </div>
          <Link to="/"
            className="inline-block px-12 py-4 text-white font-semibold uppercase tracking-widest text-xs rounded-full shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>

      {/* ── Header ── */}
      <div className="relative py-28 px-6 text-center overflow-hidden"
        style={{ background: 'linear-gradient(160deg, var(--wine-dark) 0%, var(--wine-deep) 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(168,134,42,0.15), transparent)' }} />
        {/* Gold bottom shimmer */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(168,134,42,0.12), transparent)' }} />
        <div className="relative z-10 animate-fadeInUp">
          <div className="text-4xl mb-5 animate-float">💍</div>
          <p className="uppercase tracking-[0.45em] text-xs mb-3" style={{ color: 'rgba(232,201,138,0.7)' }}>
            You're Invited
          </p>
          <h1 className="font-serif text-6xl font-light text-white mb-3">RSVP</h1>
          <div className="w-16 h-px mx-auto mb-5"
            style={{ background: 'linear-gradient(to right, transparent, rgba(232,201,138,0.5), transparent)' }} />
          <p className="text-sm max-w-xs mx-auto leading-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Reserve your spot and receive your private live stream link by email.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--cream), transparent)' }} />
      </div>

      {/* ── Form ── */}
      <div className="max-w-lg mx-auto px-6 -mt-4 pb-24">
        <form onSubmit={submit} className="rounded-3xl p-8 md:p-10 animate-scaleIn"
          style={{ background: '#fff', border: '1px solid var(--cream-border)', boxShadow: '0 16px 48px rgba(58,24,40,0.09)' }}>

          {/* Virtual badge */}
          <div className="flex items-center gap-3 mb-8 p-4 rounded-2xl"
            style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)' }}>
            <span className="text-2xl">🎥</span>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--wine-deep)' }}>Virtual Attendance</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Your stream link will be sent to your email
              </p>
            </div>
          </div>

          {/* Fields */}
          <div className="space-y-5">
            {[
              { key: 'name',  label: 'Full Name',        type: 'text',  placeholder: 'Your full name',   required: true  },
              { key: 'email', label: 'Email Address',    type: 'email', placeholder: 'your@email.com',   required: true  },
              { key: 'phone', label: 'Phone (optional)', type: 'tel',   placeholder: '+1 234 567 8900',  required: false },
            ].map(({ key, label, type, placeholder, required }) => (
              <div key={key}>
                <label className="block text-xs uppercase tracking-widest mb-2 font-semibold"
                  style={{ color: 'var(--wine)' }}>
                  {label}
                </label>
                <input type={type} value={form[key]} required={required}
                  onChange={e => set(key, e.target.value)}
                  placeholder={placeholder}
                  style={inp} onFocus={focusIn} onBlur={focusOut} />
              </div>
            ))}

            <div>
              <label className="block text-xs uppercase tracking-widest mb-2 font-semibold"
                style={{ color: 'var(--wine)' }}>
                Number of People Watching
              </label>
              <select value={form.guests} onChange={e => set('guests', Number(e.target.value))}
                style={inp} onFocus={focusIn} onBlur={focusOut}>
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-5 p-4 rounded-xl text-sm"
              style={{ background: '#fdf0f0', border: '1px solid var(--cream-border)', color: 'var(--wine-deep)' }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <button type="submit" disabled={status === 'loading'}
            className="mt-8 w-full py-4 text-white font-bold uppercase tracking-widest text-xs rounded-full transition-all duration-300 shadow-lg hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
            {status === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Confirming...
              </span>
            ) : 'Confirm My RSVP 💌'}
          </button>

          <p className="text-center text-xs mt-5 leading-5" style={{ color: 'var(--text-muted)' }}>
            Your personal stream link will arrive in your inbox right away.
          </p>
        </form>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs uppercase tracking-widest transition-opacity hover:opacity-60"
            style={{ color: 'var(--wine)' }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
