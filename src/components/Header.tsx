import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from '../router'

const links = [
  { label: 'Suits', to: '/men/suits' },
  { label: 'Weddings', to: '/weddings' },
  { label: 'Women', to: '/women' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
]
const moreLinks = [
  { label: 'All menswear', to: '/men' },
  { label: 'Fabric samples', to: '/samples' },
]

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overHero = path === '/' && !scrolled

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.max(window.innerHeight, 620) - 90)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [path])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 h-[72px] border-b transition-colors duration-300 ${overHero ? 'border-white/15 bg-black/10 text-white backdrop-blur-[2px]' : 'border-black/10 bg-white/95 text-[#171719] backdrop-blur-md'}`}>
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex flex-1 items-center">
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="flex h-11 w-11 items-center lg:hidden">
              <Menu size={25} strokeWidth={1.5} />
            </button>
            <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-6">
              {links.map((link) => (
                <Link key={link.to} to={link.to} aria-current={path === link.to ? 'page' : undefined} className={`whitespace-nowrap border-b pb-0.5 text-[13px] xl:text-[14px] font-medium tracking-[-0.01em] ${path === link.to ? 'border-current' : 'border-transparent hover:border-current'}`}>{link.label}</Link>
              ))}
            </nav>
          </div>
          <Link to="/" aria-label="Rivaado home" className="text-[25px] font-semibold tracking-[-0.055em]">Rivaado</Link>
          <div className="flex flex-1 justify-end">
            <Link to="/book" className={`whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-medium sm:px-6 ${overHero ? 'bg-white text-[#171719]' : 'bg-[#171719] text-white'}`}>
              Book<span className="hidden sm:inline"> a fitting</span>
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-white px-6 pb-10 text-[#171719] lg:hidden">
          <div className="flex h-[72px] shrink-0 items-center">
            <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center"><X size={28} strokeWidth={1.4} /></button>
          </div>
          <nav aria-label="Main" className="mt-6 flex flex-col gap-6">
            {links.map((link) => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-[30px] leading-none tracking-[-0.045em]">{link.label}</Link>)}
          </nav>
          <nav aria-label="More" className="mt-10 flex flex-col gap-5 border-t border-black/10 pt-8 text-[18px] text-black/65">
            {moreLinks.map((link) => <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>{link.label}</Link>)}
          </nav>
          <Link to="/book" onClick={() => setOpen(false)} className="mt-10 rounded-full bg-[#171719] px-7 py-4 text-center text-base font-medium text-white">Book a fitting</Link>
        </div>
      )}
    </>
  )
}
