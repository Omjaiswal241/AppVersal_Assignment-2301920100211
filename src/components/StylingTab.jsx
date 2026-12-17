import { sections } from '../schema'
import Field from './Field'

export default function StylingTab({ cfg, set }) {
  return (
    <div>
      {sections.map(([name, fields], i) => (
        <details className="card" key={name} open={i === 0}>
          <summary>{name}</summary>
          <div className="grid">{fields.map((f) => <Field key={f[1]} def={f} cfg={cfg} set={set} />)}</div>
        </details>
      ))}
    </div>
  )
}
