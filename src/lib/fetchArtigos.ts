import { Artigo } from '../app/types/types';
import artigosData from '../data/artigos.json';

export async function fetchArtigos(): Promise<Artigo[]> {
  return artigosData;
}
