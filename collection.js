// The catalog and product detail page share one card renderer and image fallback.
const params = new URLSearchParams(location.search)
const cachedPhotos = new Set([1, 12, 21, 55, 127, 165, 433, 526])

function element(tag, className, text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text) el.textContent = text
  return el
}

function loadPhoto(img, url, size, onFailure) {
  img.onerror = () => {
    img.onerror = onFailure
    img.src = url
  }
  img.src = url.replace(/\.jpg$/, '._AC_SL' + size + '_.jpg')
}

function sizeOf(item) {
  return item.size.replace(/\s*\(Pack of 1\)$/i, '')
}

function card(item) {
  const link = element('a', 'card')
  link.href = 'product.html?id=' + item.id
  link.title = item.title
  const frame = element('div', 'photo')
  const img = element('img')
  img.alt = ''
  img.loading = 'lazy'
  function missingPhoto() {
    const fallback = element('span', 'unavailable', t('product.noimage'))
    fallback.dataset.i18n = 'product.noimage'
    img.replaceWith(fallback)
  }
  if (cachedPhotos.has(item.id)) {
    img.onerror = () => loadPhoto(img, item.image, 500, missingPhoto)
    img.src = 'assets/selection/' + item.id + '.jpg'
  } else {
    loadPhoto(img, item.image, 500, missingPhoto)
  }
  frame.append(img)

  const title = item.title.toLowerCase().startsWith(item.brand.toLowerCase() + ' ')
    ? item.title.slice(item.brand.length + 1) : item.title
  const titleEl = element('h3', '', title)
  titleEl.dir = 'auto'
  const size = element('p', 'size', sizeOf(item))
  size.dir = 'ltr'
  link.append(frame, element('div', 'maker', item.brand), titleEl, size)
  return link
}

function catalog() {
  const grid = document.querySelector('#results')
  const query = document.querySelector('#query')
  const brand = document.querySelector('#brand')
  const audience = document.querySelector('#audience')
  const clear = document.querySelector('.reset')
  const pagers = document.querySelectorAll('.pager')
  const pageSize = 24
  let page = Math.max(1, parseInt(params.get('page'), 10) || 1)

  const names = [...new Set(products.map(item => item.brand))].sort((a, b) => a.localeCompare(b))
  names.forEach(name => brand.add(new Option(name, name)))
  query.value = params.get('q') || ''
  brand.value = names.find(name => name.toLowerCase() === params.get('brand')?.toLowerCase()) || ''
  if (['men', 'women', 'unisex'].includes(params.get('audience'))) audience.value = params.get('audience')

  function updateURL() {
    const url = new URL(location.href)
    for (const [key, value] of Object.entries({ q: query.value, brand: brand.value, audience: audience.value, page: page > 1 ? page : '' })) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    url.hash = ''
    history.replaceState(null, '', url)
  }

  function render() {
    const search = query.value.trim().toLowerCase()
    const results = products.filter(item => {
      const target = item.audience.toLowerCase()
      return (!brand.value || brand.value === item.brand)
        && (!audience.value || target === audience.value || target.includes('unisex'))
        && (!search || [item.title, item.scent, item.brand].some(value => value.toLowerCase().includes(search)))
    })
    const total = Math.ceil(results.length / pageSize)
    page = Math.min(page, total || 1)
    const start = (page - 1) * pageSize
    grid.replaceChildren(...results.slice(start, start + pageSize).map(card))
    clear.hidden = !query.value && !audience.value && !brand.value
    document.querySelector('.empty').hidden = results.length !== 0
    document.querySelector('#count').textContent = results.length.toLocaleString(document.documentElement.lang) + ' ' + t('catalog.items')
    pagers.forEach(pager => {
      pager.hidden = total < 2
      pager.querySelector('.prev').disabled = page <= 1
      pager.querySelector('.next').disabled = page >= total
      pager.querySelector('.pages').textContent = [t('catalog.page'), page, t('catalog.of'), total].join(' ')
    })
  }

  function changePage(next) {
    page = next
    render()
    updateURL()
    document.querySelector('.results-head').scrollIntoView()
  }
  pagers.forEach(pager => {
    pager.querySelector('.prev').onclick = () => changePage(page - 1)
    pager.querySelector('.next').onclick = () => changePage(page + 1)
  })

  function filter() {
    page = 1
    render()
    updateURL()
  }
  query.addEventListener('input', filter)
  brand.addEventListener('change', filter)
  audience.addEventListener('change', filter)
  clear.onclick = () => {
    brand.value = audience.value = query.value = ''
    filter()
    query.focus({ preventScroll: true })
  }
  function focusSearch() {
    if (location.hash === '#search') query.focus({ preventScroll: true })
  }
  window.addEventListener('hashchange', focusSearch)
  window.addEventListener('languageChanged', render)
  render()
  focusSearch()
}

function productDetails() {
  const item = products.find(product => product.id === Number(params.get('id')))
  if (!item) {
    document.querySelector('.empty').hidden = false
    return
  }
  document.title = item.title + ' | ADIR Selection'
  document.querySelector('#product').hidden = false
  const back = document.querySelector('.back')
  if (document.referrer) {
    const from = new URL(document.referrer)
    if (from.origin === location.origin && from.pathname.endsWith('/catalog.html')) back.href = from.href
  }
  const maker = document.querySelector('#maker')
  maker.textContent = item.brand
  maker.href = 'catalog.html?brand=' + encodeURIComponent(item.brand)
  document.querySelector('#name').textContent = item.title
  document.querySelector('.inquiry').href = 'contact.html?product=' + encodeURIComponent(item.title)
  const description = document.querySelector('#description')
  description.hidden = !item.description
  description.querySelector('p').textContent = item.description

  const main = document.querySelector('#mainImage')
  main.alt = item.title
  const thumbs = document.querySelector('#thumbs')
  const images = [...new Set([item.image, ...item.images])]
  function select(index) {
    main.hidden = false
    main.onerror = () => {
      if (index === 0 && cachedPhotos.has(item.id)) {
        main.onerror = () => { main.hidden = true }
        main.src = 'assets/selection/' + item.id + '.jpg'
      } else {
        main.hidden = true
      }
    }
    main.src = images[index]
    Array.from(thumbs.children).forEach((el, i) => el.setAttribute('aria-pressed', i === index))
  }
  if (images.length > 1) {
    images.forEach((src, index) => {
      const button = element('button')
      button.type = 'button'
      const image = element('img')
      loadPhoto(image, src, 120, () => { button.hidden = true })
      button.onclick = () => select(index)
      button.append(image)
      thumbs.append(button)
    })
  }
  select(0)

  function information() {
    const facts = [
      ['product.size', sizeOf(item)],
      ['product.scent', item.scent],
      ['product.audience', t('catalog.' + item.audience.toLowerCase())]
    ]
    const specs = document.querySelector('#specs')
    specs.replaceChildren()
    facts.forEach(([key, value]) => {
      if (!value) return
      const row = element('div')
      const description = element('dd', '', value)
      description.dir = 'auto'
      row.append(element('dt', '', t(key)), description)
      specs.append(row)
    })
    Array.from(thumbs.children).forEach((el, i) => el.firstChild.alt = t('product.view') + ' ' + (i + 1))
  }
  information()
  window.addEventListener('languageChanged', information)

  const related = products.filter(p => p.brand === item.brand && p.id !== item.id).slice(0, 4)
  if (related.length) {
    document.querySelector('#related').hidden = false
    document.querySelector('#related bdi').textContent = item.brand
    document.querySelector('#related .grid').append(...related.map(card))
  }
}

if (document.querySelector('#results')) catalog()
else productDetails()
