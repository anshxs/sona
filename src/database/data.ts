import { AlbumDetail, ArtistDetail, Playlist, RadioStation, Song } from '@/types/music';

export interface HeroCarouselItem {
  id: string;
  song: Song;
  badge: string;
  gradientColors: [string, string];
}

export interface CommunityPlaylist {
  id: string;
  title: string;
  author: string;
  thumbnails: string[];
  songs: Song[];
}

export interface SimilarArtistSection {
  id: string;
  artistName: string;
  avatar: string;
  songs: Song[];
}

export const echoHeroCarouselItems: HeroCarouselItem[] = [
  {
    id: 'hero_1',
    badge: 'TRENDING ON ECHO',
    gradientColors: ['#ED5564', '#9333EA'],
    song: {
      ytid: 'J7p4bzqLvCw',
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      image: 'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
      duration: 200,
      durationFormatted: '03:20',
    },
  },
  {
    id: 'hero_2',
    badge: 'GLOBAL SMASH HIT',
    gradientColors: ['#3B82F6', '#10B981'],
    song: {
      ytid: '9qnqYL0eNNI',
      title: 'Yellow',
      artist: 'Coldplay',
      image: 'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
      duration: 269,
      durationFormatted: '04:29',
    },
  },
  {
    id: 'hero_3',
    badge: 'TOP STREAMED',
    gradientColors: ['#F59E0B', '#EF4444'],
    song: {
      ytid: 'xTvyyoF_LZY',
      title: 'Shape of You',
      artist: 'Ed Sheeran',
      image: 'https://yt3.googleusercontent.com/TMbA3LImAL96nFkm5cI1x6LiEMvMbRg4IRxEeABd9qpXsfmwKhZHRD1MucnjG5QIsVEp0Vpn7h7M51FH3Q=w544-h544-l90-rj',
      duration: 233,
      durationFormatted: '03:53',
    },
  },
  {
    id: 'hero_4',
    badge: 'ALL TIME CLASSIC',
    gradientColors: ['#8B5CF6', '#EC4899'],
    song: {
      ytid: 'BSTsnWoslP4',
      title: 'Bohemian Rhapsody',
      artist: 'Queen',
      image: 'https://yt3.googleusercontent.com/nLn1gxvYiZqzXOY9HyUXVXbFtmR5nhY8sDpbvBT1aw-Ejjsz__Nz90sZoc4nZgff2sf8WjowuVRVBlBTww=w544-h544-l90-rj',
      duration: 359,
      durationFormatted: '05:59',
    },
  },
];

export const echoSpeedDialSongs: Song[] = [
  {
    ytid: 'tYvFa2ARD24',
    title: 'Uptown Funk',
    artist: 'Mark Ronson ft. Bruno Mars',
    image: 'https://yt3.googleusercontent.com/-NFtUA6dAmZKAy88a0k88UQ4VrYGKORqYBDSzMKCkwLJy5hgfMk3CppWBP61g6PXmJ69Dm41UNFke9k=w544-h544-l90-rj',
    duration: 270,
    durationFormatted: '04:30',
  },
  {
    ytid: 'wSOc5jmvF-k',
    title: 'Sugar',
    artist: 'Maroon 5',
    image: 'https://yt3.googleusercontent.com/4igiWMyX-TCOC4EwsL4hGJz4Z1QVSSLCrqAySMivS_UHkAjGQA7BqCf7iaaDQPSciW1T8xfDeDqP7iLzEA=w544-h544-l90-rj',
    duration: 235,
    durationFormatted: '03:55',
  },
  {
    ytid: '_GWKkqNoyEA',
    title: 'Counting Stars',
    artist: 'OneRepublic',
    image: 'https://yt3.googleusercontent.com/m2pZLjozMvQBj21LgvAIslVPP-T2xQlxbxCTJ98vpPN8HZ0fgR-wisJQ2IzrKS2yLTAYBjs0TpOYnIY=w544-h544-l90-rj',
    duration: 257,
    durationFormatted: '04:17',
  },
  {
    ytid: 'FXovf5dsRTw',
    title: 'Despacito',
    artist: 'Luis Fonsi',
    image: 'https://yt3.googleusercontent.com/1Z53Q5KyKUB8AcpnO9eCoow2iA-y_8yBIQyKW1dT2Y24Ss98JHxE4zGD2mpdRddmO8pFfyIeYUdVmQs45A=w544-h544-l90-rj',
    duration: 282,
    durationFormatted: '04:42',
  },
  {
    ytid: 'ORrFJ63nlcA',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    image: 'https://yt3.googleusercontent.com/xpDEOr2TeqEn1QpXosXhqtj149FzNnTgAG3oqPnpTxTbQk-oceO90Sz4Axq0s4Jp_QLGQha_um6_EG3WGQ=w544-h544-l90-rj',
    duration: 263,
    durationFormatted: '04:23',
  },
  {
    ytid: '5qZQEq_C3vc',
    title: 'Numb',
    artist: 'Linkin Park',
    image: 'https://yt3.googleusercontent.com/Rqh2HDAD-Fj1-oHYqVklPGklMHIV3r6SMPMZmFE3FlLiWeBBnP3SCESfgeNdzQ-DmpCIvOGE4J0hzVxa=w544-h544-s-l90-rj',
    duration: 187,
    durationFormatted: '03:07',
  },
  {
    ytid: 'NJAv_7lHUIU',
    title: 'Kesariya',
    artist: 'Arijit Singh & Pritam',
    image: 'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
    duration: 268,
    durationFormatted: '04:28',
  },
  {
    ytid: '3_g2un5M350',
    title: 'Starboy',
    artist: 'The Weeknd ft. Daft Punk',
    image: 'https://yt3.googleusercontent.com/dcxXIIlest09vnvKznWM9VWQXu1EL7lKxBzXGzwgmVjmMNBm1dEWT_0qn1xrEZYyKF_qRE1TLq8P_JY_mQ=w544-h544-l90-rj',
    duration: 230,
    durationFormatted: '03:50',
  },
];

