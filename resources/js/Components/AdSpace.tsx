import React from 'react';

interface AdSpaceProps {
  variant?: 'sidebar' | 'horizontal' | 'square' | 'billboard';
  imageUrl?: string;
  mimeType?: string;
  link?: string;
  label?: string;
  className?: string;
}

const isVideo = (mimeType?: string): boolean =>
  !!mimeType && mimeType.startsWith('video');

export default function AdSpace({
  variant = 'sidebar',
  imageUrl,
  mimeType,
  link = '#',
  label = 'Publicidad',
  className = '',
}: AdSpaceProps) {

  // Dimensiones FIJAS por variante (height + maxHeight, no minHeight).
  // Esto evita que un video 16:9 se expanda a 600-700px de alto y "desaparezca"
  // visualmente. overflow:hidden en el wrapper recorta el contenido sobrante.
  const getDimensions = (): React.CSSProperties => {
    switch (variant) {
      case 'horizontal': return { height: '120px', maxHeight: '130px', width: '100%' };
      case 'billboard':  return { height: '250px', maxHeight: '260px', width: '100%' };
      case 'square':     return { height: '250px', maxHeight: '260px', width: '100%' };
      case 'sidebar':
      default:           return { height: '300px', maxHeight: '320px', width: '100%' };
    }
  };

  const boxStyle = getDimensions();
  const videoMedia = isVideo(mimeType);

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  };

  return (
    <div className={`ad-space-container ${className} mb-4`}>
      {/* Etiqueta "Publicidad" — siempre visible */}
      <span
        className="d-block text-end text-muted text-uppercase mb-1"
        style={{ fontSize: '0.6rem', letterSpacing: '1px' }}
      >
        {label}
      </span>

      {imageUrl ? (
        // El <a> actúa como contenedor de tamaño fijo; overflow:hidden recorta
        // el video/imagen si su tamaño natural supera el slot.
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="d-block shadow-sm hover-opacity rounded overflow-hidden"
          style={boxStyle}
        >
          {videoMedia ? (
            <video
              src={imageUrl}
              style={{ ...mediaStyle, backgroundColor: '#000' }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          ) : (
            <img
              src={imageUrl}
              alt="Anuncio"
              style={{ ...mediaStyle, backgroundColor: '#fff' }}
            />
          )}
        </a>
      ) : (
        /* Placeholder cuando no hay archivo */
        <a href="/contacto-publicidad" className="d-block text-decoration-none">
          <div
            className="rounded overflow-hidden position-relative d-flex flex-column align-items-center justify-content-center text-center p-4 shadow-sm group-hover"
            style={{
              ...boxStyle,
              background: 'linear-gradient(135deg, #212529 0%, #343a40 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div
              className="position-absolute top-0 start-0 w-100 h-100 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                backgroundSize: '10px 10px',
              }}
            />
            <div className="position-relative z-2">
              <h5 className="text-white fw-bold mb-2 text-uppercase">Espacio Disponible</h5>
              <p className="text-white-50 small mb-3">Anuncia tu marca aquí y llega a miles de personas.</p>
              <span className="btn btn-light btn-sm fw-bold text-abc-blue rounded-pill px-3 shadow">
                Contáctanos
              </span>
            </div>
            <div className="position-absolute bottom-0 end-0 p-3 opacity-25">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
          </div>
        </a>
      )}

      <style>{`
        .hover-opacity { transition: opacity 0.2s; }
        .hover-opacity:hover { opacity: 0.9; }
        .group-hover { transition: transform 0.3s; }
        .group-hover:hover { transform: translateY(-3px); }
        .group-hover:hover .btn { transform: scale(1.05); }
      `}</style>
    </div>
  );
}