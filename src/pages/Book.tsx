import { useState, type FormEvent, type ReactNode } from 'react'
import type { SiteContent } from '../content'
import { supabase } from '../supabase'

const garments = ['Suit', 'Tuxedo', 'Shirt', 'Overcoat', 'Dress', 'Women’s suit', 'Accessories', 'Fabric samples', 'Not sure yet']
const occasions = ['Wedding', 'Business', 'Black tie', 'Ceremony', 'Everyday', 'Other']
const input = 'mt-2 w-full rounded-lg border border-white/30 bg-transparent px-4 py-3 text-base text-white placeholder:text-white/50 [color-scheme:dark] focus:border-white'

function initialForm() {
  const query = new URLSearchParams(window.location.search)
  const pick = (options: string[], value: string | null) => (value && options.includes(value) ? value : '')
  const look = query.get('look')
  const fabrics = query.get('fabrics')
  return {
    name: '', email: '', phone: '', event_date: '',
    garment: pick(garments, query.get('garment')),
    occasion: pick(occasions, query.get('occasion')),
    message: look ? `I’m interested in: ${look}` : fabrics ? `Fabrics: ${fabrics}` : '',
  }
}

export function Book({ business }: { business: SiteContent['business'] }) {
  const [form, setForm] = useState(initialForm)
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const set = (key: keyof typeof form) => (event: { target: { value: string } }) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const summary = [
    `Name: ${form.name}`, `Email: ${form.email}`, `Phone: ${form.phone}`, `Garment: ${form.garment}`,
    `Occasion: ${form.occasion}`, `Event date: ${form.event_date}`, '', form.message,
  ].join('\n')
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent('Rivaado fitting request')}&body=${encodeURIComponent(summary)}`

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (state === 'sending') return
    // Hidden field that only bots fill in.
    if (website) return setState('sent')
    setState('sending')
    try {
      const { error } = await supabase.from('booking_requests').insert({ ...form, name: form.name.trim(), email: form.email.trim(), event_date: form.event_date || null })
      setState(error ? 'failed' : 'sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="bg-[#171719] px-5 pb-20 pt-[140px] text-white sm:px-10 lg:pt-[170px]">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h1 className="serif text-[clamp(3rem,5.6vw,6rem)] leading-[0.92] tracking-[-0.055em]">Begin your bespoke fitting.</h1>
          <p className="mt-7 max-w-md text-base leading-7 text-white/80">Tell us what you need and we’ll contact you to arrange a time. Fittings are by appointment in Calgary.</p>
          <div className="mt-8 flex flex-col items-start gap-3 text-base">
            {business.phone && <a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`} className="border-b border-white/50 pb-0.5">{business.phone}</a>}
            {business.email && <a href={`mailto:${business.email}`} className="border-b border-white/50 pb-0.5">{business.email}</a>}
          </div>
        </div>

        {state === 'sent' ? (
          <div role="status" className="self-start rounded-2xl border border-white/25 p-8">
            <h2 className="serif text-4xl tracking-[-0.04em]">Request sent.</h2>
            <p className="mt-4 text-base leading-7 text-white/80">Thank you. We’ll contact you using the details you gave us.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
            <Field label="Your name"><input required maxLength={120} autoComplete="name" className={input} value={form.name} onChange={set('name')} /></Field>
            <Field label="Email"><input required type="email" maxLength={200} autoComplete="email" className={input} value={form.email} onChange={set('email')} /></Field>
            <Field label="Phone (optional)"><input type="tel" maxLength={40} autoComplete="tel" className={input} value={form.phone} onChange={set('phone')} /></Field>
            <Field label="Event date (optional)"><input type="date" className={input} value={form.event_date} onChange={set('event_date')} /></Field>
            <Field label="What do you need?"><Select required options={garments} value={form.garment} onChange={set('garment')} /></Field>
            <Field label="Occasion (optional)"><Select options={occasions} value={form.occasion} onChange={set('occasion')} /></Field>
            <div className="sm:col-span-2"><Field label="Anything else? (optional)"><textarea maxLength={3000} rows={4} className={input} value={form.message} onChange={set('message')} /></Field></div>
            <div aria-hidden="true" className="absolute left-[-9999px]"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label></div>
            <div className="sm:col-span-2">
              {state === 'failed' && (
                <p role="alert" className="mb-5 rounded-lg border border-[#e8a08c] p-4 text-base leading-7">
                  Your request wasn’t sent. <a href={mailto} className="underline">Email it to us instead</a>. Your details are already filled in.
                </p>
              )}
              <button type="submit" disabled={state === 'sending'} className="rounded-full bg-white px-8 py-4 text-sm font-medium text-[#171719] disabled:opacity-60">{state === 'sending' ? 'Sending…' : 'Request a fitting'}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm text-white/80">{label}{children}</label>
}

function Select({ options, ...props }: { options: string[]; value: string; required?: boolean; onChange: (event: { target: { value: string } }) => void }) {
  return (
    <select className={`${input} [&>option]:bg-[#171719]`} {...props}>
      <option value="">Choose one</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  )
}
