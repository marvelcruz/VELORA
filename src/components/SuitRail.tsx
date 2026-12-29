import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from '../router'
import { suitCloths } from '../suits'
import { SuitDrawing } from './SuitDrawing'

const count = suitCloths.length

/** Suits on a tailor's rail. The page takes its color from the chosen cloth. */
export function SuitRail() {
  const [index, setIndex] = useState(0)
  const [moved, setMoved] = useState(0)
  const touch = useRef<number | null>(null)
  const suit = suitCloths[index]
  const light = suit.ink === 'light'

  const go = (next: number) => {
    const target = (next + count) % count
    if (target === index) return
    setIndex(target)
    setMoved((value) => value + 1)
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(index - 1)
    if (event.key === 'ArrowRight') go(index + 1)
  }
  // Shortest distance around the rail, so it loops in both directions.
  const offsetOf = (position: number) => {
    const raw = (position - index + count) % count
    return raw > count / 2 ? raw - count : raw
  }

  return (
    <section
      aria-label="Suit cloths"
      onKeyDown={onKey}
      onTouchStart={(event) => { touch.current = event.touches[0].clientX }}
      onTouchEnd={(event) => {
        if (touch.current === null) return
        const distance = event.changedTouches[0].clientX - touch.current
        if (Math.abs(distance) > 45) go(index + (distance < 0 ? 1 : -1))
        touch.current = null
      }}
      style={{ backgroundColor: suit.background }}
      className={`suit-rail relative overflow-hidden ${light ? 'text-white' : 'text-[#171719]'}`}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_42%,rgba(255,255,255,0.2),transparent_70%)]" />
      <div className="suit-stage relative mx-auto max-w-[1600px]">
        <div aria-hidden="true" className="suit-bar absolute inset-x-[-50vw] h-[5px] bg-gradient-to-b from-[#e9e2d2] to-[#8d8676]" />
        {suitCloths.map((item, position) => {
          const offset = offsetOf(position)
          return (
            <div key={item.name} aria-hidden={offset !== 0} className="suit-item" style={{ transform: `translateX(calc(-50% + ${offset} * var(--step))) scale(${offset ? 0.72 : 1})`, opacity: Math.abs(offset) > 1 ? 0 : 1, zIndex: offset ? 0 : 1 }}>
              <div key={offset === 0 ? moved : 'rest'} className={offset === 0 && moved ? 'suit-sway' : ''}>
                {item.image ? <img src={item.image} alt={`${item.name} suit`} className="h-full w-full object-contain" /> : <SuitDrawing suit={item} className="block h-full w-full" />}
              </div>
            </div>
          )
        })}

        <div className="suit-title pointer-events-none absolute left-5 z-10 sm:left-10 lg:left-16">
          <h1 className="serif text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.055em]">Cut from <br className="lg:hidden" />your cloth.</h1>
        </div>

        <div className="suit-panel absolute inset-x-5 bottom-7 z-10 sm:inset-x-10 lg:inset-x-16 lg:bottom-12 lg:flex lg:items-end lg:justify-between">
          <div className="flex items-end justify-between gap-5 lg:block">
            <div aria-live="polite">
              <p className="serif text-[clamp(1.7rem,2.4vw,2.5rem)] leading-tight tracking-[-0.035em]">{suit.name}</p>
              <p className="mt-1 text-base">{suit.note}</p>
            </div>
            <Link to={`/book?garment=Suit&look=${encodeURIComponent(`Suit in ${suit.name}`)}`} className={`shrink-0 rounded-full px-6 py-3.5 text-sm font-medium lg:mt-6 lg:inline-block lg:px-8 lg:py-4 lg:text-base ${light ? 'bg-white text-[#171719]' : 'bg-[#171719] text-white'}`}>Book a fitting</Link>
          </div>
          <div className="mt-5 flex items-center justify-between gap-2 lg:mt-0 lg:gap-7">
            <div className="-ml-1 flex sm:gap-1">
              {suitCloths.map((item, position) => (
                <button type="button" key={item.name} onClick={() => go(position)} aria-label={item.name} aria-pressed={position === index} className="flex h-11 w-9 items-center justify-center lg:w-11">
                  <span style={{ backgroundColor: item.cloth }} className={`block rounded-full ring-1 ring-white/70 transition-all ${position === index ? 'h-8 w-8 outline outline-2 outline-offset-[3px] outline-current' : 'h-6 w-6'}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous cloth" className="flex h-12 w-12 items-center justify-center rounded-full border border-current"><ArrowLeft size={19} /></button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next cloth" className="flex h-12 w-12 items-center justify-center rounded-full border border-current"><ArrowRight size={19} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
