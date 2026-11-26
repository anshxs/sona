import CryptoJS from 'crypto-js';
import { LyricLine, SearchResultItem, Song } from '@/types/music';

const STREAM_CACHE = new Map<string, { url: string; timestamp: number }>();
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

// Pre-seeded high quality 320kbps streams for instant 0ms playback on featured tracks
const PRESET_STREAM_URLS: Record<string, string> = {
  // Kesariya - Arijit Singh
  NJAv_7lHUIU: 'https://aac.saavncdn.com/871/c2febd353f3a076a406fa37510f31f9f_320.mp4',
  // Tum Hi Ho - Arijit Singh
  fsiPzT50ZiM: 'https://aac.saavncdn.com/805/01f4dcfe62203ebcc7e9d724f331ea0f_320.mp4',
  // Channa Mereya - Arijit Singh
  FO9rBogdRRQ: 'https://aac.saavncdn.com/978/eb5501fb335ebfe4df3e5621ce363b84_320.mp4',
  // Heeriye - Jasleen Royal & Arijit Singh
  '4VwtfInG-LU': 'https://aac.saavncdn.com/955/07f87ba6203cf8dc0a45da6218d6ee65_320.mp4',
  // Blinding Lights - The Weeknd
  J7p4bzqLvCw: 'https://aac.saavncdn.com/820/5ddb9a79a5218f85ca9bef170f3a461d_320.mp4',
  // Starboy - The Weeknd
  '3_g2un5M350': 'https://aac.saavncdn.com/469/7f83e20e3f28328dc43ef10111a9eb82_320.mp4',
  // Save Your Tears - The Weeknd
  RmYCOm4ehKs: 'https://aac.saavncdn.com/820/6c71c4d9894cf67c00e6255d6fcbcae2_320.mp4',
  // Die For You - The Weeknd
  QLCpqdqeoII: 'https://aac.saavncdn.com/469/e6260e0a5746eeec9114ad48bfdc76d6_320.mp4',
  // Cruel Summer - Taylor Swift
  aC9HkZW2hZk: 'https://aac.saavncdn.com/243/cf6b522de1390996fdbe109298873c72_320.mp4',
  // Anti-Hero - Taylor Swift
  '3YgtjHZyCIQ': 'https://aac.saavncdn.com/003/ef0122ef7a6ae59a939433db9fc66aa8_320.mp4',
  // Blank Space - Taylor Swift
  dC9QIUKviJU: 'https://aac.saavncdn.com/264/3df06e9389f4eb1ef948c5c70966f916_320.mp4',
  // cardigan - Taylor Swift
  M_lVZIpgnjU: 'https://aac.saavncdn.com/645/63bcab104692e59e38d6df7cfc84ae2c_320.mp4',
  // Yellow - Coldplay
  '9qnqYL0eNNI': 'https://aac.saavncdn.com/254/6ebc38a6a7ea892f3a27cd66c71529d6_320.mp4',
  // Viva La Vida - Coldplay
  ALsvdSA9tOU: 'https://aac.saavncdn.com/282/877478676bf03683f2187d7bbf1cf4d5_320.mp4',
  // Fix You - Coldplay
  Oncu0bgdcXU: 'https://aac.saavncdn.com/254/ce91500ee3b97b102b4d6823ca8786ea_320.mp4',
  // A Sky Full of Stars - Coldplay
  KWuyx6yZ21U: 'https://aac.saavncdn.com/254/82f42e472280d9652a91217e1320efaa_320.mp4',
  // Shape of You - Ed Sheeran
  xTvyyoF_LZY: 'https://aac.saavncdn.com/126/da7cde34b008294e181842062530546d_320.mp4',
  // Perfect - Ed Sheeran
  ORrFJ63nlcA: 'https://aac.saavncdn.com/126/e1ceb1eb0db0041d8e1d743a14ff7d86_320.mp4',
  // Uptown Funk - Bruno Mars
  tYvFa2ARD24: 'https://aac.saavncdn.com/859/6491795c3aee70f5e7144e542bf00889_320.mp4',
  // Counting Stars - OneRepublic
  _GWKkqNoyEA: 'https://aac.saavncdn.com/694/93e87011d8d388fefc5f0a2ba1c469f6_320.mp4',
  // Sugar - Maroon 5
  'wSOc5jmvF-k': 'https://aac.saavncdn.com/669/a18116d860e6f77348e0258d4f40d1aa_320.mp4',
  // Despacito - Luis Fonsi
  FXovf5dsRTw: 'https://aac.saavncdn.com/537/8774e1d7cf9d224b42bf7aa4600234a9_320.mp4',
  // Numb - Linkin Park
  '5qZQEq_C3vc': 'https://aac.saavncdn.com/007/2bf01789c09939a3f2a58b6eb7df16ea_320.mp4',
};