export const echoMoodsAndGenres = [
  { id: 'mood_chill', label: 'Chill', icon: 'leaf-outline', color: '#10B981' },
  { id: 'mood_commute', label: 'Commute', icon: 'car-outline', color: '#3B82F6' },
  { id: 'mood_energy', label: 'Energy Boost', icon: 'flash-outline', color: '#F59E0B' },
  { id: 'mood_focus', label: 'Focus', icon: 'disc-outline', color: '#6366F1' },
  { id: 'mood_party', label: 'Party', icon: 'sparkles-outline', color: '#EC4899' },
  { id: 'mood_romance', label: 'Romance', icon: 'heart-outline', color: '#EF4444' },
  { id: 'mood_sleep', label: 'Sleep', icon: 'moon-outline', color: '#8B5CF6' },
  { id: 'mood_workout', label: 'Workout', icon: 'barbell-outline', color: '#14B8A6' },
  { id: 'mood_feel_good', label: 'Feel Good', icon: 'sunny-outline', color: '#F97316' },
  { id: 'mood_sad', label: 'Sad & Melancholy', icon: 'rainy-outline', color: '#64748B' },
  { id: 'mood_indie', label: 'Indie & Alt', icon: 'guitar-outline', color: '#E11D48' },
  { id: 'mood_pop', label: 'Pop Hits', icon: 'musical-notes-outline', color: '#06B6D4' },
];

export const echoSimilarArtistSections: SimilarArtistSection[] = [
  {
    id: 'similar_arijit',
    artistName: 'Arijit Singh',
    avatar: 'https://lh3.googleusercontent.com/W_yOqnKSDYyeVOY_AsXhuAtb6rW3vCL3GtJ9DA1GxWOrJfyeSOqzvTv_TkFHijdkVPXWutASBlRFPg=w544-h544-p-l90-rj',
    songs: [
      {
        ytid: 'NJAv_7lHUIU',
        title: 'Kesariya',
        artist: 'Arijit Singh & Pritam',
        image: 'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
        duration: 268,
        durationFormatted: '04:28',
      },
      {
        ytid: 'fsiPzT50ZiM',
        title: 'Tum Hi Ho',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/3q33amH9hzn1dO8IeAX7TMb1QtEVfvVbqd2eSCaelOXNVmfMjbpDYdqD2HSiXtNP6i5Es7oynkWU2NfOXA=w544-h544-l90-rj',
        duration: 262,
        durationFormatted: '04:22',
      },
      {
        ytid: 'FO9rBogdRRQ',
        title: 'Channa Mereya',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/X5T7RpQwMKML8zP8wv9_ESEONMdC3Tp4Jrdmx6rXl1lYeE7IxY3rAVTQ6AATqMRLdLybeJl8l8hDfBd5=w544-h544-l90-rj',
        duration: 289,
        durationFormatted: '04:49',
      },
      {
        ytid: 'YALvuUpY_b0',
        title: 'Apna Bana Le',
        artist: 'Arijit Singh & Sachin-Jigar',
        image: 'https://yt3.googleusercontent.com/EqN-4y9jQg91mt-94KKI8L1xu3olMS-Fh_WLL5tMlnqh1pSRzt-uWdnTVlY_GBnvLuA_WJmS6FYAXJlZtQ=w544-h544-l90-rj',
        duration: 261,
        durationFormatted: '04:21',
      },
      {
        ytid: '4VwtfInG-LU',
        title: 'Heeriye',
        artist: 'Jasleen Royal ft. Arijit Singh',
        image: 'https://yt3.googleusercontent.com/IUaNm7SOpB6sip0Q_VCWbLLaQ_rnqgH4gy7_i_7GwWFsDFR3BK6CzAQJpg7IN2UUqGgE79lAeBEYTxh18A=w544-h544-l90-rj',
        duration: 194,
        durationFormatted: '03:14',
      },
    ],
  },
  {
    id: 'similar_weeknd',
    artistName: 'The Weeknd',
    avatar: 'https://lh3.googleusercontent.com/U-SAmNOu4TynE818gLCfKsuHZ0U5YNEtO9mrjSI9WCCKERs98LzrCal5kajBBTQNwdcisoB2Bn-pHp4=w544-h544-p-l90-rj',
    songs: [
      {
        ytid: 'J7p4bzqLvCw',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
        duration: 200,
        durationFormatted: '03:20',
      },
      {
        ytid: '3_g2un5M350',
        title: 'Starboy',
        artist: 'The Weeknd ft. Daft Punk',
        image: 'https://yt3.googleusercontent.com/dcxXIIlest09vnvKznWM9VWQXu1EL7lKxBzXGzwgmVjmMNBm1dEWT_0qn1xrEZYyKF_qRE1TLq8P_JY_mQ=w544-h544-l90-rj',
        duration: 230,
        durationFormatted: '03:50',
      },
      {
        ytid: 'RmYCOm4ehKs',
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/JDKz3Anlyo49xBhFcFx13QD_Tk4-kqdiYTo15gtkL93nE8biWyZ7o0BPyW6RnXVxcXaJ5DgU5nJ_0NjJ=w544-h544-l90-rj',
        duration: 215,
        durationFormatted: '03:35',
      },
      {
        ytid: 'QLCpqdqeoII',
        title: 'Die For You',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/ZEDoDj27yRZJTSareSNJTwPNBJjdDMfBD8EAj3S0olbRscJlAbv7ThEA32uHvyyxeOl9d50785HSvIJ7=w544-h544-l90-rj',
        duration: 260,
        durationFormatted: '04:20',
      },
      {
        ytid: 'ricvj03PHSU',
        title: "Can't Feel My Face",
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/RNsC4IIArffVIpusLyonzKv_ijRbLmZYXkrQtKNrtLomjWr_sGnvPoDRoNSSDzq9F_ax-TOFmxuYS6hMRg=w544-h544-l90-rj',
        duration: 213,
        durationFormatted: '03:33',
      },
    ],
  },
  {
    id: 'similar_taylor',
    artistName: 'Taylor Swift',
    avatar: 'https://yt3.googleusercontent.com/RCpTA6EXJQyjVFDosWOKa2SMmqkua_lA9mHPDWWciLwgqpZLz-k8rXWRF_367trrQ7up9BUwCbk6kRk=w544-h544-p-l90-rj',
    songs: [
      {
        ytid: 'aC9HkZW2hZk',
        title: 'Cruel Summer',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/OhxDTHQOQzSrcdgH9hzqzp1v22GYDE-QKnkryvCeq4ddx-3K3_c8oDXN0E6NvHlMn1q4XV59aHr0oL4f=w544-h544-l90-rj',
        duration: 178,
        durationFormatted: '02:58',
      },
      {
        ytid: '3YgtjHZyCIQ',
        title: 'Anti-Hero',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/YT8q7RwmbNVf7EcjSii-T5vm7FZI7_mSb_KYvhfKqvKRWdCTB-mzr2jLZCPwYqER3wHFXhuEQKTKmUCJ=w544-h544-l90-rj',
        duration: 200,
        durationFormatted: '03:20',
      },
      {
        ytid: 'dC9QIUKviJU',
        title: 'Blank Space',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/GcrDhHXqrPm4BjS-4L1c0OHC9iz0ZxmFeRur2A6Aqo9Vm7OfFCBOSVbRzp1M1D1s_3rsvKaC7w6kku0=w544-h544-l90-rj',
        duration: 231,
        durationFormatted: '03:51',
      },
      {
        ytid: 'M_lVZIpgnjU',
        title: 'cardigan',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/q7JVahTldHxztLXfCJfgjf5DHr9mi18m2HKpS_IJqBqvvzfAJKPCh_rg-9v-aoGqp-Cc6PHW3ceFMlIQ=w544-h544-l90-rj',
        duration: 239,
        durationFormatted: '03:59',
      },
      {
        ytid: 'sEPXrepgujY',
        title: 'Style',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/GcrDhHXqrPm4BjS-4L1c0OHC9iz0ZxmFeRur2A6Aqo9Vm7OfFCBOSVbRzp1M1D1s_3rsvKaC7w6kku0=w544-h544-l90-rj',
        duration: 231,
        durationFormatted: '03:51',
      },
    ],
  },
  {
    id: 'similar_coldplay',
    artistName: 'Coldplay',
    avatar: 'https://lh3.googleusercontent.com/IOKuXtp8PCQ_Fc-vaRKm3sKIXBxFV51gZheLTH5br-YGnWHFQf_Jywcuk7wbprYRoEbQyS_XZY6-nMJX=w544-h544-p-l90-rj',
    songs: [
      {
        ytid: '9qnqYL0eNNI',
        title: 'Yellow',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
        duration: 269,
        durationFormatted: '04:29',
      },
      {
        ytid: 'ALsvdSA9tOU',
        title: 'Viva La Vida',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/I7N7aaBK0qhf1WPucGBsYR3sOTZLeai5YNe9y2pRCMTsu3XQ8ELNRXkynrb_Mi3w8iebfxmsc05uWrjntg=w544-h544-l90-rj',
        duration: 242,
        durationFormatted: '04:02',
      },
      {
        ytid: 'Oncu0bgdcXU',
        title: 'Fix You',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/5A8HNW2FmsutZWsPRyXGvaGKt1bAPmNm4HUnwzlceEZ4Nv52oGSIpnxXn8TZlFXCASRzBwfoSBrkaKTV=w544-h544-l90-rj',
        duration: 295,
        durationFormatted: '04:55',
      },
      {
        ytid: 'KWuyx6yZ21U',
        title: 'A Sky Full of Stars',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/FrPId047QbNpFZfEtUJQDTC2-MGkgo4JPzasmIkdvFLjbQGNppcmRdOFXo6c3swTP_iP-ozTXhu8OBRSOw=w544-h544-l90-rj',
        duration: 267,
        durationFormatted: '04:27',
      },
      {
        ytid: 'H3Kzh6RrnMc',
        title: 'Hymn for the Weekend',
        artist: 'Coldplay ft. Beyoncé',
        image: 'https://yt3.googleusercontent.com/xe9bE6n-eibnXPIlc-UEemlqsMMcz-S100IjrclFeaKrw1ATP9rbPrNy9jLA1zA02Zc-3YAFROuNEFKA=w544-h544-l90-rj',
        duration: 258,
        durationFormatted: '04:18',
      },
    ],
  },
];

