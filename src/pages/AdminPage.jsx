import { useEffect, useRef, useState } from 'react'
import api from '../lib/api'

const TABS = ['Dashboard', 'Access Codes', 'Testimonials', 'Donations', 'Settings']

const inp = {
  width: '100%', padding: '11px 14px', borderRadius: '10px',
  border: '1px solid var(--cream-border)', background: 'var(--cream)',
  color: 'var(--text-heading)', fontFamily: 'inherit', fontSize: '13px', outline: 'none',
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl p-6 flex items-center gap-4"
      style={{ border: '1px solid var(--cream-border)', boxShadow: '0 2px 12px rgba(58,24,40,0.06)' }}>
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</p>
        <p className="font-serif text-4xl leading-none mt-1" style={{ color: 'var(--text-heading)' }}>{value ?? '—'}</p>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest mb-2 font-semibold"
        style={{ color: 'var(--wine)' }}>{label}</label>
      {children}
      
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

function DashboardTab({ stats }) {
  const weddingDate = new Date('2026-12-12T00:00:00')
  const today = new Date()
  const daysLeft = Math.max(0, Math.ceil((weddingDate - today) / 86400000))

  const metrics = [
    { label: 'Total Invites', value: stats?.total_rsvps ?? '—', icon: '💌', accent: 'var(--wine)' },
    { label: 'Testimonials', value: stats?.total_testimonials ?? '—', icon: '🌟', accent: '#b8860b' },
    { label: 'Pending Approval', value: stats?.pending_testimonials ?? '—', icon: '⏳', accent: '#7a6020' },
    { label: 'Virtual Guests', value: stats?.virtual_guests ?? '—', icon: '🎥', accent: '#5a3a6a' },
  ]

  return (
    <div className="space-y-8 max-w-4xl">

      {/* ── Hero banner ── */}
      <div className="relative rounded-3xl overflow-hidden p-8"
        style={{ background: 'linear-gradient(135deg, var(--wine-deep) 0%, var(--wine) 60%, #8b4a5a 100%)' }}>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'rgba(232,201,138,0.06)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full pointer-events-none"
          style={{ background: 'rgba(232,201,138,0.05)', transform: 'translate(-30%, 30%)' }} />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: 'rgba(232,201,138,0.6)' }}>Wedding HQ</p>
          <h1 className="font-light text-white mb-1"
            style={{ fontFamily: "'AdineKirnberg-Script', 'Great Vibes', cursive", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400 }}>Mayowa &amp; Samuel</h1>
          <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>Saturday, 12th December 2026</p>
          <div className="flex items-end gap-3">
            <span className="font-serif text-7xl font-light text-white leading-none">{daysLeft}</span>
            <span className="text-sm pb-2" style={{ color: 'rgba(232,201,138,0.75)' }}>days to go</span>
          </div>
        </div>
      </div>

      {/* ── Metric cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map(({ label, value, icon, accent }) => (
          <div key={label} className="bg-white rounded-2xl p-5"
            style={{ border: '1px solid var(--cream-border)', boxShadow: '0 2px 12px rgba(58,24,40,0.05)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xl">{icon}</span>
              <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
            </div>
            <p className="font-serif text-4xl font-light leading-none mb-1" style={{ color: accent }}>{value}</p>
            <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* ── Stream status ── */}
      <div className="rounded-2xl p-6 flex items-center justify-between"
        style={{
          background: stats?.stream_live ? 'linear-gradient(135deg, #1a4a1a, #2d6b2d)' : 'white',
          border: `1px solid ${stats?.stream_live ? 'rgba(34,139,34,0.3)' : 'var(--cream-border)'}`,
          boxShadow: '0 2px 12px rgba(58,24,40,0.05)',
        }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: stats?.stream_live ? 'rgba(255,255,255,0.15)' : 'var(--cream)' }}>
            <span className="text-xl">{stats?.stream_live ? '🔴' : '📡'}</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest mb-0.5"
              style={{ color: stats?.stream_live ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)' }}>Stream Status</p>
            <p className="font-serif text-2xl font-light"
              style={{ color: stats?.stream_live ? 'white' : 'var(--text-heading)' }}>
              {stats?.stream_live ? 'Live Now' : 'Offline'}
            </p>
          </div>
        </div>
        {stats?.stream_live && (
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" /> Broadcasting
          </span>
        )}
      </div>

    </div>
  )
}

// ── Video Upload ──────────────────────────────────────────────────────────────

function VideoUpload({ label, currentUrl, uploadEndpoint, onUploaded }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError]         = useState('')
  const inputRef                  = useRef(null)

  const upload = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('video', file)
      const res = await api.post(uploadEndpoint, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      onUploaded(res.data.url)
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed')
    }
    setUploading(false)
    e.target.value = ''
  }

  return (
    <Field label={label}>
      <div className="space-y-2">
        {currentUrl && (
          <video src={currentUrl} controls className="w-full rounded-xl max-h-48"
            style={{ border: '1px solid var(--cream-border)' }} />
        )}
        <div className="flex gap-2">
          <button type="button" onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-full transition-all disabled:opacity-50"
            style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)', color: 'var(--wine)' }}>
            {uploading ? 'Uploading…' : currentUrl ? 'Replace Video' : 'Upload Video'}
          </button>
          <input ref={inputRef} type="file" accept="video/mp4,video/webm,video/ogg"
            className="hidden" onChange={upload} />
        </div>
        {error && <p className="text-xs" style={{ color: '#8b3a3a' }}>{error}</p>}
      </div>
    </Field>
  )
}

