import { mediaSlots, type SiteContent } from '../content'
import type { Save } from './Admin'
import { Heading, MediaList, panel, secondary, Thumb, Uploader } from './ui'

export function SiteMedia({ content, busy, save, fail }: { content: SiteContent; busy: boolean; save: Save; fail: (text: string) => void }) {
  return (
    <div className="space-y-8">
      <section className={panel}>
        <Heading title="Gallery">Add as many photos and videos as you like. They appear under “Outfit ideas” on the homepage. Videos can be up to 50 MB.</Heading>
        <div className="my-6"><Uploader multiple label="Add photos or videos" folder="site/gallery" disabled={busy} onError={fail} onUploaded={(items) => save('gallery', (current) => ({ items: [...current.items, ...items] }))} /></div>
        <MediaList captions items={content.gallery.items} disabled={busy} onChange={(items) => void save('gallery', () => ({ items }))} />
      </section>
      <section className={panel}>
        <Heading title="Fixed spots on the site">Replace the photo or video in each place. The change goes live straight away.</Heading>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mediaSlots.map((slot) => {
            const item = content.media[slot.id]
            return (
              <li key={slot.id} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <h3 className="font-medium">{slot.label}</h3>
                <p className="mt-1 text-sm text-white/65">{slot.hint}</p>
                {item ? <Thumb item={item} className="my-4 aspect-[4/3] w-full rounded-xl" /> : <div className="my-4 flex aspect-[4/3] items-center justify-center rounded-xl bg-white/5 text-sm text-white/60">Nothing added</div>}
                <Uploader label={item ? 'Replace' : 'Add'} folder={`site/${slot.id}`} disabled={busy} onError={fail} onUploaded={([next]) => save('media', (current) => ({ ...current, [slot.id]: next }))} />
                {item && (slot.id === 'tailoring' || slot.id === 'about') && <button type="button" disabled={busy} onClick={() => void save('media', (current) => ({ ...current, [slot.id]: null }))} className={`${secondary} mt-3`}>Remove</button>}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
