import type { Video } from '../types/video';

interface Props {
  video: Video;
}

const PLACEHOLDER_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#g)"/>
  <text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#fbbf24" font-family="Arial, sans-serif" font-size="56">👑</text>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="#e5e7eb" font-family="Arial, sans-serif" font-size="44">
    Imagen no disponible
  </text>
</svg>
`);

const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,${PLACEHOLDER_SVG}`;

export function CrownVideoCard({ video }: Props) {
  return (
    <div className="crown-card">
      <div className="crown-badge">
        <span className="crown-icon">👑</span>
        <span className="crown-text">Joya de la Corona</span>
      </div>
      <div className="crown-content">
        <div className="crown-thumbnail-wrapper">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="crown-thumbnail"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== FALLBACK_IMAGE) {
                target.src = FALLBACK_IMAGE;
              }
            }}
          />
          <div className="crown-hype-overlay">
            <span className="hype-value">{video.hypeScore.toFixed(4)}</span>
            <span className="hype-label">Hype Score</span>
          </div>
        </div>
        <div className="crown-info">
          <h2 className="crown-title">{video.title}</h2>
          <p className="crown-author">{video.author}</p>
          <p className="crown-time">{video.publishedRelative}</p>
        </div>
      </div>
    </div>
  );
}