export const echoCommunityPlaylists: CommunityPlaylist[] = [
  {
    id: 'comm_1',
    title: 'Midnight Drive & Bass',
    author: 'Echo Curators',
    thumbnails: [
      'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/dcxXIIlest09vnvKznWM9VWQXu1EL7lKxBzXGzwgmVjmMNBm1dEWT_0qn1xrEZYyKF_qRE1TLq8P_JY_mQ=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/-NFtUA6dAmZKAy88a0k88UQ4VrYGKORqYBDSzMKCkwLJy5hgfMk3CppWBP61g6PXmJ69Dm41UNFke9k=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/RNsC4IIArffVIpusLyonzKv_ijRbLmZYXkrQtKNrtLomjWr_sGnvPoDRoNSSDzq9F_ax-TOFmxuYS6hMRg=w544-h544-l90-rj',
    ],
    songs: [
      {
        ytid: 'J7p4bzqLvCw',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
        duration: 200,
        durationFormatted: '03:20',
      },
      {
        ytid: '3_g2un5M350',
        title: 'Starboy',
        artist: 'The Weeknd ft. Daft Punk',
        image: 'https://yt3.googleusercontent.com/dcxXIIlest09vnvKznWM9VWQXu1EL7lKxBzXGzwgmVjmMNBm1dEWT_0qn1xrEZYyKF_qRE1TLq8P_JY_mQ=w544-h544-l90-rj',
        duration: 230,
        durationFormatted: '03:50',
      },
      {
        ytid: 'tYvFa2ARD24',
        title: 'Uptown Funk',
        artist: 'Bruno Mars',
        image: 'https://yt3.googleusercontent.com/-NFtUA6dAmZKAy88a0k88UQ4VrYGKORqYBDSzMKCkwLJy5hgfMk3CppWBP61g6PXmJ69Dm41UNFke9k=w544-h544-l90-rj',
        duration: 270,
        durationFormatted: '04:30',
      },
      {
        ytid: 'ricvj03PHSU',
        title: "Can't Feel My Face",
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/RNsC4IIArffVIpusLyonzKv_ijRbLmZYXkrQtKNrtLomjWr_sGnvPoDRoNSSDzq9F_ax-TOFmxuYS6hMRg=w544-h544-l90-rj',
        duration: 213,
        durationFormatted: '03:33',
      },
    ],
  },
  {
    id: 'comm_2',
    title: 'Bollywood Romantic Essentials',
    author: 'Desi Acoustic Vibes',
    thumbnails: [
      'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/3q33amH9hzn1dO8IeAX7TMb1QtEVfvVbqd2eSCaelOXNVmfMjbpDYdqD2HSiXtNP6i5Es7oynkWU2NfOXA=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/X5T7RpQwMKML8zP8wv9_ESEONMdC3Tp4Jrdmx6rXl1lYeE7IxY3rAVTQ6AATqMRLdLybeJl8l8hDfBd5=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/IUaNm7SOpB6sip0Q_VCWbLLaQ_rnqgH4gy7_i_7GwWFsDFR3BK6CzAQJpg7IN2UUqGgE79lAeBEYTxh18A=w544-h544-l90-rj',
    ],
    songs: [
      {
        ytid: 'NJAv_7lHUIU',
        title: 'Kesariya',
        artist: 'Arijit Singh & Pritam',
        image: 'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
        duration: 268,
        durationFormatted: '04:28',
      },
      {
        ytid: 'fsiPzT50ZiM',
        title: 'Tum Hi Ho',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/3q33amH9hzn1dO8IeAX7TMb1QtEVfvVbqd2eSCaelOXNVmfMjbpDYdqD2HSiXtNP6i5Es7oynkWU2NfOXA=w544-h544-l90-rj',
        duration: 262,
        durationFormatted: '04:22',
      },
      {
        ytid: 'FO9rBogdRRQ',
        title: 'Channa Mereya',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/X5T7RpQwMKML8zP8wv9_ESEONMdC3Tp4Jrdmx6rXl1lYeE7IxY3rAVTQ6AATqMRLdLybeJl8l8hDfBd5=w544-h544-l90-rj',
        duration: 289,
        durationFormatted: '04:49',
      },
      {
        ytid: '4VwtfInG-LU',
        title: 'Heeriye',
        artist: 'Jasleen Royal ft. Arijit Singh',
        image: 'https://yt3.googleusercontent.com/IUaNm7SOpB6sip0Q_VCWbLLaQ_rnqgH4gy7_i_7GwWFsDFR3BK6CzAQJpg7IN2UUqGgE79lAeBEYTxh18A=w544-h544-l90-rj',
        duration: 194,
        durationFormatted: '03:14',
      },
    ],
  },
  {
    id: 'comm_3',
    title: 'Acoustic Coffeehouse & Chill',
    author: 'Indie Horizon',
    thumbnails: [
      'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/5A8HNW2FmsutZWsPRyXGvaGKt1bAPmNm4HUnwzlceEZ4Nv52oGSIpnxXn8TZlFXCASRzBwfoSBrkaKTV=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/q7JVahTldHxztLXfCJfgjf5DHr9mi18m2HKpS_IJqBqvvzfAJKPCh_rg-9v-aoGqp-Cc6PHW3ceFMlIQ=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/xpDEOr2TeqEn1QpXosXhqtj149FzNnTgAG3oqPnpTxTbQk-oceO90Sz4Axq0s4Jp_QLGQha_um6_EG3WGQ=w544-h544-l90-rj',
    ],
    songs: [
      {
        ytid: '9qnqYL0eNNI',
        title: 'Yellow',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
        duration: 269,
        durationFormatted: '04:29',
      },
      {
        ytid: 'Oncu0bgdcXU',
        title: 'Fix You',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/5A8HNW2FmsutZWsPRyXGvaGKt1bAPmNm4HUnwzlceEZ4Nv52oGSIpnxXn8TZlFXCASRzBwfoSBrkaKTV=w544-h544-l90-rj',
        duration: 295,
        durationFormatted: '04:55',
      },
      {
        ytid: 'M_lVZIpgnjU',
        title: 'cardigan',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/q7JVahTldHxztLXfCJfgjf5DHr9mi18m2HKpS_IJqBqvvzfAJKPCh_rg-9v-aoGqp-Cc6PHW3ceFMlIQ=w544-h544-l90-rj',
        duration: 239,
        durationFormatted: '03:59',
      },
      {
        ytid: 'ORrFJ63nlcA',
        title: 'Perfect',
        artist: 'Ed Sheeran',
        image: 'https://yt3.googleusercontent.com/xpDEOr2TeqEn1QpXosXhqtj149FzNnTgAG3oqPnpTxTbQk-oceO90Sz4Axq0s4Jp_QLGQha_um6_EG3WGQ=w544-h544-l90-rj',
        duration: 263,
        durationFormatted: '04:23',
      },
    ],
  },
  {
    id: 'comm_4',
    title: 'Pop & Stadium Anthems',
    author: 'Global Sounds',
    thumbnails: [
      'https://yt3.googleusercontent.com/OhxDTHQOQzSrcdgH9hzqzp1v22GYDE-QKnkryvCeq4ddx-3K3_c8oDXN0E6NvHlMn1q4XV59aHr0oL4f=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/I7N7aaBK0qhf1WPucGBsYR3sOTZLeai5YNe9y2pRCMTsu3XQ8ELNRXkynrb_Mi3w8iebfxmsc05uWrjntg=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/TMbA3LImAL96nFkm5cI1x6LiEMvMbRg4IRxEeABd9qpXsfmwKhZHRD1MucnjG5QIsVEp0Vpn7h7M51FH3Q=w544-h544-l90-rj',
      'https://yt3.googleusercontent.com/nLn1gxvYiZqzXOY9HyUXVXbFtmR5nhY8sDpbvBT1aw-Ejjsz__Nz90sZoc4nZgff2sf8WjowuVRVBlBTww=w544-h544-l90-rj',
    ],
    songs: [
      {
        ytid: 'aC9HkZW2hZk',
        title: 'Cruel Summer',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/OhxDTHQOQzSrcdgH9hzqzp1v22GYDE-QKnkryvCeq4ddx-3K3_c8oDXN0E6NvHlMn1q4XV59aHr0oL4f=w544-h544-l90-rj',
        duration: 178,
        durationFormatted: '02:58',
      },
      {
        ytid: 'ALsvdSA9tOU',
        title: 'Viva La Vida',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/I7N7aaBK0qhf1WPucGBsYR3sOTZLeai5YNe9y2pRCMTsu3XQ8ELNRXkynrb_Mi3w8iebfxmsc05uWrjntg=w544-h544-l90-rj',
        duration: 242,
        durationFormatted: '04:02',
      },
      {
        ytid: 'xTvyyoF_LZY',
        title: 'Shape of You',
        artist: 'Ed Sheeran',
        image: 'https://yt3.googleusercontent.com/TMbA3LImAL96nFkm5cI1x6LiEMvMbRg4IRxEeABd9qpXsfmwKhZHRD1MucnjG5QIsVEp0Vpn7h7M51FH3Q=w544-h544-l90-rj',
        duration: 233,
        durationFormatted: '03:53',
      },
      {
        ytid: 'BSTsnWoslP4',
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        image: 'https://yt3.googleusercontent.com/nLn1gxvYiZqzXOY9HyUXVXbFtmR5nhY8sDpbvBT1aw-Ejjsz__Nz90sZoc4nZgff2sf8WjowuVRVBlBTww=w544-h544-l90-rj',
        duration: 359,
        durationFormatted: '05:59',
      },
    ],
  },
];

