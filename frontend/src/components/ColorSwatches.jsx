import { COLORS } from '../templates'

export default function ColorSwatches({ value, onChange }) {
  return (
    <div className="swatches">
      {COLORS.map((c) => (
        <button type="button" key={c.name} title={c.name}
          className={`swatch ${(value || null) === c.hex ? 'on' : ''} ${c.hex ? '' : 'default'}`}
          style={c.hex ? { background: c.hex } : undefined}
          onClick={() => onChange(c.hex)}>
          {(value || null) === c.hex ? '✓' : ''}
        </button>
      ))}
    </div>
  )
}
