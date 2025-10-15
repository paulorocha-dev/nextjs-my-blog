import { Artigo } from '../app/types/types';
import { fetchArtigos } from './fetchArtigos';

export async function fetchArtigo(slug: string): Promise<Artigo | undefined> {
  const artigos = await fetchArtigos();
  return artigos.find((artigo) => artigo.slug === slug);
}
