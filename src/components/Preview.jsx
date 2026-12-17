import { useEffect, useRef, useState } from 'react'
import lottie from 'lottie-web'

const ts = (s) => ({
  color: s.color, fontFamily: `'${s.family}', sans-serif`, fontSize: s.size, fontWeight: s.bold ? 700 : s.weight,
  fontStyle: s.italic ? 'italic' : 'normal', textDecoration: s.underline ? 'underline' : 'none', textAlign: s.align,
  margin: `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`, wordBreak: 'break-word',
})
const bs = (s) => ({
  border: `${s.borderWidth}px solid ${s.borderColor}`, color: s.color, background: s.bg, fontFamily: `'${s.family}', sans-serif`,
  fontSize: s.size, fontWeight: s.weight, fontStyle: s.italic ? 'italic' : 'normal', textAlign: s.align,
})
const JUSTIFY = { left: 'flex-start', center: 'center', right: 'flex-end' }

function Lottie({ data, style }) {
  const ref = useRef()
  useEffect(() => {
    const a = lottie.loadAnimation({ container: ref.current, renderer: 'svg', loop: true, autoplay: true, animationData: JSON.parse(JSON.stringify(data)) })
    return () => a.destroy()
  }, [data])
  return <div ref={ref} style={style} />
}

function Cross({ c }) {
  if (c.custom) return <img src={c.custom} alt="" width={c.size} height={c.size} style={{ objectFit: 'contain' }} />
  const x = <path d="M8 8l8 8M16 8l-8 8" stroke={c.color} strokeWidth="2" strokeLinecap="round" />
  return (
    <svg width={c.size} height={c.size} viewBox="0 0 24 24">
      {c.style === 'circle' && <circle cx="12" cy="12" r="11" fill={c.fill} stroke={c.stroke} />}
      {c.style === 'outline' && <circle cx="12" cy="12" r="11" fill="none" stroke={c.stroke} strokeWidth="1.5" />}
      {c.style === 'square' && <rect x="1" y="1" width="22" height="22" rx="6" fill={c.fill} stroke={c.stroke} />}
      {x}
    </svg>
  )
}

function Button({ st, onClick, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: JUSTIFY[st.align], margin: `${st.mt}px ${st.mr}px ${st.mb}px ${st.ml}px` }}>
      <button onClick={onClick} style={{
        width: st.full ? '100%' : st.width, height: st.height, cursor: 'pointer', color: st.color, background: st.bg,
        border: `${st.borderWidth}px solid ${st.borderColor}`, fontFamily: `'${st.family}', sans-serif`, fontSize: st.size,
        fontWeight: st.weight, fontStyle: st.italic ? 'italic' : 'normal', borderRadius: `${st.tl}px ${st.tr}px ${st.br}px ${st.bl}px`,
      }}>{children}</button>
    </div>
  )
}

function Option({ o, sel, st, onClick }) {
  const { layout, height, bulletSpacing, radius } = st.list
  const s = sel ? st.sel : st.unsel
  const bullet = layout === 'radio' || layout === 'checkbox'
  return (
    <div onClick={onClick} style={{
      ...bs(layout === 'filled' && !sel ? { ...s, borderColor: 'transparent', bg: '#eef1fb' } : s), minHeight: height, borderRadius: radius, padding: '0 14px', cursor: 'pointer',
      display: 'flex', alignItems: 'center', gap: bulletSpacing, justifyContent: layout === 'alt' ? 'center' : JUSTIFY[s.align],
    }}>
      {bullet && (
        <span style={{ width: 18, height: 18, flex: 'none', border: `2px solid ${s.borderColor}`, borderRadius: layout === 'radio' ? '50%' : 4, display: 'grid', placeItems: 'center' }}>
          {sel && (layout === 'radio'
            ? <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.borderColor }} />
            : <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-6" fill="none" stroke={s.borderColor} strokeWidth="2" /></svg>)}
        </span>
      )}
      <span style={{ flex: layout === 'alt' ? 'none' : 1, textAlign: s.align }}>{o.text}</span>
    </div>
  )
}

