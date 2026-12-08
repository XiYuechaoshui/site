// 深浅色切换：点了记偏好，没点跟随系统
const root = document.documentElement
const saved = localStorage.getItem('theme')
if (saved === 'light' || saved === 'dark') root.dataset.theme = saved

document.getElementById('theme')?.addEventListener('click', () => {
  const cur = root.dataset.theme
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = cur === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  localStorage.setItem('theme', next)
})

const y = document.getElementById('year')
if (y) y.textContent = String(new Date().getFullYear())
