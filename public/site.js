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
  // Once the "Recent Work" heading reaches the middle of the screen, the case study is over:
  // the section bar hides and the main header comes back.
  const ending = [...document.querySelectorAll('main h2')].find(h => h.textContent.trim().toUpperCase() === 'RECENT WORK')
  const update = () => {
    const y = scrollY
    const stuck = marker.getBoundingClientRect().top <= header.offsetHeight
    const past = ending && ending.getBoundingClientRect().top <= innerHeight / 2
    chapters.classList.toggle('is-gone', !!past)
    if (past) { setHeader(false); closeList() }
    else if (Date.now() < holdUntil) setHeader(true)
    else if (!stuck) setHeader(false)
    else {
      if (y > lastY + 2) setHeader(true)
      else if (y < lastY - 2) setHeader(false)
    }
    lastY = y
    const line = chapters.getBoundingClientRect().bottom + 40
    let index = -1
    targets.forEach((target, i) => { if (target && target.getBoundingClientRect().top <= line) index = i })
    if (past) index = -1
    if (index !== current) {
      current = index
      links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'))
    }
  }
  const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  let release
  links.forEach((link, i) => link.addEventListener('click', event => {
    const target = targets[i]
    if (!target) return
    event.preventDefault()
    closeList()
    setHeader(true)
    holdUntil = Infinity
    const stuckHeight = chapters.offsetHeight
    const top = target.getBoundingClientRect().top + scrollY - stuckHeight - 20
    history.replaceState(null, '', link.hash)
    scrollTo({ top, behavior: smooth() })
    clearTimeout(release)
    const done = () => { clearTimeout(release); release = setTimeout(() => { holdUntil = 0; lastY = scrollY }, 150) }
    if ('onscrollend' in window) addEventListener('scrollend', done, { once: true })
    release = setTimeout(done, 1500)
  }))
  chapters.querySelector('.chapters-title').addEventListener('click', event => {
    event.preventDefault()
    closeList()
    scrollTo({ top: 0, behavior: smooth() })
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

// Slingshot: scorecard button opens the full scorecard in a scrollable modal
const scorecard = document.getElementById('scorecard')
if (scorecard) {
  const opener = document.querySelector('.scorecard-open')
  opener.addEventListener('click', () => {
    if (typeof scorecard.showModal === 'function') scorecard.showModal()
    else scorecard.setAttribute('open', '')
    scorecard.querySelector('.scorecard-body').scrollTop = 0
  })
  const close = () => { if (scorecard.close) scorecard.close(); else scorecard.removeAttribute('open'); opener.focus() }
  scorecard.querySelector('.scorecard-close').addEventListener('click', close)
  scorecard.addEventListener('click', event => { if (event.target === scorecard) close() })
}

// Contact: "Back to top" goes to the very top of the page
document.querySelectorAll('.site-contact-top').forEach(link => link.addEventListener('click', event => {
  event.preventDefault()
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  const skip = document.querySelector('.skip')
  if (skip) skip.focus({ preventScroll: true })
}))

// "Recent Work" button: scroll so the first project sits in the middle of the screen (Dec 2026)
document.querySelectorAll('.recent-work-jump').forEach((button) => button.addEventListener('click', (event) => {
  const target = document.getElementById('recent-work-first')
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}))


// Homepage intro: white spotlight + 70% fill on the outlined words (Dec 2026)
// Mouse: follows the cursor while over the heading. Touch/pen: shows where the finger is, stays briefly after lifting.
const introTitle = document.querySelector('.intro-title')
if (introTitle) {
  let hideTimer
  const place = (event) => {
    const box = introTitle.getBoundingClientRect()
    introTitle.style.setProperty('--spot-x', (event.clientX - box.left) + 'px')
    introTitle.style.setProperty('--spot-y', (event.clientY - box.top) + 'px')
  }
  const show = (event) => {
    clearTimeout(hideTimer)
    place(event)
    introTitle.classList.add('is-lit')
  }
  const hide = () => {
    introTitle.classList.remove('is-lit')
    introTitle.style.removeProperty('--spot-x')
    introTitle.style.removeProperty('--spot-y')
  }
  introTitle.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') show(event) })
  introTitle.addEventListener('pointerdown', (event) => { if (event.pointerType !== 'mouse') show(event) })
  introTitle.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' || introTitle.classList.contains('is-lit')) show(event)
  })
  introTitle.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') hide() })
  const touchEnd = (event) => {
    if (event.pointerType === 'mouse') return
    clearTimeout(hideTimer)
    hideTimer = setTimeout(hide, 800)
  }
  introTitle.addEventListener('pointerup', touchEnd)
  introTitle.addEventListener('pointercancel', touchEnd)
}

// Page transition: on a link to another page, the loading screen plays its exit in reverse
// ("page exit animation": black slides up from the bottom, 0.4s), then the next page loads at 0.41s, counts 0-99 and plays the exit.
(() => {
  const root = document.documentElement
  const loader = document.querySelector('.loader')
  if (!loader || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('a[href]')
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return
    const url = new URL(link.href, location.href)
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return
    event.preventDefault()
    const count = loader.querySelector('.loader-count')
    const line = loader.querySelector('.loader-line span')
    if (count) count.textContent = '0'
    if (line) line.style.transform = 'scaleX(0)'
    root.classList.remove('is-loading', 'loader-done')
    root.classList.add('is-leaving')
    try { sessionStorage.setItem('ow-transition', '1'); sessionStorage.setItem('ow-loader-seen', '1') } catch (e) {}
    setTimeout(() => { location.href = url.href }, 410)
  })
  // Coming back with the browser's Back button can restore the covered page: uncover it.
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    root.classList.remove('is-leaving')
    try { sessionStorage.removeItem('ow-transition') } catch (e) {}
  })
})()
// Recent Work focus on tablets and phones (Dec 2026): no mouse hover there, so when one project
// fills more than half the screen, the other projects' backgrounds turn solid black (CSS: .study.is-focus).
const recentWork = document.querySelector('.recent-work')
if (recentWork) {
  const studies = [...recentWork.querySelectorAll('.study')]
  const touchSizes = window.matchMedia('(max-width: 1024px), (hover: none)')
  let queued = false
  const update = () => {
    queued = false
    let focus = null
    if (touchSizes.matches) {
      const screen = window.innerHeight
      for (const study of studies) {
        const box = study.getBoundingClientRect()
        const shown = Math.min(box.bottom, screen) - Math.max(box.top, 0)
        if (shown > screen / 2) { focus = study; break }
      }
    }
    studies.forEach((study) => study.classList.toggle('is-focus', study === focus))
    recentWork.classList.toggle('has-focus', !!focus)
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('resize', queue)
  touchSizes.addEventListener('change', queue)
  update()
}
