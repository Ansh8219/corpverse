import { useEffect } from 'react'

const SRC = 'https://www.instagram.com/embed.js'

function process() {
  window.instgrm?.Embeds?.process()
}

// Official Instagram embed for a public post or reel.
export default function InstaEmbed({ url }) {
  useEffect(() => {
    if (window.instgrm) return process()
    let s = document.querySelector(`script[src="${SRC}"]`)
    if (!s) {
      s = document.createElement('script')
      s.src = SRC
      s.async = true
      document.body.appendChild(s)
    }
    s.addEventListener('load', process)
    return () => s.removeEventListener('load', process)
  }, [url])

  return (
    <div className="insta">
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
        data-instgrm-version="14"
      >
        <a href={url} target="_blank" rel="noreferrer">View this post on Instagram</a>
      </blockquote>
    </div>
  )
}
