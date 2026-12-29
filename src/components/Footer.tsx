import type { SiteContent } from '../content'
import { Link } from '../router'

const columns = [
  { title: 'Tailoring', links: [['Suits', '/men/suits'], ['Shirts', '/men/shirts'], ['Tuxedos', '/men/tuxedos'], ['Overcoats', '/men/overcoats'], ['Women', '/women'], ['Weddings', '/weddings']] },
  { title: 'Rivaado', links: [['About', '/about'], ['How it works', '/how-it-works'], ['Accessories', '/accessories'], ['Fabric samples', '/samples']] },
]

export function Footer({ business }: { business: SiteContent['business'] }) {
  const socials = ([['Instagram', business.instagram], ['Facebook', business.facebook], ['TikTok', business.tiktok]] as const).filter(([, url]) => /^https?:\/\//.test(url))
  return (
    <footer className="bg-[#171719] px-5 text-white sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1540px] gap-12 py-16 lg:grid-cols-[1.5fr_.7fr_.7fr_.9fr] lg:py-20">
        <div>
          <h2 className="serif max-w-[460px] text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.96] tracking-[-0.05em]">Made around you, in Calgary.</h2>
          <Link to="/book" className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#171719]">Book a fitting</Link>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-xs font-semibold text-white/60">{column.title}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {column.links.map(([label, to]) => <li key={to}><Link to={to} className="hover:text-white hover:underline">{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-xs font-semibold text-white/60">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {business.email && <li><a href={`mailto:${business.email}`} className="hover:text-white hover:underline">{business.email}</a></li>}
            {business.phone && <li><a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`} className="hover:text-white hover:underline">{business.phone}</a></li>}
            {socials.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">{label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1540px] flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
        <span>Copyright {new Date().getFullYear()} RIVAADO</span>
        <a href="https://triskelion.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">Website by Triskelion Inc.</a>
      </div>
    </footer>
  )
}
