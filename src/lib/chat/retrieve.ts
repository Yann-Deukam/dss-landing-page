import type { Chunk } from './knowledge'

const STOPWORDS = new Set([
  // English
  'the', 'and', 'for', 'you', 'your', 'with', 'what', 'how', 'can', 'does', 'did', 'are', 'was', 'were',
  'have', 'has', 'had', 'about', 'there', 'this', 'that', 'from', 'they', 'them', 'will', 'would', 'should',
  'could', 'need', 'want', 'which', 'who', 'when', 'where', 'why', 'much', 'many', 'long', 'get', 'got',
  'i', 'me', 'my', 'we', 'our', 'is', 'it', 'to', 'do', 'a', 'an', 'of', 'in', 'on', 'at', 'be', 'or',
  'please', 'tell', 'give', 'know', 'some', 'any', 'also', 'just', 'like',
  // German
  'und', 'der', 'die', 'das', 'ist', 'sind', 'ich', 'sie', 'wir', 'für', 'fur', 'auf', 'mit', 'von', 'zu',
  'den', 'dem', 'ein', 'eine', 'einen', 'einem', 'einer', 'nicht', 'auch', 'wie', 'was', 'wann', 'wo',
  'wer', 'kann', 'muss', 'brauche', 'mehr', 'über', 'uber', 'oder', 'aber', 'bei', 'aus', 'nach', 'wird',
  'werden', 'haben', 'hat', 'gibt', 'es', 'welche', 'welches', 'welcher', 'bitte', 'gern', 'mal', 'so',
  'dass', 'ob', 'im', 'in', 'am', 'zum', 'zur', 'des', 'man', 'noch', 'schon',
  // French
  'les', 'des', 'une', 'est', 'que', 'qui', 'dans', 'pour', 'avec', 'sur', 'pas', 'plus', 'vous', 'nous',
  'mon', 'mes', 'comment', 'quel', 'quelle', 'quels', 'quelles', 'quand', 'combien', 'sont', 'peut', 'faut',
  'être', 'etre', 'avoir', 'aux', 'par', 'son', 'ses', 'leur', 'cette', 'ces', 'il', 'elle', 'ils', 'elles',
  'du', 'au', 'je', 'tu', 'on', 'y', 'en', 'se', 'ce', 'ne', 's il', 'veux', 'voudrais', 'savoir',
])

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenize(input: string): string[] {
  return normalize(input)
    .split(' ')
    .filter((token) => token.length > 2 && !STOPWORDS.has(token))
}

/**
 * People ask "what does it cost" while the site says "fees" and "on request".
 * A short hand-written bridge per concept; no external model involved.
 */
const SYNONYMS: Record<string, string[]> = {
  kostet: ['preis', 'preise', 'gebuhren', 'anfrage'],
  kosten: ['preis', 'preise', 'gebuhren', 'anfrage'],
  preis: ['kosten', 'gebuhren', 'anfrage'],
  gebuhren: ['preis', 'kosten'],
  cost: ['fees', 'price', 'gebuhren', 'anfrage'],
  costs: ['fees', 'price', 'gebuhren', 'anfrage'],
  price: ['fees', 'cost', 'gebuhren'],
  fees: ['price', 'cost', 'gebuhren'],
  cout: ['tarif', 'prix', 'gebuhren', 'anfrage'],
  coute: ['tarif', 'prix', 'gebuhren', 'anfrage'],
  tarif: ['prix', 'gebuhren', 'anfrage'],
  prix: ['tarif', 'gebuhren', 'anfrage'],
  dauert: ['wochen', 'monate', 'dauer'],
  dauer: ['wochen', 'monate', 'stunden'],
  duration: ['weeks', 'months', 'wochen'],
  duree: ['semaines', 'mois'],
  niveau: ['level', 'stufe'],
  level: ['niveau', 'stufe'],
  stufe: ['niveau', 'level'],
  deutsch: ['german', 'allemand'],
  german: ['deutsch', 'allemand'],
  allemand: ['deutsch', 'german'],
  visa: ['visum'],
  visum: ['visa'],
  visumverfahren: ['visum', 'visa', 'visumarten'],
  visumarten: ['visum', 'visa'],
  deutschkurs: ['deutsch', 'kurs', 'niveau'],
  sprachkurs: ['deutsch', 'kurs'],
  unterkunft: ['wohnen', 'wohnung'],
  unterkunfte: ['wohnen', 'wohnung'],
  ausbildung: ['lehre'],
  kurse: ['kurs', 'deutschkurs', 'programme'],
  kurs: ['deutschkurs', 'programme'],
  programme: ['kurs', 'deutschkurs'],
  angebot: ['programme', 'kurs'],
  preise: ['preis', 'gebuhren'],
  oeffnungszeiten: ['offnungszeiten', 'zeiten', 'hours', 'horaires'],
  offnungszeiten: ['oeffnungszeiten', 'zeiten'],
  zeiten: ['offnungszeiten'],
  hours: ['offnungszeiten', 'zeiten'],
  horaires: ['offnungszeiten', 'zeiten'],
  adresse: ['adresse', 'anschrift', 'address'],
  address: ['adresse', 'anschrift'],
  telefon: ['telefon', 'phone', 'whatsapp'],
  phone: ['telefon', 'whatsapp'],
  mail: ['email', 'kontakt'],
  email: ['mail', 'kontakt'],
  wohnung: ['wohnen', 'logement'],
  housing: ['wohnen', 'wohnung', 'accommodation'],
  job: ['beruf', 'arbeit'],
  arbeit: ['beruf', 'job'],
}

