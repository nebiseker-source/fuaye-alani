export interface Artist {
  id: string;
  name: string;
  photoUrl: string;
  bio?: string;
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  address?: string;
  playCount: number;
}

export interface Play {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  duration: number;
  genres: string[];
  description: string;
  director?: Artist;
  cast?: Artist[];
  venue?: Venue;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl: string;
  category: string;
}
