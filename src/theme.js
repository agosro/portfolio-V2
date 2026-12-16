const THEMES = ['light', 'dark']

const normalizeTheme = (value) => {
  if (!value) return null
  const theme = String(value).toLowerCase()
  return THEMES.includes(theme) ? theme : null
}

export const getTheme = () => {
  const attr = normalizeTheme(document.documentElement.dataset.theme)
  return attr || 'dark'
}

export const setTheme = (theme) => {
  const normalized = normalizeTheme(theme) || 'dark'
  document.documentElement.dataset.theme = normalized
  document.documentElement.style.colorScheme = normalized
  localStorage.setItem('theme', normalized)
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: normalized } }))
}

export const toggleTheme = () => {
  const next = getTheme() === 'dark' ? 'light' : 'dark'
  setTheme(next)
  return next
}

// Init on import (runs before React renders)
const storedTheme = normalizeTheme(localStorage.getItem('theme'))
setTheme(storedTheme || 'dark')
