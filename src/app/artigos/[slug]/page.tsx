import { fetchArtigo } from '../../../lib/fetchArtigo';
import { fetchArtigos } from '../../../lib/fetchArtigos';
import styles from './ArtigoPage.module.css';
import Link from 'next/link';

export const dynamic = 'force-static';

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const artigos = await fetchArtigos();
  return artigos.map((artigo) => ({ slug: artigo.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artigo = await fetchArtigo(slug);
  return {
    title: artigo?.title || 'Artigo não encontrado',
    description: artigo?.excerpt || 'Descrição indisponível',
  };
}

export default async function ArtigoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artigo = await fetchArtigo(slug);

  if (!artigo) {
    return <p>Artigo não encontrado</p>;
  }

  return (
    <article className={styles.article}>
      <h1 className={styles.title}>{artigo.title}</h1>
      <p className={styles.meta}>
        {artigo.author} - {new Date(artigo.date).toLocaleDateString()}
      </p>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: artigo.content }} />
      <Link className={styles.detalhes_voltar} href="/">Voltar</Link>
    </article>
  );
}
