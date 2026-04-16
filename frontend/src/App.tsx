import { useEffect, useState } from 'react';
import type { Video } from './types/video';
import { CrownVideoCard } from './components/CrownVideoCard';
import { VideoCard } from './components/VideoCard';
import './App.css';

const API_URL = 'http://localhost:3000/api/videos';

function App() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Error del servidor: ${response.status}`);
        }

        const data: Video[] = await response.json();
        setVideos(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Error desconocido al cargar los videos',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Cartelera de Conocimiento</h1>
        </header>
        <div className="loading-container">
          <div className="spinner" />
          <p>Cargando videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Cartelera de Conocimiento</h1>
        </header>
        <div className="error-container">
          <p className="error-icon">!</p>
          <p className="error-message">{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const [crownVideo, ...restVideos] = videos;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Cartelera de Conocimiento</h1>
        <p className="app-subtitle">
          {videos.length} videos analizados · Ordenados por Nivel de Hype
        </p>
      </header>

      <main className="main-content">
        {crownVideo && <CrownVideoCard video={crownVideo} />}

        <h2 className="section-title">Resto del ranking</h2>

        <div className="video-grid">
          {restVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
