import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { Heading, panel, secondary } from './ui'

type Booking = { id: string; created_at: string; name: string; email: string; phone: string; garment: string; occasion: string; event_date: string | null; message: string; status: 'new' | 'contacted' | 'done' }

export function Bookings() {
  const [rows, setRows] = useState<Booking[] | null>(null)
  const [problem, setProblem] = useState('')

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('booking_requests').select('*').order('created_at', { ascending: false }).limit(200)
    // These codes mean the table has not been created yet.
    if (error) return setProblem(['42P01', 'PGRST205'].includes(error.code) ? 'setup' : error.message)
    setProblem('')
    setRows(data as Booking[])
  }, [])
  useEffect(() => { void load() }, [load])

  const setStatus = async (id: string, status: Booking['status']) => {
    const { error } = await supabase.from('booking_requests').update({ status }).eq('id', id)
    if (error) setProblem(error.message)
    else setRows((current) => current?.map((row) => row.id === id ? { ...row, status } : row) || null)
  }

  if (problem === 'setup') {
    return <Heading title="Bookings need one setup step">Run the file supabase/booking_requests.sql in the Supabase SQL Editor. Until then, visitors who use the booking form are asked to email you instead.</Heading>
  }
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <Heading title="Booking requests">Requests from the booking form, newest first.</Heading>
        <button type="button" onClick={() => void load()} className={secondary}>Refresh</button>
      </div>
      {problem && <p role="alert" className="mt-4 text-sm text-red-300">{problem}</p>}
      {rows && !rows.length && <p className="mt-8 text-white/70">No requests yet.</p>}
      <ul className="mt-6 space-y-4">
        {rows?.map((row) => (
          <li key={row.id} className={panel}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><h3 className="text-lg font-semibold">{row.name}</h3><p className="text-sm text-white/65">{new Date(row.created_at).toLocaleString()}</p></div>
              <label className="text-sm text-white/70">Status <select className="admin-input !w-auto" value={row.status} onChange={(event) => void setStatus(row.id, event.target.value as Booking['status'])}><option value="new">New</option><option value="contacted">Contacted</option><option value="done">Done</option></select></label>
            </div>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm"><a className="underline" href={`mailto:${row.email}`}>{row.email}</a>{row.phone && <a className="underline" href={`tel:${row.phone}`}>{row.phone}</a>}</p>
            <p className="mt-3 text-sm text-white/80">{[row.garment, row.occasion, row.event_date && `Event: ${row.event_date}`].filter(Boolean).join(' · ')}</p>
            {row.message && <p className="mt-3 whitespace-pre-line text-sm leading-6 text-white/80">{row.message}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}
