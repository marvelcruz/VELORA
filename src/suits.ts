export type SuitCloth = {
  name: string
  pattern: string
  description: string
  weave: 'plain' | 'pinstripe' | 'herringbone' | 'check'
  cloth: string
  thread: string
  tie: string
  background: string
  ink: 'light' | 'dark'
  /** Real photo with the background removed. Replaces the drawing when set. */
  image?: string
}

export const suitOptions = {
  lapel: ['Notch', 'Peak'],
  buttons: ['Black', 'Horn', 'Brass'],
  square: ['None', 'White', 'Match the tie'],
} as const

export type SuitDetails = { [K in keyof typeof suitOptions]: (typeof suitOptions)[K][number] }

// Sample cloths for the preview. Swap in real garments when photos are ready.
export const suitCloths: SuitCloth[] = [
  { name: 'Midnight navy', pattern: 'Solid', description: 'Deep blue that works from the office to an evening event. The easiest first suit to own.', weave: 'plain', cloth: '#1f2c4d', thread: '#3a4a73', tie: '#8f4836', background: '#33456f', ink: 'light' },
  { name: 'Charcoal stripe', pattern: 'Fine pinstripe', description: 'A dark grey with a quiet stripe that draws the eye up. Made for boardrooms and big meetings.', weave: 'pinstripe', cloth: '#34363b', thread: '#8b8e96', tie: '#1b1c20', background: '#c9cacd', ink: 'dark' },
  { name: 'Tobacco', pattern: 'Herringbone', description: 'Warm brown with visible texture. Wear it whole, or split the jacket and trousers on other days.', weave: 'herringbone', cloth: '#6b452c', thread: '#8d6243', tie: '#24331f', background: '#d3b594', ink: 'dark' },
  { name: 'Oxblood', pattern: 'Solid', description: 'Dark red that stands out without shouting. A strong choice for weddings and parties.', weave: 'plain', cloth: '#571a26', thread: '#7b3340', tie: '#1a1416', background: '#7d2b3a', ink: 'light' },
  { name: 'Sage check', pattern: 'Open check', description: 'Soft green with a light check. Relaxed enough for daytime events and outdoor weddings.', weave: 'check', cloth: '#7d8b74', thread: '#cdd3bf', tie: '#3b2a20', background: '#38463a', ink: 'light' },
]
