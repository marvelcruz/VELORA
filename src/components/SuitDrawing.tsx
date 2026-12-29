import { useId } from 'react'
import type { SuitCloth, SuitDetails } from '../suits'

const body = 'M163 78 C142 93 114 100 90 112 C97 146 107 176 109 206 C113 246 120 268 116 306 C111 352 100 400 97 447 C124 456 158 458 181 450 C197 440 204 392 206 322 L200 306 Z'
const sleeve = 'M92 111 C70 119 61 146 55 194 C47 256 41 326 42 402 C52 411 74 412 85 405 C92 352 101 304 108 252 C113 216 107 164 92 111 Z'
const lapels = {
  Notch: 'M163 78 C154 86 150 94 147 106 L119 141 L146 151 L131 165 C146 214 172 266 201 308 C197 236 184 146 171 90 Z',
  Peak: 'M163 78 C154 86 150 94 147 106 L132 137 L140 151 L113 143 C131 205 169 262 201 308 C197 236 184 146 171 90 Z',
}
const seams = { Notch: 'M147 106 L146 151', Peak: 'M147 106 L139 151' }
const stitches = { Notch: 'M136 167 C151 214 174 262 197 298', Peak: 'M120 149 C139 206 171 258 197 298' }
const buttonColors = { Black: '#15120f', Horn: '#a5794c', Brass: '#d9b45a' }

/** Placeholder suit, drawn in the chosen cloth and details. */
export function SuitDrawing({ suit, details, className = '' }: { suit: SuitCloth; details: SuitDetails; className?: string }) {
  const id = useId().replace(/:/g, '')
  const fill = `url(#${id}-cloth)`
  const lapel = lapels[details.lapel]
  const button = buttonColors[details.buttons]
  const half = (over: boolean) => (
    <g>
      <path d={sleeve} fill={fill} /><path d={sleeve} fill={`url(#${id}-sleeve)`} />
      <path d="M88 118 C101 160 107 214 103 262" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="1.6" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={79 - i * 0.8} cy={372 + i * 8} r="2.5" fill={button} stroke="#000" strokeOpacity=".6" strokeWidth=".7" />)}
      <path d={body} fill={fill} /><path d={body} fill={`url(#${id}-body)`} />
      <path d="M137 206 C141 256 144 300 141 336" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.3" />
      <path d="M111 338 L166 345 L165 359 L110 352 Z" fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />
      {over && details.square !== 'None' && <path d="M115 211 L120 192 L127 203 L133 188 L139 206 Z" fill={details.square === 'White' ? '#f7f4ec' : suit.tie} stroke="#000" strokeOpacity=".25" strokeWidth=".8" />}
      {over && <path d="M113 211 L141 204 L142 212 L114 219 Z" fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />}
      <path d={lapel} fill="#000" fillOpacity=".3" transform="translate(-3 4)" />
      <path d={lapel} fill={fill} /><path d={lapel} fill="#fff" fillOpacity=".07" stroke="#000" strokeOpacity=".4" strokeWidth="1.1" />
      <path d={seams[details.lapel]} stroke="#000" strokeOpacity=".4" strokeWidth="1.1" />
      <path d={stitches[details.lapel]} fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth=".8" strokeDasharray="2.4 2.6" />
      {over && <path d="M136 176 L147 173" stroke="#000" strokeOpacity=".5" strokeWidth="1.6" />}
      <path d="M99 440 C124 449 156 451 178 444" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth=".9" />
    </g>
  )
  return (
    <svg viewBox="0 52 400 412" role="img" aria-label={`Drawing of a ${suit.name.toLowerCase()} suit jacket, ${details.lapel.toLowerCase()} lapel, ${details.buttons.toLowerCase()} buttons`} className={className}>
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
      </defs>
      <path d="M160 82 C174 60 226 60 240 82 L234 88 C222 72 178 72 166 88 Z" fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth="1" />
      <path d="M165 84 C178 68 222 68 235 84 C224 100 176 100 165 84 Z" fill="#d5d0c5" />
      <path d="M160 80 C186 94 214 94 240 80 L222 220 L201 312 L178 220 Z" fill="#241d1a" />
      <path d="M165 84 C186 98 214 98 235 84 L220 214 L201 308 L180 214 Z" fill="#f1eee7" />
      <path d="M192 106 L208 106 L212 122 L215 260 L201 300 L187 260 L188 122 Z" fill={suit.tie} />
      <path d="M190 104 L210 104 L207 123 L193 123 Z" fill={suit.tie} /><path d="M193 123 L207 123" stroke="#000" strokeOpacity=".35" />
      <path d="M165 82 L176 78 L200 105 L182 130 Z M235 82 L224 78 L200 105 L218 130 Z" fill="#fff" stroke="#000" strokeOpacity=".16" />
      {half(false)}
      <g transform="translate(400 0) scale(-1 1)">{half(true)}</g>
      <path d="M203 316h9M203 352h9" stroke="#000" strokeOpacity=".45" strokeWidth="1.4" />
      <circle cx="199" cy="316" r="5" fill={button} stroke="#000" strokeOpacity=".6" /><circle cx="198" cy="315" r="1.4" fill="#fff" fillOpacity=".5" />
      <circle cx="199" cy="352" r="5" fill={button} stroke="#000" strokeOpacity=".6" /><circle cx="198" cy="351" r="1.4" fill="#fff" fillOpacity=".5" />
    </svg>
  )
}
