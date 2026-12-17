const mar = (p) => [['Margin top', p + '.mt', 'num'], ['Margin bottom', p + '.mb', 'num'], ['Margin left', p + '.ml', 'num'], ['Margin right', p + '.mr', 'num']]
const font = (p) => [['Font', p + '.family', 'font'], ['Size', p + '.size', 'num', { min: 8, max: 60 }], ['Weight', p + '.weight', 'weight']]
const text = (p) => [['Color', p + '.color', 'color'], ...font(p), ['Bold', p + '.bold', 'bool'], ['Italic', p + '.italic', 'bool'], ['Underline', p + '.underline', 'bool'], ['Alignment', p + '.align', 'align'], ...mar(p)]
const box = (p) => [['Border color', p + '.borderColor', 'color'], ['Text color', p + '.color', 'color'], ['Background', p + '.bg', 'color'], ['Border width', p + '.borderWidth', 'num', { min: 0, max: 10 }], ...font(p), ['Italic', p + '.italic', 'bool'], ['Alignment', p + '.align', 'align']]
const btn = (p) => [
  ['Full width', p + '.full', 'bool'], ['Border color', p + '.borderColor', 'color'], ['Text color', p + '.color', 'color'], ['Background', p + '.bg', 'color'],
  ...font(p), ['Italic', p + '.italic', 'bool'], ['Height', p + '.height', 'num', { min: 20, max: 100 }], ['Width', p + '.width', 'num', { min: 40, max: 400 }],
  ['Border width', p + '.borderWidth', 'num', { min: 0, max: 10 }], ['Radius TL', p + '.tl', 'num'], ['Radius TR', p + '.tr', 'num'], ['Radius BL', p + '.bl', 'num'], ['Radius BR', p + '.br', 'num'],
  ['Alignment', p + '.align', 'align'], ...mar(p),
]

export const sections = [
  ['Appearance', [
    ['Background color', 'style.app.bg', 'color'], ['Radius TL', 'style.app.tl', 'num'], ['Radius TR', 'style.app.tr', 'num'], ['Radius BL', 'style.app.bl', 'num'], ['Radius BR', 'style.app.br', 'num'],
    ['Delay (seconds)', 'style.app.delay', 'num', { min: 0, max: 10, step: 0.5 }], ['Backdrop color', 'style.app.backdropColor', 'color'], ['Backdrop opacity', 'style.app.backdropOpacity', 'num', { min: 0, max: 1, step: 0.05 }],
  ]],
  ['Question title', text('style.title')],
  ['Question subtitle', text('style.subtitle')],
  ['Option list', [
    ['Layout', 'style.list.layout', 'select', { opts: [['radio', 'Radio'], ['checkbox', 'Checkbox'], ['filled', 'Filled option'], ['alt', 'Alternative (2 columns)']] }],
    ['Option height', 'style.list.height', 'num', { min: 24, max: 120 }], ['Bullet spacing', 'style.list.bulletSpacing', 'num'], ['Option spacing', 'style.list.optionSpacing', 'num'], ['Corner radius', 'style.list.radius', 'num'],
  ]],
  ['Selected option', box('style.sel')],
  ['Unselected option', box('style.unsel')],
  ['Additional comment', box('style.comment')],
  ['CTA button', btn('style.cta')],
  ['Cross button', [
    ['Show cross', 'style.cross.enabled', 'bool'], ['Style', 'style.cross.style', 'select', { opts: [['plain', 'Plain'], ['circle', 'Filled circle'], ['outline', 'Outline circle'], ['square', 'Rounded square']] }],
    ['Custom icon', 'style.cross.custom', 'file'], ['Cross color', 'style.cross.color', 'color'], ['Fill color', 'style.cross.fill', 'color'], ['Stroke color', 'style.cross.stroke', 'color'],
    ['Size', 'style.cross.size', 'num', { min: 12, max: 64 }], ...mar('style.cross'),
  ]],
  ['Thank you title', text('style.ty.title')],
  ['Thank you subtitle', text('style.ty.subtitle')],
  ['Thank you image', [['Width', 'style.ty.img.width', 'num'], ['Height', 'style.ty.img.height', 'num'], ...mar('style.ty.img')]],
  ['Thank you button', btn('style.ty.btn')],
]
