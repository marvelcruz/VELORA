import type { MediaItem } from '../content'
import { supabase } from '../supabase'

const BUCKET = 'rivaado-products'
const MAX_VIDEO_MB = 50
export const imageTypes = 'image/jpeg,image/png,image/webp,image/avif'
export const mediaTypes = `${imageTypes},video/mp4,video/webm`

const safeName = (name: string) => name.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'file'

/** Shrinks large photos so pages stay fast. Falls back to the original file. */
async function shrink(file: File): Promise<Blob> {
  const limit = 2000
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, limit / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && file.size < 700_000) return file
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.86))
    return blob && blob.size < file.size ? blob : file
  } catch {
    return file
  }
}

export async function uploadMedia(file: File, folder: string): Promise<MediaItem> {
  const video = file.type.startsWith('video/')
  if (!mediaTypes.split(',').includes(file.type)) throw new Error(`${file.name}: use a JPEG, PNG, WebP or AVIF photo, or an MP4 or WebM video.`)
  if (video && file.size > MAX_VIDEO_MB * 1024 * 1024) throw new Error(`${file.name} is larger than ${MAX_VIDEO_MB} MB. Export a smaller version and try again.`)

  const body = video ? file : await shrink(file)
  const type = body.type || file.type
  const extension = type.split('/')[1].replace('jpeg', 'jpg')
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeName(file.name)}.${extension}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, body, { cacheControl: '31536000', contentType: type, upsert: false })
  if (error) throw new Error(`${file.name}: ${error.message}`)
  return { url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl, type: video ? 'video' : 'image' }
}
