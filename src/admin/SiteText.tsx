import { useState } from 'react'
import type { SiteContent } from '../content'
import type { Save } from './Admin'
import { Field, Heading, panel, primary, secondary } from './ui'

const groups = [
  { key: 'home_hero', title: 'Homepage top', fields: { eyebrow: 'Small line above', title: 'Title', subtitle: 'Subtitle', cta: 'Second button' } },
  { key: 'home_house', title: 'The House section', fields: { eyebrow: 'Small line above', title: 'Title', body: 'Text', cta: 'Link text' } },
  { key: 'home_process', title: 'How it works', fields: { eyebrow: 'Small line above', title: 'Title', step1: 'Step 1', step2: 'Step 2', step3: 'Step 3' } },
  { key: 'business', title: 'Contact and social', fields: { email: 'Email', phone: 'Phone', instagram: 'Instagram link (https://…)', facebook: 'Facebook link (https://…)', tiktok: 'TikTok link (https://…)' } },
] as const

export function SiteText({ content, busy, save }: { content: SiteContent; busy: boolean; save: Save }) {
  const [reviews, setReviews] = useState(content.reviews.items)
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {groups.map((group) => <TextGroup key={group.key} title={group.title} fields={group.fields} value={content[group.key]} busy={busy} onSave={(value) => save(group.key, () => value as never)} />)}
      </div>
      <section className={panel}>
        <Heading title="Client reviews">Add reviews from real clients who agreed to be quoted. This section stays hidden while the list is empty.</Heading>
        {reviews.map((review, index) => (
          <div key={index} className="mt-5 border-t border-white/10 pt-2">
            <Field label="Client name"><input className="admin-input" value={review.name} onChange={(event) => setReviews(reviews.map((entry, i) => i === index ? { ...entry, name: event.target.value } : entry))} /></Field>
            <Field label="What they said"><textarea className="admin-input min-h-24" value={review.text} onChange={(event) => setReviews(reviews.map((entry, i) => i === index ? { ...entry, text: event.target.value } : entry))} /></Field>
            <button type="button" onClick={() => setReviews(reviews.filter((_, i) => i !== index))} className={`${secondary} mt-3`}>Remove</button>
          </div>
        ))}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => setReviews([...reviews, { name: '', text: '' }])} className={secondary}>Add a review</button>
          <button type="button" disabled={busy} onClick={() => void save('reviews', () => ({ items: reviews.filter((review) => review.name.trim() && review.text.trim()) }))} className={primary}>Save reviews</button>
        </div>
      </section>
    </div>
  )
}

function TextGroup({ title, fields, value, busy, onSave }: { title: string; fields: Record<string, string>; value: Record<string, string>; busy: boolean; onSave: (value: Record<string, string>) => void }) {
  const [draft, setDraft] = useState(value)
  return (
    <section className={panel}>
      <h2 className="text-lg font-semibold">{title}</h2>
      {Object.entries(fields).map(([key, label]) => (
        <Field key={key} label={label}>
          {key === 'body' || key === 'subtitle'
            ? <textarea className="admin-input min-h-24" value={draft[key] || ''} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />
            : <input className="admin-input" value={draft[key] || ''} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />}
        </Field>
      ))}
      <button type="button" disabled={busy} onClick={() => onSave(draft)} className={`${primary} mt-6`}>Save</button>
    </section>
  )
}
