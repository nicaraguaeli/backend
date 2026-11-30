<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class FetchYouTubeData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'youtube:fetch-data {--maxResults=50}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Fetch data from YouTube API and save to a JSON file to avoid quota limits';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $maxResults = (int) $this->option('maxResults');

        try {
            $channelId = config('services.youtube.channel_id');
            $apiKey = config('services.youtube.key');
            $uploadsPlaylistId = 'UU' . substr($channelId, 2);

            // 1. Obtener las listas de reproducción del canal (categorías)
            $playlistsResponse = Http::get('https://www.googleapis.com/youtube/v3/playlists', [
                'part' => 'snippet,contentDetails',
                'channelId' => $channelId,
                'maxResults' => 50,
                'key' => $apiKey,
            ]);

            $playlists = [];
            $videosById = collect();

            if ($playlistsResponse->ok()) {
                $playlistItems = $playlistsResponse->json('items', []);

                foreach ($playlistItems as $pl) {
                    $plId = $pl['id'] ?? null;
                    $plSnippet = $pl['snippet'] ?? [];
                    $plTitle = $plSnippet['title'] ?? '';
                    if (!$plId || empty($plTitle)) {
                        continue;
                    }

                    $plThumbs = $plSnippet['thumbnails'] ?? [];
                    $playlists[] = [
                        'id' => $plId,
                        'title' => $plTitle,
                        'description' => $plSnippet['description'] ?? '',
                        'thumbnail' => $plThumbs['high']['url']
                            ?? $plThumbs['medium']['url']
                            ?? $plThumbs['default']['url']
                            ?? '',
                        'itemCount' => (int) ($pl['contentDetails']['itemCount'] ?? 0),
                        'publishedAt' => $plSnippet['publishedAt'] ?? '',
                        'playlistUrl' => 'https://www.youtube.com/playlist?list=' . $plId,
                        'embedUrl' => 'https://www.youtube.com/embed/videoseries?list=' . $plId,
                    ];

                    // Obtener todos los videos de la lista paginando para quedarnos con los más recientes
                    $playlistVideos = collect();
                    $pageToken = null;
                    $maxPages = 15; // hasta 750 videos por lista (50 por página)

                    for ($page = 0; $page < $maxPages; $page++) {
                        $params = [
                            'part' => 'snippet,contentDetails',
                            'playlistId' => $plId,
                            'maxResults' => 50,
                            'key' => $apiKey,
                        ];
                        if ($pageToken) {
                            $params['pageToken'] = $pageToken;
                        }

                        $plVideosRes = Http::get('https://www.googleapis.com/youtube/v3/playlistItems', $params);
                        if (!$plVideosRes->ok()) {
                            break;
                        }

                        foreach ($plVideosRes->json('items', []) as $item) {
                            $videoId = $item['snippet']['resourceId']['videoId'] ?? null;
                            $title = $item['snippet']['title'] ?? '';
                            if (!$videoId || empty($title) || $title === 'Private video' || $title === 'Deleted video') {
                                continue;
                            }

                            $publishedAt = $item['contentDetails']['videoPublishedAt']
                                ?? $item['snippet']['publishedAt']
                                ?? '';

                            $playlistVideos->push([
                                'id' => $videoId,
                                'title' => $title,
                                'description' => $item['snippet']['description'] ?? '',
                                'thumbnail' => $item['snippet']['thumbnails']['high']['url']
                                    ?? $item['snippet']['thumbnails']['default']['url']
                                    ?? '',
                                'videoUrl' => 'https://www.youtube.com/embed/' . $videoId,
                                'date' => $publishedAt,
                                'category' => $plTitle,
                                'playlistId' => $plId,
                            ]);
                        }

                        $pageToken = $plVideosRes->json('nextPageToken');
                        if (!$pageToken) {
                            break;
                        }
                    }

                    // Ordenar por fecha más reciente y tomar los últimos de cada lista
                    $recentFromPlaylist = $playlistVideos
                        ->sortByDesc(fn($v) => $v['date'])
                        ->take(min($maxResults, 25));

                    foreach ($recentFromPlaylist as $video) {
                        if (!$videosById->has($video['id'])) {
                            $videosById->put($video['id'], $video);
                        }
                    }
                }

                Storage::disk('local')->put('youtube_playlists.json', json_encode($playlists));
            }

            // 2. Obtener también los últimos videos subidos al canal (para no perder videos sin lista)
            $response = Http::get('https://www.googleapis.com/youtube/v3/playlistItems', [
                'part' => 'snippet',
                'playlistId' => $uploadsPlaylistId,
                'maxResults' => $maxResults,
                'key' => $apiKey,
            ]);

            if (!$response->ok() && $videosById->isEmpty()) {
                $this->error('Failed to fetch data from YouTube API: ' . $response->body());
                Log::error('YouTube API Cron Error: ' . $response->body());
                return Command::FAILURE;
            }

            if ($response->ok()) {
                foreach ($response->json('items', []) as $item) {
                    $videoId = $item['snippet']['resourceId']['videoId'] ?? null;
                    $title = $item['snippet']['title'] ?? '';
                    if (!$videoId || empty($title) || $title === 'Private video' || $title === 'Deleted video') {
                        continue;
                    }

                    if (!$videosById->has($videoId)) {
                        $videosById->put($videoId, [
                            'id' => $videoId,
                            'title' => $title,
                            'description' => $item['snippet']['description'] ?? '',
                            'thumbnail' => $item['snippet']['thumbnails']['high']['url']
                                ?? $item['snippet']['thumbnails']['default']['url']
                                ?? '',
                            'videoUrl' => 'https://www.youtube.com/embed/' . $videoId,
                            'date' => $item['snippet']['publishedAt'] ?? '',
                            'category' => 'Otros',
                        ]);
                    }
                }
            }

            $videos = $videosById
                ->values()
                ->sortByDesc(fn($v) => $v['date'])
                ->values();

            Storage::disk('local')->put('youtube_videos.json', $videos->toJson());

            $this->info('YouTube data fetched and saved successfully.');
            return Command::SUCCESS;
        } catch (\Exception $e) {
            $this->error('An error occurred: ' . $e->getMessage());
            Log::error('YouTube API Cron Exception: ' . $e->getMessage());
            return Command::FAILURE;
        }
    }
}
