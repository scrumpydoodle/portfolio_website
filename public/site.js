const toggle = document.querySelector('.menu-toggle')
const menu = document.querySelector('.menu')

toggle.addEventListener('click', () => {
  const isOpen = menu.toggleAttribute('data-open')
  toggle.setAttribute('aria-expanded', String(isOpen))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.hasAttribute('data-open')) {
    menu.removeAttribute('data-open')
    toggle.setAttribute('aria-expanded', 'false')
    toggle.focus()
  }
})

// Section bar on case studies (Dec 2026)
// - highlights the section being read
// - once the section bar reaches the top, the main header slides away; it comes back when scrolling up
// - on phones the section links open from the arrow button
const chapters = document.querySelector('.chapters')
if (chapters) {
  const header = document.querySelector('.site-header')
  const links = [...chapters.querySelectorAll('.chapters-links a')]
  const targets = links.map(link => document.getElementById(link.hash.slice(1)))
  const list = chapters.querySelector('.chapters-links')
  const toggle = chapters.querySelector('.chapters-toggle')
  const marker = document.createElement('div')
  chapters.before(marker)
  let lastY = scrollY, current, holdUntil = 0

  const setHeader = hidden => {
    header.classList.toggle('is-hidden', hidden)
    chapters.classList.toggle('is-top', hidden)
  }
  const closeList = () => {
    list.removeAttribute('data-open')
    toggle.setAttribute('aria-expanded', 'false')
  }
  const update = () => {
    const y = scrollY
    const stuck = marker.getBoundingClientRect().top <= header.offsetHeight
    if (!stuck) setHeader(false)
    else if (Date.now() > holdUntil) {
      if (y > lastY + 2) setHeader(true)
      else if (y < lastY - 2) setHeader(false)
    }
    lastY = y
    const line = chapters.getBoundingClientRect().bottom + 40
    let index = -1
    targets.forEach((target, i) => { if (target && target.getBoundingClientRect().top <= line) index = i })
    if (index !== current) {
      current = index
      links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'))
    }
  }
  links.forEach(link => link.addEventListener('click', () => {
    holdUntil = Date.now() + 1200
    setHeader(true)
    closeList()
  }))
  chapters.querySelector('.chapters-title').addEventListener('click', event => {
    event.preventDefault()
    closeList()
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  })
  toggle.addEventListener('click', () => {
    const open = list.toggleAttribute('data-open')
    toggle.setAttribute('aria-expanded', String(open))
  })
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && list.hasAttribute('data-open')) { closeList(); toggle.focus() } })
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
  update()
}
