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

// Section bar on case studies: highlight the section being read
const chapters = document.querySelector('.chapters')
if (chapters) {
  const links = [...chapters.querySelectorAll('a')]
  const targets = links.map(link => document.getElementById(link.hash.slice(1)))
  let current
  const update = () => {
    const line = chapters.getBoundingClientRect().bottom + 40
    let index = -1
    targets.forEach((target, i) => { if (target && target.getBoundingClientRect().top <= line) index = i })
    if (index === current) return
    current = index
    links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'))
    if (index >= 0 && chapters.scrollWidth > chapters.clientWidth) {
      const link = links[index]
      chapters.scrollTo({ left: link.offsetLeft - (chapters.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' })
    }
  }
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
  update()
}
