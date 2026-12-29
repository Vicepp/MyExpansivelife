/**
 * Privacy-friendly YouTube embed.
 *
 * Renders a facade first — poster image and play button — and only loads the
 * iframe once someone presses play. Keeps the page fast and avoids YouTube
 * cookies for visitors who never watch.
 */
import { useRef, useState } from 'react'

/** Accepts a watch URL, youtu.be link, Shorts link, or a bare id. */
export function youtubeId(input = '') {
  const value = String(input).trim()
  if (/^[\w-]{11}$/.test(value)) return value
  const match = value.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|live\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  )
  return match?.[1] ?? ''
}

/**
 * `vertical` is for Shorts: a 9:16 frame and YouTube's portrait poster.
 * `label` is an optional pill under the play button.
 * `autoplay` skips the poster and starts the video as the page loads. Browsers
 * only allow that muted (sound needs a click or tap first), so it starts
 * silent and loops, with a "Tap for sound" button that unmutes it and
 * restarts it from the top through YouTube's player API.
 */
export default function VideoEmbed({
  url,
  title = 'Video',
  className = '',
  vertical = false,
  label,
  autoplay = false,
}) {
  const [playing, setPlaying] = useState(autoplay)
  const [muted, setMuted] = useState(autoplay)
  const frame = useRef(null)
  const id = youtubeId(url)

  if (!id) return null

  const params = autoplay
    ? `autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}&rel=0&enablejsapi=1`
    : 'autoplay=1&rel=0'

  /* YouTube's iframe API accepts commands as postMessage JSON. */
  function command(func, args = []) {
    frame.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    )
  }

  function turnSoundOn() {
    // Register as a listener first; some player builds ignore commands until then.
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*')
    command('seekTo', [0, true])
    command('unMute')
    command('setVolume', [100])
    command('playVideo')
    setMuted(false)
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-ink/90 ${
        vertical ? 'aspect-[9/16]' : 'aspect-video'
      } ${className}`}
    >
      {playing ? (
        <>
          <iframe
            ref={frame}
            src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
          {autoplay && muted && (
            <button
              type="button"
              onClick={turnSoundOn}
              aria-label={`Turn on sound: ${title}`}
              className="group absolute inset-0 grid size-full place-items-center bg-ink/10"
            >
              <span className="flex items-center gap-2.5 rounded-full bg-brown px-6 py-3.5 text-[16px] font-semibold text-cream shadow-[0_0_0_10px_rgb(255_255_255/0.25)] transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5 6 9H2v6h4l5 4V5z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                </svg>
                Tap for sound
              </span>
            </button>
          )}
        </>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${title}`}
          className="group absolute inset-0 size-full"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/${vertical ? 'oardefault' : 'maxresdefault'}.jpg`}
            alt=""
            loading="lazy"
            onError={(e) => {
              // Not every video has a maxres thumbnail.
              e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
            }}
            className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/15" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-110 lg:size-20">
            <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-brown-deep lg:size-8">
              <path d="M8 5v14l11-7L8 5Z" />
            </svg>
          </span>
          {label && (
            <span className="absolute left-1/2 top-[calc(50%+56px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-forest/80 px-4 py-2 text-[15px] font-semibold text-cream lg:top-[calc(50%+64px)]">
              {label}
            </span>
          )}
        </button>
      )}
    </div>
  )
}