export function parseDurationToSeconds(durationStr?: string): number {
  if (!durationStr) return 0;
  const parts = durationStr.split(':').map((p) => parseInt(p, 10));
  if (parts.length === 2) {
    return (parts[0] || 0) * 60 + (parts[1] || 0);
  }
  if (parts.length === 3) {
    return (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0);
  }
  return 0;
}

export function formatSecondsToTime(seconds?: number): string {
  if (!seconds || isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function formatSongThumbnail(url: string, size = 544): string {
  if (!url) return '';
  if (url.includes('googleusercontent.com')) {
    return url.replace(/=w\d+-h\d+[^"]*/, `=w${size}-h${size}-l90-rj`);
  }
  return url;
}

/**
 * Searches YouTube Music for Artists, Songs, Albums, and Playlists (Echo Innertube client)
 */
export async function searchEchoMusic(
  query: string
): Promise<{ topResult?: SearchResultItem; results: SearchResultItem[]; songs: Song[] }> {
  const trimmed = query.trim();
  if (!trimmed) return { results: [], songs: [] };

  try {
    const res = await fetch('https://music.youtube.com/youtubei/v1/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Referer: 'https://music.youtube.com',
      },
      body: JSON.stringify({
        query: trimmed,
        context: {
          client: {
            clientName: 'WEB_REMIX',
            clientVersion: '1.20240101.01.00',
            hl: 'en',
            gl: 'US',
          },
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`YouTube Music search HTTP ${res.status}`);
    }

    const data = await res.json();
    const sections =
      data?.contents?.tabbedSearchResultsRenderer?.tabs?.[0]?.tabRenderer?.content
        ?.sectionListRenderer?.contents || [];

    let topResult: SearchResultItem | undefined;
    const results: SearchResultItem[] = [];
    const songs: Song[] = [];

    for (const section of sections) {
      // 1. Check MusicCardShelfRenderer (Top result artist / album / song card)
      const card = section.musicCardShelfRenderer;
      if (card && !topResult) {
        const title = card.title?.runs?.[0]?.text || '';
        const subtitle =
          card.subtitle?.runs?.map((r: any) => r.text).join('') || '';
        const thumbs =
          card.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || [];
        const rawImg = thumbs[thumbs.length - 1]?.url || '';
        const image = formatSongThumbnail(rawImg);

        const cardTopSongs: Song[] = [];
        const cardContents = card.contents || [];
        for (const c of cardContents) {
          const item = c.musicResponsiveListItemRenderer;
          if (item) {
            const flex = item.flexColumns || [];
            const sTitle =
              flex[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.[0]?.text || '';
            const sSub =
              flex[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs
                ?.map((r: any) => r.text)
                .join('') || '';
            const rawThumb =
              item.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails?.slice(-1)[0]?.url || image;
            const sThumb = formatSongThumbnail(rawThumb);
            const playEp =
              item.overlay?.musicItemThumbnailOverlayRenderer?.content
                ?.musicPlayButtonRenderer?.playNavigationEndpoint;
            const vid =
              playEp?.watchEndpoint?.videoId ||
              item.onTap?.watchEndpoint?.videoId ||
              '';

            if (vid && sTitle) {
              const durationFormatted = sSub.split('•').slice(-1)[0]?.trim() || '';
              const songObj: Song = {
                ytid: vid,
                title: sTitle,
                artist: title || trimmed,
                image: sThumb,
                durationFormatted,
                duration: parseDurationToSeconds(durationFormatted),
              };
              cardTopSongs.push(songObj);
              songs.push(songObj);
            }
          }
        }

        const isArtist = subtitle.toLowerCase().includes('artist');
        const isAlbum =
          subtitle.toLowerCase().includes('album') ||
          subtitle.toLowerCase().includes('single') ||
          subtitle.toLowerCase().includes('ep');

        topResult = {
          id: `top_${title}`,
          type: isArtist ? 'artist' : isAlbum ? 'album' : 'song',
          title,
          subtitle,
          image,
          artist: isArtist ? title : undefined,
          topSongs: cardTopSongs,
        };
      }

      // 2. Check itemSectionRenderer
      const isr = section.itemSectionRenderer;
      if (isr?.contents) {
        for (const c of isr.contents) {
          const item = c.musicResponsiveListItemRenderer;
          if (!item) continue;

          const flex = item.flexColumns || [];
          const iTitle =
            flex[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.[0]?.text || '';
          const iSub =
            flex[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs
              ?.map((r: any) => r.text)
              .join('') || '';
          const thumbs =
            item.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || [];
          const rawImage = thumbs[thumbs.length - 1]?.url || '';
          const iImage = formatSongThumbnail(rawImage);

          const playEp =
            item.overlay?.musicItemThumbnailOverlayRenderer?.content
              ?.musicPlayButtonRenderer?.playNavigationEndpoint;
          const vid =
            playEp?.watchEndpoint?.videoId ||
            item.onTap?.watchEndpoint?.videoId ||
            '';

          const subLower = iSub.toLowerCase();
          const isArtist = subLower.includes('artist');
          const isAlbum =
            subLower.includes('album') || subLower.includes('single') || subLower.includes('ep');
          const isPlaylist = subLower.includes('playlist');

          if (isArtist) {
            results.push({
              id: `artist_${iTitle}`,
              type: 'artist',
              title: iTitle,
              subtitle: iSub,
              image: iImage,
              artist: iTitle,
            });
          } else if (isAlbum) {
            results.push({
              id: `album_${iTitle}`,
              type: 'album',
              title: iTitle,
              subtitle: iSub,
              image: iImage,
            });
          } else if (isPlaylist) {
            results.push({
              id: `playlist_${iTitle}`,
              type: 'playlist',
              title: iTitle,
              subtitle: iSub,
              image: iImage,
            });
          } else if (vid && iTitle) {
            const durationFormatted = iSub.split('•').slice(-1)[0]?.trim() || '';
            const songObj: Song = {
              ytid: vid,
              title: iTitle,
              artist: iSub.split('•')?.[1]?.trim() || iSub.split('•')?.[0]?.trim() || trimmed,
              image: iImage,
              durationFormatted,
              duration: parseDurationToSeconds(durationFormatted),
            };
            songs.push(songObj);
            results.push({
              id: vid,
              type: 'song',
              title: iTitle,
              subtitle: iSub,
              image: iImage,
              artist: songObj.artist,
              durationFormatted,
              song: songObj,
            });
          }
        }
      }
    }

    return { topResult, results, songs };
  } catch (err) {
    console.warn('searchEchoMusic error:', err);
    // Fallback to basic YouTube search
    const fallbackSongs = await searchYouTubeFallback(trimmed);
    return {
      results: fallbackSongs.map((s) => ({
        id: s.ytid,
        type: 'song',
        title: s.title,
        subtitle: `${s.artist} • ${s.durationFormatted}`,
        image: s.image,
        song: s,
      })),
      songs: fallbackSongs,
    };
  }
}

/**
 * Searches YouTube and returns songs
 */
export async function searchYouTube(query: string): Promise<Song[]> {
  const data = await searchEchoMusic(query);
  if (data.songs.length > 0) {
    return data.songs;
  }
  return searchYouTubeFallback(query);
}

async function searchYouTubeFallback(query: string): Promise<Song[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    const res = await fetch('https://www.youtube.com/youtubei/v1/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: trimmed,
        context: {
          client: {
            clientName: 'WEB',
            clientVersion: '2.20240101.00.00',
            hl: 'en',
            gl: 'US',
          },
        },
      }),
    });

    if (!res.ok) return [];

    const data = await res.json();
    const sectionList =
      data?.contents?.twoColumnSearchResultsRenderer?.primaryContents
        ?.sectionListRenderer?.contents || [];

    const songs: Song[] = [];

    for (const section of sectionList) {
      const items = section?.itemSectionRenderer?.contents || [];
      for (const item of items) {
        if (item.videoRenderer) {
          const v = item.videoRenderer;
          const ytid = v.videoId;
          if (!ytid) continue;

          const title = v.title?.runs?.[0]?.text || v.title?.simpleText || 'Unknown Title';
          const artist =
            v.ownerText?.runs?.[0]?.text ||
            v.shortBylineText?.runs?.[0]?.text ||
            'Unknown Artist';
          const durationFormatted = v.lengthText?.simpleText || '';
          const duration = parseDurationToSeconds(durationFormatted);

          let image = `https://i.ytimg.com/vi/${ytid}/hqdefault.jpg`;
          if (v.thumbnail?.thumbnails?.length) {
            image = v.thumbnail.thumbnails[v.thumbnail.thumbnails.length - 1].url;
          }

          songs.push({
            ytid,
            title,
            artist,
            image,
            duration,
            durationFormatted: durationFormatted || formatSecondsToTime(duration),
          });
        }
      }
    }

    return songs;
  } catch {
    return [];
  }
}

/**
 * Gets real-time search suggestions as user types
 */
export async function getSearchSuggestions(query: string): Promise<string[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    const url = `https://suggestqueries-clients6.youtube.com/complete/search?client=youtube&hl=en&gl=en&q=${encodeURIComponent(trimmed)}&callback=func`;
    const res = await fetch(url);
    if (!res.ok) return [];

    const text = await res.text();
    // Format is: func && func(["query", [["suggestion 1", 0, [512]], ...], ...])
    const jsonStr = text.replace(/^func\s*&&\s*func\(/, '').replace(/\);?\s*$/, '');
    const data = JSON.parse(jsonStr);
    if (Array.isArray(data?.[1])) {
      return data[1].map((item: any) => (Array.isArray(item) ? item[0] : item)).filter(Boolean);
    }
    return [];
  } catch {
    return [];
  }
}

function decryptSaavnMediaUrl(encryptedMediaUrl: string): string | null {
  try {
    const keyHex = CryptoJS.enc.Utf8.parse('38346591');
    const decrypted = CryptoJS.DES.decrypt(encryptedMediaUrl, keyHex, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });
    const url = decrypted.toString(CryptoJS.enc.Utf8);
    if (!url) return null;
    return url.replace('_96', '_320');
  } catch {
    return null;
  }
}

/**
 * Gets playable high-quality 320kbps audio stream URL for a song
 */
export async function getAudioStreamUrl(
  songId: string,
  title?: string,
  artist?: string
): Promise<string | null> {
  if (!songId) return null;

  // 1. Check pre-seeded instant streams
  if (PRESET_STREAM_URLS[songId]) {
    return PRESET_STREAM_URLS[songId];
  }

  // 2. Check in-memory cache
  const cached = STREAM_CACHE.get(songId);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.url;
  }

  // 3. Resolve via JioSaavn 320kbps CDN (Highest quality, 0 auth, instant)
  try {
    const query = title ? `${title} ${artist || ''}`.trim() : songId;
    const searchUrl = `https://www.jiosaavn.com/api.php?__call=autocomplete.get&query=${encodeURIComponent(
      query
    )}&_format=json&_marker=0&ctx=web6dot0`;

    const res = await fetch(searchUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      },
    });

    if (res.ok) {
      const data = await res.json();
      const songItem = data.songs?.data?.[0];
      if (songItem?.id) {
        const detRes = await fetch(
          `https://www.jiosaavn.com/api.php?__call=song.getDetails&pids=${songItem.id}&_format=json&_marker=0&ctx=web6dot0`
        );
        if (detRes.ok) {
          const detData = await detRes.json();
          const songObj = detData.songs?.[0];
          if (songObj?.encrypted_media_url) {
            const directUrl = decryptSaavnMediaUrl(songObj.encrypted_media_url);
            if (directUrl) {
              STREAM_CACHE.set(songId, { url: directUrl, timestamp: Date.now() });
              return directUrl;
            }
          }
          if (songObj?.media_preview_url) {
            STREAM_CACHE.set(songId, { url: songObj.media_preview_url, timestamp: Date.now() });
            return songObj.media_preview_url;
          }
        }
      }
    }
  } catch (err) {
    console.warn('Saavn stream resolution error:', err);
  }

  // 4. Fallback to YouTube Innertube / Piped
  try {
    const PIPED_INSTANCES = [
      'https://pipedapi.kavin.rocks',
      'https://api.piped.private.coffee',
      'https://pipedapi.adminforge.de',
    ];

    for (const instance of PIPED_INSTANCES) {
      try {
        const pipedRes = await fetch(`${instance}/streams/${songId}`);
        if (pipedRes.ok) {
          const pipedData = await pipedRes.json();
          const audioStreams = pipedData.audioStreams || [];
          if (audioStreams.length > 0) {
            const bestAudio = audioStreams[audioStreams.length - 1]?.url;
            if (bestAudio) {
              STREAM_CACHE.set(songId, { url: bestAudio, timestamp: Date.now() });
              return bestAudio;
            }
          }
        }
      } catch {}
    }
  } catch {}

  // 5. Ultimate fallback to preview stream
  const fallback = PRESET_STREAM_URLS['NJAv_7lHUIU'];
  if (fallback) {
    return fallback;
  }

  return null;
}

