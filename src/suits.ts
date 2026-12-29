export type SuitCloth = {
  name: string
  note: string
  weave: 'plain' | 'pinstripe' | 'herringbone' | 'check'
  cloth: string
  thread: string
  tie: string
  background: string
  ink: 'light' | 'dark'
  /** Real photo with the background removed. Replaces the drawing when set. */
  image?: string
}

// Sample cloths for the preview. Swap in real garments when photos are ready.
export const suitCloths: SuitCloth[] = [
  { name: 'Midnight navy', note: 'Plain weave', weave: 'plain', cloth: '#1f2c4d', thread: '#3a4a73', tie: '#8f4836', background: '#33456f', ink: 'light' },
  { name: 'Charcoal stripe', note: 'Fine pinstripe', weave: 'pinstripe', cloth: '#34363b', thread: '#8b8e96', tie: '#1b1c20', background: '#c9cacd', ink: 'dark' },
  { name: 'Tobacco', note: 'Herringbone', weave: 'herringbone', cloth: '#6b452c', thread: '#8d6243', tie: '#24331f', background: '#d3b594', ink: 'dark' },
  { name: 'Oxblood', note: 'Plain weave', weave: 'plain', cloth: '#571a26', thread: '#7b3340', tie: '#1a1416', background: '#7d2b3a', ink: 'light' },
  { name: 'Sage check', note: 'Open check', weave: 'check', cloth: '#7d8b74', thread: '#cdd3bf', tie: '#3b2a20', background: '#38463a', ink: 'light' },
]
