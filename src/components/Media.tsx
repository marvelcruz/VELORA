import type { MediaItem } from '../content'

/** Shows a photo or a silent looping video, whichever the admin chose. */
export function Media({ item, alt = '', className = '', poster, eager = false }: { item: MediaItem; alt?: string; className?: string; poster?: string; eager?: boolean }) {
  if (item.type === 'video') {
    return <video key={item.url} src={item.url} poster={poster} className={className} autoPlay muted loop playsInline preload={eager ? 'auto' : 'metadata'} aria-label={alt || undefined} />
  }
  return <img src={item.url} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} />
}