type WeightedTerm = { term: string; weight: number }

function expand(terms: string[]): WeightedTerm[] {
  const out = new Map<string, WeightedTerm>()
  for (const term of terms) out.set(term, { term, weight: 1 })
  for (const term of terms) {
    for (const synonym of SYNONYMS[term] ?? []) {
      if (!out.has(synonym)) out.set(synonym, { term: synonym, weight: 0.55 })
    }
  }
  return Array.from(out.values()).slice(0, 14)
}

const COST_INTENT = new Set([
  'kostet', 'kosten', 'preis', 'preise', 'gebuhren', 'bezahlen', 'teuer',
  'cost', 'costs', 'price', 'fees', 'pay', 'expensive',
  'prix', 'coute', 'coutent', 'tarif', 'payer', 'cher',
])

const PRICE_PATTERN =
  /(auf anfrage|on request|sur demande|€|eur|xaf|gebuhren|preise|fees|price|frais|tarif|kostenlos|free|gratuit)/i

export type Match = {
  chunk: Chunk
  score: number
}

function countOccurrences(haystack: string, needle: string): number {
  let count = 0
  let from = 0
  for (;;) {
    const index = haystack.indexOf(needle, from)
    if (index === -1) return count
    count += 1
    from = index + needle.length
  }
}

/**
 * Lexical retrieval with inverse document frequency: rare, specific words
 * outrank words that appear everywhere. Deterministic, and it cannot invent.
 */
export function search(index: Chunk[], query: string, limit = 3): Match[] {
  const baseTerms = tokenize(query)
  if (baseTerms.length === 0) return []

  const terms = expand(baseTerms)
  const phrase = normalize(query)
  const costIntent = baseTerms.some((term) => COST_INTENT.has(term))

  const documents = index.map((chunk) => ({
    chunk,
    title: normalize(chunk.label),
    text: normalize(chunk.text),
  }))

  const total = documents.length || 1
  const idf = new Map<string, number>()
  for (const { term } of terms) {
    let df = 0
    for (const doc of documents) {
      if (doc.text.includes(term) || doc.title.includes(term)) df += 1
    }
    idf.set(term, Math.log(1 + total / (1 + df)))
  }

  const scored: Match[] = []

  for (const doc of documents) {
    const titleWords = doc.title.split(' ')
    let score = 0
    let primaryMatched = 0
    let secondaryMatched = 0

    for (const { term, weight } of terms) {
      const weightOf = idf.get(term) ?? 1
      let hit = false

      if (titleWords.includes(term)) {
        score += 5 * weightOf * weight
        hit = true
      } else if (doc.title.includes(term)) {
        score += 2 * weightOf * weight
        hit = true
      }

      const occurrences = countOccurrences(doc.text, term)
      if (occurrences > 0) {
        score += (1 + Math.log(occurrences)) * weightOf * weight * 0.9
        hit = true
      }

      if (hit) {
        if (weight === 1) primaryMatched += 1
        else secondaryMatched += 1
      }
    }

    if (primaryMatched + secondaryMatched === 0) continue

    const coverage = Math.min(1, (primaryMatched + 0.5 * secondaryMatched) / baseTerms.length)
    score *= 0.55 + 0.45 * coverage

    if (phrase.length > 6 && doc.text.includes(phrase)) score += 6
    if (costIntent && PRICE_PATTERN.test(doc.text)) score += 9

    if (score > 1) scored.push({ chunk: doc.chunk, score })
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, limit)
}

export function confidence(matches: Match[]): number {
  if (matches.length === 0) return 0
  return Math.max(0, Math.min(1, matches[0].score / 12))
}
