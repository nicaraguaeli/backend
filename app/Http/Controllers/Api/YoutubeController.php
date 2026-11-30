<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use App\Http\Controllers\Controller;

class YoutubeController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->query('q', '');
        $maxResults = (int) $request->query('maxResults', 200);

        // Si el archivo no existe o aún no tiene categorías de listas, actualizamos desde YouTube
        $needsRefresh = !Storage::disk('local')->exists('youtube_videos.json');
        if (!$needsRefresh) {
            $existing = json_decode(Storage::disk('local')->get('youtube_videos.json'), true);
            if (!is_array($existing) || (count($existing) > 0 && !array_key_exists('category', $existing[0]))) {
                $needsRefresh = true;
            }
        }

        if ($needsRefresh) {
            \Illuminate\Support\Facades\Artisan::call('youtube:fetch-data', [
                '--maxResults' => 50
            ]);
        }

        // Leemos del archivo json guardado
        if (Storage::disk('local')->exists('youtube_videos.json')) {
            $videos = json_decode(Storage::disk('local')->get('youtube_videos.json'), true);
            if (is_array($videos)) {
                if (!empty($query)) {
                    $queryLower = mb_strtolower($query);
                    $videos = array_filter($videos, function ($video) use ($queryLower) {
                        $title = mb_strtolower($video['title'] ?? '');
                        $desc = mb_strtolower($video['description'] ?? '');
                        return str_contains($title, $queryLower) || str_contains($desc, $queryLower);
                    });
                    $videos = array_values($videos);
                }
                return response()->json(array_slice($videos, 0, $maxResults));
            }
        }

        // Si por alguna razón falló la lectura/creación, retornamos un arreglo vacío
        return response()->json([]);
    }

    public function playlists(Request $request)
    {
        $query = $request->query('q', '');
        $maxResults = min((int) $request->query('maxResults', 50), 50);

        $playlists = Cache::remember('youtube_channel_playlists', now()->addMinutes(30), function () use ($maxResults) {
            $channelId = config('services.youtube.channel_id');
            $apiKey = config('services.youtube.key');

            if (empty($channelId) || empty($apiKey)) {
                return $this->readCachedPlaylistsFile();
            }

            try {
                $response = Http::get('https://www.googleapis.com/youtube/v3/playlists', [
                    'part' => 'snippet,contentDetails',
                    'channelId' => $channelId,
                    'maxResults' => $maxResults,
                    'key' => $apiKey,
                ]);

                if (!$response->ok()) {
                    return $this->readCachedPlaylistsFile();
                }

                $items = $response->json('items', []);
                $mapped = collect($items)
                    ->map(function ($item) {
                        $id = $item['id'] ?? null;
                        $snippet = $item['snippet'] ?? [];
                        if (!$id || empty($snippet['title'])) {
                            return null;
                        }

                        $thumbnails = $snippet['thumbnails'] ?? [];
                        $thumbnail = $thumbnails['high']['url']
                            ?? $thumbnails['medium']['url']
                            ?? $thumbnails['default']['url']
                            ?? '';

                        return [
                            'id' => $id,
                            'title' => $snippet['title'],
                            'description' => $snippet['description'] ?? '',
                            'thumbnail' => $thumbnail,
                            'itemCount' => (int) ($item['contentDetails']['itemCount'] ?? 0),
                            'publishedAt' => $snippet['publishedAt'] ?? '',
                            'playlistUrl' => 'https://www.youtube.com/playlist?list=' . $id,
                            'embedUrl' => 'https://www.youtube.com/embed/videoseries?list=' . $id,
                        ];
                    })
                    ->filter()
                    ->values()
                    ->all();

                Storage::disk('local')->put('youtube_playlists.json', json_encode($mapped));

                return $mapped;
            } catch (\Exception $e) {
                return $this->readCachedPlaylistsFile();
            }
        });

        if (!is_array($playlists)) {
            $playlists = [];
        }

        if (!empty($query)) {
            $queryLower = mb_strtolower($query);
            $playlists = array_values(array_filter($playlists, function ($pl) use ($queryLower) {
                $title = mb_strtolower($pl['title'] ?? '');
                $desc = mb_strtolower($pl['description'] ?? '');
                return str_contains($title, $queryLower) || str_contains($desc, $queryLower);
            }));
        }

        return response()->json(array_slice($playlists, 0, $maxResults));
    }

    private function readCachedPlaylistsFile(): array
    {
        if (!Storage::disk('local')->exists('youtube_playlists.json')) {
            return [];
        }

        $decoded = json_decode(Storage::disk('local')->get('youtube_playlists.json'), true);
        return is_array($decoded) ? $decoded : [];
    }
}