import { useEffect, useState, type ReactElement } from "react";
import { fetchJson } from "../lib/apiClient.js";
import { ContactPage, ContactPageSkeleton } from "./ContactPage.js";
import styles from "./StaticPage.module.css";

interface StaticPageContent {
  slug: string;
  title: string;
  contentHtml: string;
  updatedAt: string;
}

interface StaticPageProps {
  slug: string;
}

export function StaticPage({ slug }: StaticPageProps): ReactElement {
  const [page, setPage] = useState<StaticPageContent | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setPage(null);
    setHasError(false);
    fetchJson<StaticPageContent>(`/api/pages/${slug}`)
      .then(setPage)
      .catch(() => setHasError(true));
  }, [slug]);

  if (hasError) {
    return <p className={styles.statusMessage}>This page could not be loaded.</p>;
  }

  if (!page) {
    if (slug === "contact-us") {
      return <ContactPageSkeleton />;
    }

    return (
      <main className={styles.page} aria-busy="true" aria-label="Loading page">
        <article className={`${styles.article} ${styles.loadingArticle}`}>
          <header className={styles.header}>
            <div className={`${styles.skeletonLine} ${styles.skeletonEyebrow}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonTitleShort}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonUpdatedAt}`} />
          </header>
          <div className={styles.prose}>
            <div className={`${styles.skeletonLine} ${styles.skeletonParagraph}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonParagraphShort}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonSectionTitle}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonParagraph}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonParagraph}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonParagraphShort}`} />
          </div>
        </article>
      </main>
    );
  }

  const updatedLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date(page.updatedAt));

  if (slug === "contact-us") {
    return <ContactPage page={page} />;
  }

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Bare Brilliant Journal</p>
          <h1>{page.title}</h1>
          <p className={styles.updatedAt}>Last updated {updatedLabel}</p>
        </header>
        <div className={styles.prose} dangerouslySetInnerHTML={{ __html: page.contentHtml }} />
      </article>
    </main>
  );
}
