import { useId } from 'react'
import type { SuitCloth } from '../suits'

const body = 'M163 78 C142 93 114 100 90 112 C97 146 107 176 109 206 C113 246 120 268 116 306 C111 352 100 400 97 447 C124 456 158 458 181 450 C197 440 204 392 206 322 L200 306 Z'
const sleeve = 'M92 111 C70 119 61 146 55 194 C47 256 41 326 42 402 C52 411 74 412 85 405 C92 352 101 304 108 252 C113 216 107 164 92 111 Z'
const lapel = 'M163 78 C154 86 150 94 147 106 L119 141 L146 151 L131 165 C146 214 172 266 201 308 C197 236 184 146 171 90 Z'

/** Placeholder suit on a hanger, drawn in the chosen cloth. */
export function SuitDrawing({ suit, className = '' }: { suit: SuitCloth; className?: string }) {
  const id = useId().replace(/:/g, '')
  const fill = `url(#${id}-cloth)`
  const half = (over: boolean) => (
    <g>
      <path d={sleeve} fill={fill} /><path d={sleeve} fill={`url(#${id}-sleeve)`} />
      <path d="M88 118 C101 160 107 214 103 262" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="1.6" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={79 - i * 0.8} cy={372 + i * 8} r="2.3" fill="#000" fillOpacity=".55" />)}
      <path d={body} fill={fill} /><path d={body} fill={`url(#${id}-body)`} />
      <path d="M137 206 C141 256 144 300 141 336" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.3" />
      <path d="M111 338 L166 345 L165 359 L110 352 Z" fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />
      {over && <path d="M121 197 L150 190 L151 198 L122 205 Z" fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />}
      <path d={lapel} fill="#000" fillOpacity=".3" transform="translate(-3 4)" />
      <path d={lapel} fill={fill} /><path d={lapel} fill="#fff" fillOpacity=".07" stroke="#000" strokeOpacity=".4" strokeWidth="1.1" />
      <path d="M147 106 L146 151" stroke="#000" strokeOpacity=".35" strokeWidth="1.1" />
    </g>
  )
  return (
    <svg viewBox="0 0 400 480" role="img" aria-label={`Drawing of a ${suit.name.toLowerCase()} suit jacket on a hanger`} className={className}>
      <defs>
        <pattern id={`${id}-cloth`} width={suit.weave === 'check' ? 30 : suit.weave === 'pinstripe' ? 11 : 8} height={suit.weave === 'check' ? 30 : 8} patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={suit.cloth} />
          {suit.weave === 'plain' && <path d="M0 2h4M4 6h4" stroke={suit.thread} strokeOpacity=".35" strokeWidth=".8" />}
          {suit.weave === 'pinstripe' && <path d="M5.5 0v8" stroke={suit.thread} strokeOpacity=".7" strokeWidth=".9" />}
          {suit.weave === 'herringbone' && <path d="M0 4L4 0L8 4M0 8L4 4L8 8" fill="none" stroke={suit.thread} strokeOpacity=".6" strokeWidth="1" />}
          {suit.weave === 'check' && <path d="M8 0v30M12 0v30M0 8h30M0 12h30" stroke={suit.thread} strokeOpacity=".45" strokeWidth="1" />}
        </pattern>
        <linearGradient id={`${id}-body`}><stop offset="0" stopOpacity=".34" /><stop offset=".3" stopColor="#fff" stopOpacity=".09" /><stop offset=".7" stopOpacity=".02" /><stop offset="1" stopOpacity=".22" /></linearGradient>
        <linearGradient id={`${id}-sleeve`}><stop offset="0" stopOpacity=".3" /><stop offset=".45" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopOpacity=".42" /></linearGradient>
        <linearGradient id={`${id}-wood`} x2="0" y2="1"><stop stopColor="#c99a63" /><stop offset="1" stopColor="#8a5f34" /></linearGradient>
      </defs>
      <path d="M200 62 V40 C200 30 214 30 214 18 C214 4 192 2 188 15" fill="none" stroke="#b9b3a6" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M200 56 C178 62 156 76 126 96 L134 106 C160 92 180 86 200 86 C220 86 240 92 266 106 L274 96 C244 76 222 62 200 56 Z" fill={`url(#${id}-wood)`} />
      <path d="M160 80 C186 94 214 94 240 80 L222 220 L201 312 L178 220 Z" fill="#241d1a" />
      <path d="M165 84 C186 98 214 98 235 84 L220 214 L201 308 L180 214 Z" fill="#f1eee7" />
      <path d="M192 106 L208 106 L212 122 L215 260 L201 300 L187 260 L188 122 Z" fill={suit.tie} />
      <path d="M190 104 L210 104 L207 123 L193 123 Z" fill={suit.tie} /><path d="M193 123 L207 123" stroke="#000" strokeOpacity=".35" />
      <path d="M165 82 L176 78 L200 105 L182 130 Z M235 82 L224 78 L200 105 L218 130 Z" fill="#fff" stroke="#000" strokeOpacity=".16" />
      {half(false)}
      <g transform="translate(400 0) scale(-1 1)">{half(true)}</g>
      <circle cx="199" cy="316" r="4.6" fill="#15120f" /><circle cx="198" cy="315" r="1.4" fill="#fff" fillOpacity=".5" />
      <circle cx="199" cy="352" r="4.6" fill="#15120f" /><circle cx="198" cy="351" r="1.4" fill="#fff" fillOpacity=".5" />
    </svg>
  )
}
