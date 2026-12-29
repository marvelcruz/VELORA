import { useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, Trash2, UploadCloud } from 'lucide-react'
import type { MediaItem } from '../content'
import { mediaTypes, uploadMedia } from './upload'

export type Run = (task: () => Promise<void>, success: string) => Promise<void>

export const primary = 'rounded-full bg-[#d3aa52] px-6 py-3 text-sm font-semibold text-black disabled:opacity-40'
export const secondary = 'inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-medium disabled:opacity-40'
export const panel = 'rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="mt-4 block text-sm text-white/70">{label}<div className="mt-2">{children}</div></label>
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return <div><h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>{children && <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">{children}</p>}</div>
}

export function Thumb({ item, className = '' }: { item: MediaItem; className?: string }) {
  return item.type === 'video'
    ? <video src={item.url} muted playsInline controls preload="metadata" className={`object-cover ${className}`} />
    : <img src={item.url} alt="" loading="lazy" className={`object-cover object-top ${className}`} />
}

/** Click or drop. Uploads each file, then hands back the finished items. */
export function Uploader({ label, folder, multiple = false, accept = mediaTypes, disabled, onUploaded, onError }: {
  label: string; folder: string; multiple?: boolean; accept?: string; disabled?: boolean
  onUploaded: (items: MediaItem[]) => void | Promise<void>; onError: (message: string) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState('')
  const [over, setOver] = useState(false)

  const handle = async (list: FileList | null) => {
    const files = Array.from(list || []).slice(0, multiple ? undefined : 1)
    if (!files.length || disabled || progress) return
    const done: MediaItem[] = []
    const failed: string[] = []
    for (const [index, file] of files.entries()) {
      setProgress(`Uploading ${index + 1} of ${files.length}…`)
      try { done.push(await uploadMedia(file, folder)) } catch (error) { failed.push((error as Error).message) }
    }
    if (done.length) await onUploaded(done)
    if (failed.length) onError(failed.join(' '))
    setProgress('')
    if (input.current) input.current.value = ''
  }

  return (
    <label
      onDragOver={(event) => { event.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => { event.preventDefault(); setOver(false); void handle(event.dataTransfer.files) }}
      className={`flex min-h-16 items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-4 text-center text-sm font-medium focus-within:border-[#d3aa52] ${over ? 'border-[#d3aa52] bg-white/10' : 'border-white/30'} ${disabled ? 'opacity-40' : 'cursor-pointer hover:bg-white/5'}`}
    >
      <UploadCloud size={18} /> <span aria-live="polite">{progress || label}</span>
      <input ref={input} type="file" className="sr-only" accept={accept} multiple={multiple} disabled={disabled || Boolean(progress)} onChange={(event) => void handle(event.target.files)} />
    </label>
  )
}

/** Reorder, caption and remove a list of photos and videos. */
export function MediaList({ items, disabled, captions = false, onChange }: { items: MediaItem[]; disabled?: boolean; captions?: boolean; onChange: (items: MediaItem[]) => void }) {
  const move = (from: number, to: number) => {
    const next = [...items]
    next.splice(to, 0, ...next.splice(from, 1))
    onChange(next)
  }
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item, index) => (
        <li key={item.url} className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
          <Thumb item={item} className="aspect-[3/4] w-full" />
          {captions && <input aria-label={`Caption ${index + 1}`} className="admin-input !rounded-none !border-x-0 text-sm" placeholder="Caption (optional)" defaultValue={item.caption || ''} disabled={disabled} onBlur={(event) => { if (event.target.value !== (item.caption || '')) onChange(items.map((entry, i) => i === index ? { ...entry, caption: event.target.value } : entry)) }} />}
          <div className="flex justify-between p-2">
            <button type="button" disabled={disabled || index === 0} onClick={() => move(index, index - 1)} aria-label="Move earlier" className="p-2 disabled:opacity-25"><ArrowUp size={17} /></button>
            <button type="button" disabled={disabled || index === items.length - 1} onClick={() => move(index, index + 1)} aria-label="Move later" className="p-2 disabled:opacity-25"><ArrowDown size={17} /></button>
            <button type="button" disabled={disabled} onClick={() => onChange(items.filter((_, i) => i !== index))} aria-label="Remove" className="p-2 text-red-300 disabled:opacity-25"><Trash2 size={17} /></button>
          </div>
        </li>
      ))}
    </ul>
  )
}
