import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'

/* ── Constants ──────────────────────────────────────────────────── */
const WEDDING_DATE   = '2026-12-12T00:00:00'
const DEFAULT_BRIDE  = 'Mayowa'
const DEFAULT_GROOM  = 'Samuel'
const DEFAULT_STREAM = 'https://youtube.com/@bsamsworld?si=E6CDjCe4Y4UUWelh'

/* ── Falling Petals ─────────────────────────────────────────────── */
const PETAL_COLORS = ['#e8c98a','#f5e6c8','#c4899a','#e8d8c4','#f0e8d8']

function Petals() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {Array.from({ length: 18 }, (_, i) => ({
        left:     `${5 + (i * 5.4) % 90}%`,
        color:    PETAL_COLORS[i % PETAL_COLORS.length],
        duration: `${7 + (i * 1.3) % 9}s`,
        delay:    `${(i * 0.7) % 7}s`,
        size:     `${7 + (i * 2) % 10}px`,
      })).map((p, i) => (
        <div key={i} className="petal" style={{
          left: p.left, top: '-20px',
          width: p.size, height: `calc(${p.size} * 1.5)`,
          background: p.color,
          animationDuration: p.duration,
          animationDelay: p.delay,
          opacity: 0.85,
        }} />
      ))}
    </div>
  )
}