export default function Preview({ cfg, page, setPage }) {
  const { questions: qs, thanks: th, style: st } = cfg
  const [answers, setAnswers] = useState({})
  const [comments, setComments] = useState({})
  const [closed, setClosed] = useState(false)
  const cur = page === 'thanks' ? (th.enabled ? 'thanks' : 0) : page === 'done' ? 'done' : Math.min(page, qs.length - 1)
  const q = typeof cur === 'number' ? qs[cur] : null
  const picked = (q && answers[q.id]) || []

  const choose = (o) => setAnswers((a) => {
    const had = (a[q.id] || []).includes(o.id)
    const next = st.list.layout === 'checkbox' ? (had ? a[q.id].filter((x) => x !== o.id) : [...(a[q.id] || []), o.id]) : [o.id]
    return { ...a, [q.id]: next }
  })
  const finish = () => setPage(th.enabled ? 'thanks' : 'done')
  const submit = () => {
    const rule = q.logic.find((l) => picked.includes(l.optionId))
    const go = rule?.goTo || 'next'
    if (go === 'thanks') return finish()
    if (go.startsWith('q')) return setPage(Number(go.slice(1)))
    cur + 1 < qs.length ? setPage(cur + 1) : finish()
  }
  const redirect = () => {
    if (th.redirect === 'url') window.open(th.url, '_blank', 'noopener')
    else if (th.redirect === 'restart') { setAnswers({}); setComments({}); setPage(0) }
    else setClosed(true)
  }
  const c = st.cross, m = th.media

  return (
    <div className="previewwrap">
      <div className="phone"><div className="screen">
        <div className="fakeapp"><i /><i /><i /><i /><i /></div>
        {closed ? <button className="reopen" onClick={() => setClosed(false)}>Show survey again</button> : (<>
          <div className="backdrop" style={{ background: st.app.backdropColor, opacity: st.app.backdropOpacity }} />
          <div className="sheet">
            <div className="sheetcard" key={st.app.delay} style={{
              background: st.app.bg, borderRadius: `${st.app.tl}px ${st.app.tr}px ${st.app.br}px ${st.app.bl}px`,
              paddingTop: c.enabled ? 44 : 20, animation: `pop .35s ease ${st.app.delay}s both`,
            }}>
              {c.enabled && <button className="cross" onClick={() => setClosed(true)} aria-label="Close survey" style={{ margin: `${c.mt}px ${c.mr}px ${c.mb}px ${c.ml}px` }}><Cross c={c} /></button>}

              {q && (<>
                <div style={ts(st.title)}>{q.title}</div>
                <div style={ts(st.subtitle)}>{q.subtitle}</div>
                <div style={st.list.layout === 'alt' ? { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: st.list.optionSpacing } : { display: 'grid', gap: st.list.optionSpacing }}>
                  {q.options.map((o) => <Option key={o.id} o={o} sel={picked.includes(o.id)} st={st} onClick={() => choose(o)} />)}
                </div>
                {q.comments && <textarea rows="3" placeholder="Add a comment…" value={comments[q.id] || ''} onChange={(e) => setComments({ ...comments, [q.id]: e.target.value })}
                  style={{ ...bs(st.comment), width: '100%', marginTop: st.list.optionSpacing + 4, padding: 10, borderRadius: st.list.radius, resize: 'none', boxSizing: 'border-box' }} />}
                <Button st={st.cta} onClick={submit}>{q.submitText}</Button>
              </>)}

              {cur === 'thanks' && (<>
                {m && <div style={{ display: 'flex', justifyContent: 'center', margin: `${st.ty.img.mt}px ${st.ty.img.mr}px ${st.ty.img.mb}px ${st.ty.img.ml}px` }}>
                  {m.type === 'lottie' ? <Lottie data={m.src} style={{ width: st.ty.img.width, height: st.ty.img.height }} />
                    : <img src={m.src} alt="" style={{ width: st.ty.img.width, height: st.ty.img.height, objectFit: 'contain' }} />}
                </div>}
                <div style={ts(st.ty.title)}>{th.title}</div>
                <div style={ts(st.ty.subtitle)}>{th.subtitle}</div>
                <Button st={st.ty.btn} onClick={redirect}>{th.ctaText}</Button>
              </>)}

              {cur === 'done' && <div style={{ ...ts(st.ty.title), padding: '12px 0' }}>Response recorded</div>}
            </div>
          </div>
        </>)}
      </div></div>
      <div className="chips">
        {qs.map((x, i) => <button key={x.id} className={cur === i ? 'on' : ''} onClick={() => { setClosed(false); setPage(i) }}>Q{i + 1}</button>)}
        {th.enabled && <button className={cur === 'thanks' ? 'on' : ''} onClick={() => { setClosed(false); setPage('thanks') }}>Thank you</button>}
      </div>
    </div>
  )
}
