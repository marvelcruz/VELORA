import { useCallback, useEffect, useState } from 'react'
import { fromProductRow, seedCatalog, type CatalogItem, type ProductRow } from './catalog'
import { supabase } from './supabase'

export type MediaItem = { url: string; type: 'image' | 'video'; caption?: string }
export type Review = { name: string; text: string }

// Everything here is stored in the Supabase table `site_content`, one row per key.
export type SiteContent = {
  home_hero: { eyebrow: string; title: string; subtitle: string; cta: string }
  home_house: { eyebrow: string; title: string; body: string; cta: string }
  home_process: { eyebrow: string; title: string; step1: string; step2: string; step3: string }
  business: { email: string; phone: string; instagram: string; facebook: string; tiktok: string }
  media: Record<MediaSlot, MediaItem | null>
  gallery: { items: MediaItem[] }
  reviews: { items: Review[] }
  product_media: { items: Record<string, MediaItem[]> }
}

export type MediaSlot = 'hero_desktop' | 'hero_mobile' | 'house' | 'tailoring' | 'material' | 'lasting' | 'weddings' | 'about'

export const mediaSlots: { id: MediaSlot; label: string; hint: string }[] = [
  { id: 'hero_desktop', label: 'Homepage top, computers', hint: 'Wide photo or video' },
  { id: 'hero_mobile', label: 'Homepage top, phones', hint: 'Tall photo or video' },
  { id: 'house', label: 'The House section', hint: 'Beside "Tailoring with presence"' },
  { id: 'tailoring', label: 'High-tech tailoring section', hint: 'Shows fabrics until you add something' },
  { id: 'material', label: 'Material responsibility', hint: 'Homepage, left card' },
  { id: 'lasting', label: 'Looks that last', hint: 'Homepage, right card' },
  { id: 'weddings', label: 'Weddings page', hint: 'Large photo or video at the top' },
  { id: 'about', label: 'About page', hint: 'Appears only after you add something' },
]

const image = (url: string): MediaItem => ({ url, type: 'image' })

export const defaultContent: SiteContent = {
  home_hero: {
    eyebrow: 'RIVAADO BESPOKE',
    title: 'Dress the real you',
    subtitle: 'Clothes made to fit you, not the other way around',
    cta: 'Explore showcase',
  },
  home_house: {
    eyebrow: 'THE HOUSE',
    title: 'Tailoring with presence.',
    body: 'RIVAADO brings together precise fit, expressive personal style and the confidence of clothing made around the individual.',
    cta: 'Discover Rivaado',
  },
  home_process: {
    eyebrow: 'MADE AROUND YOU',
    title: 'Bespoke, without the stiffness.',
    step1: 'Choose your direction',
    step2: 'Shape the fit',
    step3: 'Finish every detail',
  },
  business: { email: 'Info@rivaado.com', phone: '+1 825-883-7766', instagram: '', facebook: '', tiktok: '' },
  media: {
    hero_desktop: { url: '/video/rivaado-hero-desktop.mp4', type: 'video' },
    hero_mobile: { url: '/video/rivaado-hero-mobile.mp4', type: 'video' },
    house: image('/looks/look-06-navy-open-suit.webp'),
    tailoring: null,
    material: image('/looks/look-09-blue-scarf-shirt.webp'),
    lasting: image('/looks/look-05-plaid-blazer.webp'),
    weddings: image('/looks/look-02-textured-tuxedo.webp'),
    about: null,
  },
  gallery: {
    items: [
      image('/looks/look-02-textured-tuxedo.webp'),
      image('/looks/look-08-leather-sleeve-coat.webp'),
      image('/looks/look-06-navy-open-suit.webp'),
      image('/looks/look-03-pastel-pink-suit.webp'),
      image('/looks/look-05-plaid-blazer.webp'),
      image('/looks/look-07-teal-shirt-vest.webp'),
    ],
  },
  reviews: { items: [] },
  product_media: { items: {} },
}

export async function fetchContent(): Promise<SiteContent> {
  const { data, error } = await supabase.from('site_content').select('key,value').in('key', Object.keys(defaultContent))
  if (error) throw error
  const next: Record<string, object> = { ...defaultContent }
  for (const row of (data || []) as { key: string; value: object | null }[]) {
    if (row.key in next && row.value) next[row.key] = { ...next[row.key], ...row.value }
  }
  return next as SiteContent
}

export async function saveContent<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
  const { error } = await supabase
    .from('site_content')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })
  if (error) throw error
}

export function useSiteData() {
  const [catalog, setCatalog] = useState<CatalogItem[]>(seedCatalog)
  const [content, setContent] = useState<SiteContent>(defaultContent)

  const refresh = useCallback(async () => {
    const [products, site] = await Promise.allSettled([
      supabase.from('products').select('*').eq('published', true).order('sort_order'),
      fetchContent(),
    ])
    if (products.status === 'fulfilled' && !products.value.error && products.value.data?.length) {
      setCatalog((products.value.data as ProductRow[]).map(fromProductRow))
    }
    if (site.status === 'fulfilled') setContent(site.value)
  }, [])

  // Load on start, and again whenever the visitor returns to the tab.
  useEffect(() => {
    void refresh()
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh() }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [refresh])

  return { catalog, content, refresh }
}
