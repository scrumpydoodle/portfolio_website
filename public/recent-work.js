// Recent Work cards (Dec 2026): the tabs under each picture switch between that project's images
document.querySelectorAll('.study').forEach(study => {
  const buttons = [...study.querySelectorAll('.phases button')]
  const images = [...study.querySelectorAll('.proofs img')]
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    buttons.forEach((other, i) => other.setAttribute('aria-pressed', String(i === index)))
    images.forEach((image, i) => { image.hidden = i !== index })
  }))
})
