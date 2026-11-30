import { Video, YoutubePlaylist, YoutubePlaylistCategory } from '../types';

/** Normaliza la fecha ISO 8601 del backend a string legible */
const formatDate = (isoDate: string): string => {
  if (!isoDate) return '';
  try {
    return new Date(isoDate).toLocaleDateString('es-NI', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
};

/** Mapea el objeto crudo del JSON de YouTube al tipo Video esperado por los componentes */
const mapToVideo = (raw: Record<string, string>): Video => ({
  id: String(raw.id ?? ''),
  title: raw.title ?? '',
  description: raw.description ?? '',
  thumbnail: raw.thumbnail ?? '',
  videoUrl: raw.videoUrl ?? '',
  date: formatDate(raw.date ?? ''),
  location: 'Nicaragua',
  duration: raw.duration ?? '',
  category: raw.category ?? 'ABC TV',
});

export const fetchYoutubeVideos = async (query: string = '', maxResults: number = 10): Promise<Video[]> => {
  try {
    const params = new URLSearchParams({ maxResults: String(maxResults) });
    if (query) params.set('q', query);

    const response = await fetch(`/youtube?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Error fetching videos: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) return [];

    return data.map(mapToVideo);
  } catch (error) {
    console.error('[youtubeService]', error);
    return [];
  }
};

const PLAYLIST_CATEGORY_RULES: Array<{ category: string; keywords: string[] }> = [
  {
    category: 'Noticias ABC',
    keywords: ['noticias abc', 'noticia', 'noticiero', 'informativo', 'edición', 'edicion', 'nacional', 'internacional', 'sucesos', 'resumen'],
  },
  {
    category: 'REPORTAJES ABC',
    keywords: ['reportajes abc', 'reportaje', 'documental', 'especial', 'investigación', 'investigacion', 'crónica', 'cronica'],
  },
  {
    category: 'Deportes ABC',
    keywords: ['deportes abc', 'deporte', 'deportiva', 'fútbol', 'futbol', 'béisbol', 'beisbol', 'liga', 'baloncesto'],
  },
  {
    category: 'RUTA ABC',
    keywords: ['ruta abc', 'ruta', 'turismo', 'viaje', 'recorrido'],
  },
  {
    category: 'Perfiles que inspiran',
    keywords: ['perfiles que inspiran', 'perfil', 'entrevista', 'opinión', 'opinion', 'debate', 'diálogo', 'dialogo', 'entre nos', 'conversatorio'],
  },
  {
    category: 'Salud y Educación',
    keywords: ['salud', 'educación', 'educacion', 'familia', 'bienestar', 'medicina'],
  },
  {
    category: 'Entretenimiento y Música',
    keywords: ['música', 'musica', 'entretenimiento', 'cultura', 'arte', 'concierto', 'show', 'evento', 'festival'],
  },
];

const PLAYLIST_CATEGORY_ORDER = [
  ...PLAYLIST_CATEGORY_RULES.map((r) => r.category),
  'Otros',
];

const classifyPlaylistCategory = (title: string, description: string, explicitCategory?: string): string => {
  if (explicitCategory && explicitCategory.trim() !== '') {
    return explicitCategory.trim();
  }

  const text = `${title} ${description}`.toLowerCase();
  for (const rule of PLAYLIST_CATEGORY_RULES) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      return rule.category;
    }
  }
  return 'Otros';
};

const mapToPlaylist = (raw: Record<string, unknown>): YoutubePlaylist => {
  const title = String(raw.title ?? '');
  const description = String(raw.description ?? '');
  const publishedAt = String(raw.publishedAt ?? '');
  const id = String(raw.id ?? '');

  return {
    id,
    title,
    description,
    thumbnail: String(raw.thumbnail ?? ''),
    itemCount: Number(raw.itemCount ?? 0),
    publishedAt,
    date: formatDate(publishedAt),
    playlistUrl: String(raw.playlistUrl ?? `https://www.youtube.com/playlist?list=${id}`),
    embedUrl: String(raw.embedUrl ?? `https://www.youtube.com/embed/videoseries?list=${id}`),
    category: classifyPlaylistCategory(title, description, raw.category ? String(raw.category) : undefined),
  };
};

/** Obtiene las listas de reproducción del canal ordenadas por categoría */
export const fetchYoutubePlaylists = async (query: string = '', maxResults: number = 50): Promise<YoutubePlaylist[]> => {
  try {
    const params = new URLSearchParams({ maxResults: String(maxResults) });
    if (query) params.set('q', query);

    const response = await fetch(`/youtube/playlists?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Error fetching playlists: ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) return [];

    return data
      .map((item) => mapToPlaylist(item as Record<string, unknown>))
      .sort((a, b) => {
        const orderA = PLAYLIST_CATEGORY_ORDER.indexOf(a.category);
        const orderB = PLAYLIST_CATEGORY_ORDER.indexOf(b.category);
        const rankA = orderA === -1 ? PLAYLIST_CATEGORY_ORDER.length : orderA;
        const rankB = orderB === -1 ? PLAYLIST_CATEGORY_ORDER.length : orderB;

        if (rankA !== rankB) return rankA - rankB;
        return a.title.localeCompare(b.title, 'es');
      });
  } catch (error) {
    console.error('[youtubeService:playlists]', error);
    return [];
  }
};

/** Agrupa las listas de reproducción del canal por categoría en orden */
export const groupPlaylistsByCategory = (playlists: YoutubePlaylist[]): YoutubePlaylistCategory[] => {
  const grouped = new Map<string, YoutubePlaylist[]>();

  for (const playlist of playlists) {
    const list = grouped.get(playlist.category) ?? [];
    list.push(playlist);
    grouped.set(playlist.category, list);
  }

  return Array.from(grouped.entries())
    .sort(([catA], [catB]) => {
      const orderA = PLAYLIST_CATEGORY_ORDER.indexOf(catA);
      const orderB = PLAYLIST_CATEGORY_ORDER.indexOf(catB);
      const rankA = orderA === -1 ? PLAYLIST_CATEGORY_ORDER.length : orderA;
      const rankB = orderB === -1 ? PLAYLIST_CATEGORY_ORDER.length : orderB;
      if (rankA !== rankB) return rankA - rankB;
      return catA.localeCompare(catB, 'es');
    })
    .map(([category, items]) => ({
      category,
      playlists: items,
    }));
};

/** Obtiene las listas de reproducción del canal ya agrupadas y ordenadas por categoría */
export const fetchYoutubePlaylistsByCategory = async (
  query: string = '',
  maxResults: number = 50
): Promise<YoutubePlaylistCategory[]> => {
  const playlists = await fetchYoutubePlaylists(query, maxResults);
  return groupPlaylistsByCategory(playlists);
};