export const curatedRadioStations: RadioStation[] = [
  {
    id: 'bbc_1',
    name: 'BBC Radio 1',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&auto=format&fit=crop',
    streamUrl: 'http://stream.live.vc.bbcmedia.co.uk/bbc_radio_one',
    genre: 'Top 40 & Pop',
  },
  {
    id: 'lofi_radio',
    name: 'Lofi Girl Beats',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop',
    streamUrl: 'https://stream.zeno.fm/0r0xa792kwzuv',
    genre: 'Lo-Fi Chill',
  },
  {
    id: 'jazz_fm',
    name: 'Jazz Grooves FM',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop',
    streamUrl: 'https://jazz-wr01.ice.infomaniak.ch/jazz-wr01-128.mp3',
    genre: 'Jazz & Blues',
  },
  {
    id: 'rock_classics',
    name: 'Classic Rock Planet',
    image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop',
    streamUrl: 'https://stream.zeno.fm/7k910f1n2yzuv',
    genre: 'Rock & Metal',
  },
];

export const initialFeaturedSongs: Song[] = [
  ...echoSpeedDialSongs,
  ...echoHeroCarouselItems.map((h) => h.song),
];

export const curatedPlaylists: Playlist[] = [
  {
    id: 'echo_top_50',
    title: 'Echo Top 50 Global',
    image: 'https://charts-images.scdn.co/assets/locale_en/regional/daily/region_global_large.jpg',
    description: 'The hottest tracks on repeat worldwide right now.',
    songs: initialFeaturedSongs,
  },
  {
    id: 'echo_lofi',
    title: 'Deep Chill & Lofi',
    image: 'https://i.scdn.co/image/ab67616d0000b273ceeda3baf08689981f6a17a5',
    description: 'Relaxing rhythms, chill beats and study focus.',
    songs: [echoHeroCarouselItems[1].song, echoSpeedDialSongs[2]],
  },
];