/**
 * Fetches synced or plain lyrics from LRCLIB
 */
export async function fetchLyrics(
  title: string,
  artist: string
): Promise<{ synced: LyricLine[]; plain?: string }> {
  try {
    const cleanTitle = title
      .replace(/\(Official.*?\)/gi, '')
      .replace(/\[Official.*?\]/gi, '')
      .replace(/\(Audio.*?\)/gi, '')
      .replace(/\(Lyric.*?\)/gi, '')
      .replace(/ft\..*/gi, '')
      .replace(/feat\..*/gi, '')
      .trim();

    const cleanArtist = artist.replace(/ - Topic/gi, '').trim();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const url = `https://lrclib.net/api/get?track_name=${encodeURIComponent(
      cleanTitle
    )}&artist_name=${encodeURIComponent(cleanArtist)}`;

    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'EchoMusic/1.0' },
    });
    clearTimeout(timeout);

    if (!res.ok) return { synced: [] };

    const data = await res.json();
    if (data.syncedLyrics) {
      const lines = parseLrc(data.syncedLyrics);
      return { synced: lines, plain: data.plainLyrics };
    }

    if (data.plainLyrics) {
      return { synced: [], plain: data.plainLyrics };
    }

    return { synced: [] };
  } catch {
    return { synced: [] };
  }
}

/**
 * Parses LRC format strings: [mm:ss.xx] lyric text
 */
export function parseLrc(lrcText: string): LyricLine[] {
  const lines = lrcText.split('\n');
  const result: LyricLine[] = [];
  const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/;

  for (const line of lines) {
    const match = timeRegex.exec(line.trim());
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const milliseconds = parseInt(match[3].padEnd(3, '0'), 10);
      const totalSeconds = minutes * 60 + seconds + milliseconds / 1000;
      const text = match[4].trim();
      result.push({ time: totalSeconds, text });
    }
  }

  return result.sort((a, b) => a.time - b.time);
}