// ── Gallery Images ───────────────────────────────────────────────────────────

function GalleryImagesManager({ images, onAdd, onDelete }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError]         = useState('')
  const inputRef                  = useRef(null)

  const upload = async e => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploading(true)
    setError('')
    try {
      for (const file of files) {
        const fd = new FormData()
        fd.append('image', file)
        const res = await api.post('/admin/wedding/gallery-image', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        onAdd(res.data.url)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed')
    }
    setUploading(false)
    e.target.value = ''
  }

  const remove = async url => {
    try {
      await api.delete('/admin/wedding/gallery-image', { data: { url } })
      onDelete(url)
    } catch {}
  }

  return (
    <Field label="Gallery Images">
      <div className="space-y-3">
        {images?.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {images.map((url, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden aspect-square"
                style={{ border: '1px solid var(--cream-border)' }}>
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => remove(url)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'rgba(139,58,58,0.85)', color: 'white' }}>✕</button>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <button type="button" onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-full transition-all disabled:opacity-50"
            style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)', color: 'var(--wine)' }}>
            {uploading ? 'Uploading…' : '+ Add Gallery Images'}
          </button>
          <input ref={inputRef} type="file" accept="image/*" multiple
            className="hidden" onChange={upload} />
        </div>
        {error && <p className="text-xs" style={{ color: '#8b3a3a' }}>{error}</p>}
      </div>
    </Field>
  )
}

// ── Gallery Videos ────────────────────────────────────────────────────────────

function GalleryVideosManager({ videos, onAdd, onDelete }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError]         = useState('')
  const inputRef                  = useRef(null)

  const upload = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('video', file)
      const res = await api.post('/admin/wedding/gallery-video', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      onAdd(res.data.url)
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed')
    }
    setUploading(false)
    e.target.value = ''
  }

  const remove = async url => {
    // Extract storage path from URL
    const path = url.split('/storage/')[1]
    try {
      await api.delete('/admin/wedding/gallery-video', { data: { path } })
      onDelete(url)
    } catch {}
  }

  return (
    <Field label="Gallery Videos">
      <div className="space-y-3">
        {videos?.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {videos.map((url, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden"
                style={{ border: '1px solid var(--cream-border)' }}>
                <video src={url} controls className="w-full max-h-36 object-cover" />
                <button type="button" onClick={() => remove(url)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'rgba(139,58,58,0.85)', color: 'white' }}>✕</button>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <button type="button" onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-full transition-all disabled:opacity-50"
            style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)', color: 'var(--wine)' }}>
            {uploading ? 'Uploading…' : '+ Add Gallery Video'}
          </button>
          <input ref={inputRef} type="file" accept="video/mp4,video/webm,video/ogg"
            className="hidden" onChange={upload} />
        </div>
        {error && <p className="text-xs" style={{ color: '#8b3a3a' }}>{error}</p>}
      </div>
    </Field>
  )
}

// ── Settings ──────────────────────────────────────────────────────────────────

function SettingsTab() {
  const [form, setForm] = useState({
    bride_name: '', groom_name: '', wedding_date: '', venue: '',
    venue_address: '', dress_code: '', our_story: '', stream_url: '',
    live: false,
  })
  const [storyVideo,    setStoryVideo]    = useState('')
  const [galleryImages, setGalleryImages] = useState([])
  const [galleryVideos, setGalleryVideos] = useState([])
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)

  useEffect(() => {
    api.get('/wedding').then(r => {
      const d = r.data
      setForm({
        bride_name:    d.bride_name    || '',
        groom_name:    d.groom_name    || '',
        wedding_date:  d.wedding_date  ? d.wedding_date.slice(0, 10) : '',
        venue:         d.venue         || '',
        venue_address: d.venue_address || '',
        dress_code:    d.dress_code    || '',
        our_story:     d.our_story     || '',
        stream_url:    d.stream_url    || 'https://youtube.com/@bsamsworld?si=E6CDjCe4Y4UUWelh',
        live:          d.live          || false,
      })
      setStoryVideo(d.story_video || '')
      setGalleryImages(Array.isArray(d.gallery) ? d.gallery : [])
      setGalleryVideos(d.gallery_videos || [])
    })
  }, [])

  const set  = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const save = async e => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/admin/wedding', {
        ...form,
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {}
    setSaving(false)
  }

  return (
    <form onSubmit={save} className="space-y-6 max-w-2xl">
      <h2 className="font-serif text-3xl" style={{ color: 'var(--text-heading)' }}>Wedding Settings</h2>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Wife's Name">
          <input value={form.bride_name} onChange={e => set('bride_name', e.target.value)} style={inp} placeholder="e.g. Mary" />
        </Field>
        <Field label="Husband's Name">
          <input value={form.groom_name} onChange={e => set('groom_name', e.target.value)} style={inp} placeholder="e.g. Samuel" />
        </Field>
      </div>

      <Field label="Wedding Date">
        <input type="date" value={form.wedding_date} onChange={e => set('wedding_date', e.target.value)} style={inp} />
      </Field>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Venue / Platform">
          <input value={form.venue} onChange={e => set('venue', e.target.value)} style={inp} placeholder="e.g. YouTube Live" />
        </Field>
        <Field label="Dress Code">
          <input value={form.dress_code} onChange={e => set('dress_code', e.target.value)} style={inp} placeholder="Smart Elegant" />
        </Field>
      </div>

      <Field label="Venue Address">
        <textarea value={form.venue_address} onChange={e => set('venue_address', e.target.value)}
          rows={2} style={{ ...inp, resize: 'vertical' }} placeholder="Full address or online link" />
      </Field>

      <Field label="Our Story">
        <textarea value={form.our_story} onChange={e => set('our_story', e.target.value)}
          rows={4} style={{ ...inp, resize: 'vertical' }} placeholder="How did you meet..." />
      </Field>

      <VideoUpload
        label="Our Story Video"
        currentUrl={storyVideo}
        uploadEndpoint="/admin/wedding/story-video"
        onUploaded={url => setStoryVideo(url)}
      />

      <Field label="Stream URL (YouTube Live / embed)">
        <input value={form.stream_url} onChange={e => set('stream_url', e.target.value)}
          style={inp} placeholder="https://youtube.com/@bsamsworld?si=E6CDjCe4Y4UUWelh" />
      </Field>

      <GalleryImagesManager
        images={galleryImages}
        onAdd={url => setGalleryImages(v => [...v, url])}
        onDelete={url => setGalleryImages(v => v.filter(u => u !== url))}
      />

      <GalleryVideosManager
        videos={galleryVideos}
        onAdd={url => setGalleryVideos(v => [...v, url])}
        onDelete={url => setGalleryVideos(v => v.filter(u => u !== url))}
      />

      {/* Live toggle */}
      <div className="flex items-center gap-4 p-5 rounded-2xl"
        style={{ background: 'var(--cream)', border: '1px solid var(--cream-border)' }}>
        <button type="button" onClick={() => set('live', !form.live)}
          className="relative w-14 h-7 rounded-full transition-all duration-300 flex-shrink-0"
          style={{ background: form.live ? 'var(--wine)' : 'var(--cream-border)' }}>
          <span className="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
            style={{ left: form.live ? '32px' : '4px' }} />
        </button>
        <div>
          <p className="font-semibold text-sm" style={{ color: 'var(--text-heading)' }}>
            {form.live ? '🔴 Stream is LIVE' : '⚫ Stream is Offline'}
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Toggle to go live or take offline</p>
        </div>
      </div>

      <button type="submit" disabled={saving}
        className="px-10 py-3 text-white font-semibold uppercase tracking-widest text-sm rounded-full transition-all shadow-md disabled:opacity-60"
        style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
        {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Settings'}
      </button>
    </form>
  )
}