export const echoAlbums: Record<string, AlbumDetail> = {
  after_hours: {
    id: 'after_hours',
    title: 'After Hours',
    artist: 'The Weeknd',
    artistId: 'similar_weeknd',
    image: 'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
    year: '2020',
    trackCount: 5,
    songs: [
      {
        ytid: 'J7p4bzqLvCw',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/R_cjQK3wwLPEzri1jerx-79zgzGocoKvwGU3NMONaTsaMM0Idd641pfB8r5jgfpn6I8JAoFtf9RBIcI=w544-h544-l90-rj',
        duration: 200,
        durationFormatted: '03:20',
      },
      {
        ytid: 'RmYCOm4ehKs',
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/JDKz3Anlyo49xBhFcFx13QD_Tk4-kqdiYTo15gtkL93nE8biWyZ7o0BPyW6RnXVxcXaJ5DgU5nJ_0NjJ=w544-h544-l90-rj',
        duration: 215,
        durationFormatted: '03:35',
      },
      {
        ytid: 'QLCpqdqeoII',
        title: 'Die For You',
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/ZEDoDj27yRZJTSareSNJTwPNBJjdDMfBD8EAj3S0olbRscJlAbv7ThEA32uHvyyxeOl9d50785HSvIJ7=w544-h544-l90-rj',
        duration: 260,
        durationFormatted: '04:20',
      },
      {
        ytid: '3_g2un5M350',
        title: 'Starboy',
        artist: 'The Weeknd ft. Daft Punk',
        image: 'https://yt3.googleusercontent.com/dcxXIIlest09vnvKznWM9VWQXu1EL7lKxBzXGzwgmVjmMNBm1dEWT_0qn1xrEZYyKF_qRE1TLq8P_JY_mQ=w544-h544-l90-rj',
        duration: 230,
        durationFormatted: '03:50',
      },
      {
        ytid: 'ricvj03PHSU',
        title: "Can't Feel My Face",
        artist: 'The Weeknd',
        image: 'https://yt3.googleusercontent.com/RNsC4IIArffVIpusLyonzKv_ijRbLmZYXkrQtKNrtLomjWr_sGnvPoDRoNSSDzq9F_ax-TOFmxuYS6hMRg=w544-h544-l90-rj',
        duration: 213,
        durationFormatted: '03:33',
      },
    ],
  },
  brahmastra: {
    id: 'brahmastra',
    title: 'Brahmāstra (Soundtrack)',
    artist: 'Arijit Singh & Pritam',
    artistId: 'similar_arijit',
    image: 'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
    year: '2022',
    trackCount: 4,
    songs: [
      {
        ytid: 'NJAv_7lHUIU',
        title: 'Kesariya',
        artist: 'Arijit Singh & Pritam',
        image: 'https://yt3.googleusercontent.com/CH0SThQN0HOk2eV81GGA-Tiftn58G48iy8lEyKNXJjbDSI9ApKKnmt4ncwr5gO_mZoQvFF3HPfHtky1Y=w544-h544-l90-rj',
        duration: 268,
        durationFormatted: '04:28',
      },
      {
        ytid: 'fsiPzT50ZiM',
        title: 'Tum Hi Ho',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/3q33amH9hzn1dO8IeAX7TMb1QtEVfvVbqd2eSCaelOXNVmfMjbpDYdqD2HSiXtNP6i5Es7oynkWU2NfOXA=w544-h544-l90-rj',
        duration: 262,
        durationFormatted: '04:22',
      },
      {
        ytid: 'FO9rBogdRRQ',
        title: 'Channa Mereya',
        artist: 'Arijit Singh',
        image: 'https://yt3.googleusercontent.com/X5T7RpQwMKML8zP8wv9_ESEONMdC3Tp4Jrdmx6rXl1lYeE7IxY3rAVTQ6AATqMRLdLybeJl8l8hDfBd5=w544-h544-l90-rj',
        duration: 289,
        durationFormatted: '04:49',
      },
      {
        ytid: 'YALvuUpY_b0',
        title: 'Apna Bana Le',
        artist: 'Arijit Singh & Sachin-Jigar',
        image: 'https://yt3.googleusercontent.com/EqN-4y9jQg91mt-94KKI8L1xu3olMS-Fh_WLL5tMlnqh1pSRzt-uWdnTVlY_GBnvLuA_WJmS6FYAXJlZtQ=w544-h544-l90-rj',
        duration: 261,
        durationFormatted: '04:21',
      },
    ],
  },
  lover: {
    id: 'lover',
    title: 'Lover',
    artist: 'Taylor Swift',
    artistId: 'similar_taylor',
    image: 'https://yt3.googleusercontent.com/OhxDTHQOQzSrcdgH9hzqzp1v22GYDE-QKnkryvCeq4ddx-3K3_c8oDXN0E6NvHlMn1q4XV59aHr0oL4f=w544-h544-l90-rj',
    year: '2019',
    trackCount: 4,
    songs: [
      {
        ytid: 'aC9HkZW2hZk',
        title: 'Cruel Summer',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/OhxDTHQOQzSrcdgH9hzqzp1v22GYDE-QKnkryvCeq4ddx-3K3_c8oDXN0E6NvHlMn1q4XV59aHr0oL4f=w544-h544-l90-rj',
        duration: 178,
        durationFormatted: '02:58',
      },
      {
        ytid: '3YgtjHZyCIQ',
        title: 'Anti-Hero',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/YT8q7RwmbNVf7EcjSii-T5vm7FZI7_mSb_KYvhfKqvKRWdCTB-mzr2jLZCPwYqER3wHFXhuEQKTKmUCJ=w544-h544-l90-rj',
        duration: 200,
        durationFormatted: '03:20',
      },
      {
        ytid: 'dC9QIUKviJU',
        title: 'Blank Space',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/GcrDhHXqrPm4BjS-4L1c0OHC9iz0ZxmFeRur2A6Aqo9Vm7OfFCBOSVbRzp1M1D1s_3rsvKaC7w6kku0=w544-h544-l90-rj',
        duration: 231,
        durationFormatted: '03:51',
      },
      {
        ytid: 'M_lVZIpgnjU',
        title: 'cardigan',
        artist: 'Taylor Swift',
        image: 'https://yt3.googleusercontent.com/q7JVahTldHxztLXfCJfgjf5DHr9mi18m2HKpS_IJqBqvvzfAJKPCh_rg-9v-aoGqp-Cc6PHW3ceFMlIQ=w544-h544-l90-rj',
        duration: 239,
        durationFormatted: '03:59',
      },
    ],
  },
  parachutes: {
    id: 'parachutes',
    title: 'Parachutes',
    artist: 'Coldplay',
    artistId: 'similar_coldplay',
    image: 'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
    year: '2000',
    trackCount: 4,
    songs: [
      {
        ytid: '9qnqYL0eNNI',
        title: 'Yellow',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/7RK5kFu8RjjulsxsPCJ55wmJLchKaaIRAYih0ldj--RGbnOOdA0U2vmLWyVfjPW82nR-Dwm2r8PhEi61=w544-h544-l90-rj',
        duration: 269,
        durationFormatted: '04:29',
      },
      {
        ytid: 'ALsvdSA9tOU',
        title: 'Viva La Vida',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/I7N7aaBK0qhf1WPucGBsYR3sOTZLeai5YNe9y2pRCMTsu3XQ8ELNRXkynrb_Mi3w8iebfxmsc05uWrjntg=w544-h544-l90-rj',
        duration: 242,
        durationFormatted: '04:02',
      },
      {
        ytid: 'Oncu0bgdcXU',
        title: 'Fix You',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/5A8HNW2FmsutZWsPRyXGvaGKt1bAPmNm4HUnwzlceEZ4Nv52oGSIpnxXn8TZlFXCASRzBwfoSBrkaKTV=w544-h544-l90-rj',
        duration: 295,
        durationFormatted: '04:55',
      },
      {
        ytid: 'KWuyx6yZ21U',
        title: 'A Sky Full of Stars',
        artist: 'Coldplay',
        image: 'https://yt3.googleusercontent.com/FrPId047QbNpFZfEtUJQDTC2-MGkgo4JPzasmIkdvFLjbQGNppcmRdOFXo6c3swTP_iP-ozTXhu8OBRSOw=w544-h544-l90-rj',
        duration: 267,
        durationFormatted: '04:27',
      },
    ],
  },
};

