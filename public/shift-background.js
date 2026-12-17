// "Shift" ambient backgrounds (Dec 2026)
// Based on "Shift" from Ambient Canvas Backgrounds by Sean Free for Codrops
// https://github.com/codrops/AmbientCanvasBackgrounds (free to use in personal projects)
// Needs /simplex-noise.js (Simplex Noise by Jonas Wagner, MIT) loaded first.
//
// Where it is used:
// - Homepage top section (.hero): the original effect (colours slowly cycle; shown greyscale by site.css).
//   The canvas sits inside the section and scrolls with it.
// - Each Recent Work project (.study): a canvas fixed to the window, shown only through its project's
//   area (see recent-work.css), so the background stays still while the page scrolls.
//   Colours come from PALETTES below, keyed by the project's class.
//
// Each background pauses when scrolled out of view, and stays still for people who turn off motion.
(function () {
  'use strict'

  if (typeof SimplexNoise === 'undefined') return

  // Colours for each Recent Work project: h = hue (0-360), s = saturation %, l = lightness %
  const PALETTES = {
    slingshot: [ // slate blues, navy and orange from the Slingshot project picture (home-02)
      { h: 217, s: 22, l: 40 }, { h: 215, s: 20, l: 28 }, { h: 221, s: 18, l: 34 }, { h: 18, s: 89, l: 42 }
    ],
    'nfl-rivals': [ // the Mythical Games green #d4f800, deep olive to bright lime, listed dark to light so patches blend;
      // w = share of circles. Bright greens show through more when blobs overlap, so 14 dark : 4 light gives about
      // half as much light area as dark on screen (measured Dec 2026)
      { h: 80, s: 70, l: 13, w: 7 }, { h: 74, s: 85, l: 24, w: 7 }, { h: 66, s: 100, l: 36, w: 2 }, { h: 70, s: 100, l: 48, w: 2 }
    ],
    kingfisher: [ // orange and blues from the B&Q/Castorama checkout image (kingfisher-11)
      { h: 24, s: 100, l: 34 }, { h: 189, s: 100, l: 32 }, { h: 206, s: 100, l: 32 }
    ]
  }

  const { PI, cos, sin, abs, random, floor, min, max } = Math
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

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const simplex = new SimplexNoise()

  function createShift(host, canvasClass, palette, rate = 1) {
    // rate: animation speed (1 = the original demo; Recent Work projects use 0.5 = half speed)
    const canvas = document.createElement('canvas')
    canvas.className = canvasClass
    canvas.setAttribute('aria-hidden', 'true')
    host.prepend(canvas)
    const ctx = canvas.getContext('2d')
    const props = new Float32Array(propsLength)
    // Palette circles keep a fixed colour (index stored in the hue slot); the hero cycles hues
    const colours = palette ? new Array(circleCount) : null
    // For palettes with weights (w), work out noise cut-offs from a sample so the colour shares match the weights
    let cutoffs = null
    if (palette && palette[0].w) {
      const sample = []
      for (let k = 0; k < 4000; k++) sample.push(simplex.noise3D(rand(3000) * xOff, rand(3000) * yOff, rand(3000) * zOff))
      sample.sort((p, q) => p - q)
      const total = palette.reduce((sum, p) => sum + p.w, 0)
      let acc = 0
      cutoffs = palette.slice(0, -1).map((p) => { acc += p.w; return sample[floor((acc / total) * (sample.length - 1))] })
    }
    let baseHue = 220
    let width = 0
    let height = 0
    let running = false
    let inView = false
    let warmed = false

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
      let hue = baseHue + n * rangeHue
      if (palette) {
        // pick a palette colour from the noise so neighbouring circles share colours, plus a small hue wobble
        let c = palette[min(palette.length - 1, max(0, floor(((n + 1) / 2) * palette.length)))]
        if (cutoffs) {
          // weighted palette: noise cut-offs chosen so each colour covers its w share, still in neighbouring patches
          let k = 0
          while (k < cutoffs.length && n > cutoffs[k]) k++
          c = palette[k]
        }
        colours[i / propCount] = `${c.h + (random() * 10 - 5)},${c.s}%,${c.l}%`
        hue = 0
      }
      props.set([x, y, speed * cos(t), speed * sin(t), 0, baseTTL + rand(rangeTTL), baseRadius + rand(rangeRadius), hue], i)
    }

    function step() {
      ctx.clearRect(0, 0, width, height)
      baseHue += rate
      for (let i = 0; i < propsLength; i += propCount) {
        const x = props[i], y = props[i + 1], life = props[i + 4], ttl = props[i + 5], radius = props[i + 6]
        const alpha = fadeInOut(life, ttl)
        ctx.fillStyle = palette
          ? `hsla(${colours[i / propCount]},${alpha})`
          : `hsla(${props[i + 7]},60%,30%,${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, TAU)
        ctx.fill()
        props[i] = x + props[i + 2] * rate
        props[i + 1] = y + props[i + 3] * rate
        props[i + 4] = life + rate
        const out = x < -radius || x > width + radius || y < -radius || y > height + radius
        if (out || life + rate > ttl) initCircle(i)
      }
    }

    function warmUp() {
      if (warmed) return
      warmed = true
      resize()
      for (let i = 0; i < propsLength; i += propCount) initCircle(i)
      // Start partway through so the first frame already has colour
      for (let f = 0; f < 120; f++) step()
    }

    function loop() {
      if (!inView) { running = false; return }
      step()
      requestAnimationFrame(loop)
    }

    function show() {
      warmUp()
      if (reduceMotion.matches || running) return
      running = true
      requestAnimationFrame(loop)
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting
        if (inView) show()
      }, { rootMargin: '200px 0px' }).observe(host)
    } else {
      inView = true
      show()
    }

    let resizeTimer
    window.addEventListener('resize', () => {
      if (!warmed) return
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        if (!running) step()
      }, 150)
    })
  }

  const hero = document.querySelector('.hero')
  if (hero) createShift(hero, 'hero-canvas', null)

  // .study = Recent Work project; [data-shift] = a case-study hero with that project's background (Dec 2026)
  document.querySelectorAll('.study, [data-shift]').forEach((study) => {
    const key = study.dataset.shift || Object.keys(PALETTES).find((name) => study.classList.contains(name))
    if (!key) return
    const bg = document.createElement('div')
    bg.className = 'study-bg'
    bg.setAttribute('aria-hidden', 'true')
    study.prepend(bg)
    createShift(bg, 'study-canvas', PALETTES[key], 0.5) // half speed (Dec 2026)
  })
})()
