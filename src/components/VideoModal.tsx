import { useEffect, useRef } from 'react'
import { assetUrl, type Video } from '../content/media'
import { getLenis } from '../lib/scroll'

/** Accessible fullscreen-capable video dialog using the native <dialog> element. */
export function VideoModal({ open, onClose, video }: { open: boolean; onClose: () => void; video: Video }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const src = assetUrl(video.src)
  const poster = assetUrl(video.poster) ?? undefined

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      getLenis()?.stop()
      vid.current?.play().catch(() => {})
    } else if (!open && d.open) {
      d.close()
    }
  }, [open])

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    const handle = () => {
      vid.current?.pause()
      getLenis()?.start()
      onClose()
    }
    d.addEventListener('close', handle)
    return () => d.removeEventListener('close', handle)
  }, [onClose])

  return (
    <dialog
      ref={dlg}
      aria-label={video.title}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-cream backdrop:bg-ink/80"
      onClick={(e) => e.target === dlg.current && dlg.current?.close()}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <p className="serif text-xl">{video.title}</p>
          <button type="button" onClick={() => dlg.current?.close()} className="btn-ghost text-cream" autoFocus>
            <span>Close</span>
          </button>
        </div>
        <div className="grid flex-1 place-items-center px-3 pb-6 sm:px-8 sm:pb-10" onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}>
          {src && open ? (
            <video ref={vid} src={src} poster={poster} controls playsInline preload="metadata" className="max-h-full w-full max-w-[1400px] rounded-[4px] bg-black">
              Your browser cannot play this video.
            </video>
          ) : null}
        </div>
      </div>
    </dialog>
  )
}