export const echoArtistProfiles: Record<string, ArtistDetail> = {
  'Arijit Singh': {
    id: 'similar_arijit',
    name: 'Arijit Singh',
    avatar: 'https://lh3.googleusercontent.com/W_yOqnKSDYyeVOY_AsXhuAtb6rW3vCL3GtJ9DA1GxWOrJfyeSOqzvTv_TkFHijdkVPXWutASBlRFPg=w544-h544-p-l90-rj',
    subscribers: '45.2M subscribers • 662M monthly audience',
    bio: 'The undisputed voice of modern Bollywood, recipient of two National Film Awards and seven Filmfare Awards.',
    topSongs: echoSimilarArtistSections[0].songs,
    albums: [echoAlbums.brahmastra],
    similarArtists: [
      {
        id: 'sim_arijit_1',
        name: 'Pritam',
        avatar: 'https://lh3.googleusercontent.com/W_yOqnKSDYyeVOY_AsXhuAtb6rW3vCL3GtJ9DA1GxWOrJfyeSOqzvTv_TkFHijdkVPXWutASBlRFPg=w544-h544-p-l90-rj',
      },
      {
        id: 'sim_arijit_2',
        name: 'Atif Aslam',
        avatar: 'https://lh3.googleusercontent.com/W_yOqnKSDYyeVOY_AsXhuAtb6rW3vCL3GtJ9DA1GxWOrJfyeSOqzvTv_TkFHijdkVPXWutASBlRFPg=w544-h544-p-l90-rj',
      },
    ],
  },
  'The Weeknd': {
    id: 'similar_weeknd',
    name: 'The Weeknd',
    avatar: 'https://lh3.googleusercontent.com/U-SAmNOu4TynE818gLCfKsuHZ0U5YNEtO9mrjSI9WCCKERs98LzrCal5kajBBTQNwdcisoB2Bn-pHp4=w544-h544-p-l90-rj',
    subscribers: '37.8M subscribers • 108M monthly listeners',
    bio: 'Abel Makkonen Tesfaye, known professionally as The Weeknd, is a Canadian singer, songwriter, and record producer.',
    topSongs: echoSimilarArtistSections[1].songs,
    albums: [echoAlbums.after_hours],
    similarArtists: [
      {
        id: 'sim_weeknd_1',
        name: 'Daft Punk',
        avatar: 'https://lh3.googleusercontent.com/U-SAmNOu4TynE818gLCfKsuHZ0U5YNEtO9mrjSI9WCCKERs98LzrCal5kajBBTQNwdcisoB2Bn-pHp4=w544-h544-p-l90-rj',
      },
      {
        id: 'sim_weeknd_2',
        name: 'Bruno Mars',
        avatar: 'https://lh3.googleusercontent.com/hnefGBrazRhn4Z92bdSZBUENl40ONjRiVDsmZKZh-WZ2iCKE-2c7KKR7SNcZfzLHoRyB3E6as8L87YA=w544-h544-p-l90-rj',
      },
    ],
  },
  'Taylor Swift': {
    id: 'similar_taylor',
    name: 'Taylor Swift',
    avatar: 'https://yt3.googleusercontent.com/RCpTA6EXJQyjVFDosWOKa2SMmqkua_lA9mHPDWWciLwgqpZLz-k8rXWRF_367trrQ7up9BUwCbk6kRk=w544-h544-p-l90-rj',
    subscribers: '62.4M subscribers • 112M monthly listeners',
    bio: 'Global pop sensation and 14-time Grammy winner whose narrative songwriting has defined a generation.',
    topSongs: echoSimilarArtistSections[2].songs,
    albums: [echoAlbums.lover],
    similarArtists: [
      {
        id: 'sim_taylor_1',
        name: 'Ed Sheeran',
        avatar: 'https://lh3.googleusercontent.com/jQoBIAS6JjFGpcqQY1M_Mh3AasOvFENCdVRxkgax1a0K6qiq7AgE3MbJ6Jtt-Jndcarvoawmrg66KTny=w544-h544-p-l90-rj',
      },
      {
        id: 'sim_taylor_2',
        name: 'Coldplay',
        avatar: 'https://lh3.googleusercontent.com/IOKuXtp8PCQ_Fc-vaRKm3sKIXBxFV51gZheLTH5br-YGnWHFQf_Jywcuk7wbprYRoEbQyS_XZY6-nMJX=w544-h544-p-l90-rj',
      },
    ],
  },
  Coldplay: {
    id: 'similar_coldplay',
    name: 'Coldplay',
    avatar: 'https://lh3.googleusercontent.com/IOKuXtp8PCQ_Fc-vaRKm3sKIXBxFV51gZheLTH5br-YGnWHFQf_Jywcuk7wbprYRoEbQyS_XZY6-nMJX=w544-h544-p-l90-rj',
    subscribers: '29.1M subscribers • 78M monthly listeners',
    bio: 'British rock band formed in London in 1997, celebrated for uplifting stadium anthems worldwide.',
    topSongs: echoSimilarArtistSections[3].songs,
    albums: [echoAlbums.parachutes],
    similarArtists: [
      {
        id: 'sim_coldplay_1',
        name: 'The Weeknd',
        avatar: 'https://lh3.googleusercontent.com/U-SAmNOu4TynE818gLCfKsuHZ0U5YNEtO9mrjSI9WCCKERs98LzrCal5kajBBTQNwdcisoB2Bn-pHp4=w544-h544-p-l90-rj',
      },
      {
        id: 'sim_coldplay_2',
        name: 'Taylor Swift',
        avatar: 'https://yt3.googleusercontent.com/RCpTA6EXJQyjVFDosWOKa2SMmqkua_lA9mHPDWWciLwgqpZLz-k8rXWRF_367trrQ7up9BUwCbk6kRk=w544-h544-p-l90-rj',
      },
    ],
  },
};

