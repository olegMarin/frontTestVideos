export type FilmType = 'боевик' | 'триллер' | 'комедия' | 'драма';

export interface Film {
  id: number;
  name: string;
  description: string;
  image: string;
  film_type: FilmType;
  duration: number;
}
