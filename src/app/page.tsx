import { fetchArtigos } from '../lib/fetchArtigos'; // Função para buscar artigos
import { Artigo } from './types/types';
import styles from './page.module.css';

export default async function HomePage() {
  const artigos = await fetchArtigos();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Blog</h1>
      <ul className={styles.list}>
        {artigos.map((artigo: Artigo) => (
          <li key={artigo.slug} className={styles.listItem}>
            <a href={`/artigos/${artigo.slug}`} className={styles.link}>
              {artigo.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
