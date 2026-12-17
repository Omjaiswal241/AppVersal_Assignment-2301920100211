import { useState } from 'react'
import { mkQ, uid } from '../store'
import { Toggle } from './Field'

const ACCEPT = ['png', 'jpg', 'jpeg', 'gif', 'json']

export default function ContentTab({ cfg, set, setCfg, setPage }) {
  const [err, setErr] = useState('')
  const resize = (n) => {
    n = Math.min(20, Math.max(1, Math.round(n) || 1))
    setCfg((c) => {
      const qs = c.questions.slice(0, n)
      while (qs.length < n) qs.push(mkQ(qs.length))
      return { ...c, count: n, questions: qs }
    })
  }
  const upd = (i, fn) => setCfg((c) => ({ ...c, questions: c.questions.map((q, k) => (k === i ? fn(q) : q)) }))
  const patch = (i, p) => upd(i, (q) => ({ ...q, ...p }))
  const th = cfg.thanks

  const upload = (file) => {
    if (!file) return
    const ext = file.name.split('.').pop().toLowerCase()
    if (!ACCEPT.includes(ext)) return setErr('Use a PNG, JPG, JPEG, GIF or Lottie (.json) file.')
    setErr('')
    const r = new FileReader()
    if (ext === 'json') {
      r.onload = () => { try { set('thanks.media', { type: 'lottie', name: file.name, src: JSON.parse(r.result) }) } catch { setErr('That file is not valid Lottie JSON.') } }
      r.readAsText(file)
    } else {
      r.onload = () => set('thanks.media', { type: 'image', name: file.name, src: r.result })
      r.readAsDataURL(file)
    }
  }

  return (
    <div>
      <details className="card" open>
        <summary>Introduction</summary>
        <div className="field"><label>Number of survey pages</label>
          <div className="stepper">
            <button onClick={() => resize(cfg.count - 1)} disabled={cfg.count <= 1}>−</button>
            <input type="number" min="1" max="20" value={cfg.count} onChange={(e) => resize(Number(e.target.value))} />
            <button onClick={() => resize(cfg.count + 1)} disabled={cfg.count >= 20}>+</button>
          </div>
          <small>Each page is one question (1–20).</small>
        </div>
      </details>

      {cfg.questions.map((q, i) => (
        <details className="card" key={q.id} open={i === 0} onFocusCapture={() => setPage(i)}>
          <summary>Question {i + 1}</summary>
          <div className="field"><label>Title</label><input value={q.title} onChange={(e) => patch(i, { title: e.target.value })} /></div>
          <div className="field"><label>Subtitle</label><input value={q.subtitle} onChange={(e) => patch(i, { subtitle: e.target.value })} /></div>
          <div className="field"><label>Options (minimum 2)</label>
            {q.options.map((o, j) => (
              <div className="optrow" key={o.id}>
                <input value={o.text} onChange={(e) => upd(i, (qq) => ({ ...qq, options: qq.options.map((x) => (x.id === o.id ? { ...x, text: e.target.value } : x)) }))} />
                <button className="icon" title="Delete option" disabled={q.options.length <= 2}
                  onClick={() => upd(i, (qq) => ({ ...qq, options: qq.options.filter((x) => x.id !== o.id), logic: qq.logic.filter((l) => l.optionId !== o.id) }))}>✕</button>
              </div>
            ))}
            <button className="ghost" onClick={() => upd(i, (qq) => ({ ...qq, options: [...qq.options, { id: uid(), text: `Option ${qq.options.length + 1}` }] }))}>+ Add option</button>
          </div>
          <div className="field"><Toggle checked={q.comments} onChange={(c) => patch(i, { comments: c })} label="Additional comments field" /></div>
          <div className="field"><label>Logic (mock)</label>
            {q.logic.map((l) => (
              <div className="logic" key={l.id}>
                <span>If</span>
                <select value={l.optionId} onChange={(e) => upd(i, (qq) => ({ ...qq, logic: qq.logic.map((x) => (x.id === l.id ? { ...x, optionId: e.target.value } : x)) }))}>
                  {q.options.map((o) => <option key={o.id} value={o.id}>{o.text || '(empty)'}</option>)}
                </select>
                <span>go to</span>
                <select value={l.goTo} onChange={(e) => upd(i, (qq) => ({ ...qq, logic: qq.logic.map((x) => (x.id === l.id ? { ...x, goTo: e.target.value } : x)) }))}>
                  <option value="next">Next question</option>
                  {cfg.questions.map((_, k) => k !== i && <option key={k} value={`q${k}`}>Question {k + 1}</option>)}
                  <option value="thanks">Thank you page</option>
                </select>
                <button className="icon" onClick={() => upd(i, (qq) => ({ ...qq, logic: qq.logic.filter((x) => x.id !== l.id) }))}>✕</button>
              </div>
            ))}
            <button className="ghost" onClick={() => upd(i, (qq) => ({ ...qq, logic: [...qq.logic, { id: uid(), optionId: qq.options[0].id, goTo: 'next' }] }))}>+ Add condition</button>
          </div>
          <div className="field"><label>Submit button text</label><input value={q.submitText} onChange={(e) => patch(i, { submitText: e.target.value })} /></div>
        </details>
      ))}

      <details className="card" open onFocusCapture={() => th.enabled && setPage('thanks')}>
        <summary>Thank you page</summary>
        <div className="field"><Toggle checked={th.enabled} onChange={(c) => { set('thanks.enabled', c); c && setPage('thanks') }} label="Show a thank you page" /></div>
        {th.enabled && (<>
          <div className="field"><label>Media (PNG, JPG, JPEG, GIF, Lottie)</label>
            <div className="filerow">
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={(e) => upload(e.target.files[0])} />
              {th.media && <button className="link" onClick={() => set('thanks.media', null)}>Remove {th.media.name}</button>}
            </div>
            {err && <small className="err">{err}</small>}
          </div>
          <div className="field"><label>Title</label><input value={th.title} onChange={(e) => set('thanks.title', e.target.value)} /></div>
          <div className="field"><label>Subtitle</label><input value={th.subtitle} onChange={(e) => set('thanks.subtitle', e.target.value)} /></div>
          <div className="field"><label>CTA button text</label><input value={th.ctaText} onChange={(e) => set('thanks.ctaText', e.target.value)} /></div>
          <div className="field"><label>Redirect</label>
            <select value={th.redirect} onChange={(e) => set('thanks.redirect', e.target.value)}>
              <option value="close">Close survey</option><option value="url">Open URL</option><option value="restart">Restart survey</option>
            </select>
            {th.redirect === 'url' && <input style={{ marginTop: 8 }} value={th.url} placeholder="https://" onChange={(e) => set('thanks.url', e.target.value)} />}
          </div>
        </>)}
      </details>
    </div>
  )
}
