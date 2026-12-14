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
