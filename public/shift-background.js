// "Shift" ambient background for the homepage top section (Dec 2026)
// Based on "Shift" from Ambient Canvas Backgrounds by Sean Free for Codrops
// https://github.com/codrops/AmbientCanvasBackgrounds (free to use in personal projects)
// Needs /simplex-noise.js (Simplex Noise by Jonas Wagner, MIT) loaded first.
// Changes from the original: drawn only inside the top section (not the whole window),
// pauses when scrolled out of view, and stays still for people who turn off motion.
(function () {
  'use strict'

  const hero = document.querySelector('.hero')
  if (!hero || typeof SimplexNoise === 'undefined') return

  const { PI, cos, sin, abs, random } = Math
  const TAU = 2 * PI
  const rand = (n) => n * random()
  const fadeInOut = (t, m) => {
    const hm = 0.5 * m
    return abs(((t + hm) % m) - hm) / hm
  }

  // Settings copied from the original demo
  const circleCount = 150
  const propCount = 8
  const propsLength = circleCount * propCount
  const baseSpeed = 0.1
  const rangeSpeed = 1
  const baseTTL = 150
  const rangeTTL = 200
  const baseRadius = 100
  const rangeRadius = 200
  const rangeHue = 60
  const xOff = 0.0015
  const yOff = 0.0015
  const zOff = 0.0015

  const canvas = document.createElement('canvas')
  canvas.className = 'hero-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  hero.prepend(canvas)
  const ctx = canvas.getContext('2d')

  const simplex = new SimplexNoise()
  const props = new Float32Array(propsLength)
  let baseHue = 220
  let width = 0
  let height = 0
  let running = false
  let inView = true

  function resize() {
    width = canvas.width = canvas.offsetWidth
    height = canvas.height = canvas.offsetHeight
  }

  function initCircle(i) {
    const x = rand(width)
    const y = rand(height)
    const n = simplex.noise3D(x * xOff, y * yOff, baseHue * zOff)
    const t = rand(TAU)
    const speed = baseSpeed + rand(rangeSpeed)
    props.set([x, y, speed * cos(t), speed * sin(t), 0, baseTTL + rand(rangeTTL), baseRadius + rand(rangeRadius), baseHue + n * rangeHue], i)
  }

  function step() {
    ctx.clearRect(0, 0, width, height)
    baseHue++
    for (let i = 0; i < propsLength; i += propCount) {
      const x = props[i], y = props[i + 1], life = props[i + 4], ttl = props[i + 5], radius = props[i + 6], hue = props[i + 7]
      ctx.fillStyle = `hsla(${hue},60%,30%,${fadeInOut(life, ttl)})`
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, TAU)
      ctx.fill()
      props[i] = x + props[i + 2]
      props[i + 1] = y + props[i + 3]
      props[i + 4] = life + 1
      const out = x < -radius || x > width + radius || y < -radius || y > height + radius
      if (out || life + 1 > ttl) initCircle(i)
    }
  }

  function loop() {
    if (!inView) { running = false; return }
    step()
    requestAnimationFrame(loop)
  }

  function start() {
    if (running) return
    running = true
    requestAnimationFrame(loop)
  }

  resize()
  for (let i = 0; i < propsLength; i += propCount) initCircle(i)
  // Start partway through so the first frame already has colour
  for (let f = 0; f < 120; f++) step()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const canAnimate = () => !reduceMotion.matches

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting
      if (inView && canAnimate()) start()
    }).observe(hero)
  } else if (canAnimate()) {
    start()
  }

  let resizeTimer
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      resize()
      if (!running) step()
    }, 150)
  })
})()
