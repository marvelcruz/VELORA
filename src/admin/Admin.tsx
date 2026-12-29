import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, LogOut } from 'lucide-react'
import type { Session } from '@supabase/supabase-js'
import { fromProductRow, type CatalogItem, type ProductRow } from '../catalog'
import { defaultContent, fetchContent, saveContent, type SiteContent } from '../content'
import { supabase } from '../supabase'
import { Bookings } from './Bookings'
import { Looks } from './Looks'
import { SiteMedia } from './SiteMedia'
import { SiteText } from './SiteText'
import { SignIn } from './SignIn'
import type { Run } from './ui'

const tabs = ['Bookings', 'Looks', 'Photos & videos', 'Text & contact'] as const

export default function Admin({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Looks')
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [items, setItems] = useState<CatalogItem[]>([])
  const [content, setContent] = useState<SiteContent>(defaultContent)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ text: string; error: boolean } | null>(null)
  const queue = useRef<Promise<void>>(Promise.resolve())
  const latest = useRef(content)

  const fail = useCallback((text: string) => setNotice({ text, error: true }), [])

  const load = useCallback(async () => {
    try {
      const { data, error } = await supabase.from('products').select('*').order('section').order('subsection').order('sort_order')
      if (error) throw error
      setItems((data as ProductRow[]).map(fromProductRow))
      latest.current = await fetchContent()
      setContent(latest.current)
      setLoaded(true)
    } catch (error) {
      fail(`Couldn’t load your site: ${(error as Error).message}`)
    }
  }, [fail])

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true) })
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id
  useEffect(() => {
    setIsAdmin(false)
    setLoaded(false)
    if (!userId) return
    let active = true
    void supabase.from('admin_users').select('user_id').eq('user_id', userId).maybeSingle().then(({ data, error }) => {
      if (!active) return
      if (error) fail(error.message)
      setIsAdmin(Boolean(data))
      if (data) void load()
    })
    return () => { active = false }
  }, [userId, load, fail])

  const run: Run = async (task, success) => {
    setBusy(true)
    setNotice(null)
    try {
      await task()
      setNotice({ text: success, error: false })
    } catch (error) {
      fail((error as Error).message)
    } finally {
      setBusy(false)
    }
  }

  // Saves run one after another, so quick edits cannot overwrite each other.
  const save: Save = (key, change) => {
    const job = queue.current.then(() => run(async () => {
      const value = change(latest.current[key])
      await saveContent(key, value)
      latest.current = { ...latest.current, [key]: value }
      setContent(latest.current)
    }, 'Saved. Your live site now shows this.'))
    queue.current = job
    return job
  }

  return (
    <div className="min-h-screen bg-[#0c0d10] text-white">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-7 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={onExit} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"><ArrowLeft size={16} /> Back to website</button>
          {session && <button type="button" onClick={() => void supabase.auth.signOut()} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"><LogOut size={15} /> Sign out</button>}
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Manage your site</h1>
        {session && <p className="mt-3 text-sm text-white/70">{session.user.email} · {isAdmin ? 'Admin access' : 'No admin access'}</p>}

        {notice && <p role={notice.error ? 'alert' : 'status'} className={`sticky top-3 z-20 mt-5 rounded-2xl border px-5 py-4 text-sm ${notice.error ? 'border-red-400/50 bg-[#3a1a1a]' : 'border-emerald-400/40 bg-[#12301f]'}`}>{notice.text}</p>}

        {ready && !session && <SignIn onError={fail} onInfo={(text) => setNotice({ text, error: false })} />}
        {session && !isAdmin && ready && <p className="mt-8 max-w-xl text-base leading-7 text-white/75">You need admin access to change the site.</p>}
        {isAdmin && !loaded && <p className="mt-8 text-white/70">Loading…</p>}

        {isAdmin && loaded && (
          <>
            <div role="tablist" aria-label="Sections" className="mt-8 flex gap-2 overflow-x-auto border-b border-white/15 pb-3">
              {tabs.map((name) => <button type="button" role="tab" key={name} aria-selected={tab === name} onClick={() => { setTab(name); setNotice(null) }} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium ${tab === name ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>{name}</button>)}
            </div>
            <div className="mt-8">
              {tab === 'Bookings' && <Bookings />}
              {tab === 'Looks' && <Looks items={items} content={content} busy={busy} run={run} reload={load} save={save} fail={fail} />}
              {tab === 'Photos & videos' && <SiteMedia content={content} busy={busy} save={save} fail={fail} />}
              {tab === 'Text & contact' && <SiteText content={content} busy={busy} save={save} />}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/** Receives the latest saved value and returns the new one. */
export type Save = <K extends keyof SiteContent>(key: K, change: (current: SiteContent[K]) => SiteContent[K]) => Promise<void>