/* ── Countdown ──────────────────────────────────────────────────── */
function Countdown({ weddingDate }) {
  const [time, setTime] = useState({})

  useEffect(() => {
    const calc = () => {
      const diff = new Date(weddingDate) - new Date()
      if (diff <= 0) return setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      setTime({
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000)  / 60000),
        seconds: Math.floor((diff % 60000)    / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [weddingDate])

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      {Object.entries(time).map(([label, val]) => (
        <div key={label} className="glass flex flex-col items-center rounded-2xl px-5 py-4 min-w-[76px]">
          <span className="font-serif text-5xl font-light text-white drop-shadow-sm">
            {String(val).padStart(2, '0')}
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] mt-1"
            style={{ color: 'rgba(255,255,255,0.7)' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ── Gallery Item ───────────────────────────────────────────────── */
function GalleryItem({ src, cls, index }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        className={`${cls} relative overflow-hidden rounded-2xl cursor-pointer group`}
        style={{ boxShadow: '0 2px 16px rgba(58,24,40,0.12)', animationDelay: `${index * 0.07}s` }}
        onClick={() => setOpen(true)}
      >
        <img src={src} alt=""
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
          flex items-center justify-center"
          style={{ background: 'rgba(58,24,40,0.4)' }}>
          <div className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
            style={{ background: 'rgba(255,255,255,0.92)' }}>
            <svg className="w-4 h-4" style={{ color: 'var(--wine)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
          style={{ background: 'rgba(20,8,16,0.94)' }}
          onClick={() => setOpen(false)}>
          <img src={src} alt=""
            className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl animate-scaleIn object-contain" />
          <button className="absolute top-5 right-6 text-4xl font-light transition-opacity hover:opacity-70"
            style={{ color: 'rgba(255,255,255,0.8)' }}>&times;</button>
        </div>
      )}
    </>
  )
}

/* ── Demo data ─────────────────────────────────────────────────── */
const DEMO_STORY_VIDEO = 'https://www.youtube.com/embed/ZbZSe6N_BXs?autoplay=0&rel=0'

const DEMO_GALLERY_VIDEOS = [
  {
    src:   'https://www.youtube.com/embed/tpiyEe_CqB4?rel=0',
    title: 'Our First Date',
  },
  {
    src:   'https://www.youtube.com/embed/450p7goxZqg?rel=0',
    title: 'The Proposal',
  },
]

/* ── Gallery ────────────────────────────────────────────────────── */
const COUPLE_GALLERY_MAIN = [
  '/IMG_4484.JPG.jpeg',
  '/IMG_4485.JPG.jpeg',
  '/IMG_4487.JPG.jpeg',
  '/IMG_20260214_152425.jpg',
  '/IMG_20260214_152405.jpg',
  '/IMG_20260214_152407.jpg',
  '/IMG_20260214_152356.jpg',
  '/IMG_20260214_152359.jpg',
  '/IMG_20260314_192810.jpg',
]

const COUPLE_GALLERY_MORE = [
  '/IMG_20260214_152401.jpg',
  '/IMG_20260214_152403.jpg',
  '/IMG_20260214_152404.jpg',
  '/IMG_20260214_152409.jpg',
  '/IMG_20260214_152411.jpg',
  '/IMG_20260214_152412.jpg',
  '/IMG_20260214_152413.jpg',
  '/IMG_20260214_152415.jpg',
  '/IMG_20260214_152417.jpg',
  '/IMG_20260214_152418.jpg',
  '/IMG_20260314_192812.jpg',
  '/IMG_20260314_192817.jpg',
  '/IMG_20260314_192819.jpg',
  '/IMG_20260314_192822.jpg',
  '/IMG_20260314_192824.jpg',
  '/IMG_20260314_192855.jpg',
  '/IMG_20260314_192857.jpg',
  '/IMG_20260621_151221.jpg',
  '/IMG_20260621_151224.jpg',
  '/IMG_20260621_151303.jpg',
  '/IMG_20260621_151315.jpg',
  '/IMG_20260621_151345.jpg',
  '/IMG_20260621_152057.jpg',
  '/20260107_133748.jpg',
  '/20260107_133751.jpg',
  '/20260621_144644.jpg',
  '/20260621_145755.jpg',
  '/20260621_145834.jpg',
  '/20260802_164245.jpg',
  '/20260802_164250.jpg',
  '/20260802_173012.jpg',
  '/IMG_20260621_135042.jpg',
  '/IMG_20260621_135043.jpg',
  '/IMG_20260621_135044.jpg',
  '/IMG_20260621_135044_1.jpg',
  '/IMG_20260621_135437.jpg',
  '/IMG_20260621_135507.jpg',
  '/IMG_20260621_135524.jpg',
  '/IMG_20260621_135530.jpg',
  '/IMG_20260621_135535.jpg',
  '/IMG_20260621_135539.jpg',
  '/IMG_20260621_124859.jpg',
  '/20260621_120017.jpg',
  '/20260802_164223.jpg',
  '/20260802_173012.jpg',
]

const GALLERY_PATTERNS = ['tall','normal','normal','wide','normal','normal','tall','normal','normal']

function GalleryVideoCard({ src, title, isEmbed }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md"
      style={{ border: '1px solid var(--cream-border)' }}>
      {isEmbed ? (
        <iframe src={src} title={title}
          className="w-full" style={{ height: '220px', border: 'none' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen />
      ) : (
        <video src={src} controls className="w-full"
          style={{ maxHeight: '220px', objectFit: 'cover', display: 'block' }} />
      )}
      {title && (
        <div className="px-4 py-3" style={{ background: 'var(--cream)' }}>
          <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'var(--wine)' }}>{title}</p>
        </div>
      )}
    </div>
  )
}

function GalleryPasswordModal({ onSuccess, onClose }) {
  const [val, setVal] = useState('')
  const [err, setErr] = useState(false)

  const check = e => {
    e.preventDefault()
    if (val.trim() === "ITOK '26") { onSuccess() }
    else { setErr(true); setVal('') }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(20,8,16,0.88)' }}
      onClick={onClose}>
      <div className="rounded-3xl p-10 w-full max-w-sm text-center animate-scaleIn"
        style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)' }}
        onClick={e => e.stopPropagation()}>
        <div className="text-4xl mb-4">🔒</div>
        <h3 className="font-serif text-2xl mb-2" style={{ color: 'var(--wine-deep)' }}>Private Gallery</h3>
        <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>Enter the password to view more photos</p>
        <form onSubmit={check} className="space-y-4">
          <input
            autoFocus
            value={val}
            onChange={e => { setVal(e.target.value); setErr(false) }}
            placeholder="Password"
            style={{ ...inpT, textAlign: 'center', letterSpacing: '0.15em' }}
          />
          {err && <p className="text-xs" style={{ color: '#c0392b' }}>Incorrect password. Try again.</p>}
          <button type="submit"
            className="w-full py-3 text-white font-semibold uppercase tracking-widest text-xs rounded-full"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
            View Photos
          </button>
        </form>
        <button onClick={onClose} className="mt-4 text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Cancel</button>
      </div>
    </div>
  )
}

function Gallery({ images, videos }) {
  const imgs = images?.length ? images : COUPLE_GALLERY_MAIN
  const showVideos = videos?.length ? videos.map(src => ({ src, title: '', isEmbed: false })) : DEMO_GALLERY_VIDEOS.map(v => ({ ...v, isEmbed: true }))
  const [showModal, setShowModal] = useState(false)
  const [unlocked, setUnlocked]   = useState(false)

  return (
    <div className="space-y-8">
      <div className="gallery-grid animate-scaleIn">
        {imgs.map((src, i) => (
          <GalleryItem key={i} src={src} cls={GALLERY_PATTERNS[i % GALLERY_PATTERNS.length]} index={i} />
        ))}
      </div>

      {/* More photos */}
      {!unlocked ? (
        <div className="text-center pt-2">
          <button
            onClick={() => setShowModal(true)}
            className="px-10 py-3.5 font-bold text-xs uppercase tracking-widest rounded-full transition-all hover:-translate-y-0.5 shadow-md"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', color: 'white' }}>
            View More Photos
          </button>
        </div>
      ) : (
        <div className="gallery-grid animate-scaleIn">
          {COUPLE_GALLERY_MORE.map((src, i) => (
            <GalleryItem key={i} src={src} cls={GALLERY_PATTERNS[i % GALLERY_PATTERNS.length]} index={i} />
          ))}
        </div>
      )}

      {showModal && (
        <GalleryPasswordModal
          onSuccess={() => { setUnlocked(true); setShowModal(false) }}
          onClose={() => setShowModal(false)}
        />
      )}

      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-center mb-6 font-semibold" style={{ color: 'var(--gold)' }}>
          ✦ &nbsp; Video Memories &nbsp; ✦
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {showVideos.map((v, i) => (
            <GalleryVideoCard key={i} src={v.src} title={v.title} isEmbed={v.isEmbed} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Testimonials ───────────────────────────────────────────────── */
const inpT = {
  width:'100%', padding:'10px 14px', borderRadius:'10px',
  border:'1px solid var(--cream-border)', background:'var(--cream)',
  fontFamily:'inherit', fontSize:'13px', outline:'none', color:'var(--text-heading)',
}

function TestimonialsCarousel({ items }) {
  const [idx, setIdx]     = useState(0)
  const [paused, setPaused] = useState(false)
  const total = items.length

  useEffect(() => {
    if (paused || total < 2) return
    const id = setInterval(() => setIdx(i => (i + 1) % total), 4500)
    return () => clearInterval(id)
  }, [paused, total])

  const prev = () => { setPaused(true); setIdx(i => (i - 1 + total) % total) }
  const next = () => { setPaused(true); setIdx(i => (i + 1) % total) }

  const t = items[idx]

  return (
    <div className="relative max-w-2xl mx-auto mb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>

      <div key={idx} className="rounded-3xl text-center animate-fadeIn overflow-hidden"
        style={{ background: 'white', border: '1px solid var(--cream-border)', boxShadow: '0 8px 40px rgba(58,24,40,0.09)', minHeight: '220px' }}>

        {t.type === 'video' ? (
          <div>
            <video
              key={t.id || t.video_url}
              src={t.video_url?.startsWith('http') ? t.video_url : `http://localhost:8000${t.video_url}`}
              controls playsInline preload="metadata"
              className="w-full" style={{ maxHeight: '340px', background: '#000', display: 'block' }} />
            <div className="px-8 py-5 flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--gold-soft), var(--gold))', color: '#1a0810' }}>
                {t.name.charAt(0)}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>{t.name}</p>
                {t.relation && <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.relation}</p>}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-10">
            <div className="font-serif text-6xl leading-none mb-2" style={{ color: 'var(--gold)', opacity: 0.4 }}>&ldquo;</div>
            <p className="font-serif text-xl italic leading-9 mb-8" style={{ color: 'var(--wine)' }}>{t.message}</p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--gold-soft), var(--gold))', color: '#1a0810' }}>
                {t.name.charAt(0)}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>{t.name}</p>
                {t.relation && <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.relation}</p>}
              </div>
            </div>
          </div>
        )}
      </div>

      {total > 1 && (
        <>
          <button onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110"
            style={{ background: 'white', border: '1px solid var(--cream-border)', color: 'var(--wine)' }}>‹</button>
          <button onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110"
            style={{ background: 'white', border: '1px solid var(--cream-border)', color: 'var(--wine)' }}>›</button>
        </>
      )}

      {total > 1 && (
        <div className="flex justify-center gap-2 mt-5">
          {items.map((_, i) => (
            <button key={i} onClick={() => { setPaused(true); setIdx(i) }}
              className="rounded-full transition-all duration-300"
              style={{ width: i === idx ? '24px' : '8px', height: '8px', background: i === idx ? 'var(--gold)' : 'var(--cream-border)' }} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Video Recorder ─────────────────────────────────────────────── */
function VideoRecorder({ onRecorded }) {
  const [phase,  setPhase]  = useState('idle') // idle | live | recording | review
  const [secs,   setSecs]   = useState(0)
  const [err,    setErr]    = useState(null)
  const [blobUrl, setBlobUrl] = useState(null)
  const videoRef  = useRef(null)   // single <video> element used for both live and review
  const streamRef = useRef(null)
  const recRef    = useRef(null)
  const chunksRef = useRef([])
  const timerRef  = useRef(null)

  const stopStream = () => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
  }

  // When entering live/recording: attach stream. When entering review: attach blob url.
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (phase === 'live' || phase === 'recording') {
      el.srcObject = streamRef.current
      el.play().catch(() => {})
    } else if (phase === 'review') {
      el.srcObject = null
    }
  }, [phase])

  const openCamera = async () => {
    setErr(null)
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      streamRef.current = s
      setPhase('live')
    } catch {
      setErr('Camera access denied. Please allow camera & microphone.')
    }
  }

  const startRec = () => {
    chunksRef.current = []
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
      ? 'video/webm;codecs=vp9,opus'
      : MediaRecorder.isTypeSupported('video/webm')
        ? 'video/webm'
        : ''
    const mr = new MediaRecorder(streamRef.current, mimeType ? { mimeType } : {})
    recRef.current = mr
    mr.ondataavailable = e => { if (e.data?.size > 0) chunksRef.current.push(e.data) }
    mr.onstop = () => {
      clearInterval(timerRef.current)
      const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'video/webm' })
      const url  = URL.createObjectURL(blob)
      setBlobUrl(url)
      onRecorded(new File([blob], 'wish.webm', { type: blob.type }))
      stopStream()
      setPhase('review')
    }
    mr.start(100) // collect data every 100ms to ensure chunks are populated
    setSecs(0)
    timerRef.current = setInterval(() => setSecs(s => s + 1), 1000)
    setPhase('recording')
  }

  const stopRec = () => {
    recRef.current?.requestData() // flush any remaining buffered data
    recRef.current?.stop()
  }

  const retake = () => {
    if (blobUrl) URL.revokeObjectURL(blobUrl)
    setBlobUrl(null)
    onRecorded(null)
    setSecs(0)
    setPhase('idle')
  }

  useEffect(() => () => { stopStream(); clearInterval(timerRef.current) }, [])

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`

  if (err) return (
    <div className="rounded-2xl p-6 text-center" style={{ border: '2px dashed var(--cream-border)', background: 'var(--cream)' }}>
      <p className="text-sm mb-3" style={{ color: 'var(--wine)' }}>{err}</p>
      <button type="button" onClick={() => { setErr(null) }} className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Try again</button>
    </div>
  )

  if (phase === 'idle') return (
    <div className="rounded-2xl flex flex-col items-center justify-center gap-3"
      style={{ border: '2px dashed var(--cream-border)', padding: '36px', background: 'var(--cream)' }}>
      <span className="text-5xl">📹</span>
      <p className="text-sm font-semibold" style={{ color: 'var(--wine)' }}>Record a video wish</p>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Uses your camera &amp; microphone</p>
      <button type="button" onClick={openCamera}
        className="mt-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full text-white transition-all hover:-translate-y-0.5"
        style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
        Open Camera
      </button>
    </div>
  )

  // live, recording, and review all use the same <video> element — only src/srcObject differs
  return (
    <div className="rounded-2xl overflow-hidden"
      style={{ border: `2px solid ${phase === 'recording' ? '#c0392b' : 'var(--cream-border)'}` }}>

      {phase === 'review' ? (
        <video key="review" src={blobUrl} controls playsInline className="w-full"
          style={{ maxHeight: '260px', background: '#000', display: 'block' }} />
      ) : (
        <video key="live" ref={videoRef} autoPlay muted playsInline className="w-full"
          style={{ maxHeight: '260px', background: '#000', display: 'block', transform: 'scaleX(-1)' }} />
      )}

      <div className="flex items-center justify-between px-5 py-4" style={{ background: 'var(--cream)' }}>
        {phase === 'recording' ? (
          <>
            <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#c0392b' }}>
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse inline-block" /> {fmt(secs)}
            </span>
            <button type="button" onClick={stopRec}
              className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full text-white"
              style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>Stop &amp; Save</button>
          </>
        ) : phase === 'review' ? (
          <>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Duration: {fmt(secs)}</span>
            <button type="button" onClick={retake}
              className="text-xs uppercase tracking-widest px-4 py-2 rounded-full"
              style={{ border: '1px solid var(--cream-border)', color: 'var(--text-muted)' }}>Retake</button>
          </>
        ) : (
          <>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Camera ready</span>
            <div className="flex gap-2">
              <button type="button" onClick={startRec}
                className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full text-white"
                style={{ background: '#c0392b' }}>
                <span className="w-2 h-2 rounded-full bg-white inline-block" /> Record
              </button>
              <button type="button" onClick={() => { stopStream(); setPhase('idle') }}
                className="px-4 py-2.5 text-xs uppercase tracking-widest rounded-full"
                style={{ border: '1px solid var(--cream-border)', color: 'var(--text-muted)' }}>Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function TestimonialsSection() {
  const [apiItems, setApiItems] = useState(null)
  const [tab,      setTab]      = useState('text')
  const [form,     setForm]     = useState({ name: '', relation: '', message: '' })
  const [video,    setVideo]    = useState(null)
  const [status,   setStatus]   = useState(null)

  useEffect(() => {
    api.get('/testimonials').then(r => setApiItems(r.data)).catch(() => setApiItems([]))
  }, [])

  const displayItems = apiItems ?? []
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submitText = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      await api.post('/testimonials', form)
      setStatus('sent')
      setForm({ name: '', relation: '', message: '' })
    } catch { setStatus(null) }
  }

  const submitVideo = async e => {
    e.preventDefault()
    if (!video) return
    setStatus('loading')
    try {
      const fd = new FormData()
      fd.append('name', form.name)
      fd.append('relation', form.relation)
      fd.append('video', video)
      await api.post('/testimonials/video', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setStatus('sent')
      setForm({ name: '', relation: '', message: '' })
      setVideo(null)
    } catch { setStatus(null) }
  }

  const tabBtn = (t, label) => (
    <button type="button" onClick={() => { setTab(t); setStatus(null) }}
      className="flex-1 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-full transition-all"
      style={tab === t
        ? { background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', color: 'white' }
        : { color: 'var(--text-muted)' }}>
      {label}
    </button>
  )

  return (
    <section className="py-28 px-6" style={{ background: 'var(--cream-mid)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fadeInUp">
          <SectionLabel text="Wishes" />
          <h2 className="font-serif text-6xl font-light" style={{ color: 'var(--text-heading)' }}>Well Wishes</h2>
          <Divider />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Words from those who love the couple most</p>
        </div>

        {displayItems.length > 0
          ? <TestimonialsCarousel items={displayItems} />
          : (
            <div className="text-center mb-16" style={{ color: 'var(--text-muted)' }}>
              <p className="text-4xl mb-3">💌</p>
              <p className="text-sm">Be the first to leave a wish for the couple!</p>
            </div>
          )}

        <div className="max-w-xl mx-auto">
          <p className="text-center text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Leave a message for the couple</p>

          {status === 'sent' ? (
            <div className="text-center py-8 animate-fadeInUp">
              <div className="text-4xl mb-3">💌</div>
              <p className="font-serif text-xl" style={{ color: 'var(--wine)' }}>Thank you for your wishes!</p>
              <p className="text-xs mt-2 mb-4" style={{ color: 'var(--text-muted)' }}>
                Your wish has been received and will appear here once approved by the couple ✨
              </p>
              <button onClick={() => setStatus(null)} className="text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}>Send another</button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8"
              style={{ border: '1px solid var(--cream-border)', boxShadow: '0 8px 32px rgba(58,24,40,0.07)' }}>

              {/* Tab switcher */}
              <div className="flex gap-1 p-1 rounded-full mb-6"
                style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)' }}>
                {tabBtn('text',  '✍️  Written')}
                {tabBtn('video', '🎥  Video')}
              </div>

              {/* Shared name/relation fields */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: 'var(--wine)' }}>Your Name</label>
                  <input required value={form.name} onChange={e => set('name', e.target.value)}
                    placeholder="Full name" style={inpT} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: 'var(--wine)' }}>Relation (optional)</label>
                  <input value={form.relation} onChange={e => set('relation', e.target.value)}
                    placeholder="e.g. Friend of the bride" style={inpT} />
                </div>
              </div>

              {tab === 'text' ? (
                <form onSubmit={submitText} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: 'var(--wine)' }}>Your Message</label>
                    <textarea required value={form.message} onChange={e => set('message', e.target.value)}
                      rows={4} placeholder="Write your wishes for the couple…"
                      style={{ ...inpT, resize: 'vertical' }} />
                  </div>
                  <button type="submit" disabled={status === 'loading'}
                    className="w-full py-3 text-white font-semibold uppercase tracking-widest text-xs rounded-full transition-all shadow-md disabled:opacity-60"
                    style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
                    {status === 'loading' ? 'Sending…' : 'Send Wishes 💐'}
                  </button>
                </form>
              ) : (
                <form onSubmit={submitVideo} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: 'var(--wine)' }}>Your Video</label>
                    <VideoRecorder onRecorded={f => setVideo(f)} />
                  </div>
                  <button type="submit" disabled={status === 'loading' || !video || !form.name}
                    className="w-full py-3 text-white font-semibold uppercase tracking-widest text-xs rounded-full transition-all shadow-md disabled:opacity-60"
                    style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
                    {status === 'loading' ? 'Uploading…' : 'Send Video Wish 🎬'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── Section Label ──────────────────────────────────────────────── */
function SectionLabel({ text, light = false }) {
  return (
    <div className="ornament text-xs uppercase tracking-[0.38em] mb-5"
      style={{ color: light ? 'rgba(232,201,138,0.8)' : 'var(--gold)' }}>
      <span>{text}</span>
    </div>
  )
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider({ light = false }) {
  return (
    <div className="w-24 h-px mx-auto mt-2 mb-8"
      style={{ background: `linear-gradient(to right, transparent, ${light ? 'rgba(232,201,138,0.6)' : 'var(--gold)'}, transparent)` }} />
  )
}

/* ── Music Player ──────────────────────────────────────────────── */
function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [ready,   setReady]   = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    audio.volume = 0.35

    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }

    // Try immediate autoplay (works in some browsers / after prior interaction)
    audio.play().then(() => setPlaying(true)).catch(() => {
      // Browser blocked — wait for first user gesture
      window.addEventListener('click',      tryPlay, { once: true })
      window.addEventListener('touchstart', tryPlay, { once: true })
      window.addEventListener('keydown',    tryPlay, { once: true })
    })

    return () => {
      window.removeEventListener('click',      tryPlay)
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('keydown',    tryPlay)
    }
  }, [])

  const toggle = e => {
    e.stopPropagation()
    const audio = audioRef.current
    if (playing) { audio.pause(); setPlaying(false) }
    else         { audio.play().then(() => setPlaying(true)).catch(() => {}) }
  }

  return (
    <>
      <audio ref={audioRef} src="/Tosin_Martins_-_Olo_Mi_CeeNaija.com_.mp3" loop
        onCanPlayThrough={() => setReady(true)} preload="auto" />
      <button
        onClick={toggle}
        title={playing ? 'Pause music' : 'Play music'}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-2xl transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))',
          color: 'var(--gold-soft)',
          border: '1px solid rgba(232,201,138,0.25)',
          opacity: ready ? 1 : 0.6,
          cursor: ready ? 'pointer' : 'default',
        }}
      >
        <span style={{ fontSize: 14 }}>{playing ? '⏸' : '▶'}</span>
        <span className="hidden sm:inline">{playing ? 'Pause' : 'Music'}</span>
      </button>
    </>
  )
}

/* ── Floating Donate Button ────────────────────────────────────── */
function FloatingDonate() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <a
      href="https://paystack.shop/pay/fi66wty96d"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-2xl transition-all duration-500"
      style={{
        background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
        color: '#1a0810',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      🎁 Gift Us
    </a>
  )
}

/* ── HomePage ───────────────────────────────────────────────────── */
export default function HomePage() {
  const [wedding, setWedding]   = useState(null)
  const heroRef                  = useRef(null)

  useEffect(() => {
    api.get('/wedding').then(r => setWedding(r.data)).catch(() => {})
  }, [])

  // Parallax
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const fn = () => { el.style.backgroundPositionY = `calc(50% + ${window.scrollY * 0.35}px)` }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Always fall back to real names / date / stream if DB not set
  const bride         = wedding?.bride_name    || DEFAULT_BRIDE
  const groom         = wedding?.groom_name    || DEFAULT_GROOM
  const rawDate       = wedding?.wedding_date  || WEDDING_DATE
  const streamUrl     = wedding?.stream_url    || DEFAULT_STREAM
  const storyVideo    = wedding?.story_video   || ''
  const galleryVideos = wedding?.gallery_videos || []

  const dateStr = new Date(rawDate).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>

      {/* ════ HERO ════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* Background photo — real couple image */}
        <div ref={heroRef} className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/20260621_145834.jpg')", filter: 'contrast(1.08) saturate(1.1)' }} />

        {/* Warm overlay — deep wine not cold black */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(170deg, rgba(58,24,40,0.55) 0%, rgba(92,42,58,0.40) 50%, rgba(35,14,24,0.70) 100%)' }} />

        {/* Subtle gold-tinted bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(168,134,42,0.18), transparent)' }} />

        <Petals />

        {/* ── Content ── */}
        <div className="relative z-20 text-center px-6 animate-fadeInUp" style={{ paddingTop: '8vh' }}>

          {/* Pre-title */}
          <p className="uppercase tracking-[0.55em] text-sm mb-6 animate-fadeInDown font-semibold"
            style={{ color: 'var(--gold)', letterSpacing: '0.5em' }}>
            ✦ &nbsp; Together Forever &nbsp; ✦
          </p>

          {/* Bride name */}
          <h1 className="script-bold leading-[0.9] text-white"
            style={{ fontSize: 'clamp(4.5rem, 13vw, 10rem)', WebkitTextStroke: '2px currentColor', textShadow: '0 0 30px rgba(255,255,255,0.25), 2px 2px 0 rgba(0,0,0,0.4)' }}>
            {bride}
          </h1>

          {/* Ampersand with gold lines */}
          <div className="flex items-center justify-center gap-5 my-3">
            <div className="h-px w-20" style={{ background: 'linear-gradient(to right, transparent, var(--gold-soft))' }} />
            <span className="font-serif text-3xl italic" style={{ color: 'var(--gold-soft)' }}>&amp;</span>
            <div className="h-px w-20" style={{ background: 'linear-gradient(to left, transparent, var(--gold-soft))' }} />
          </div>

          {/* Groom name */}
          <h1 className="script-bold leading-[0.9] text-white mb-8"
            style={{ fontSize: 'clamp(4.5rem, 13vw, 10rem)', WebkitTextStroke: '2px currentColor', textShadow: '0 0 30px rgba(255,255,255,0.25), 2px 2px 0 rgba(0,0,0,0.4)' }}>
            {groom}
          </h1>

          {/* Date */}
          <p className="uppercase tracking-[0.22em] text-sm mb-10 font-medium"
            style={{ color: 'rgba(255,255,255,0.95)', animationDelay: '0.3s' }}>
            {dateStr}
          </p>

          {/* ── Countdown — always visible ── */}
          <div className="mb-10 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
            <Countdown weddingDate={rawDate} />
          </div>

          {/* ── CTA Buttons ── */}
          <div className="flex gap-4 justify-center flex-wrap animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
            <a
              href={streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-9 py-4 font-sans font-bold uppercase tracking-widest text-xs rounded-full
                transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))', color: '#1a0810' }}>
              <span>▶</span> Watch Live
            </a>
          </div>

          <p className="mt-5 mb-20 text-xs font-medium" style={{ color: 'rgba(255,255,255,0.75)' }}>
            No sign-up needed · Watch from anywhere
          </p>
        </div>

        {/* Scroll hint — pinned to bottom, never overlaps content */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex flex-col items-center gap-2 pointer-events-none">
          <span className="text-[10px] uppercase tracking-widest" style={{ color: 'rgba(232,201,138,0.45)' }}>Scroll</span>
          <div className="w-px h-8 animate-float" style={{ background: 'linear-gradient(to bottom, rgba(232,201,138,0.45), transparent)' }} />
        </div>

        {/* Page fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--cream), transparent)' }} />
      </section>

      <MusicPlayer />
      <FloatingDonate />

      {/* ════ OUR STORY ═══════════════════════════════════════ */}
      <section id="story" className="relative py-20 sm:py-32 px-4 sm:px-6 overflow-hidden story-section">

        {/* Deep layered background */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(160deg, #1a0810 0%, #3a1828 40%, #5c2a3a 70%, #2a1020 100%)'
        }} />

        {/* Radial gold glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.18) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(139,69,96,0.25) 0%, transparent 70%)' }} />

        {/* Floating emojis */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[{e:'💍',top:'8%',left:'5%',d:'0s'},{e:'🌸',top:'15%',left:'82%',d:'1.2s'},{e:'🕊️',top:'55%',left:'3%',d:'2.1s'},{e:'💐',top:'72%',left:'84%',d:'0.7s'},{e:'✨',top:'88%',left:'10%',d:'1.8s'},{e:'✨',top:'30%',left:'86%',d:'3s'},{e:'🌸',top:'80%',left:'48%',d:'2.5s'}].map(({e,top,left,d},i) => (
            <span key={i} className="absolute text-xl animate-floatSlow opacity-25"
              style={{ top, left, animationDelay: d }}>{e}</span>
          ))}
        </div>

        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.5), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.5), transparent)' }} />

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14 animate-fadeInUp">
            <div className="ornament text-xs uppercase tracking-[0.38em] mb-5"
              style={{ color: 'rgba(232,201,138,0.8)' }}>
              <span>Our Story</span>
            </div>
            <h2 className="font-serif font-light mb-1" style={{ fontSize: 'clamp(2.4rem,6vw,4rem)', color: 'white', letterSpacing: '0.04em' }}>
              HOW IT ALL BEGAN
            </h2>
            <span style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', lineHeight: 1 }}>❤️</span>
            <div className="w-24 h-px mx-auto mt-5"
              style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
          </div>

          {/* Big opening quote */}
          <div className="relative">
            <span className="hidden sm:block absolute -top-8 -left-4 font-serif text-[9rem] leading-none select-none pointer-events-none"
              style={{ color: 'rgba(201,168,76,0.12)', fontStyle: 'italic' }}>&ldquo;</span>

            {/* Story paragraphs as cards */}
            <div className="space-y-5">
              {[
                { icon: '✝️', text: 'From His Assignment, to His Assigning us, then to the Signing, and now, finally, IleTiOluwaKo (ITOK) — what a beautiful journey orchestrated by God!' },
                { icon: '🌱', text: 'What began as an assignment in His vineyard has blossomed into a divine connection, a friendship, a love story and now, a lifelong commitment.' },
                { icon: '🤝', text: "Two souls, brought together by grace, united by love and guided by purpose. Along the way, we have shared laughter, created beautiful memories, embraced life's adventures and discovered that the greatest journeys are even more beautiful when travelled together." },
                { icon: '💫', text: 'Every moment, every conversation and every little detail has led us to this beautiful chapter.' },
                { icon: '💍', text: 'And now, our two stories become one, our promises become a covenant, and our forever begins.' },
                { icon: '🙏', text: "This is more than a wedding; it is the unfolding of God's beautiful story in our lives." },
              ].map(({ icon, text }, i) => (
                <div key={i} className="story-card flex gap-4 items-start p-4 sm:p-6 rounded-2xl animate-fadeInUp"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(201,168,76,0.15)',
                    backdropFilter: 'blur(8px)',
                    animationDelay: `${0.1 + i * 0.12}s`,
                  }}>
                  <span className="text-2xl flex-shrink-0 mt-0.5">{icon}</span>
                  <p className="font-serif text-sm sm:text-base italic leading-7 sm:leading-8" style={{ color: 'rgba(255,255,255,0.88)' }}>{text}</p>
                </div>
              ))}
            </div>

            <span className="hidden sm:block absolute -bottom-10 -right-4 font-serif text-[9rem] leading-none select-none pointer-events-none"
              style={{ color: 'rgba(201,168,76,0.12)', fontStyle: 'italic' }}>&rdquo;</span>
          </div>

          {/* Closing statement — highlighted */}
          <div className="mt-12 rounded-3xl text-center px-6 py-8 sm:p-10 animate-fadeInUp"
            style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(139,69,96,0.2))',
              border: '1px solid rgba(201,168,76,0.35)',
              animationDelay: '0.85s',
            }}>
            <p className="font-serif text-base sm:text-xl italic leading-8 sm:leading-9 mb-0" style={{ color: 'var(--gold-soft)' }}>
              Welcome to <strong style={{ fontStyle: 'normal', color: 'var(--gold)' }}>IleTiOluwaKo (ITOK)</strong> — where two hearts become one, and forever finds its beginning.
            </p>
            <span className="text-3xl mt-4 inline-block animate-float">❤️</span>
          </div>

          {/* Emoji row */}
          <div className="flex justify-center gap-7 mt-12">
            {['💍','🌸','🕊️','💐','✨'].map((e, i) => (
              <span key={i} className="text-3xl animate-floatSlow drop-shadow-lg"
                style={{ animationDelay: `${i * 0.4}s`, filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.5))' }}>{e}</span>
            ))}
          </div>

          {/* Story video */}
          {storyVideo && (
            <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: '1px solid rgba(201,168,76,0.25)' }}>
              <video src={storyVideo} controls className="w-full"
                style={{ maxHeight: '420px', background: '#000' }} />
            </div>
          )}
        </div>
      </section>

      {/* ════ FAMILIES ════════════════════════════════════════ */}
      <section className="py-20 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, var(--wine-deep) 0%, var(--wine-dark) 100%)' }}>
        {/* decorative rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(232,201,138,0.08)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(232,201,138,0.13)' }} />
        <div className="max-w-3xl mx-auto text-center relative z-10 animate-fadeInUp">
          <SectionLabel text="Our Families" light />
          <h2 className="font-serif text-5xl font-light mb-2 text-white">United by Love</h2>
          <Divider light />
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div className="p-8 rounded-3xl relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(232,201,138,0.2)' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] rounded-full"
                style={{ background: 'linear-gradient(to right, transparent, var(--gold-soft), transparent)' }} />
              <div className="text-3xl mb-4">🌸</div>
              <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-4" style={{ color: 'var(--gold-soft)' }}>Bride&apos;s Parents</p>
              <p className="font-serif text-lg leading-9 text-white">Late Mr. F. O Fakolujo</p>
              <p className="font-serif text-lg leading-9 text-white">&amp; Mrs A. Fakolujo</p>
            </div>
            <div className="p-8 rounded-3xl relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(232,201,138,0.2)' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] rounded-full"
                style={{ background: 'linear-gradient(to right, transparent, var(--gold-soft), transparent)' }} />
              <div className="text-3xl mb-4">🌿</div>
              <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-4" style={{ color: 'var(--gold-soft)' }}>Groom&apos;s Parents</p>
              <p className="font-serif text-lg leading-9 text-white">Engr. S. A. Bolujoko</p>
              <p className="font-serif text-lg leading-9 text-white">&amp; Rev. V. A. Bolujoko</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════ EVENT DETAILS ═══════════════════════════════════ */}
      <section id="details" className="py-28 px-6 relative overflow-hidden"
        style={{ background: 'var(--cream-mid)' }}>

        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.10), transparent)' }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(139,69,96,0.10), transparent)' }} />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-20 animate-fadeInUp">
            <SectionLabel text="Join Us" />
            <h2 className="font-serif text-6xl font-light" style={{ color: 'var(--text-heading)' }}>Event Details</h2>
            <Divider />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '📅',
                title: 'Date',
                content: dateStr,
                sub: 'Saturday, 12th December 2026',
              },
              {
                icon: '🎥',
                title: 'Live Stream',
                content: wedding?.venue || 'Virtual Ceremony',
                sub: wedding?.venue_address || 'Watch on YouTube · No sign-up needed',
              },
              {
                icon: '👗',
                title: 'Dress Code',
                content: wedding?.dress_code || 'Smart Elegant',
                sub: 'Dress up at home and celebrate with us!',
              },
            ].map(({ icon, title, content, sub }, i) => (
              <div key={title}
                className="relative text-center p-10 rounded-3xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp"
                style={{
                  background: 'var(--cream)',
                  border: '1px solid var(--cream-border)',
                  boxShadow: '0 4px 28px rgba(58,24,40,0.07)',
                  animationDelay: `${i * 0.15}s`,
                }}>
                {/* Gold top bar */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-[3px] rounded-full"
                  style={{ background: 'linear-gradient(to right, var(--gold-soft), var(--gold-deep))' }} />

                <div className="text-4xl mb-5">{icon}</div>
                <h3 className="font-serif text-2xl mb-3" style={{ color: 'var(--wine-deep)' }}>{title}</h3>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-heading)' }}>{content}</p>
                {sub && <p className="text-xs mt-2 leading-5" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ GALLERY ═════════════════════════════════════════ */}
      <section className="py-28 px-6" style={{ background: 'var(--cream)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fadeInUp">
            <SectionLabel text="Memories" />
            <h2 className="font-serif text-6xl font-light" style={{ color: 'var(--text-heading)' }}>Our Gallery</h2>
            <Divider />
            <p className="text-xs uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
              Click any photo to view full size
            </p>
          </div>
          <Gallery images={wedding?.gallery} videos={galleryVideos} />
        </div>
      </section>

      {/* ════ TESTIMONIALS ════════════════════════════════════ */}
      <TestimonialsSection />

      {/* ════ WATCH LIVE SECTION ═══════════════════════════════ */}
      <section className="py-28 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, var(--wine-deep) 0%, var(--wine-dark) 100%)' }}>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(232,201,138,0.08)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(232,201,138,0.12)' }} />

        <div className="max-w-xl mx-auto text-center relative z-10 animate-fadeInUp">
          <div className="text-5xl mb-6 animate-float">🎥</div>
          <SectionLabel text="Virtual Celebration" light />
          <h2 className="font-serif text-5xl font-light text-white mb-3">Join From Anywhere</h2>
          <Divider light />
          <p className="text-base leading-8 mb-8" style={{ color: 'rgba(255,255,255,0.80)' }}>
            Our ceremony will be streamed live so every loved one, near or far, can witness our special day.
            No sign-up needed — just click and celebrate with us.
          </p>
          <a href={streamUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 font-bold uppercase tracking-widest text-xs rounded-full transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))', color: '#1a0810' }}>
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse inline-block" />
            Watch Live
          </a>
        </div>
      </section>

      {/* ════ FOOTER ══════════════════════════════════════════ */}
      <footer className="py-20 text-center relative overflow-hidden" style={{ background: 'var(--wine-dark)' }}>
        {/* subtle top gold line */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(232,201,138,0.3), transparent)' }} />

        <div className="flex justify-center gap-5 mb-6">
          {['💍','🌸','💕','✨','🕊️'].map((e, i) => (
            <span key={i} className="text-xl animate-floatSlow" style={{ animationDelay: `${i * 0.4}s` }}>{e}</span>
          ))}
        </div>

        <div className="w-24 h-px mx-auto mb-6"
          style={{ background: 'linear-gradient(to right, transparent, var(--gold-soft), transparent)' }} />

        <p className="script-bold mb-1" style={{ color: 'var(--gold-soft)', fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          {bride} &amp; {groom}
        </p>
        <p className="text-xs uppercase tracking-[0.4em] mb-8" style={{ color: 'rgba(232,201,138,0.3)' }}>
          12 · 12 · 2026 &nbsp;·&nbsp; Forever &amp; Always ♡
        </p>

        {/* RSVP Contacts */}
        <div className="mb-8 inline-block">
          <p className="text-[10px] uppercase tracking-[0.35em] mb-4" style={{ color: 'rgba(232,201,138,0.45)' }}>📞 &nbsp; RSVP Contacts</p>
          <div className="flex flex-col gap-2 items-center">
            {[
              { name: 'Seyi',  tel: '+2347043664862' },
              { name: 'Segun', tel: '+2347069004673' },
              { name: 'Seun',  tel: '+2348035001801' },
            ].map(({ name, tel }) => (
              <a key={name} href={`tel:${tel}`}
                className="flex items-center gap-3 px-5 py-2 rounded-full transition-all hover:opacity-80"
                style={{ background: 'rgba(232,201,138,0.07)', border: '1px solid rgba(232,201,138,0.15)', color: 'rgba(232,201,138,0.75)' }}>
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--gold-soft)' }}>{name}</span>
                <span className="text-xs" style={{ color: 'rgba(232,201,138,0.5)' }}>·</span>
                <span className="text-xs">{tel}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="w-24 h-px mx-auto mb-8"
          style={{ background: 'linear-gradient(to right, transparent, rgba(232,201,138,0.2), transparent)' }} />

        {/* Donate */}
        <div>
          <a href="https://paystack.shop/pay/fi66wty96d" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))', color: '#1a0810' }}>
            🎁 Gift Us
          </a>
        </div>
      </footer>
    </div>
  )
}
