import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Media } from '../components/Media'
import { itemsFor, type CatalogItem, type ProductKind } from '../catalog'
import type { SiteContent } from '../content'
import { fabrics } from '../fabrics'
import { Link } from '../router'

const wardrobe: { label: string; section: ProductKind; sub: string; span: string }[] = [
  { label: 'Suits', section: 'men', sub: 'suits', span: 'lg:col-span-7 lg:row-span-2' },
  { label: 'Shirts', section: 'men', sub: 'shirts', span: 'lg:col-span-5' },
  { label: 'Overcoats', section: 'men', sub: 'overcoats', span: 'lg:col-span-5' },
  { label: 'Tuxedos', section: 'men', sub: 'tuxedos', span: 'lg:col-span-4' },
  { label: 'Women', section: 'women', sub: 'pantsuits', span: 'lg:col-span-4' },
  { label: 'Accessories', section: 'accessories', sub: 'ties', span: 'lg:col-span-4' },
]

function useIsPhone() {
  const query = '(max-width: 699px)'
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setPhone(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return phone
}

const heading = 'serif font-normal leading-[0.93] tracking-[-0.055em]'

export function Home({ content, catalog }: { content: SiteContent; catalog: CatalogItem[] }) {
  const phone = useIsPhone()
  const { home_hero: hero, home_house: house, home_process: process, media, gallery, reviews } = content
  const heroMedia = (phone ? media.hero_mobile : media.hero_desktop) || media.hero_desktop || media.hero_mobile
  const heroPoster = heroMedia?.url.startsWith('/video/rivaado-hero') ? (phone ? '/video/rivaado-hero-poster-mobile.jpg' : '/video/rivaado-hero-poster.jpg') : undefined

  return (
    <>
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-black text-white">
        {heroMedia && <Media item={heroMedia} poster={heroPoster} eager className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.34),rgba(0,0,0,0.02)_42%,rgba(0,0,0,0.64))]" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-10 lg:px-14 lg:pb-12">
          <p className="mb-5 text-[11px] font-semibold tracking-[0.24em] text-white/80">{hero.eyebrow}</p>
          <h1 className="hero-copy-title serif max-w-[980px] text-[clamp(3.4rem,8vw,8.4rem)] leading-[0.86] tracking-[-0.06em]">{hero.title}</h1>
          <p className="hero-copy-subtitle mt-6 max-w-2xl text-sm font-medium leading-6 text-white/90 sm:text-lg">{hero.subtitle}</p>
          <div className="hero-copy-cta mt-7 flex flex-wrap gap-3">
            <Link to="/book" className="rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#171719]">Book a fitting</Link>
            <Link to="/men/suits" className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/10 px-6 py-3.5 text-sm font-medium backdrop-blur-sm hover:bg-white hover:text-black">{hero.cta} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#efece5]">
        <div className="mx-auto grid max-w-[1600px] lg:min-h-[760px] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex items-center px-6 py-20 sm:px-10 lg:px-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-black/60">{house.eyebrow}</p>
              <h2 className={`${heading} mt-5 max-w-[640px] text-[clamp(3rem,5.4vw,6.4rem)]`}>{house.title}</h2>
              <p className="mt-8 max-w-[470px] text-base leading-7 text-black/70">{house.body}</p>
              <Link to="/about" className="mt-7 inline-flex items-center gap-3 border-b border-black/60 pb-1 text-sm font-medium">{house.cta} <ArrowRight size={16} strokeWidth={1.4} /></Link>
            </div>
          </div>
          {media.house && <div className="relative min-h-[520px]"><Media item={media.house} alt="Rivaado tailoring" className="absolute inset-0 h-full w-full object-cover object-top" /></div>}
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1540px]">
          <h2 className={`${heading} text-[clamp(2.8rem,5vw,5.8rem)]`}>Bespoke from<br />head to toe</h2>
          <div className="mt-10 grid auto-rows-[260px] gap-3 sm:grid-cols-2 lg:auto-rows-[310px] lg:grid-cols-12">
            {wardrobe.map((tile) => {
              // Uses the first published look in each category, so it follows the catalog.
              const look = itemsFor(catalog, tile.section, tile.sub)[0] || catalog.find((item) => item.section === tile.section)
              return (
                <Link key={tile.label} to={tile.section === 'men' ? `/men/${tile.sub}` : `/${tile.section}`} className={`group relative overflow-hidden bg-[#3a3835] ${tile.span}`}>
                  {look && <img src={look.imageUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white sm:p-6">
                    <span className="text-[21px] font-medium tracking-[-0.03em]">{tile.label}</span><ArrowRight size={20} strokeWidth={1.4} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#171719] px-5 py-16 text-white sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1540px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-white/60">{process.eyebrow}</p>
            <h2 className={`${heading} mt-4 text-[clamp(3rem,5.3vw,6.2rem)]`}>{process.title}</h2>
          </div>
          <div>
            <ol className="grid border-t border-white/20 sm:grid-cols-3">
              {[process.step1, process.step2, process.step3].map((step, index) => (
                <li key={index} className="border-b border-white/15 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
                  <span className="text-sm text-white/60">{index + 1}</span>
                  <span className="mt-3 block text-[20px] leading-6 tracking-[-0.025em]">{step}</span>
                </li>
              ))}
            </ol>
            <Link to="/how-it-works" className="mt-7 inline-block border-b border-white/70 pb-1 text-sm">See how it works</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div className="min-w-0">
            <h2 className="text-[clamp(2.6rem,4.65vw,5rem)] font-normal leading-[1.02] tracking-[-0.05em]">High-tech tailoring for every body</h2>
            <p className="mt-8 max-w-[31rem] text-base leading-8 text-black/75">When your clothes are made with care, you can feel it. Before our tailors cut your piece, RIVAADO brings your measurements, cloth and finishing details together so the fit is considered from the very first step.</p>
            <Link to="/samples" className="mt-8 inline-block rounded-full border border-black/55 px-7 py-3 text-sm font-medium hover:bg-[#171719] hover:text-white">Browse fabrics</Link>
          </div>
          <div className="min-w-0">
            {media.tailoring
              ? <Media item={media.tailoring} alt="Rivaado tailoring" className="aspect-[4/3] w-full rounded-[1.35rem] object-cover sm:aspect-[1.62]" />
              : <div className="grid aspect-[4/3] grid-cols-4 gap-2 overflow-hidden rounded-[1.35rem] sm:aspect-[1.62]">{fabrics.slice(0, 12).map((fabric) => <img key={fabric.name} src={fabric.image} alt={`${fabric.name} ${fabric.kind} fabric`} loading="lazy" className="h-full w-full object-cover" />)}</div>}
          </div>
        </div>
      </section>

      {gallery.items.length > 0 && (
        <section className="bg-[#f3f0e9] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1540px]">
            <h2 className={`${heading} text-[clamp(3rem,5vw,5.8rem)]`}>Outfit ideas</h2>
            <p className="mt-5 max-w-[470px] text-base leading-7 text-black/70">Looks and details from the RIVAADO world.</p>
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {gallery.items.map((item, index) => (
                <figure key={item.url + index}>
                  <Media item={item} alt={item.caption || `Rivaado outfit idea ${index + 1}`} className="aspect-[3/4] w-full bg-black/5 object-cover object-top" />
                  {item.caption && <figcaption className="mt-2 text-sm text-black/70">{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1540px] gap-4 lg:grid-cols-2">
          {([
            [media.material, 'Our planet appreciates it', 'Thoughtful pieces are designed to be worn, cared for and kept.', 'Learn how it’s made', '/how-it-works'],
            [media.lasting, 'Looks that last', 'From durable fabrics to careful tailoring, every piece is made to stand up to repeat wear.', 'See fabric samples', '/samples'],
          ] as const).map(([item, title, body, cta, to]) => (
            <article key={title} className="relative min-h-[560px] overflow-hidden bg-[#3a3835] text-white">
              {item && <Media item={item} className="absolute inset-0 h-full w-full object-cover object-top" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                <h2 className={`${heading} max-w-[500px] text-[clamp(2.6rem,4.2vw,4.8rem)]`}>{title}</h2>
                <p className="mt-5 max-w-[500px] text-base leading-7 text-white/85">{body}</p>
                <Link to={to} className="mt-6 inline-block border-b border-white/70 pb-1 text-sm">{cta}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {reviews.items.length > 0 && (
        <section className="bg-[#f6f4ef] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1540px]">
            <h2 className={`${heading} text-[clamp(2.8rem,4.8vw,5.4rem)]`}>From our clients</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {reviews.items.map((review, index) => (
                <figure key={index} className="border border-black/10 bg-white p-7 sm:p-8">
                  <blockquote className="whitespace-pre-line text-base leading-7">{review.text}</blockquote>
                  <figcaption className="mt-6 text-sm font-medium">{review.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#8f4836] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1540px]">
          <h2 className={`${heading} max-w-[900px] text-[clamp(3rem,6vw,7rem)]`}>Made to your specifications</h2>
          <p className="mt-7 max-w-[520px] text-base leading-7 text-white/90">From fabrics and buttons to pocket styles and lining colors, your garment starts with a conversation.</p>
          <Link to="/book" className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#171719]">Book a fitting</Link>
        </div>
      </section>
    </>
  )
}
