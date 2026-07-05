import React from 'react';

/**
 * AdSpace — Componente de banner publicitario responsivo.
 *
 * Las alturas se controlan mediante clases CSS (.ad-box-*) que incluyen
 * media queries para móvil, ya que los estilos inline no permiten usar @media.
 *
 * Variantes y alturas:
 *  horizontal → 120px (desktop) / 65px  (mobile ≤767px)  — Leaderboard 728×90
 *  billboard  → 250px (desktop) / 110px (mobile ≤767px)  — Billboard 970×250
 *  square     → 250px (desktop) / 180px (mobile ≤767px)  — Medium Rectangle 300×250
 *  sidebar    → 300px (desktop) / 220px (mobile ≤767px)  — Wide Skyscraper
 */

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

const AD_STYLES = `
  /* Contenedor base */
  .ad-box {
    display: block;
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    box-sizing: border-box;
  }

  /* Alturas por variante — Desktop */
  .ad-box-horizontal { height: 120px; }
  .ad-box-billboard  { height: 250px; }
  .ad-box-square     { height: 250px; }
  .ad-box-sidebar    { height: 300px; }

  /* Media / video siempre llenan el contenedor */
  .ad-box img,
  .ad-box video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    max-width: 100%;
  }

  /* Alturas responsivas — Móvil (≤767px) */
  @media (max-width: 767px) {
    .ad-box-horizontal { height: 65px;  }
    .ad-box-billboard  { height: 110px; }
    .ad-box-square     { height: 180px; }
    .ad-box-sidebar    { height: 220px; }
  }

  /* Efectos hover */
  .ad-hover { transition: opacity 0.2s; }
  .ad-hover:hover { opacity: 0.9; }
  .ad-placeholder { transition: transform 0.3s; }
  .ad-placeholder:hover { transform: translateY(-3px); }
  .ad-placeholder:hover .btn { transform: scale(1.05); }
`;

export default function AdSpace({
  variant = 'sidebar',
  imageUrl,
  mimeType,
  link = '#',
  label = 'Publicidad',
  className = '',
}: AdSpaceProps) {
  const videoMedia = isVideo(mimeType);
  const boxClass = `ad-box ad-box-${variant} rounded overflow-hidden shadow-sm ad-hover`;

  return (
    <div className={`ad-space-container ${className} mb-4`} style={{ maxWidth: '100%', overflowX: 'hidden' }}>
      {/* Inyectar estilos responsivos una sola vez */}
      <style>{AD_STYLES}</style>

      {/* Etiqueta "Publicidad" */}
      <span
        className="d-block text-end text-muted text-uppercase mb-1"
        style={{ fontSize: '0.6rem', letterSpacing: '1px' }}
      >
        {label}
      </span>

      {imageUrl ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={boxClass}
        >
          {videoMedia ? (
            <video
              src={imageUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          ) : (
            <img src={imageUrl} alt="Anuncio" />
          )}
        </a>
      ) : (
        /* Placeholder cuando no hay archivo subido */
        <a href="/contacto-publicidad" className="d-block text-decoration-none">
          <div
            className={`ad-box ad-box-${variant} rounded overflow-hidden position-relative d-flex flex-column align-items-center justify-content-center text-center p-3 ad-placeholder`}
            style={{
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
              <h5 className="text-white fw-bold mb-1 text-uppercase" style={{ fontSize: 'clamp(0.7rem, 2vw, 1rem)' }}>
                Espacio Disponible
              </h5>
              <p className="text-white-50 mb-2 d-none d-sm-block" style={{ fontSize: '0.8rem' }}>
                Anuncia tu marca aquí y llega a miles de personas.
              </p>
              <span className="btn btn-light btn-sm fw-bold text-abc-blue rounded-pill px-3 shadow">
                Contáctanos
              </span>
            </div>
            <div className="position-absolute bottom-0 end-0 p-3 opacity-25 d-none d-md-block">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
          </div>
        </a>
      )}
    </div>
  );
}