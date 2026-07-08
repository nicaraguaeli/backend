import React from 'react';
import { Link } from '@inertiajs/react';
import { asset } from '@/url';
import { Heart, MessageCircle, Music, Trophy, Headphones, Tv, ArrowRight, Sparkles } from 'lucide-react';
import RadioSchedule from './RadioSchedule';
import { Category, ArticleData } from '@/types';
import { route } from 'ziggy-js';

interface FeaturedCategoriesProps {
  categories?: Category[];
  onCategoryClick?: (slug: string) => void;
  onNavigate?: (view: string) => void;
}

const ICONS = [Heart, MessageCircle, Music, Trophy, Headphones, Tv, Sparkles];
const COLORS = ['#6f42c1', '#ffc107', '#0dcaf0', '#198754', '#d63384', '#dc3545'];



interface CategoryRowProps {
  cat: Category;
  index: number;
  onCategoryClick?: (slug: string) => void;
}

function CategoryNewsRow({ cat, index, onCategoryClick }: CategoryRowProps) {
  const color = cat.theme_color || COLORS[index % COLORS.length];
  const colorSecondary = cat.theme_color_secondary;
  const gradient = colorSecondary
    ? `linear-gradient(135deg, ${color} 0%, ${colorSecondary} 100%)`
    : `linear-gradient(135deg, ${color} 0%, ${color}99 100%)`;

  const catImage = cat.image_path
    ? asset(`storage/${cat.image_path}`)
    : `https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=400&auto=format&fit=crop`;

  const news: ArticleData[] = cat.latest_news || [];

  const handleCatClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onCategoryClick) onCategoryClick(cat.slug);
  };

  return (
    <div className="fc-row">
      {/* Category Header Strip */}
      <div className="fc-header" style={{ background: gradient }}>
        <div className="fc-header-bg" style={{ backgroundImage: `url(${catImage})` }} />
        <div className="fc-header-overlay" />
        <div className="fc-header-content">
          <div className="fc-header-left">
            <span className="fc-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <a href="#" onClick={handleCatClick} className="fc-cat-name text-decoration-none">
                {cat.name}
              </a>
              {cat.description && <p className="fc-cat-desc">{cat.description}</p>}
            </div>
          </div>
          <a href="#" onClick={handleCatClick} className="fc-see-all text-decoration-none">
            <span>Ver todo</span>
            <ArrowRight size={16} />
          </a>
        </div>
        <div
          className="fc-header-accent"
          style={{ background: colorSecondary ? `linear-gradient(90deg, ${color}, ${colorSecondary})` : color }}
        />
      </div>

      {/* News Grid */}
      {news.length > 0 ? (
        <div className="fc-news-grid">
          {news.slice(0, 4).map((article, ni) => {
            const imgUrl = article.image_path ? asset(`storage/${article.image_path}`) : null;
            const isLead = ni === 0;
            return (
              <Link
                key={article.id}
                href={route('news.show', { slug: article.slug })}
                className={`fc-news-card ${isLead ? 'fc-news-card--lead' : ''} text-decoration-none`}
              >
                {imgUrl && (
                  <div className="fc-news-img">
                    <img
                      src={imgUrl}
                      alt={article.title}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                )}
                <div className="fc-news-body">
                  <h4 className="fc-news-title">{article.title}</h4>
                  {isLead && article.excerpt && (
                    <p className="fc-news-excerpt">{article.excerpt}</p>
                  )}
                </div>
                <div className="fc-news-accent" style={{ background: color }} />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="fc-empty"><p>No hay noticias disponibles en esta categoría.</p></div>
      )}
    </div>
  );
}

export default function FeaturedCategories({ categories = [], onCategoryClick, onNavigate }: FeaturedCategoriesProps) {

  const displayCategories = categories.map((cat, index) => ({
    id: cat.id,
    title: cat.name,
    subtitle: 'Explora más',
    icon: ICONS[index % ICONS.length],
    color: cat.theme_color || COLORS[index % COLORS.length],
    colorSecondary: cat.theme_color_secondary,
    image: cat.image_path ? asset(`storage/${cat.image_path}`) : 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
    target: cat.slug
  }));

  const handleClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (onCategoryClick) {
      onCategoryClick(slug);
    }
  };

  return (
    <section className="featured-categories-section py-5 position-relative overflow-hidden w-100">

      {/* Background */}
      <div className="position-absolute top-0 start-0 w-100 h-100 z-0"
        style={{ background: 'radial-gradient(ellipse at bottom, #0f172a 0%, #020617 100%)' }}>
      </div>

      {/* Mesh Texture */}
      <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 215, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 215, 0, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
      </div>

      {/* Glow */}
      <div className="position-absolute top-0 start-50 translate-middle w-75 h-50 bg-abc-blue rounded-circle blur-4xl opacity-10"></div>

      <div className="container position-relative z-1">

        {/* ── PART 1: Section Header + Grid + RadioSchedule (diseño original) ── */}
        <div className="text-center mb-5">
          <span className="text-abc-gold text-uppercase fw-bold small letter-spacing-2 mb-2 d-block">Explora Nuestro Contenido</span>
          <h2 className="display-5 fw-bold text-white font-serif mb-0 d-flex align-items-center justify-content-center gap-3">
            <span className="d-none d-md-block" style={{ height: '1px', width: '50px', background: 'var(--abc-gold)' }}></span>
            DE INTERES
            <span className="d-none d-md-block" style={{ height: '1px', width: '50px', background: 'var(--abc-gold)' }}></span>
          </h2>
        </div>

        <div className="row g-4 mb-5">
          {/* Left Column: Categories Grid */}
          <div className="col-lg-8">
            <div className="row g-2 g-md-4">
              {displayCategories.length > 0 ? (
                displayCategories.map((cat, index) => {
                  const isLarge = index < 2;
                  const gradientStyle = cat.colorSecondary
                    ? `linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 50%, ${cat.color} 80%, ${cat.colorSecondary} 100%)`
                    : `linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 50%, ${cat.color} 100%)`;

                  const bottomBarStyle = cat.colorSecondary
                    ? `linear-gradient(to right, ${cat.color}, ${cat.colorSecondary})`
                    : cat.color;

                  return (
                    <div key={cat.id} className={isLarge ? "col-6 col-md-6" : "col-6 col-md-4"}>
                      <a href="#" onClick={(e) => handleClick(e, cat.target)} className="text-decoration-none h-100 d-block">
                        <div
                          className="vertical-card position-relative rounded-1 overflow-hidden h-100 border border-secondary border-opacity-25"
                          style={{ minHeight: isLarge ? '450px' : '280px', background: '#000' }}
                        >
                          <div
                            className="bg-image position-absolute top-0 start-0 w-100 h-100"
                            style={{ backgroundImage: `url(${cat.image})`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.8s ease' }}
                          ></div>
                          <div
                            className="overlay position-absolute top-0 start-0 w-100 h-100"
                            style={{ background: gradientStyle, opacity: 0.85 }}
                          ></div>

                          <div className="card-content position-relative h-100 d-flex flex-column justify-content-center align-items-center p-4 z-2 text-white text-center">
                            <div className={`icon-container ${isLarge ? 'mb-4' : 'mb-3'}`}></div>
                            <div className="text-container">
                              <h3 className={`${isLarge ? 'h3' : 'h5'} fw-bold font-serif mb-2 lh-1 text-shadow`}>{cat.title}</h3>
                              <p className="text-white-75 mb-4 text-uppercase tracking-wider fw-bold letter-spacing-2" style={{ fontSize: isLarge ? '0.8rem' : '0.7rem' }}>{cat.subtitle}</p>
                              <div className="btn-wrapper opacity-0 translate-y-4">
                                <span className={`btn btn-outline-light rounded-0 ${isLarge ? 'px-4 py-2' : 'px-3 py-1'} fw-bold text-uppercase border-2 btn-sm`}>Explorar</span>
                              </div>
                            </div>
                          </div>
                          <div className="position-absolute bottom-0 start-0 w-100" style={{ height: '6px', background: bottomBarStyle }}></div>
                        </div>
                      </a>
                    </div>
                  );
                })
              ) : (
                <div className="col-12 text-center text-white py-5">
                  <p className="h5">No hay categorías destacadas disponibles.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Radio Schedule */}
          <div className="col-lg-4">
            <RadioSchedule />
          </div>
        </div>

        {/* ── PART 2: Divider ── */}
        {categories.length > 0 && (
          <div className="fc-divider">
            <span className="fc-divider-line" />
            <span className="fc-divider-label">Últimas noticias por categoría</span>
            <span className="fc-divider-line" />
          </div>
        )}

        {/* ── PART 2: Category Rows with News ── */}
        {categories.length > 0 && (
          <div className="fc-rows">
            {categories.map((cat, index) => (
              <CategoryNewsRow key={cat.id} cat={cat} index={index} onCategoryClick={onCategoryClick} />
            ))}
          </div>
        )}

      </div>

      <style>{`
        .blur-4xl { filter: blur(100px); }
        .letter-spacing-2 { letter-spacing: 2px; }
        .backdrop-blur { backdrop-filter: blur(4px); background: rgba(255,255,255,0.1); }
        .text-shadow { text-shadow: 0 2px 10px rgba(0,0,0,0.5); }

        /* ── ORIGINAL CARD STYLES ── */
        .vertical-card {
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .vertical-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.6);
          border-color: rgba(255,255,255,0.5) !important;
        }
        .vertical-card:hover .bg-image {
          transform: scale(1.1);
          filter: saturate(1.2);
        }
        .vertical-card:hover .icon-container { transform: scale(1.1); }
        .vertical-card .icon-container, .vertical-card .text-container { transition: transform 0.4s ease; }
        .vertical-card .btn-wrapper { transition: all 0.4s ease; transform: translateY(20px); }
        .vertical-card:hover .btn-wrapper { opacity: 1; transform: translateY(0); }

        @media (max-width: 767.98px) {
          .vertical-card { min-height: 180px !important; }
          .card-content { padding: 1rem !important; }
          .icon-container { margin-bottom: 0.5rem !important; }
          .icon-container > div { padding: 0.5rem !important; }
          .text-container h3 { font-size: 0.85rem !important; margin-bottom: 0 !important; }
          .text-container p { display: none; }
          .btn-wrapper { display: none; }
        }

        /* ── DIVIDER ── */
        .fc-divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
        }
        .fc-divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,215,0,0.4), transparent);
        }
        .fc-divider-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,215,0,0.6);
          white-space: nowrap;
        }

        /* ── CATEGORY ROWS ── */
        .fc-rows {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .fc-row {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .fc-row:hover {
          border-color: rgba(255,255,255,0.15);
          box-shadow: 0 8px 40px rgba(0,0,0,0.4);
        }

        /* ── CATEGORY HEADER ── */
        .fc-header {
          position: relative;
          overflow: hidden;
          padding: 20px 28px;
          min-height: 90px;
          display: flex;
          align-items: center;
        }
        .fc-header-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0.18;
          transition: transform 0.6s ease;
        }
        .fc-row:hover .fc-header-bg { transform: scale(1.05); }
        .fc-header-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%);
        }
        .fc-header-content {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 16px;
        }
        .fc-header-left {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .fc-index {
          font-family: Georgia, serif;
          font-size: 2.2rem;
          font-weight: 900;
          color: rgba(255,255,255,0.25);
          line-height: 1;
          letter-spacing: -2px;
          flex-shrink: 0;
        }
        .fc-cat-name {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.5px;
          display: block;
          transition: color 0.2s;
          text-shadow: 0 2px 8px rgba(0,0,0,0.5);
        }
        .fc-cat-name:hover { color: rgba(255,255,255,0.85); }
        .fc-cat-desc {
          color: rgba(255,255,255,0.65);
          font-size: 0.78rem;
          margin: 3px 0 0;
        }
        .fc-see-all {
          display: flex;
          align-items: center;
          gap: 7px;
          color: rgba(255,255,255,0.85);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 6px 14px;
          border-radius: 4px;
          flex-shrink: 0;
          transition: all 0.25s ease;
          backdrop-filter: blur(4px);
          background: rgba(255,255,255,0.08);
          white-space: nowrap;
        }
        .fc-see-all:hover {
          background: rgba(255,255,255,0.18);
          border-color: rgba(255,255,255,0.5);
          color: #fff;
          gap: 10px;
        }
        .fc-header-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
        }

        /* ── NEWS GRID ── */
        .fc-news-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: #0d1525;
        }
        .fc-news-card {
          position: relative;
          display: flex;
          flex-direction: column;
          background: transparent;
          border-right: 1px solid rgba(255,255,255,0.06);
          transition: background 0.25s ease;
          overflow: hidden;
        }
        .fc-news-card:last-child { border-right: none; }
        .fc-news-card:hover { background: rgba(255,255,255,0.04); }
        .fc-news-img {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          overflow: hidden;
          flex-shrink: 0;
          background: #0a1020;
        }
        .fc-news-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
          display: block;
        }
        .fc-news-card:hover .fc-news-img img { transform: scale(1.06); }
        .fc-news-img-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #fff;
          padding: 3px 8px;
          border-radius: 3px;
        }
        .fc-news-body {
          padding: 14px 16px 18px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .fc-news-title {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: rgba(255,255,255,0.88);
          line-height: 1.4;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color 0.2s;
        }
        .fc-news-card:hover .fc-news-title { color: #fff; }
        .fc-news-excerpt {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.45);
          line-height: 1.5;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .fc-news-meta {
          display: flex;
          align-items: center;
          gap: 5px;
          color: rgba(255,255,255,0.35);
          font-size: 0.7rem;
          margin-top: auto;
          padding-top: 6px;
        }
        .fc-news-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .fc-news-card:hover .fc-news-accent { opacity: 1; }
        .fc-news-card--lead .fc-news-title {
          font-size: 0.95rem;
          -webkit-line-clamp: 4;
        }
        .fc-empty {
          padding: 32px;
          text-align: center;
          color: rgba(255,255,255,0.3);
          font-size: 0.85rem;
          background: #0d1525;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 991.98px) {
          .fc-news-grid { grid-template-columns: repeat(2, 1fr); }
          .fc-news-card:nth-child(2n) { border-right: none; }
          .fc-news-card:nth-child(2n+1) { border-right: 1px solid rgba(255,255,255,0.06); }
        }
        @media (max-width: 767.98px) {
          .fc-rows { gap: 24px; }
          .fc-header { padding: 16px 18px; min-height: 72px; }
          .fc-cat-name { font-size: 1.1rem; }
          .fc-index { font-size: 1.6rem; }
          .fc-news-grid { grid-template-columns: repeat(2, 1fr); }
          .fc-news-card:nth-child(2n) { border-right: none; }
          .fc-news-card:nth-child(2n+1) { border-right: 1px solid rgba(255,255,255,0.06); }
          .fc-news-title { font-size: 0.78rem; }
          .fc-news-body { padding: 10px 12px 14px; }
          .fc-see-all span { display: none; }
          .fc-see-all { padding: 7px; border-radius: 50%; }
          .fc-divider-label { font-size: 0.6rem; letter-spacing: 2px; }
        }
        @media (max-width: 479.98px) {
          .fc-news-grid { grid-template-columns: 1fr; }
          .fc-news-card {
            flex-direction: row;
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.06);
          }
          .fc-news-card:last-child { border-bottom: none; }
          .fc-news-img { width: 110px; aspect-ratio: 1/1; flex-shrink: 0; }
          .fc-news-img-badge { display: none; }
          .fc-news-body { padding: 10px 14px; }
        }
      `}</style>
    </section>
  );
}
