const header = document.querySelector('.header')
const menu = document.querySelector('.menu')
const languages = document.querySelector('.languages')
document.querySelector('.year').textContent = new Date().getFullYear()

function setMenu(open) {
  menu.setAttribute('aria-expanded', open)
  header.classList.toggle('expanded', open)
}

function updateHeader() {
  header.classList.toggle('solid', window.scrollY > 24)
}
updateHeader()
window.addEventListener('scroll', updateHeader, { passive: true })
menu.addEventListener('click', () => {
  const open = !header.classList.contains('expanded')
  setMenu(open)
  if (open) header.querySelector('nav a').focus()
})
languages.addEventListener('toggle', () => { if (languages.open) setMenu(false) })

function dismiss(event) {
  if (!languages.contains(event.target)) languages.open = false
  if (!header.contains(event.target)) setMenu(false)
}
document.addEventListener('click', dismiss)
document.addEventListener('focusin', dismiss)
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (languages.open) {
    languages.open = false
    languages.querySelector('summary').focus()
  } else if (header.classList.contains('expanded')) {
    setMenu(false)
    menu.focus()
  }
})

const hero = document.querySelector('.hero')
if (hero) {
  const slides = hero.querySelectorAll('.slide')
  const scenes = hero.querySelectorAll('.scenes img')
  let current = 0
  function showSlide(step) {
    current = (current + step + slides.length) % slides.length
    slides.forEach((slide, i) => {
      slide.hidden = i !== current
      scenes[i].classList.toggle('current', i === current)
    })
    hero.querySelector('#number').textContent = String(current + 1).padStart(2, '0')
    hero.style.setProperty('--slide', current)
  }
  hero.querySelector('.prev').onclick = () => showSlide(-1)
  hero.querySelector('.next').onclick = () => showSlide(1)
  let start
  hero.addEventListener('touchstart', e => { start = e.touches[0] }, { passive: true })
  hero.addEventListener('touchend', e => {
    if (!start) return
    const dx = start.clientX - e.changedTouches[0].clientX
    const dy = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) {
      showSlide(Math.sign(dx) * (document.dir === 'rtl' ? -1 : 1))
    }
    start = null
  })

  const shelf = document.querySelector('.shelf')
  const previous = document.querySelector('.edit .prev')
  const next = document.querySelector('.edit .next')
  function updateControls() {
    previous.disabled = Math.abs(shelf.scrollLeft) < 1
    next.disabled = Math.abs(shelf.scrollLeft) + shelf.clientWidth >= shelf.scrollWidth - 2
  }
  function moveShelf(step) {
    const distance = shelf.children[1].offsetLeft - shelf.children[0].offsetLeft
    shelf.scrollBy({ left: step * distance })
  }
  previous.onclick = () => moveShelf(-1)
  next.onclick = () => moveShelf(1)
  shelf.addEventListener('scroll', updateControls, { passive: true })
  window.addEventListener('resize', updateControls)
  window.addEventListener('languageChanged', () => {
    shelf.scrollLeft = 0
    updateControls()
  })
  updateControls()
}
