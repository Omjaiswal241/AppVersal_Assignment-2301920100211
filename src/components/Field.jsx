import { getIn } from '../store'

export const FONTS = ['Inter', 'Poppins', 'Georgia', 'Trebuchet MS', 'Courier New']
const readFile = (file, cb) => { const r = new FileReader(); r.onload = () => cb(r.result); r.readAsDataURL(file) }

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="tog">
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="knob" />
      {label}
    </label>
  )
}

export default function Field({ def, cfg, set }) {
  const [label, path, type, x = {}] = def
  const v = getIn(cfg, path)
  const num = (e) => set(path, e.target.value === '' ? 0 : Number(e.target.value))
  let input
  if (type === 'color') input = <div className="colorbox"><input type="color" value={v} onChange={(e) => set(path, e.target.value)} /><code>{v}</code></div>
  else if (type === 'num') input = <input type="number" value={v} min={x.min} max={x.max} step={x.step || 1} onChange={num} />
  else if (type === 'bool') return <div className="field"><Toggle checked={v} onChange={(c) => set(path, c)} label={label} /></div>
  else if (type === 'font') input = <select value={v} onChange={(e) => set(path, e.target.value)}>{FONTS.map((f) => <option key={f}>{f}</option>)}</select>
  else if (type === 'weight') input = <select value={v} onChange={(e) => set(path, Number(e.target.value))}>{[300, 400, 500, 600, 700, 800].map((w) => <option key={w}>{w}</option>)}</select>
  else if (type === 'select') input = <select value={v} onChange={(e) => set(path, e.target.value)}>{x.opts.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
  else if (type === 'align') input = (
    <div className="seg">{['left', 'center', 'right'].map((a) => <button key={a} className={v === a ? 'on' : ''} onClick={() => set(path, a)}>{a[0].toUpperCase() + a.slice(1)}</button>)}</div>
  )
  else if (type === 'file') input = (
    <div className="filerow">
      <input type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={(e) => e.target.files[0] && readFile(e.target.files[0], (d) => set(path, d))} />
      {v && <button className="link" onClick={() => set(path, null)}>Remove</button>}
    </div>
  )
  return <div className="field"><label>{label}</label>{input}</div>
}
