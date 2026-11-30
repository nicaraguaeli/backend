import{j as e,L as x}from"./app-BWwelnV9.js";import{a as h}from"./MainLayout-C1staFXX.js";import{s as m}from"./index-BsxvijQw.js";import{T as b}from"./trending-up-B8N0Cjc4.js";function j({items:t,className:a="",title:n="LO MÁS LEÍDO",badge:i="Semana"}){const r=t||[];return r.length===0?null:e.jsxs("div",{className:`most-read-widget bg-white rounded-lg shadow-sm border ${a}`,children:[e.jsxs("div",{className:"p-3 border-bottom d-flex align-items-center justify-content-between",children:[e.jsxs("h3",{className:"h6 mb-0 fw-bold text-dark font-serif d-flex align-items-center gap-2",children:[e.jsx(b,{size:18,className:"text-abc-red"}),n]}),e.jsx("span",{className:"badge bg-light text-secondary border",children:i})]}),e.jsx("div",{children:r.slice(0,5).map((o,s)=>{const d=o.image_path?h(`storage/${o.image_path}`):`https://placehold.co/100x100/eee/ccc?text=${encodeURIComponent(o.categories?.[0]?.name.charAt(0)||"N")}`;return e.jsxs(x,{href:m("news.show",{slug:o.slug}),className:"most-read-item d-flex align-items-center gap-3 text-decoration-none p-3",children:[e.jsx("div",{className:`rank-number rank-${s+1} flex-shrink-0 fw-bold font-serif d-flex align-items-center justify-content-center rounded-circle`,children:s+1}),e.jsx("img",{src:d,alt:o.title,className:"flex-shrink-0 rounded",width:"60",height:"60",style:{objectFit:"cover",background:"#f0f0f0"},onError:c=>{const l=c.target;l.onerror=null,l.src="https://placehold.co/100x100/eee/ccc?text=Error"}}),e.jsx("div",{className:"flex-grow-1",style:{minWidth:0},children:e.jsx("h6",{className:"mb-1 text-dark fw-bold line-clamp-2 lh-sm small",children:o.title})})]},o.id)})}),e.jsx("style",{children:`
        .most-read-widget {
          border-color: #f0f0f0 !important;
        }
        .most-read-item {
          border-bottom: 1px solid #f0f0f0;
          transition: background-color 0.2s ease-in-out;
        }
        .most-read-item:last-child {
          border-bottom: none;
        }
        .most-read-item:hover {
          background-color: #fafafa;
        }
        .most-read-item:hover h6 {
          color: var(--abc-red) !important;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .rank-number {
          width: 32px;
          height: 32px;
          font-size: 1rem;
          color: #fff !important;
          transition: all 0.3s ease;
          background-color: #6c757d;
        }
        .rank-number.rank-1 { background-color: #d90429; }
        .rank-number.rank-2 { background-color: #ef233c; }
        .rank-number.rank-3 { background-color: #f05365; }
        
        .most-read-item:hover .rank-number {
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
      `})]})}const p=t=>!!t&&t.startsWith("video"),f=`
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
`;function w({variant:t="sidebar",imageUrl:a,mimeType:n,link:i="#",label:r="Publicidad",className:o=""}){const s=p(n),d=`ad-box ad-box-${t} rounded overflow-hidden shadow-sm ad-hover`;return e.jsxs("div",{className:`ad-space-container ${o} mb-4`,style:{maxWidth:"100%",overflowX:"hidden"},children:[e.jsx("style",{children:f}),e.jsx("span",{className:"d-block text-end text-muted text-uppercase mb-1",style:{fontSize:"0.6rem",letterSpacing:"1px"},children:r}),a?e.jsx("a",{href:i,target:"_blank",rel:"noopener noreferrer",className:d,children:s?e.jsx("video",{src:a,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"auto"}):e.jsx("img",{src:a,alt:"Anuncio"})}):e.jsx("a",{href:"/contacto-publicidad",className:"d-block text-decoration-none",children:e.jsxs("div",{className:`ad-box ad-box-${t} rounded overflow-hidden position-relative d-flex flex-column align-items-center justify-content-center text-center p-3 ad-placeholder`,style:{background:"linear-gradient(135deg, #212529 0%, #343a40 100%)",border:"1px solid rgba(255,255,255,0.1)"},children:[e.jsx("div",{className:"position-absolute top-0 start-0 w-100 h-100 opacity-10",style:{backgroundImage:"radial-gradient(circle, #ffffff 1px, transparent 1px)",backgroundSize:"10px 10px"}}),e.jsxs("div",{className:"position-relative z-2",children:[e.jsx("h5",{className:"text-white fw-bold mb-1 text-uppercase",style:{fontSize:"clamp(0.7rem, 2vw, 1rem)"},children:"Espacio Disponible"}),e.jsx("p",{className:"text-white-50 mb-2 d-none d-sm-block",style:{fontSize:"0.8rem"},children:"Anuncia tu marca aquí y llega a miles de personas."}),e.jsx("span",{className:"btn btn-light btn-sm fw-bold text-abc-blue rounded-pill px-3 shadow",children:"Contáctanos"})]}),e.jsx("div",{className:"position-absolute bottom-0 end-0 p-3 opacity-25 d-none d-md-block",children:e.jsxs("svg",{width:"50",height:"50",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"16"}),e.jsx("line",{x1:"8",y1:"12",x2:"16",y2:"12"})]})})]})})]})}export{w as A,j as M};
