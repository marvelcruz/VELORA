import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { seedCatalog, subsectionConfig, toProductRow, type CatalogItem, type ProductKind } from '../catalog'
import type { SiteContent } from '../content'
import { supabase } from '../supabase'
import type { Save } from './Admin'
import { Field, Heading, MediaList, panel, primary, secondary, Uploader, type Run } from './ui'
import { imageTypes } from './upload'

const blank: CatalogItem = {
  id: '', section: 'men', subsection: 'suits', name: '', label: '', caption: '', description: '',
  priceTop: '', priceBottom: '', background: '#111827', glow: 'rgba(255,255,255,0.18)', text: 'light',
  imageUrl: '', published: true, sortOrder: 100,
}

export function Looks({ items, content, busy, run, reload, save, fail }: { items: CatalogItem[]; content: SiteContent; busy: boolean; run: Run; reload: () => Promise<void>; save: Save; fail: (text: string) => void }) {
  const [form, setForm] = useState<CatalogItem>(blank)
  const set = (patch: Partial<CatalogItem>) => setForm((current) => ({ ...current, ...patch }))
  const extra = content.product_media.items[form.id] || []
  const saveExtra = (change: (list: typeof extra) => typeof extra) => save('product_media', (current) => ({ items: { ...current.items, [form.id]: change(current.items[form.id] || []) } }))

  const submit = () => {
    if (!form.label.trim()) return fail('Give the look a name.')
    if (!form.imageUrl) return fail('Add a main photo.')
    void run(async () => {
      const row = toProductRow({ ...form, name: form.name.trim() || form.label.trim() })
      const { error } = form.id
        ? await supabase.from('products').update(row).eq('id', form.id).select().single()
        : await supabase.from('products').insert(row).select().single()
      if (error) throw error
      setForm(blank)
      await reload()
    }, form.published ? 'Saved. This look is live.' : 'Saved as a draft.')
  }

  const remove = (item: CatalogItem) => {
    if (!window.confirm(`Remove "${item.label}" from the site? This cannot be undone.`)) return
    void run(async () => {
      const { error } = await supabase.from('products').delete().eq('id', item.id)
      if (error) throw error
      if (form.id === item.id) setForm(blank)
      await reload()
    }, 'Look removed.')
  }

  const importStarter = () => void run(async () => {
    const { error } = await supabase.from('products').insert(seedCatalog.map(toProductRow))
    if (error) throw error
    await reload()
  }, 'Starter looks added. You can now edit or remove each one.')

  return (
    <div className="space-y-8">
      {!items.length && (
        <section className={panel}>
          <Heading title="Start here">Your site is showing built-in starter looks that can’t be edited. Copy them into your catalog first. If you add a look without doing this, the starter looks disappear from the site.</Heading>
          <button type="button" disabled={busy} onClick={importStarter} className={`${primary} mt-5`}>Copy starter looks into my catalog</button>
        </section>
      )}

      <section className={panel}>
        <Heading title={form.id ? `Edit ${form.label}` : 'Add a look'} />
        <div className="mt-5 grid gap-8 lg:grid-cols-[280px_1fr]">
          <div>
            {form.imageUrl && <img src={form.imageUrl} alt="" className="mb-3 aspect-[3/4] w-full rounded-2xl object-cover object-top" />}
            <Uploader label={form.imageUrl ? 'Replace main photo' : 'Add main photo'} accept={imageTypes} folder={`${form.section}/${form.subsection}`} disabled={busy} onError={fail} onUploaded={([item]) => item.type === 'image' ? set({ imageUrl: item.url }) : fail('The main picture must be a photo. Add videos under “More photos and videos”.')} />
          </div>
          <div>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <Field label="Section"><select className="admin-input" value={form.section} onChange={(event) => { const section = event.target.value as ProductKind; set({ section, subsection: subsectionConfig[section][0].id }) }}><option value="men">Men</option><option value="women">Women</option><option value="accessories">Accessories</option></select></Field>
              <Field label="Category"><select className="admin-input" value={form.subsection} onChange={(event) => set({ subsection: event.target.value })}>{subsectionConfig[form.section].map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
              <Field label="Name"><input className="admin-input" value={form.label} onChange={(event) => set({ label: event.target.value })} /></Field>
              <Field label="Short caption on the photo"><input className="admin-input" value={form.caption.replace(/\n/g, ' ')} onChange={(event) => set({ caption: event.target.value })} /></Field>
              <Field label="Price, like FROM $1,250"><input className="admin-input" value={form.priceTop} onChange={(event) => set({ priceTop: event.target.value })} /></Field>
              <Field label="Price note, like BESPOKE SUIT"><input className="admin-input" value={form.priceBottom} onChange={(event) => set({ priceBottom: event.target.value })} /></Field>
              <Field label="Order (lower shows first)"><input type="number" className="admin-input" value={form.sortOrder} onChange={(event) => set({ sortOrder: Number(event.target.value) })} /></Field>
              <Field label="Show on site"><select className="admin-input" value={form.published ? 'yes' : 'no'} onChange={(event) => set({ published: event.target.value === 'yes' })}><option value="yes">Yes</option><option value="no">No, keep as draft</option></select></Field>
            </div>
            <Field label="Description"><textarea className="admin-input min-h-24" value={form.description} onChange={(event) => set({ description: event.target.value })} /></Field>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" disabled={busy} onClick={submit} className={primary}>{form.id ? 'Save changes' : 'Add look'}</button>
              {form.id && <button type="button" onClick={() => setForm(blank)} className={secondary}>Cancel</button>}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6">
          <h3 className="text-lg font-semibold">More photos and videos</h3>
          {form.id ? (
            <>
              <p className="mt-1 text-sm text-white/65">Shown beside the main photo. These save as soon as they upload.</p>
              <div className="my-5"><Uploader multiple label="Add photos or videos" folder={`${form.section}/${form.subsection}`} disabled={busy} onError={fail} onUploaded={(added) => saveExtra((list) => [...list, ...added])} /></div>
              <MediaList items={extra} disabled={busy} onChange={(list) => void saveExtra(() => list)} />
            </>
          ) : <p className="mt-1 text-sm text-white/65">Add the look first, then choose Edit to add more.</p>}
        </div>
      </section>

      <section>
        <Heading title={`Your looks (${items.length})`} />
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <img src={item.imageUrl} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
              <div className="p-4">
                <h3 className="font-medium">{item.label}</h3>
                <p className="mt-1 text-sm text-white/65">{subsectionConfig[item.section]?.find((entry) => entry.id === item.subsection)?.label || item.subsection} · {item.published ? 'Live' : 'Draft'}</p>
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => { setForm(item); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className={secondary}><Pencil size={14} /> Edit</button>
                  <button type="button" disabled={busy} onClick={() => remove(item)} aria-label={`Remove ${item.label}`} className={`${secondary} text-red-300`}><Trash2 size={14} /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
