import { useState } from 'react'
import { Play } from 'lucide-react'
import type { VideoItem } from '../content/media'
import { cn } from '../lib/cn'
import { MediaImage } from './MediaImage'

type Source = { kind: 'iframe'; src: string } | { kind: 'file'; src: string } | null

function resolve(url: string): Source {
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1` }
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1` }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { kind: 'file', src: url }
  return { kind: 'iframe', src: url }
}

/**
 * Click-to-play video. Nothing from YouTube/Vimeo loads until the visitor
 * presses play (fast and privacy-friendly). With no URL configured it shows
 * a "coming soon" placeholder.
 */
export function VideoEmbed({ video, className, tone = 'dark' }: { video: VideoItem; className?: string; tone?: 'dark' | 'light' }) {
  const [playing, setPlaying] = useState(false)
  const source = resolve(video.url)

  return (
    <div className={cn('group relative isolate aspect-video w-full overflow-hidden rounded-media bg-navy-deep', className)}>
      {playing && source ? (
        source.kind === 'file' ? (
          <video src={source.src} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-black" title={video.title} />
        ) : (
          <iframe
            src={source.src}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        )
      ) : (
        <>
          <MediaImage item={video.poster} tone={tone} compact rounded={false} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent" />
          {source ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="on-dark absolute inset-0 flex items-center justify-center"
              aria-label={`Play video: ${video.title}`}
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ivory/50 bg-navy-deep/30 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-deep md:h-24 md:w-24">
                <Play className="ml-1 h-7 w-7" strokeWidth={1.2} fill="currentColor" />
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-ivory">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/30 md:h-20 md:w-20">
                <Play className="ml-1 h-6 w-6 opacity-70" strokeWidth={1.2} />
              </span>
              <p className="font-serif text-xl italic md:text-2xl">Film coming soon</p>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-ivory/55">
                Video link placeholder · {video.poster.label.replace(' poster', '')}
              </p>
            </div>
          )}
          <p className="pointer-events-none absolute bottom-0 left-0 right-0 hidden p-6 text-sm text-ivory/80 md:block">{video.title}</p>
        </>
      )}
    </div>
  )
}
