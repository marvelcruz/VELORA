import { useState } from 'react'
import { itemsFor, type CatalogItem } from '../catalog'
import { Media } from '../components/Media'
import type { SiteContent } from '../content'
import { fabrics } from '../fabrics'
import { Link } from '../router'

const title = 'serif text-[clamp(3rem,6vw,6.6rem)] leading-[0.92] tracking-[-0.055em]'
const bookButton = 'inline-block rounded-full bg-[#171719] px-7 py-3.5 text-sm font-medium text-white'

const milestones = [
  ['1956', 'Custom suit tailoring begins.'],
  ['1964', 'Sunshine Tailors becomes the family house of fit.'],
  ['1978', 'The next generation learns the craft by hand.'],
  ['2012', 'Rivaado becomes a sharper modern identity.'],
  ['2022', 'Rivaado Bespoke Wear arrives in Calgary.'],
]

export function About({ content }: { content: SiteContent }) {
  return (
    <div className="bg-[#ebe7dc] px-5 pb-20 pt-[140px] sm:px-10 lg:pt-[170px]">
      <div className="mx-auto max-w-[1300px]">
        <h1 className={`${title} max-w-[1000px]`}>Seventy years of cloth, cut and quiet confidence.</h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-black/70">Rivaado is built from family craft, precise measurement and modern luxury. The garment is the product, but presence is the outcome.</p>
        {content.media.about && <Media item={content.media.about} alt="The Rivaado house" className="mt-12 max-h-[720px] w-full object-cover" />}
        <ol className="mt-16 grid gap-8 border-t border-black/20 pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {milestones.map(([year, body]) => <li key={year}><p className="text-3xl font-semibold tracking-[-0.03em]">{year}</p><p className="mt-3 text-base leading-7 text-black/70">{body}</p></li>)}
        </ol>
        <Link to="/book" className={`${bookButton} mt-14`}>Book a fitting</Link>
      </div>
    </div>
  )
}

export function HowItWorks({ content }: { content: SiteContent }) {
  const { step1, step2, step3, title: processTitle } = content.home_process
  const steps = [
    [step1, 'Tell us what the garment is for and look through the styles and fabrics. If you have photos of something you like, bring them.'],
    [step2, 'At your fitting we take your measurements and talk about how you want the garment to sit and move.'],
    [step3, 'Choose the parts that make it yours, such as buttons, pocket styles, lining colors and accessories.'],
  ]
  return (
    <div className="bg-[#f6f4ef] px-5 pb-20 pt-[140px] sm:px-10 lg:pt-[170px]">
      <div className="mx-auto max-w-[1300px]">
        <h1 className={`${title} max-w-[1000px]`}>{processTitle}</h1>
        <ol className="mt-16">
          {steps.map(([name, body], index) => (
            <li key={index} className="grid gap-4 border-t border-black/20 py-10 md:grid-cols-[80px_1fr_1fr]">
              <span className="text-2xl text-black/60">{index + 1}</span>
              <h2 className="serif text-4xl tracking-[-0.04em]">{name}</h2>
              <p className="max-w-lg text-base leading-7 text-black/70">{body}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-6 border-t border-black/20 pt-10">
          <Link to="/book" className={bookButton}>Book a fitting</Link>
          <Link to="/samples" className="border-b border-black/60 pb-1 text-sm">Browse fabric samples</Link>
        </div>
      </div>
    </div>
  )
}

export function Weddings({ content, catalog }: { content: SiteContent; catalog: CatalogItem[] }) {
  const looks = [...itemsFor(catalog, 'men', 'tuxedos'), ...itemsFor(catalog, 'men', 'ceremonial'), ...itemsFor(catalog, 'women', 'dresses')]
  return (
    <div className="bg-[#f6f4ef] pt-[72px]">
      <section className="mx-auto grid max-w-[1600px] lg:min-h-[720px] lg:grid-cols-2">
        <div className="flex items-center px-6 py-16 sm:px-10 lg:px-16">
          <div>
            <h1 className={title}>Dressed for the day itself.</h1>
            <p className="mt-8 max-w-md text-lg leading-8 text-black/70">Tuxedos, ceremonial wear and occasion pieces for the couple, the party and the family. Tell us your date first, so we can plan the fittings around it.</p>
            <Link to="/book?occasion=Wedding" className={`${bookButton} mt-8`}>Book a wedding fitting</Link>
          </div>
        </div>
        {content.media.weddings && <div className="relative min-h-[520px]"><Media item={content.media.weddings} alt="Rivaado formalwear" eager className="absolute inset-0 h-full w-full object-cover object-top" /></div>}
      </section>
      {looks.length > 0 && (
        <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1540px]">
            <h2 className="serif text-[clamp(2.6rem,4.4vw,5rem)] tracking-[-0.05em]">Looks for the occasion</h2>
            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4">
              {looks.map((look) => (
                <Link key={look.id} to={`/${look.section}/${look.subsection}`}>
                  <img src={look.imageUrl} alt="" loading="lazy" className="aspect-[0.78] w-full object-cover object-top" />
                  <span className="mt-3 block text-[16px] font-medium">{look.label}</span>
                  <span className="mt-1 block text-sm text-black/60">{look.priceTop}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export function Samples() {
  const [chosen, setChosen] = useState<string[]>([])
  const toggle = (name: string) => setChosen((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  const request = `/book?garment=${encodeURIComponent('Fabric samples')}${chosen.length ? `&fabrics=${encodeURIComponent(chosen.join(', '))}` : ''}`
  return (
    <div className="bg-white px-5 pb-32 pt-[140px] sm:px-10 lg:pt-[170px]">
      <div className="mx-auto max-w-[1300px]">
        <h1 className={title}>Feel the cloth first.</h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-black/70">Choose the fabrics you want to see, then send us your request. The full set of 16 samples is $5, shipping included.</p>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {fabrics.map((fabric) => {
            const on = chosen.includes(fabric.name)
            return (
              <button type="button" key={fabric.name} aria-pressed={on} onClick={() => toggle(fabric.name)} className="text-left">
                <img src={fabric.image} alt="" loading="lazy" className={`aspect-[1.2] w-full rounded-lg object-cover outline outline-2 outline-offset-2 ${on ? 'outline-black' : 'outline-transparent'}`} />
                <span className="mt-3 flex justify-between gap-3 text-base font-medium"><span>{fabric.name}</span><span className="text-sm">{on ? 'Chosen' : ''}</span></span>
                <span className="text-sm text-black/60">{fabric.kind}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-5 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between gap-4">
          <span className="text-sm" aria-live="polite">{chosen.length ? `${chosen.length} chosen` : 'No fabrics chosen'}</span>
          <Link to={request} className={bookButton}>{chosen.length ? 'Request these' : 'Request the full set'}</Link>
        </div>
      </div>
    </div>
  )
}

export function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-start justify-center px-6 pt-[72px] sm:px-16">
      <h1 className={title}>We can’t find that page.</h1>
      <Link to="/" className={`${bookButton} mt-8`}>Go to the homepage</Link>
    </div>
  )
}