export function getArtistDetail(name: string): ArtistDetail {
  const normalized = Object.keys(echoArtistProfiles).find(
    (k) => k.toLowerCase() === name.toLowerCase() || name.toLowerCase().includes(k.toLowerCase())
  );
  if (normalized && echoArtistProfiles[normalized]) {
    return echoArtistProfiles[normalized];
  }

  // Fallback dynamic artist profile
  return {
    id: `artist_${name.replace(/\s+/g, '_').toLowerCase()}`,
    name,
    avatar: 'https://lh3.googleusercontent.com/U-SAmNOu4TynE818gLCfKsuHZ0U5YNEtO9mrjSI9WCCKERs98LzrCal5kajBBTQNwdcisoB2Bn-pHp4=w544-h544-p-l90-rj',
    subscribers: '10M+ listeners worldwide',
    topSongs: echoSimilarArtistSections[0].songs.map((s) => ({
      ...s,
      artist: name,
    })),
    albums: [echoAlbums.after_hours],
  };
}

export function getAlbumDetail(title: string): AlbumDetail {
  const normalized = Object.keys(echoAlbums).find(
    (k) =>
      echoAlbums[k].title.toLowerCase() === title.toLowerCase() ||
      title.toLowerCase().includes(echoAlbums[k].title.toLowerCase())
  );
  if (normalized && echoAlbums[normalized]) {
    return echoAlbums[normalized];
  }

  return echoAlbums.after_hours;
}

export interface GenreBrowseData {
  id: string;
  title: string;
  color: string;
  icon: string;
  description: string;
  playlists: CommunityPlaylist[];
  topSongs: Song[];
  albums: AlbumDetail[];
}

