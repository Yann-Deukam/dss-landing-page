import { getDictionary, type Locale } from '@/i18n/config'

export type Chunk = {
  label: string
  href: string
  text: string
}

/**
 * Every answer the assistant can give is derived from the same dictionaries the
 * pages render. Nothing is invented, and editing the site updates the assistant.
 */
export function buildIndex(locale: Locale): Chunk[] {
  const d = getDictionary(locale)
  const chunks: Chunk[] = []
  const add = (href: string, label: string, text: string) => {
    const clean = text.replace(/\s+/g, ' ').trim()
    if (clean.length < 24) return
    chunks.push({ href: `/${locale}${href === '/' ? '' : href}`, label, text: clean })
  }
  const list = (items: string[]) => items.join(' ')

  // Home
  d.home.hero.slides.forEach((slide) => add('/', slide.kicker, `${slide.title} ${slide.accent} ${slide.body}`))
  d.home.intro.body.forEach((paragraph) => add('/about', d.home.intro.title, paragraph))
  d.home.intro.pillars.forEach((pillar) => add('/about', pillar.title, pillar.body))
  d.home.programmes.items.forEach((item) =>
    add(item.href, `${item.level} · ${item.title}`, `${item.body} ${item.duration}. ${item.format}.`),
  )
  d.home.pathway.steps.forEach((step) => add('/ausbildung', step.title, step.body))
  d.home.faq.items.forEach((item) => add('/contact', item.q, item.a))

  // About
  d.about.story.body.forEach((paragraph) => add('/about', d.about.story.title, paragraph))
  d.about.values.items.forEach((item) => add('/about', item.title, item.body))

  // Courses
  add(
    '/courses',
    d.courses.hero.eyebrow,
    `${d.courses.hero.body} ${d.courses.levels.items
      .map((level) => `${level.code} ${level.title}: ${level.body} ${level.hours}`)
      .join(' ')}`,
  )
  d.courses.levels.items.forEach((level) =>
    add('/courses', `Niveau ${level.code} · ${level.title}`, `${level.body} ${level.hours}.`),
  )
  d.courses.formats.items.forEach((format) => add('/courses', format.title, `${format.body} ${format.detail}.`))
  d.courses.pricing.plans.forEach((plan) =>
    add('/courses', `${plan.name} (${plan.note})`, `${plan.price}. ${list(plan.features)}.`),
  )
  add(
    '/courses',
    `${d.courses.pricing.eyebrow} · ${d.courses.pricing.title}`,
    `${d.courses.pricing.body} ${d.courses.pricing.plans
      .map((plan) => `${plan.name} (${plan.note}): ${plan.price}. ${list(plan.features)}`)
      .join(' ')} ${d.courses.pricing.pricingNote}`,
  )

  // Ausbildung
  d.ausbildung.intro.body.forEach((paragraph) => add('/ausbildung', d.ausbildung.intro.title, paragraph))
  d.ausbildung.intro.facts.forEach((fact) => add('/ausbildung', fact.label, `${fact.label}: ${fact.value}.`))
  d.ausbildung.sectors.items.forEach((sector) =>
    add('/ausbildung', sector.title, `${sector.body} ${d.ausbildung.sectors.eyebrow}: ${sector.demand}.`),
  )
  d.ausbildung.steps.steps.forEach((step) => add('/ausbildung', step.title, step.body))
  add('/ausbildung', d.ausbildung.requirements.title, `${list(d.ausbildung.requirements.items)} ${d.ausbildung.requirements.note}`)

  // Studium
  d.studium.intro.body.forEach((paragraph) => add('/studium', d.studium.intro.title, paragraph))
  d.studium.services.items.forEach((item) => add('/studium', item.title, item.body))
  d.studium.timeline.items.forEach((item) => add('/studium', item.when, `${item.when}: ${item.what}`))
  add('/studium', d.studium.timeline.eyebrow, `${d.studium.timeline.note}`)

  // Health
  add('/health', d.health.intro.title, `${d.health.intro.body} ${list(d.health.intro.points)}`)
  d.health.jobs.items.forEach((job) => add('/health', job.title, `${job.body} ${job.level}.`))
  d.health.process.steps.forEach((step) => add('/health', step.title, step.body))
  add('/health', d.health.process.title, d.health.process.body)

  // Visa
  d.visa.types.items.forEach((type) =>
    add('/visa', type.title, `${type.body} ${list(type.details)}.`),
  )
  d.visa.process.steps.forEach((step) => add('/visa', step.title, step.body))
  d.visa.arrival.items.forEach((item) => add('/visa', item.title, item.body))

  // Stories
  d.stories.items.forEach((story) =>
    add('/stories', `${story.name} · ${story.role}`, `${story.quote} ${story.origin}, ${story.year}.`),
  )

  // Blog
  d.blog.posts.forEach((post) => {
    add('/blog', post.title, `${post.excerpt} ${post.body.join(' ')}`)
  })

  // Contact
  add('/contact', d.contact.details.title, `${d.contact.details.emailValue} ${list(d.contact.details.phoneValues)} ${d.contact.details.hoursValue} ${d.contact.details.addressValue}`)
  add('/contact', d.contact.details.hoursLabel, d.contact.details.hoursValue)
  add('/contact', d.contact.details.emailLabel, d.contact.details.emailValue)
  add('/contact', d.contact.details.phoneLabel, list(d.contact.details.phoneValues))
  add('/contact', d.contact.details.addressLabel, d.contact.details.addressValue)

  // Cars
  d.cars.manifesto.body.forEach((paragraph) => add('/cars', d.cars.manifesto.title, paragraph))
  d.cars.pillars.items.forEach((item) => add('/cars', item.title, item.body))
  d.cars.fleet.items.forEach((item) => add('/cars', item.name, `${item.body} ${item.seats}. ${item.transmission}.`))
  d.cars.timeline.items.forEach((item) => add('/cars', `${d.cars.timeline.title} · ${item.when}`, item.what))
  add('/cars', d.cars.hero.title, `${d.cars.hero.body} ${d.cars.hero.badge}.`)

  return chunks
}
