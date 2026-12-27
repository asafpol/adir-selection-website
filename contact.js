const form = document.querySelector('#contactForm')
const send = form.querySelector('[type=submit]')
const statusLine = document.querySelector('#status')
const message = form.elements.message
const params = new URLSearchParams(location.search)
const inquiry = params.get('product') || params.get('brand')
let suggestion = ''

// Leave any edits intact if a customer switches language mid-inquiry.
function suggestMessage() {
  if (inquiry && message.value === suggestion) {
    suggestion = t('contact.inquiry') + ' ' + inquiry.slice(0, 240) + '.'
    message.value = suggestion
  }
}
suggestMessage()
window.addEventListener('languageChanged', suggestMessage)

function statusText(element, key) {
  element.dataset.i18n = key
  element.textContent = t(key)
}

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (send.disabled || form.elements._honey.value) return
  const fields = Object.fromEntries(new FormData(form))
  send.disabled = true
  statusText(send.querySelector('span'), 'contact.sending')
  delete statusLine.dataset.i18n
  statusLine.textContent = ''

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields)
    })
    if (!response.ok || String((await response.json()).success) !== 'true') {
      throw new Error('Submission failed')
    }
    statusText(statusLine, 'contact.sent')
    form.reset()
  } catch {
    statusText(statusLine, 'contact.error')
  } finally {
    statusText(send.querySelector('span'), 'contact.submit')
    send.disabled = false
  }
})
