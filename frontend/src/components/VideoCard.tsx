import type { Video } from '../types/video';

interface Props {
  video: Video;
}

const PLACEHOLDER_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1f2937"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" fill="url(#g)"/>
  <g fill="#f59e0b" opacity="0.9">
    <circle cx="320" cy="150" r="38"/>
    <polygon points="307,130 307,170 340,150"/>
  </g>
  <text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" fill="#d1d5db" font-family="Arial, sans-serif" font-size="24">
    Thumbnail no disponible
  </text>
</svg>
`);

const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,${PLACEHOLDER_SVG}`;

export function VideoCard({ video }: Props) {
  const hypeClass =
    video.hypeScore > 0.1
      ? 'hype-high'
      : video.hypeScore > 0
        ? 'hype-medium'
        : 'hype-zero';

  return (
    <div className={`video-card ${hypeClass}`}>
      <div className="video-thumbnail-wrapper">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="video-thumbnail"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src !== FALLBACK_IMAGE) {
              target.src = FALLBACK_IMAGE;
            }
          }}
        />
        <div className="video-hype-badge">{video.hypeScore.toFixed(4)}</div>
      </div>
      <div className="video-info">
        <h3 className="video-title">{video.title}</h3>
        <p className="video-author">{video.author}</p>
        <p className="video-time">{video.publishedRelative}</p>
      </div>
    </div>
  );
}
