export const DEFAULT_UI_THEME = {
  primaryColor: '#4f46e5',
  borderRadius: 12,
  fontSize: 14,
  componentSize: 'default'
}

export const THEME_PRESETS = [
  { name: '靛蓝', value: '#4f46e5' },
  { name: '天青', value: '#0891b2' },
  { name: '翠绿', value: '#16a34a' },
  { name: '暖橙', value: '#ea580c' },
  { name: '玫红', value: '#e11d48' },
  { name: '紫罗兰', value: '#7c3aed' }
]

export function normalizeHexColor(color, fallback = DEFAULT_UI_THEME.primaryColor) {
  if (typeof color !== 'string') return fallback

  const value = color.trim()
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : fallback
}

function expandHex(hex) {
  const value = normalizeHexColor(hex)

  return value.length === 4
    ? `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`
    : value
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function mix(color, target, weight) {
  const base = expandHex(color)
  const to = expandHex(target)
  const ratio = clamp(weight, 0, 1)

  const channels = [1, 3, 5].map((index) => {
    const fromValue = parseInt(base.slice(index, index + 2), 16)
    const targetValue = parseInt(to.slice(index, index + 2), 16)
    const mixed = Math.round(fromValue * (1 - ratio) + targetValue * ratio)

    return mixed.toString(16).padStart(2, '0')
  })

  return `#${channels.join('')}`
}

export function applyUiTheme(config) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const primaryColor = normalizeHexColor(config.primaryColor)
  const borderRadius = clamp(Number(config.borderRadius) || 0, 0, 32)
  const fontSize = clamp(Number(config.fontSize) || DEFAULT_UI_THEME.fontSize, 12, 20)

  root.style.setProperty('--app-primary', primaryColor)
  root.style.setProperty('--app-primary-strong', mix(primaryColor, '#000000', 0.18))
  root.style.setProperty('--app-radius', `${borderRadius}px`)

  root.style.setProperty('--el-color-primary', primaryColor)
  root.style.setProperty('--el-font-size-base', `${fontSize}px`)
  root.style.removeProperty('--el-border-radius-base')

  for (let step = 1; step <= 9; step += 1) {
    root.style.setProperty(`--el-color-primary-light-${step}`, mix(primaryColor, '#ffffff', step / 10))
    root.style.setProperty(`--el-color-primary-dark-${step}`, mix(primaryColor, '#000000', step / 10))
  }
}
