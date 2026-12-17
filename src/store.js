export const uid = () => Math.random().toString(36).slice(2, 9)
export const getIn = (o, p) => p.split('.').reduce((a, k) => a?.[k], o)
export const setIn = (o, k, v) => {
  if (!k.length) return v
  const [h, ...r] = k
  const c = Array.isArray(o) ? [...o] : { ...o }
  c[h] = setIn(o?.[h], r, v)
  return c
}

export const mkQ = (i) => ({
  id: uid(), title: `Question ${i + 1}`, subtitle: 'Choose the option that fits best',
  options: [{ id: uid(), text: 'Option 1' }, { id: uid(), text: 'Option 2' }],
  comments: false, logic: [], submitText: 'Submit',
})

const mar = (mt = 0, mb = 0, ml = 0, mr = 0) => ({ mt, mb, ml, mr })
const tx = (color, size, weight, extra = {}) => ({
  color, family: 'Inter', size, weight, bold: false, italic: false, underline: false, align: 'left', ...mar(0, 8), ...extra,
})
const bx = (borderColor, color, bg, borderWidth) => ({
  borderColor, color, bg, borderWidth, family: 'Inter', size: 14, weight: 500, italic: false, align: 'left',
})
const btn = (extra = {}) => ({
  full: true, borderColor: '#ff6100', color: '#ffffff', bg: '#ff6100', family: 'Inter', size: 15, weight: 600,
  italic: false, height: 46, width: 160, borderWidth: 0, tl: 10, tr: 10, bl: 10, br: 10, align: 'center', ...mar(12, 0, 0, 0), ...extra,
})

export const defaults = {
  count: 2,
  questions: [mkQ(0), mkQ(1)],
  thanks: {
    enabled: true, media: null, title: 'Thank you!', subtitle: 'Your response has been recorded.',
    ctaText: 'Done', redirect: 'close', url: 'https://example.com',
  },
  style: {
    app: { bg: '#ffffff', tl: 22, tr: 22, bl: 22, br: 22, delay: 0, backdropColor: '#0a1551', backdropOpacity: 0.55 },
    title: tx('#0a1551', 20, 700),
    subtitle: tx('#5c6784', 14, 400, { mb: 16 }),
    list: { layout: 'radio', height: 46, bulletSpacing: 10, optionSpacing: 8, radius: 10 },
    sel: bx('#0075e3', '#0a1551', '#e8f1ff', 2),
    unsel: bx('#d6dcec', '#33405f', '#ffffff', 1),
    comment: bx('#d6dcec', '#33405f', '#ffffff', 1),
    cta: btn(),
    cross: { enabled: true, style: 'circle', custom: null, color: '#0a1551', fill: '#eef1fb', stroke: '#d6dcec', size: 28, ...mar(12, 0, 0, 12) },
    ty: {
      title: tx('#0a1551', 24, 700, { align: 'center' }),
      subtitle: tx('#5c6784', 14, 400, { align: 'center', mb: 16 }),
      img: { width: 140, height: 140, ...mar(0, 16, 0, 0) },
      btn: btn({ bg: '#0075e3', borderColor: '#0075e3' }),
    },
  },
}