// ── QR Camera Scanner ──────────────────────────────────────────────────────────────

function QrScannerModal({ onScanned, onClose }) {
  const [error, setError]     = useState('')
  const [result, setResult]   = useState(null)
  const [manual, setManual]   = useState('')
  const videoRef              = useRef(null)
  const canvasRef             = useRef(null)
  const streamRef             = useRef(null)
  const rafRef                = useRef(null)

  useEffect(() => {
    let active = true

    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
        })
        if (!active) { stream.getTracks().forEach(t => t.stop()); return }
        streamRef.current = stream
        const video = videoRef.current
        video.srcObject = stream
        await video.play()

        // Use BarcodeDetector if available, otherwise fall back to html5-qrcode scan loop
        if ('BarcodeDetector' in window) {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
          const scan = async () => {
            if (!active) return
            try {
              const codes = await detector.detect(video)
              if (codes.length > 0) {
                const code = codes[0].rawValue
                setResult(code)
                onScanned(code)
                return
              }
            } catch {}
            rafRef.current = requestAnimationFrame(scan)
          }
          rafRef.current = requestAnimationFrame(scan)
        } else {
          // Canvas-based fallback using html5-qrcode
          const { Html5Qrcode } = await import('html5-qrcode')
          const canvas = canvasRef.current
          const ctx = canvas.getContext('2d')
          const scan = async () => {
            if (!active || video.readyState < 2) { rafRef.current = requestAnimationFrame(scan); return }
            canvas.width  = video.videoWidth
            canvas.height = video.videoHeight
            ctx.drawImage(video, 0, 0)
            try {
              const imageData = canvas.toDataURL('image/png')
              const code = await Html5Qrcode.scanFile(new File([await (await fetch(imageData)).blob()], 'frame.png'), false)
              if (code) { setResult(code); onScanned(code); return }
            } catch {}
            rafRef.current = requestAnimationFrame(scan)
          }
          rafRef.current = requestAnimationFrame(scan)
        }
      } catch (err) {
        if (active) setError('Camera access denied. Please allow camera access and try again.')
      }
    }

    start()
    return () => {
      active = false
      cancelAnimationFrame(rafRef.current)
      streamRef.current?.getTracks().forEach(t => t.stop())
    }
  }, [])

  const submitManual = e => {
    e.preventDefault()
    if (manual.trim()) { setResult(manual.trim()); onScanned(manual.trim()) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(20,8,16,0.92)' }}
      onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}>

        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-xl" style={{ color: 'var(--wine-deep)' }}>Verify Guest</h3>
          <button onClick={onClose} className="text-2xl leading-none" style={{ color: 'var(--text-muted)' }}>×</button>
        </div>

        {error ? (
          <div className="text-center py-4">
            <p className="text-3xl mb-3">📵</p>
            <p className="text-sm mb-4" style={{ color: '#8b3a3a' }}>{error}</p>
          </div>
        ) : result ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">✅</div>
            <p className="font-mono font-bold text-lg" style={{ color: 'var(--wine)' }}>{result}</p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>Validating…</p>
          </div>
        ) : (
          <>
            {/* Live camera feed */}
            <div className="relative rounded-2xl overflow-hidden mb-3" style={{ background: '#000' }}>
              <video ref={videoRef} muted playsInline
                style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }} />
              {/* Targeting overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div style={{
                  width: 180, height: 180, border: '2px solid rgba(232,201,138,0.9)',
                  borderRadius: 12, boxShadow: '0 0 0 9999px rgba(0,0,0,0.45)'
                }} />
              </div>
            </div>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <p className="text-xs text-center mb-4" style={{ color: 'var(--text-muted)' }}>
              Hold the QR code steady inside the box
            </p>
          </>
        )}

        {/* Manual entry fallback — always visible */}
        {!result && (
          <form onSubmit={submitManual} className="flex gap-2 mt-1">
            <input
              value={manual}
              onChange={e => setManual(e.target.value.toUpperCase())}
              placeholder="Or type access code"
              style={{ ...inp, flex: 1, fontSize: '12px', padding: '9px 12px', letterSpacing: '0.1em' }}
            />
            <button type="submit"
              className="px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full text-white"
              style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', whiteSpace: 'nowrap' }}>
              Check
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Generate QR SVG client-side ──────────────────────────────────────────────
// Simple QR placeholder using a public API so we don't need a JS QR lib
function qrUrl(code) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(code)}&bgcolor=ffffff&color=3a1828&margin=6`
}

// ── Create Invite Modal ───────────────────────────────────────────────────────

function CreateInviteModal({ onCreated, onClose }) {
  const [form, setForm]     = useState({ name: '', email: '', guests: 1 })
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/admin/access-codes/create', form)
      onCreated(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create invite.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(20,8,16,0.88)' }}
      onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <h3 className="font-serif text-2xl mb-1" style={{ color: 'var(--wine-deep)' }}>Create Invite</h3>
        <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>A unique access code &amp; QR will be generated</p>
        <form onSubmit={submit} className="space-y-4">
          <Field label="Guest Name">
            <input required value={form.name} onChange={e => set('name', e.target.value)}
              placeholder="Full name" style={inp} />
          </Field>
          <Field label="Email">
            <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
              placeholder="guest@email.com" style={inp} />
          </Field>
          <Field label="Number of Guests">
            <input type="number" min={1} max={10} value={form.guests}
              onChange={e => set('guests', Number(e.target.value))} style={inp} />
          </Field>
          {error && <p className="text-xs" style={{ color: '#8b3a3a' }}>{error}</p>}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading}
              className="flex-1 py-3 text-white font-bold uppercase tracking-widest text-xs rounded-full disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
              {loading ? 'Generating…' : 'Generate Invite'}
            </button>
            <button type="button" onClick={onClose}
              className="px-5 py-3 text-xs uppercase tracking-widest rounded-full"
              style={{ border: '1px solid var(--cream-border)', color: 'var(--text-muted)' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Invite Card ───────────────────────────────────────────────────────────────

const COUPLE    = 'Mayowa & Samuel'
const DATE_LONG = 'Saturday, 12th December 2026'
const WINE_HEX  = '#640a0a'
const CARD_W    = 540
const ART_H     = 700
const FOOTER_H  = 150

function InviteCard({ guest, onClose }) {
  const cardRef = useRef(null)
  const [busy, setBusy] = useState(false)

  const artUrl = `${window.location.origin}/invite-card.png`
  const qrSrc = guest.qr_code
    ? `data:image/svg+xml;base64,${guest.qr_code}`
    : qrUrl(guest.access_code)

  const message =
    `You're invited to the wedding of ${COUPLE} 💍\n` +
    `📅 ${DATE_LONG}\n` +
    `🎫 Your Access Code: ${guest.access_code}\n` +
    `Present this code (or the QR on your invite) at the entrance.`

  const makePng = async () => {
    const { default: html2canvas } = await import('html2canvas')
    const canvas = await html2canvas(cardRef.current, { scale: 3, useCORS: true, backgroundColor: null })
    const blob = await new Promise(r => canvas.toBlob(r, 'image/png'))
    return new File([blob], `invite-${guest.name.replace(/\s+/g, '-')}.png`, { type: 'image/png' })
  }

  const download = async () => {
    setBusy(true)
    try {
      const file = await makePng()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file)
      a.download = file.name
      a.click()
      URL.revokeObjectURL(a.href)
    } catch {}
    setBusy(false)
  }

  const print = () => {
    const card = cardRef.current
    if (!card) return
    const win = window.open('', '_blank', 'width=700,height=950')
    win.document.write(`<!DOCTYPE html><html><head>
      <meta charset="utf-8"><title>Invite — ${guest.name}</title>
      <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
      <style>
        *{margin:0;padding:0;box-sizing:border-box}
        body{background:#eee;display:flex;justify-content:center;padding:20px}
        @media print{
          body{background:white;padding:0}
          @page{size:${CARD_W}px ${ART_H + FOOTER_H}px;margin:0}
          *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
        }
      </style></head><body>${card.outerHTML}
      <script>window.onload=function(){setTimeout(function(){window.print()},600)}<\/script>
      </body></html>`)
    win.document.close()
  }

  const whatsapp = async () => {
    setBusy(true)
    try {
      const file = await makePng()
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: message })
      } else {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(file)
        a.download = file.name
        a.click()
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
      }
    } catch {}
    setBusy(false)
  }

  const email = async () => {
    await download()
    const subject = encodeURIComponent(`You're Invited — ${COUPLE}'s Wedding`)
    const body = encodeURIComponent(
      `Dear ${guest.name},\n\nWe joyfully invite you to our wedding.\n\n` +
      `📅 ${DATE_LONG}\n🎫 Your Access Code: ${guest.access_code}\n\n` +
      `Your invitation card is attached. Please present the QR code or access code at the entrance.\n\n` +
      `With love,\n${COUPLE}`
    )
    window.open(`mailto:${guest.email || ''}?subject=${subject}&body=${body}`, '_blank')
  }

  const btn = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 22px',
    borderRadius: '999px', fontSize: '12px', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', border: 'none',
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" style={{ background: 'rgba(20,8,16,0.94)' }} onClick={onClose}>
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-5" onClick={e => e.stopPropagation()}>

          {/* ── THE CARD ── */}
          <div ref={cardRef} style={{
            width: CARD_W, height: ART_H + FOOTER_H, flexShrink: 0, overflow: 'hidden',
            background: '#faf8f5', boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
            fontFamily: "'Cormorant Garamond', Georgia, serif",
          }}>
            {/* Artwork */}
            <img src={artUrl} alt="Invitation" crossOrigin="anonymous"
              style={{ width: CARD_W, height: ART_H, display: 'block', objectFit: 'cover' }} />

            {/* Guest footer */}
            <div style={{
              height: FOOTER_H, display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', padding: '0 34px',
              background: '#faf8f5', borderTop: `1px solid ${WINE_HEX}33`,
            }}>
              <div style={{ flex: 1, paddingRight: 16, minWidth: 0 }}>
                <p style={{ fontSize: 9, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#9a7a5a', marginBottom: 6, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>
                  This invitation is presented to
                </p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 600,
                  fontSize: guest.name.length > 20 ? 22 : 28,
                  color: WINE_HEX, lineHeight: 1.2, wordBreak: 'break-word', letterSpacing: '0.02em',
                }}>{guest.name}</p>
                {guest.guests > 1 && (
                  <p style={{ fontSize: 12, fontStyle: 'italic', color: '#9a7a5a' }}>
                    &amp; {guest.guests - 1} guest{guest.guests - 1 > 1 ? 's' : ''}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 8, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#9a7a5a', marginBottom: 4 }}>Access Code</p>
                  <div style={{ background: WINE_HEX, borderRadius: 6, padding: '5px 10px', display: 'inline-block' }}>
                    <p style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 'bold', letterSpacing: '0.15em', color: '#e8c98a' }}>
                      {guest.access_code}
                    </p>
                  </div>
                  <p style={{ fontSize: 8, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#9a7a5a', marginTop: 6 }}>Scan at entrance</p>
                </div>
                <div style={{ background: 'white', padding: 5, border: '1px solid #d4b896', borderRadius: 6 }}>
                  <img src={qrSrc} alt="QR" crossOrigin="anonymous"
                    style={{ width: 82, height: 82, display: 'block' }} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Buttons ── */}
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={print} disabled={busy} style={{ ...btn, background: 'linear-gradient(135deg,#c9a84c,#e8c98a)', color: '#1a0810' }}>🖨️ Print</button>
            <button onClick={whatsapp} disabled={busy} style={{ ...btn, background: '#25D366', color: 'white' }}>💬 {busy ? 'Preparing…' : 'WhatsApp'}</button>
            <button onClick={email} disabled={busy} style={{ ...btn, background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>✉️ Email</button>
            <button onClick={download} disabled={busy} style={{ ...btn, background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>⬇️ Download</button>
            <button onClick={onClose} style={{ ...btn, background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Access Codes ──────────────────────────────────────────────────────────────

function AccessCodesTab() {
  const [codes, setCodes]           = useState([])
  const [scanResult, setScanResult] = useState(null)
  const [scanning, setScanning]     = useState(false)
  const [showScanner, setShowScanner] = useState(false)
  const [selected, setSelected]     = useState(null)
  const [creating, setCreating]     = useState(false)

  useEffect(() => { api.get('/admin/access-codes').then(r => setCodes(r.data)) }, [])

  const reset = async (id) => {
    await api.post(`/admin/access-codes/${id}/reset`)
    setCodes(prev => prev.map(c => c.id === id ? { ...c, scanned: false, scanned_at: null } : c))
  }

  const validateCode = async (code) => {
    setShowScanner(false)
    setScanning(true)
    setScanResult(null)
    try {
      const res = await api.post('/access-code/scan', { code })
      setScanResult({ ok: true, ...res.data })
      setCodes(prev => prev.map(c => c.access_code === code.toUpperCase()
        ? { ...c, scanned: true, scanned_at: new Date().toISOString() } : c))
    } catch (err) {
      setScanResult({ ok: false, message: err.response?.data?.message || 'Invalid code.' })
    }
    setScanning(false)
  }

  const handleCreated = (guest) => {
    setCodes(prev => [guest, ...prev])
    setCreating(false)
    setSelected(guest)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="font-serif text-3xl" style={{ color: 'var(--text-heading)' }}>Access Codes</h2>
        <button onClick={() => setCreating(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-md"
          style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', color: 'white' }}>
          + Create Invite Card
        </button>
      </div>

      {/* Validate via camera */}
      <div className="bg-white rounded-2xl p-6 max-w-md" style={{ border: '1px solid var(--cream-border)' }}>
        <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--wine)' }}>Verify Guest Entry</p>
        <button onClick={() => { setScanResult(null); setShowScanner(true) }}
          disabled={scanning}
          className="flex items-center gap-3 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', color: 'white' }}>
          <span style={{ fontSize: '18px' }}>📷</span>
          {scanning ? 'Validating…' : 'Scan QR Code'}
        </button>
        {scanResult && (
          <div className="mt-4 px-4 py-3 rounded-xl text-sm font-semibold"
            style={{ background: scanResult.ok ? 'rgba(34,139,34,0.1)' : 'rgba(139,58,58,0.1)',
              color: scanResult.ok ? '#1a6b1a' : '#8b3a3a' }}>
            {scanResult.ok
              ? `✅ ${scanResult.message} — ${scanResult.name} (${scanResult.guests} guest${scanResult.guests > 1 ? 's' : ''})`
              : `❌ ${scanResult.message}`}
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid var(--cream-border)' }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="uppercase text-xs tracking-wider" style={{ background: 'var(--cream-mid)', color: 'var(--wine)' }}>
              {['Name','Email','Guests','Access Code','Status','Invite'].map(h => (
                <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {codes.map((r, i) => (
              <tr key={r.id} style={{ background: i % 2 === 0 ? 'white' : 'var(--cream)', borderTop: '1px solid var(--cream-border)' }}>
                <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-heading)' }}>{r.name}</td>
                <td className="px-4 py-3" style={{ color: 'var(--text-muted)' }}>{r.email}</td>
                <td className="px-4 py-3 text-center">{r.guests}</td>
                <td className="px-4 py-3">
                  <span className="font-mono text-xs font-bold tracking-widest px-2 py-1 rounded"
                    style={{ background: 'var(--cream-mid)', color: 'var(--wine-deep)' }}>{r.access_code}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                    style={r.scanned
                      ? { background: 'rgba(34,139,34,0.12)', color: '#1a6b1a' }
                      : { background: 'rgba(201,168,76,0.15)', color: '#7a6020' }}>
                    {r.scanned ? '✅ Scanned' : '⏳ Pending'}
                  </span>
                  {r.scanned_at && <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{new Date(r.scanned_at).toLocaleString()}</p>}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => setSelected(r)}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-sm"
                    style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))', color: 'white' }}>
                    🎫 View Invite
                  </button>
                </td>
              </tr>
            ))}
            {codes.length === 0 && (
              <tr><td colSpan={6} className="text-center py-10 font-serif italic" style={{ color: 'var(--text-muted)' }}>No invites yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showScanner && <QrScannerModal onScanned={validateCode} onClose={() => setShowScanner(false)} />}
      {creating && <CreateInviteModal onCreated={handleCreated} onClose={() => setCreating(false)} />}
      {selected && <InviteCard guest={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

// ── Donations ─────────────────────────────────────────────────────────────────

function DonationsTab() {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    api.get('/admin/donations')
      .then(r => setData(r.data))
      .catch(e => setError(e.response?.data?.error || 'Failed to load donations.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="font-serif italic py-12 text-center" style={{ color: 'var(--text-muted)' }}>Loading donations…</p>
  if (error)   return (
    <div className="py-12 text-center">
      <p className="text-sm mb-2" style={{ color: '#8b3a3a' }}>{error}</p>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Make sure PAYSTACK_SECRET_KEY is set in your .env file.</p>
    </div>
  )

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl" style={{ color: 'var(--text-heading)' }}>Donations</h2>
      <div className="grid grid-cols-2 gap-4 max-w-sm">
        <StatCard icon="🎁" label="Total Donations" value={data?.count} />
        <StatCard icon="💰" label="Total Amount" value={`₦${Number(data?.total || 0).toLocaleString()}`} />
      </div>
      <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid var(--cream-border)' }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="uppercase text-xs tracking-wider" style={{ background: 'var(--cream-mid)', color: 'var(--wine)' }}>
              {['Name','Email','Amount','Date','Reference'].map(h => (
                <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.transactions?.map((t, i) => (
              <tr key={t.id} style={{ background: i % 2 === 0 ? 'white' : 'var(--cream)', borderTop: '1px solid var(--cream-border)' }}>
                <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-heading)' }}>{t.name?.trim() || '—'}</td>
                <td className="px-4 py-3" style={{ color: 'var(--text-muted)' }}>{t.email}</td>
                <td className="px-4 py-3 font-semibold" style={{ color: 'var(--wine)' }}>₦{Number(t.amount).toLocaleString()}</td>
                <td className="px-4 py-3" style={{ color: 'var(--text-muted)' }}>{t.paid_at ? new Date(t.paid_at).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-3 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{t.reference}</td>
              </tr>
            ))}
            {!data?.transactions?.length && (
              <tr><td colSpan={5} className="text-center py-10 font-serif italic" style={{ color: 'var(--text-muted)' }}>No donations yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Chat ──────────────────────────────────────────────────────────────────────

function ChatTab() {
  const [chats, setChats] = useState([])
  useEffect(() => { api.get('/chat').then(r => setChats(r.data)) }, [])

  const remove = async id => {
    try {
      await api.delete(`/admin/chat/${id}`)
      setChats(prev => prev.filter(c => c.id !== id))
    } catch {}
  }

  return (
    <div>
      <h2 className="font-serif text-3xl mb-6" style={{ color: 'var(--text-heading)' }}>Chat Moderation</h2>
      <div className="space-y-3">
        {chats.map(msg => (
          <div key={msg.id} className="flex items-start justify-between gap-4 bg-white rounded-2xl px-5 py-4"
            style={{ border: '1px solid var(--cream-border)' }}>
            <div className="flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--wine)' }}>
                {msg.rsvp?.name || 'Guest'}
              </span>
              <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-body)' }}>{msg.message}</p>
            </div>
            <button onClick={() => remove(msg.id)}
              className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-all"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fdf0f0'; e.currentTarget.style.color = '#8b3a3a' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' }}>
              ✕
            </button>
          </div>
        ))}
        {chats.length === 0 && (
          <p className="text-center py-12 font-serif italic" style={{ color: 'var(--text-muted)' }}>No messages yet</p>
        )}
      </div>
    </div>
  )
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function TestimonialsTab() {
  const [items, setItems] = useState([])

  useEffect(() => { api.get('/admin/testimonials').then(r => setItems(r.data)) }, [])

  const toggle = async item => {
    try {
      const res = await api.patch(`/admin/testimonials/${item.id}/approve`)
      setItems(prev => prev.map(t => t.id === item.id ? res.data : t))
    } catch {}
  }

  const remove = async id => {
    try {
      await api.delete(`/admin/testimonials/${id}`)
      setItems(prev => prev.filter(t => t.id !== id))
    } catch {}
  }

  return (
    <div>
      <h2 className="font-serif text-3xl mb-6" style={{ color: 'var(--text-heading)' }}>
        Testimonials <span className="text-2xl" style={{ color: 'var(--gold)' }}>({items.length})</span>
      </h2>
      <div className="space-y-4">
        {items.map(t => (
          <div key={t.id} className="bg-white rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${t.approved ? 'var(--cream-border)' : 'rgba(201,168,76,0.3)'}` }}>

            {/* Video preview */}
            {t.type === 'video' && t.video_url && (
              <video
                src={t.video_url.startsWith('http') ? t.video_url : `http://localhost:8000${t.video_url}`}
                controls className="w-full"
                style={{ maxHeight: '240px', display: 'block', background: '#000' }} />
            )}

            <div className="flex items-start justify-between gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--wine)' }}>
                    {t.name}
                  </span>
                  {t.relation && (
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>· {t.relation}</span>
                  )}
                  {/* Type badge */}
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={t.type === 'video'
                      ? { background: 'rgba(201,168,76,0.15)', color: '#7a6020' }
                      : { background: 'rgba(58,24,40,0.07)', color: 'var(--wine)' }}>
                    {t.type === 'video' ? '🎥 Video' : '✍️ Text'}
                  </span>
                  {/* Approval badge */}
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={t.approved
                      ? { background: 'rgba(58,24,40,0.08)', color: 'var(--wine)' }
                      : { background: 'rgba(201,168,76,0.15)', color: '#7a6020' }}>
                    {t.approved ? 'Approved' : 'Pending'}
                  </span>
                </div>
                {t.type === 'text' && t.message && (
                  <p className="text-sm leading-6 mt-1" style={{ color: 'var(--text-body)' }}>{t.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => toggle(t)}
                  className="w-8 h-8 flex items-center justify-center rounded-full transition-all text-sm"
                  style={{ background: t.approved ? 'rgba(201,168,76,0.15)' : 'rgba(58,24,40,0.08)', color: 'var(--wine)' }}
                  title={t.approved ? 'Unapprove' : 'Approve'}>
                  {t.approved ? '✓' : '○'}
                </button>
                <button onClick={() => remove(t.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-full transition-all"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fdf0f0'; e.currentTarget.style.color = '#8b3a3a' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' }}>
                  ✕
                </button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-center py-12 font-serif italic" style={{ color: 'var(--text-muted)' }}>No testimonials yet</p>
        )}
      </div>
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [tab,   setTab]   = useState('Dashboard')
  const [stats, setStats] = useState(null)
  const [auth,  setAuth]  = useState(() => ({
    pin: '',
    authed: sessionStorage.getItem('admin_authed') === '1',
  }))

  useEffect(() => {
    if (auth.authed) api.get('/admin/dashboard').then(r => setStats(r.data))
  }, [auth.authed])

  if (!auth.authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6"
        style={{ background: 'linear-gradient(160deg, var(--wine-dark), var(--wine-deep))' }}>
        <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-sm animate-scaleIn text-center">
          <div className="text-5xl mb-6 animate-float">👑</div>
          <h1 className="font-serif text-3xl mb-2" style={{ color: 'var(--text-heading)' }}>Admin Access</h1>
          <div className="w-16 h-px mx-auto mb-6"
            style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
          <input type="password" placeholder="Enter admin PIN"
            value={auth.pin}
            onChange={e => setAuth(a => ({ ...a, pin: e.target.value }))}
            onKeyDown={e => { if (e.key === 'Enter' && auth.pin === '1234') { sessionStorage.setItem('admin_authed', '1'); setAuth(a => ({ ...a, authed: true })) } }}
            className="w-full text-center tracking-widest text-xl rounded-xl outline-none"
            style={{ ...inp, padding: '13px 16px' }} />
          <button
            onClick={() => { if (auth.pin === '1234') { sessionStorage.setItem('admin_authed', '1'); setAuth(a => ({ ...a, authed: true })) } }}
            className="mt-4 w-full py-3 text-white font-semibold uppercase tracking-widest text-sm rounded-full shadow-md transition-all"
            style={{ background: 'linear-gradient(135deg, var(--wine-deep), var(--wine))' }}>
            Enter
          </button>
          <p className="text-xs mt-4" style={{ color: 'var(--text-muted)' }}>Default PIN: 1234</p>
        </div>
      </div>
    )
  }

  const content = {
    Dashboard:      <DashboardTab stats={stats} />,
    'Access Codes': <AccessCodesTab />,
    Testimonials:   <TestimonialsTab />,
    Donations:      <DonationsTab />,
    Settings:       <SettingsTab />,
  }

  const TAB_ICONS = { Dashboard:'📊', 'Access Codes':'🎫', Testimonials:'🌟', Donations:'💰', Settings:'⚙️' }

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: 'var(--cream)' }}>
      <aside className="w-full md:w-56 md:min-h-screen flex flex-row md:flex-col"
        style={{ background: 'linear-gradient(180deg, var(--wine-dark) 0%, var(--wine-deep) 100%)' }}>
        <div className="p-6 hidden md:block">
          <p className="text-xs uppercase tracking-[0.3em] mb-1" style={{ color: 'rgba(232,201,138,0.55)' }}>Admin Panel</p>
          <h2 className="font-serif text-xl text-white">Wedding HQ</h2>
        </div>
        <nav className="flex flex-row md:flex-col gap-1 px-3 py-2 md:py-3 flex-1">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all w-full text-left cursor-pointer"
              style={tab === t
                ? { background: 'rgba(232,201,138,0.15)', color: 'var(--gold-soft)' }
                : { color: 'rgba(232,201,138,0.45)' }
              }>
              <span>{TAB_ICONS[t]}</span>
              <span className="hidden md:inline">{t}</span>
            </button>
          ))}
        </nav>
        <div className="hidden md:block p-6 mt-auto">
          <button onClick={() => { sessionStorage.removeItem('admin_authed'); setAuth({ pin:'', authed:false }) }}
            className="text-xs uppercase tracking-widest transition-opacity hover:opacity-70"
            style={{ color: 'rgba(232,201,138,0.4)' }}>Sign Out</button>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">{content[tab]}</main>
    </div>
  )
}