export function getGenreBrowseData(identifier: string): GenreBrowseData {
  const lower = identifier.toLowerCase();

  if (lower.includes('chill') || lower.includes('relax')) {
    return {
      id: 'mood_chill',
      title: 'Chill & Relax',
      color: '#10B981',
      icon: 'leaf-outline',
      description: 'Relaxing rhythms, chill beats and cozy acoustic focus.',
      playlists: [echoCommunityPlaylists[2], echoCommunityPlaylists[0]],
      topSongs: [
        echoSimilarArtistSections[3].songs[0], // Yellow
        echoSimilarArtistSections[3].songs[2], // Fix You
        echoSimilarArtistSections[2].songs[3], // cardigan
        echoSimilarArtistSections[0].songs[0], // Kesariya
        echoSpeedDialSongs[4], // Perfect
      ],
      albums: [echoAlbums.parachutes, echoAlbums.lover],
    };
  }

  if (lower.includes('romance') || lower.includes('love') || lower.includes('romantic')) {
    return {
      id: 'mood_romance',
      title: 'Romance & Love',
      color: '#EF4444',
      icon: 'heart-outline',
      description: 'Sweet acoustic melodies, romantic duets, and heartfelt love ballads.',
      playlists: [echoCommunityPlaylists[1], echoCommunityPlaylists[2]],
      topSongs: [
        echoSimilarArtistSections[0].songs[0], // Kesariya
        echoSimilarArtistSections[0].songs[1], // Tum Hi Ho
        echoSimilarArtistSections[0].songs[2], // Channa Mereya
        echoSimilarArtistSections[0].songs[4], // Heeriye
        echoSpeedDialSongs[4], // Perfect
      ],
      albums: [echoAlbums.brahmastra, echoAlbums.lover],
    };
  }

  if (lower.includes('party') || lower.includes('club') || lower.includes('dance')) {
    return {
      id: 'mood_party',
      title: 'Party & Dance',
      color: '#EC4899',
      icon: 'sparkles-outline',
      description: 'Floor-filling anthems, upbeat chartbusters, and infectious vibes.',
      playlists: [echoCommunityPlaylists[0], echoCommunityPlaylists[3]],
      topSongs: [
        echoSpeedDialSongs[7], // Starboy
        echoSpeedDialSongs[0], // Uptown Funk
        echoSpeedDialSongs[3], // Despacito
        echoSpeedDialSongs[1], // Sugar
        echoSimilarArtistSections[2].songs[0], // Cruel Summer
      ],
      albums: [echoAlbums.after_hours],
    };
  }

  if (lower.includes('workout') || lower.includes('gym') || lower.includes('energy')) {
    return {
      id: 'mood_workout',
      title: 'Workout & Energy Boost',
      color: '#F59E0B',
      icon: 'barbell-outline',
      description: 'High-octane tracks to fuel your momentum and push through limits.',
      playlists: [echoCommunityPlaylists[0], echoCommunityPlaylists[3]],
      topSongs: [
        echoSpeedDialSongs[5], // Numb
        echoSpeedDialSongs[7], // Starboy
        echoSpeedDialSongs[0], // Uptown Funk
        echoSpeedDialSongs[2], // Counting Stars
        echoSimilarArtistSections[1].songs[4], // Can't Feel My Face
      ],
      albums: [echoAlbums.after_hours],
    };
  }

  if (lower.includes('commute') || lower.includes('drive') || lower.includes('road')) {
    return {
      id: 'mood_commute',
      title: 'Commute & Travel',
      color: '#3B82F6',
      icon: 'car-outline',
      description: 'Hit the road with upbeat tunes and smooth travel companions.',
      playlists: [echoCommunityPlaylists[0], echoCommunityPlaylists[3]],
      topSongs: [
        echoHeroCarouselItems[0].song, // Blinding Lights
        echoSimilarArtistSections[3].songs[1], // Viva La Vida
        echoSpeedDialSongs[3], // Despacito
        echoHeroCarouselItems[2].song, // Shape of You
        echoSpeedDialSongs[1], // Sugar
      ],
      albums: [echoAlbums.after_hours],
    };
  }

  if (lower.includes('focus') || lower.includes('study') || lower.includes('work')) {
    return {
      id: 'mood_focus',
      title: 'Focus & Study',
      color: '#6366F1',
      icon: 'disc-outline',
      description: 'Deep concentration tunes and calming acoustic soundscapes.',
      playlists: [echoCommunityPlaylists[2]],
      topSongs: [
        echoSimilarArtistSections[3].songs[2], // Fix You
        echoSimilarArtistSections[2].songs[3], // cardigan
        echoHeroCarouselItems[1].song, // Yellow
        echoSimilarArtistSections[0].songs[4], // Heeriye
      ],
      albums: [echoAlbums.parachutes],
    };
  }

  if (lower.includes('bollywood') || lower.includes('desi') || lower.includes('hindi')) {
    return {
      id: 'genre_bollywood',
      title: 'Bollywood & Desi Hits',
      color: '#FB8500',
      icon: 'disc-outline',
      description: 'Top Indian film soundtracks, soul-stirring melodies, and energetic beats.',
      playlists: [echoCommunityPlaylists[1]],
      topSongs: echoSimilarArtistSections[0].songs,
      albums: [echoAlbums.brahmastra],
    };
  }

  if (lower.includes('rock') || lower.includes('metal')) {
    return {
      id: 'genre_rock',
      title: 'Rock & Stadium Anthems',
      color: '#D62828',
      icon: 'flame-outline',
      description: 'Electrifying guitar riffs, powerful drums, and timeless anthems.',
      playlists: [echoCommunityPlaylists[3], echoCommunityPlaylists[2]],
      topSongs: [
        echoSimilarArtistSections[3].songs[0], // Yellow
        echoSimilarArtistSections[3].songs[1], // Viva La Vida
        echoSpeedDialSongs[5], // Numb
        echoSimilarArtistSections[3].songs[3], // A Sky Full of Stars
      ],
      albums: [echoAlbums.parachutes],
    };
  }

  if (lower.includes('pop')) {
    return {
      id: 'genre_pop',
      title: 'Pop Global Hits',
      color: '#06B6D4',
      icon: 'musical-notes-outline',
      description: 'The catchiest hooks and chart-dominating global pop singles.',
      playlists: [echoCommunityPlaylists[3]],
      topSongs: [
        echoSimilarArtistSections[2].songs[0], // Cruel Summer
        echoSimilarArtistSections[2].songs[1], // Anti-Hero
        echoSimilarArtistSections[2].songs[2], // Blank Space
        echoHeroCarouselItems[2].song, // Shape of You
        echoHeroCarouselItems[0].song, // Blinding Lights
      ],
      albums: [echoAlbums.lover, echoAlbums.after_hours],
    };
  }

  // Default Fallback
  return {
    id: `genre_${lower.replace(/\s+/g, '_')}`,
    title: identifier,
    color: '#8B5CF6',
    icon: 'musical-notes-outline',
    description: `Curated playlists and top tracks for ${identifier}.`,
    playlists: echoCommunityPlaylists,
    topSongs: initialFeaturedSongs.slice(0, 8),
    albums: [echoAlbums.after_hours, echoAlbums.lover],
  };
}

