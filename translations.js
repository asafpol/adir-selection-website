// English and Hebrew, keyed by the same attributes used in the static pages.
const messages = {
  "nav.home": ["Home","בית"],
  "nav.about": ["About","אודות"],
  "nav.brands": ["Brands","מותגים"],
  "nav.catalog": ["Catalog","קטלוג"],
  "nav.contact": ["Contact us","צרו קשר"],
  "nav.skip": ["Skip to content","דילוג לתוכן"],
  "nav.menu": ["Menu","תפריט"],
  "nav.lang": ["Choose language","בחירת שפה"],
  "nav.search": ["Search catalog","חיפוש בקטלוג"],
  "nav.top": ["Back to top","חזרה למעלה"],
  "home.label": ["Premium fragrance distribution","הפצת בשמי יוקרה"],
  "home.title": ["The art of","אמנות"],
  "home.accent": ["fragrance.","הבישום."],
  "home.intro": ["We bring fine fragrances from the world’s leading perfume houses to retail and wholesale partners.","אנחנו מספקים בשמי יוקרה מבתי הבישום המובילים בעולם לקמעונאים ולסיטונאים."],
  "home.cta": ["Explore catalog","לצפייה בקטלוג"],
  "houses.label": ["Our portfolio","המותגים שלנו"],
  "houses.title": ["The perfume","בתי"],
  "houses.accent": ["houses.","הבישום."],
  "houses.intro": ["Discover designer labels, niche perfumers and the rich traditions of Arabian fragrance.","גלו מותגי מעצבים, בשמי נישה ואת המסורת העשירה של הבישום הערבי."],
  "houses.cta": ["Explore brands","לכל המותגים"],
  "partners.label": ["Wholesale inquiries","פניות לסיטונאות"],
  "partners.title": ["Partner","עובדים"],
  "partners.accent": ["with us.","יחד."],
  "partners.intro": ["Tell us about your customers and the fragrances you’re looking for. We’ll help you build your selection.","ספרו לנו מי הלקוחות שלכם ואילו בשמים אתם מחפשים. נעזור לכם להרכיב את המבחר המתאים."],
  "partners.cta": ["Get in touch","צרו קשר"],
  "home.scroll": ["Scroll to explore","גלו עוד"],
  "home.prev": ["Previous slide","השקופית הקודמת"],
  "home.next": ["Next slide","השקופית הבאה"],
  "edit.label": ["The ADIR edit","הבחירה של ADIR"],
  "edit.title": ["Featured fragrances","בשמים נבחרים"],
  "edit.all": ["View full catalog","לקטלוג המלא"],
  "edit.prev": ["Previous fragrances","הבשמים הקודמים"],
  "edit.next": ["Next fragrances","הבשמים הבאים"],
  "about.label": ["About ADIR Selection","אודות ADIR Selection"],
  "about.head": ["A personal approach to wholesale","יחס אישי בסיטונאות"],
  "about.intro": ["Based in Tel Aviv, ADIR Selection distributes designer, niche and Arabian perfumes to retailers and wholesalers.","חברת ADIR Selection מתל אביב מפיצה בשמי מעצבים, בשמי נישה ובשמים ערביים לקמעונאים ולסיטונאים."],
  "about.text": ["Whether you’re restocking a bestseller or introducing a new perfume house, our team helps you choose fragrances, confirm quantities and arrange delivery.","בין אם אתם מחדשים את המלאי של רב מכר או מציגים בית בישום חדש, הצוות שלנו יסייע לכם לבחור בשמים, לתאם כמויות ולארגן את המשלוח."],
  "about.cta": ["About us","עלינו"],
  "about.warehouse": ["Our warehouse","המחסן שלנו"],
  "about.logistics": ["Orders and distribution","הזמנות והפצה"],
  "about.bulk": ["Volume orders","הזמנות בכמויות גדולות"],
  "about.bulkText": ["We quote wholesale prices based on your selection and order size.","אנחנו מתאימים את המחיר הסיטונאי לבשמים שבחרתם ולגודל ההזמנה."],
  "about.source": ["Authentic products","מוצרים מקוריים"],
  "about.sourceText": ["We source our fragrances directly from authorized manufacturers.","אנחנו רוכשים את הבשמים ישירות מיצרנים מורשים."],
  "about.delivery": ["Order fulfillment","הכנת משלוחים"],
  "about.deliveryText": ["Our warehouse team prepares your order and coordinates delivery.","צוות המחסן שלנו מכין את ההזמנה ומתאם את המשלוח."],
  "brands.label": ["The portfolio","המבחר שלנו"],
  "brands.title": ["Our brands","המותגים שלנו"],
  "brands.intro": ["Explore the collection by fragrance house.","גלו את המבחר לפי בית בישום."],
  "brands.ask": ["Ask about availability","לבירור זמינות"],
  "catalog.title": ["Fragrance catalog","קטלוג הבשמים"],
  "catalog.label": ["The collection","הקולקציה"],
  "catalog.search": ["Search by fragrance, brand or scent","חיפוש לפי בושם, מותג או ניחוח"],
  "catalog.all": ["All brands","כל המותגים"],
  "catalog.audience": ["All audiences","לכולם"],
  "catalog.men": ["Men","לגברים"],
  "catalog.women": ["Women","לנשים"],
  "catalog.unisex": ["Unisex","יוניסקס"],
  "catalog.clear": ["Clear filters","ניקוי סינון"],
  "catalog.items": ["fragrances","בשמים"],
  "catalog.empty": ["No fragrances found","לא נמצאו בשמים"],
  "catalog.try": ["Try another name or clear the filters.","נסו שם אחר או נקו את הסינון."],
  "catalog.prev": ["Previous page","לעמוד הקודם"],
  "catalog.next": ["Next page","לעמוד הבא"],
  "catalog.of": ["of","מתוך"],
  "catalog.page": ["Page","עמוד"],
  "product.back": ["Back to catalog","חזרה לקטלוג"],
  "product.about": ["About this fragrance","על הבושם"],
  "product.size": ["Size","גודל"],
  "product.scent": ["Scent","ניחוח"],
  "product.audience": ["For","קהל יעד"],
  "product.more": ["More from","עוד מבית"],
  "product.ask": ["Inquire about this fragrance","לבירור פרטים על הבושם"],
  "product.notfound": ["Fragrance not found","הבושם לא נמצא"],
  "product.view": ["View image","צפייה בתמונה"],
  "product.noimage": ["Image unavailable","אין תמונה זמינה"],
  "contact.title": ["Contact us","צרו קשר"],
  "contact.copy": ["For wholesale pricing, product availability or distribution inquiries, send a message to our team.","לקבלת מחירים סיטונאיים, לבירור זמינות מוצרים או לשאלות בנושא הפצה, שלחו הודעה לצוות שלנו."],
  "contact.mail": ["Email","דוא״ל"],
  "contact.address": ["Office","משרד"],
  "contact.number": ["Company number","מספר חברה"],
  "contact.street": ["5 Yuval Neeman St.","רחוב יובל נאמן 5"],
  "contact.city": ["Tel Aviv 6967172, Israel","תל אביב 6967172, ישראל"],
  "contact.form": ["Send a message","שליחת הודעה"],
  "contact.name": ["Full name","שם מלא"],
  "contact.company": ["Company","שם החברה"],
  "contact.email": ["Email address","כתובת דוא״ל"],
  "contact.phone": ["Phone number","מספר טלפון"],
  "contact.message": ["Message","הודעה"],
  "contact.placeholder": ["Which fragrances and quantities are you interested in?","אילו בשמים וכמויות מעניינים אתכם?"],
  "contact.submit": ["Send message","שליחת הודעה"],
  "contact.sending": ["Sending…","שולחים…"],
  "contact.sent": ["Thank you. Your message has been sent.","תודה, ההודעה נשלחה בהצלחה."],
  "contact.error": ["We couldn’t send your message. Please try again or email us directly.","לא הצלחנו לשלוח את ההודעה. נסו שוב או פנו אלינו בדוא״ל."],
  "contact.inquiry": ["I’d like to ask about pricing and availability for","אשמח לקבל פרטים על המחיר והזמינות של"],
  "cta.title": ["Work with us","עבדו איתנו"],
  "cta.text": ["Contact our team for wholesale pricing and availability.","פנו לצוות שלנו לקבלת מחיר סיטונאי ולבירור זמינות."],
  "footer.title": ["Fine fragrance distribution","הפצת בשמי יוקרה"],
  "footer.location": ["Tel Aviv, Israel","תל אביב, ישראל"],
  "footer.links": ["Explore","ניווט"],
  "footer.brands": ["Fragrance houses","בתי בישום"],
  "footer.rights": ["All rights reserved.","כל הזכויות שמורות."]
}

function t(key) {
  return messages[key][document.documentElement.lang === 'he' ? 1 : 0]
}

function setLanguage(language) {
  const lang = language === 'he' ? 'he' : 'en'
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n))
  document.querySelectorAll('[data-placeholder]').forEach(el => el.placeholder = t(el.dataset.placeholder))
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.label)))
  document.querySelector('#lang').textContent = lang.toUpperCase()
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', el.dataset.lang === lang))
  window.dispatchEvent(new Event('languageChanged'))
}

let initialLanguage = 'en'
try {
  initialLanguage = localStorage.getItem('adir-lang')
} catch {
  // The language switcher also works with storage disabled.
}
setLanguage(initialLanguage)

document.querySelectorAll('[data-lang]').forEach(option => {
  option.addEventListener('click', () => {
    setLanguage(option.dataset.lang)
    try { localStorage.setItem('adir-lang', option.dataset.lang) } catch {}
    option.closest('details').open = false
    document.querySelector('.languages summary').focus()
  })
})
