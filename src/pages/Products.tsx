import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { itemsFor, subsectionConfig, type CatalogItem, type ProductKind } from '../catalog'
import { Media } from '../components/Media'
import { SuitStage } from '../components/SuitStage'
import type { MediaItem, SiteContent } from '../content'
import { Link } from '../router'

const titles: Record<ProductKind, string> = { men: 'Men', women: 'Women', accessories: 'Accessories' }

export function Products({ section, sub, catalog, content }: { section: ProductKind; sub?: string; catalog: CatalogItem[]; content: SiteContent }) {
  // Hide categories with nothing published, but keep the one being viewed.
  const categories = subsectionConfig[section].filter((item) => item.id === sub || itemsFor(catalog, section, item.id).length > 0)
  const category = categories.find((item) => item.id === sub) || categories[0] || subsectionConfig[section][0]
  const looks = itemsFor(catalog, section, category.id)

  const stage = section === 'men' && category.id === 'suits'

  return (
    <div className="bg-[#f6f4ef] pt-[72px]">
      <nav aria-label={`${titles[section]} categories`} className="sticky top-[72px] z-30 border-b border-black/10 bg-[#f6f4ef]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center gap-7 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:px-8">
          {categories.map((item) => (
            <Link key={item.id} to={`/${section}/${item.id}`} aria-current={item.id === category.id ? 'page' : undefined} className={`shrink-0 border-b pb-1 text-sm ${item.id === category.id ? 'border-black' : 'border-transparent text-black/60 hover:text-black'}`}>{item.label}</Link>
          ))}
        </div>
      </nav>
      {stage && <SuitStage looks={looks} />}
      {looks.length
        ? <LookViewer key={`${section}/${category.id}`} looks={looks} category={category.label} extra={content.product_media.items} Title={stage ? 'h2' : 'h1'} />
        : !stage && (
          <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
            <h1 className="serif text-5xl tracking-[-0.05em]">{category.label}</h1>
            <p className="mt-4 max-w-md text-black/65">No looks to show here yet. Tell us what you have in mind and we can talk it through.</p>
            <Link to="/book" className="mt-7 rounded-full bg-[#171719] px-7 py-3.5 text-sm font-medium text-white">Book a fitting</Link>
          </div>
        )}
    </div>
  )
}

function LookViewer({ looks, category, extra, Title }: { looks: CatalogItem[]; category: string; extra: Record<string, MediaItem[]>; Title: 'h1' | 'h2' }) {
  const [lookIndex, setLookIndex] = useState(0)
  const [mediaIndex, setMediaIndex] = useState(0)
  const viewer = useRef<HTMLElement>(null)
  const look = looks[Math.min(lookIndex, looks.length - 1)]
  const media: MediaItem[] = [{ url: look.imageUrl, type: 'image' }, ...(extra[look.id] || [])]
  const shown = media[Math.min(mediaIndex, media.length - 1)]
  const select = (index: number) => { setLookIndex((index + looks.length) % looks.length); setMediaIndex(0) }

  return (
    <>
      <section ref={viewer} className="mx-auto grid max-w-[1600px] scroll-mt-[125px] lg:min-h-[720px] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="order-2 flex items-center px-6 py-14 sm:px-10 lg:order-1 lg:px-16">
          <div className="w-full max-w-[600px]">
            <Title className="serif text-[clamp(3rem,5.4vw,6.4rem)] leading-[0.9] tracking-[-0.06em]">{look.label}</Title>
            <p className="mt-7 max-w-[500px] text-base leading-7 text-black/70">{look.description}</p>
            {look.priceTop && <p className="mt-6 text-base font-medium">{look.priceTop} <span className="font-normal text-black/60">{look.priceBottom}</span></p>}
            <Link to={`/book?look=${encodeURIComponent(look.name)}`} className="mt-8 inline-block rounded-full bg-[#171719] px-7 py-3.5 text-sm font-medium text-white">Book a fitting</Link>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative h-[68svh] min-h-[460px] overflow-hidden bg-[#ded9cf] lg:h-[720px]">
            <Media item={shown} alt={look.name} eager className="absolute inset-0 h-full w-full object-cover object-top" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            {looks.length > 1 && (
              <>
                <button type="button" onClick={() => select(lookIndex - 1)} aria-label="Previous look" className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => select(lookIndex + 1)} aria-label="Next look" className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white"><ArrowRight size={18} /></button>
              </>
            )}
            <p className="absolute bottom-6 left-6 whitespace-pre-line text-[18px] leading-6 text-white">{look.caption}</p>
          </div>
          {media.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-2" aria-label="More photos and videos">
              {media.map((item, index) => (
                <button type="button" key={item.url + index} onClick={() => setMediaIndex(index)} aria-label={`Show ${item.type} ${index + 1}`} aria-pressed={index === mediaIndex} className={`h-24 w-20 shrink-0 overflow-hidden border-2 ${index === mediaIndex ? 'border-black' : 'border-transparent'}`}>
                  {item.type === 'video' ? <video src={item.url} muted playsInline preload="metadata" className="h-full w-full object-cover" /> : <img src={item.url} alt="" className="h-full w-full object-cover object-top" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {looks.length > 1 && (
        <section className="bg-white px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-[1540px]">
            <h2 className="serif text-[clamp(2.3rem,3.8vw,4.2rem)] tracking-[-0.05em]">More {category.toLowerCase()}</h2>
            <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {looks.map((item, index) => (
                <button type="button" key={item.id} aria-pressed={index === lookIndex} onClick={() => { select(index); viewer.current?.scrollIntoView({ behavior: 'smooth' }) }} className="text-left">
                  <img src={item.imageUrl} alt="" loading="lazy" className={`aspect-[0.78] w-full border-2 bg-[#eeeae2] object-cover object-top ${index === lookIndex ? 'border-black' : 'border-transparent'}`} />
                  <span className="mt-3 block text-[16px] font-medium tracking-[-0.025em]">{item.label}</span>
                  <span className="mt-1 block text-sm text-black/60">{item.priceTop}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
