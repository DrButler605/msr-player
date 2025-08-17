
export interface Song {
  id: number;
  title: string;
  artist: string;
  songwriter?: string;
  albumArtUrl: string;
  audioUrl: string;
}

export interface Playlist {
  id: number;
  name: string;
  songs: Song[];
}

export interface Podcast {
  id: number;
  title: string;
  showName: string;
  description?: string;
  coverArtUrl: string;
  audioUrl: string;
}

export interface PodcastPlaylist {
    id: number;
    name: string;
    podcasts: Podcast[];
}

export interface User {
  email: string;
  password: string;
  username: string;
  role: 'admin' | 'user';
}