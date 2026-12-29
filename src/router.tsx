import { useEffect, useState, type AnchorHTMLAttributes } from 'react'
import routes from './routes.json'

// Old links used addresses such as /#women. Keep them working.
const legacyHashes: Record<string, string> = {
  '#home': '/', '#about': '/about', '#men': '/men', '#women': '/women',
  '#accessories': '/accessories', '#samples': '/samples', '#contact': '/book', '#admin': '/admin',
}

function currentPath() {
  const legacy = legacyHashes[window.location.hash]
  if (legacy) window.history.replaceState(null, '', legacy)
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

export function navigate(to: string) {
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event('app:navigate'))
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}

export function usePath() {
  const [path, setPath] = useState(currentPath)
  useEffect(() => {
    const update = () => setPath(currentPath())
    const events = ['popstate', 'hashchange', 'app:navigate']
    events.forEach((name) => window.addEventListener(name, update))
    return () => events.forEach((name) => window.removeEventListener(name, update))
  }, [])
  useEffect(() => {
    const table = routes as Record<string, { title: string; description: string }>
    const parent = `/${path.split('/')[1]}`
    const meta = table[path] || table[parent] || table['/']
    document.title = path === '/admin' ? 'Rivaado Admin' : meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [path])
  return path
}

export function Link({ to, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return (
    <a
      href={to}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
        event.preventDefault()
        navigate(to)
      }}
      {...props}
    />
  )
}
