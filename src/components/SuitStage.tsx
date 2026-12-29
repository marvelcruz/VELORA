import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { CatalogItem } from '../catalog'
import { Link } from '../router'
import { suitCloths, suitOptions, type SuitDetails } from '../suits'
import { SuitDrawing } from './SuitDrawing'

const count = suitCloths.length
const labels: Record<keyof SuitDetails, string> = { lapel: 'Lapel', buttons: 'Buttons', square: 'Pocket square' }

/** Lowest suit price in the catalog, so it follows the admin page. */
function startingPrice(looks: CatalogItem[]) {
  const prices = looks.map((look) => Number(look.priceTop.replace(/[^\d.]/g, ''))).filter((price) => price > 0)
  return prices.length ? `From $${Math.min(...prices).toLocaleString('en-CA')}` : ''
}

/** One suit at a time. The page takes its color from the chosen cloth. */
export function SuitStage({ looks }: { looks: CatalogItem[] }) {
  const [index, setIndex] = useState(0)
  const [details, setDetails] = useState<SuitDetails>({ lapel: 'Notch', buttons: 'Black', square: 'White' })
  const touch = useRef<number | null>(null)
  const suit = suitCloths[index]
  const light = suit.ink === 'light'
  const price = startingPrice(looks)
  const solid = light ? 'bg-white text-[#171719]' : 'bg-[#171719] text-white'

  const go = (next: number) => setIndex((next + count) % count)
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(index - 1)
    if (event.key === 'ArrowRight') go(index + 1)
  }
  // Shortest way round, so the suits loop in both directions.
  const offsetOf = (position: number) => {
    const raw = (position - index + count) % count
    return raw > count / 2 ? raw - count : raw
  }
  const request = `Suit in ${suit.name} (${suit.pattern.toLowerCase()}), ${details.lapel.toLowerCase()} lapel, ${details.buttons.toLowerCase()} buttons, pocket square: ${details.square.toLowerCase()}`

  return (
    <section aria-label="Suits" onKeyDown={onKey} style={{ backgroundColor: suit.background }} className={`suit-stage relative overflow-clip ${light ? 'text-white' : 'text-[#171719]'}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_42%,rgba(255,255,255,0.2),transparent_70%)]" />
      <div className="suit-layout relative mx-auto max-w-[1600px] px-5 pb-10 pt-8 sm:px-10 lg:px-16 lg:pb-12 lg:pt-14">
        <h1 style={{ gridArea: 'title' }} className="serif text-[clamp(2.7rem,4.6vw,5rem)] leading-[0.94] tracking-[-0.055em]">Cut from<br />your cloth.</h1>

        <div
          style={{ gridArea: 'suit' }}
          className="mt-6 self-center lg:mt-0"
          onTouchStart={(event) => { touch.current = event.touches[0].clientX }}
          onTouchEnd={(event) => {
            if (touch.current === null) return
            const distance = event.changedTouches[0].clientX - touch.current
            if (Math.abs(distance) > 45) go(index + (distance < 0 ? 1 : -1))
            touch.current = null
          }}
        >
          <div className="suit-frame">
            {suitCloths.map((item, position) => {
              const offset = offsetOf(position)
              return (
                <div key={item.name} aria-hidden={offset !== 0} className="suit-item" style={{ transform: `translateX(${offset * 70}%) scale(${offset ? 0.7 : 1})`, opacity: offset ? 0 : 1, visibility: offset ? 'hidden' : 'visible' }}>
                  {item.image ? <img src={item.image} alt={`${item.name} suit`} className="h-full w-full object-contain" /> : <SuitDrawing suit={item} details={details} className="block h-full w-full" />}
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ gridArea: 'controls' }} className="mt-6 flex items-center justify-center gap-3 sm:gap-5">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous cloth" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current"><ArrowLeft size={19} /></button>
          <div className="flex">
            {suitCloths.map((item, position) => (
              <button type="button" key={item.name} onClick={() => go(position)} aria-label={item.name} aria-pressed={position === index} className="flex h-11 w-10 items-center justify-center lg:w-11">
                <span style={{ backgroundColor: item.cloth }} className={`block rounded-full ring-1 ring-white/70 transition-all ${position === index ? 'h-7 w-7 outline outline-2 outline-offset-[3px] outline-current' : 'h-6 w-6'}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next cloth" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current"><ArrowRight size={19} /></button>
        </div>

        <div style={{ gridArea: 'info' }} className="mt-10 lg:self-end" aria-live="polite">
          <h2 className="serif text-[clamp(1.9rem,2.5vw,2.6rem)] leading-tight tracking-[-0.035em]">{suit.name}</h2>
          <p className="mt-3 max-w-[420px] text-base leading-7">{suit.description}</p>
          <dl className="mt-5 grid max-w-[420px] grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-base">
            <dt>Pattern</dt><dd className="font-medium">{suit.pattern}</dd>
            <dt>Front</dt><dd className="font-medium">Single-breasted, two buttons</dd>
            <dt>Pockets</dt><dd className="font-medium">Flap, with chest pocket</dd>
          </dl>
          {price && <p className="mt-6 text-2xl font-medium tracking-[-0.03em]">{price}</p>}
        </div>

        <div style={{ gridArea: 'options' }} className="mt-10 lg:mt-0 lg:self-end">
          <h2 className="text-lg font-medium tracking-[-0.02em]">Choose your details</h2>
          {(Object.keys(suitOptions) as (keyof SuitDetails)[]).map((key) => (
            <fieldset key={key} className="mt-6">
              <legend className="text-base">{labels[key]}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {suitOptions[key].map((option) => (
                  <button type="button" key={option} aria-pressed={details[key] === option} onClick={() => setDetails((current) => ({ ...current, [key]: option }))} className={`min-h-11 rounded-full border border-current px-5 text-sm font-medium ${details[key] === option ? solid : ''}`}>{option}</button>
                ))}
              </div>
            </fieldset>
          ))}
          <Link to={`/book?garment=Suit&look=${encodeURIComponent(request)}`} className={`mt-9 block rounded-full px-8 py-4 text-center text-base font-medium ${solid}`}>Book a fitting</Link>
        </div>
      </div>
    </section>
  )
}
