import React from 'react';
import { Song } from '@/types/music';
import { SongItem } from './SongItem';

interface Props {
  song: Song;
  queueContext?: Song[];
  index?: number;
  showIndex?: boolean;
}

export function EchoSongItem({ song, queueContext, index, showIndex = false }: Props) {
  return (
    <SongItem
      song={song}
      queueContext={queueContext}
      index={index}
      showIndex={showIndex}
    />
  );
}
