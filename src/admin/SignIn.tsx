import { useState, type FormEvent } from 'react'
import { supabase } from '../supabase'
import { Field, panel, primary } from './ui'

export function SignIn({ onError, onInfo }: { onError: (text: string) => void; onInfo: (text: string) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const go = async () => {
    if (!email.trim() || !password) return onError('Enter your email and password first.')
    setBusy(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (error) onError(error.message)
      else onInfo('Signed in.')
    } catch (error) {
      onError((error as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={(event: FormEvent) => { event.preventDefault(); void go() }} className={`${panel} mt-8 max-w-xl`}>
      <h2 className="text-2xl font-semibold">Admin sign in</h2>
      <Field label="Email"><input className="admin-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></Field>
      <Field label="Password"><input className="admin-input" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} /></Field>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className={primary}>Sign in</button>
      </div>
    </form>
  )
}
