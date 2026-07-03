import { useMemo, useState, useEffect } from 'react';
import styles from './Gallery.module.css';
import { galleryPhotos } from '../../data/siteData';

const PAGE_SIZE = 6;

export default function Gallery() {
  const [page, setPage] = useState(1);
  const [photos, setPhotos] = useState(galleryPhotos);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) setPhotos(data);
        }
      } catch (err) {
        console.error('Error fetching gallery from API', err);
      }
    };
    load();
  }, []);

  const totalPages = Math.ceil(photos.length / PAGE_SIZE);

  const currentPhotos = useMemo(
    () => photos.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [page, photos]
  );

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Gallery</span>
        <h1>Visual snapshots from our enterprise AI engagements.</h1>
      </section>

      <section className={styles.grid}>
        {currentPhotos.map((photo) => (
          <article key={photo.id} className={styles.card}>
            <img src={photo.image} alt={photo.caption} />
            <div>{photo.caption}</div>
          </article>
        ))}
      </section>

      <div className={styles.pagination}>
        <button disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
          Next
        </button>
      </div>
    </main>
  );
}
