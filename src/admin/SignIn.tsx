import { useState, type FormEvent } from 'react'
import { supabase } from '../supabase'
import { Field, panel, primary, secondary } from './ui'

export function SignIn({ onError, onInfo }: { onError: (text: string) => void; onInfo: (text: string) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const go = async (mode: 'signin' | 'signup') => {
    if (!email.trim() || !password) return onError('Enter your email and password first.')
    if (mode === 'signup' && password.length < 8) return onError('Use a password with at least 8 characters.')
    setBusy(true)
    try {
      const credentials = { email: email.trim(), password }
      const { data, error } = mode === 'signin'
        ? await supabase.auth.signInWithPassword(credentials)
        : await supabase.auth.signUp({ ...credentials, options: { emailRedirectTo: `${window.location.origin}/#admin` } })
      if (error) onError(error.message)
      else if (!data.session) onInfo('Account created. Open the link we emailed you, then sign in here.')
      else onInfo('Signed in.')
    } catch (error) {
      onError((error as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={(event: FormEvent) => { event.preventDefault(); void go('signin') }} className={`${panel} mt-8 max-w-xl`}>
      <h2 className="text-2xl font-semibold">Admin sign in</h2>
      <p className="mt-2 text-sm text-white/65">The first account created here becomes the RIVAADO administrator.</p>
      <Field label="Email"><input className="admin-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></Field>
      <Field label="Password"><input className="admin-input" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} /></Field>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className={primary}>Sign in</button>
        <button type="button" disabled={busy} onClick={() => void go('signup')} className={secondary}>Create admin account</button>
      </div>
    </form>
  )
}
