import { useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { buildProductPath, formatPrice } from "../lib/catalogQuery.js";
import { useShortlist } from "../contexts/ShortlistContext.js";
import { buildChatHref } from "../lib/chatGateway.js";
import { trackEvent } from "../lib/analytics.js";
import { useDocumentMeta } from "../lib/useDocumentMeta.js";
import styles from "./ShortlistPage.module.css";

const PLACEHOLDER_IMAGE = "/placeholder-product.svg";

function ShortlistPageSkeleton(): ReactElement {
  return (
    <main className={styles.page} aria-busy="true" aria-live="polite">
      <div className={`${styles.skeletonBlock} ${styles.titleSkeleton}`} />
      <div className={styles.grid}>
        {Array.from({ length: 4 }, (_, index) => (
          <article key={index} className={styles.card}>
            <div className={`${styles.skeletonBlock} ${styles.imageSkeleton}`} />
            <div className={`${styles.skeletonBlock} ${styles.nameSkeleton}`} />
            <div className={`${styles.skeletonBlock} ${styles.metaSkeleton}`} />
            <div className={`${styles.skeletonBlock} ${styles.priceSkeleton}`} />
            <div className={styles.actions}>
              <div className={`${styles.skeletonBlock} ${styles.actionSkeletonPrimary}`} />
              <div className={`${styles.skeletonBlock} ${styles.actionSkeletonSecondary}`} />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function ShortlistPage(): ReactElement {
  useDocumentMeta(
    "Things worth another look",
    "Save Bare Brilliant designs here. Talk them through with us, or share a private shortlist link with someone you trust."
  );

  const { shortlist, isLoading, toggleItem } = useShortlist();
  const [shareStatus, setShareStatus] = useState<"idle" | "copied">("idle");

  if (isLoading) {
    return <ShortlistPageSkeleton />;
  }

  const itemIds = shortlist.items.map((item) => item.itemId);
  const talkThroughHref = buildChatHref({ intent: "shortlist", items: itemIds.join(","), source: "shortlist" });

  async function handleShare(): Promise<void> {
    const privateShortlistUrl = window.location.href;
    trackEvent("shortlist_shared", { itemCount: shortlist.items.length, method: "native" });

    if (navigator.share) {
      try {
        await navigator.share({ url: privateShortlistUrl });
        return;
      } catch {
        // user cancelled the native share sheet — fall through to copy
      }
    }

    await navigator.clipboard.writeText(privateShortlistUrl);
    setShareStatus("copied");
    window.setTimeout(() => setShareStatus("idle"), 2000);
  }

  if (shortlist.items.length === 0) {
    return (
      <main className={styles.page}>
        <h1 className={styles.title}>Things worth another look.</h1>
        <p className={styles.emptyState}>Nothing saved here yet.</p>
        <Link to="/the-proposal/engagement-rings" className={styles.continueLink}>
          Explore Engagement Rings
        </Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>Things worth another look.</h1>
          <p className={styles.support}>
            Save designs here. Talk them through with us, or share a private shortlist link with someone you trust.
          </p>
        </div>
        <div className={styles.headerActions}>
          <Link to={talkThroughHref} className={styles.primaryAction}>
            Talk Through My Shortlist
          </Link>
          <button type="button" className={styles.secondaryAction} onClick={() => void handleShare()}>
            {shareStatus === "copied" ? "Link Copied" : "Share My Shortlist"}
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {shortlist.items.map((item) => {
          const detailPath = buildProductPath(item.categorySlug, item.slug, item.itemId);
          return (
            <article key={item.itemId} className={styles.card}>
              <Link to={detailPath} className={styles.imageLink}>
                <img src={item.imageUrl ?? PLACEHOLDER_IMAGE} alt={item.name} className={styles.image} />
              </Link>
              <h3 className={styles.name}>
                <Link to={detailPath}>{item.name}</Link>
              </h3>
              {item.metal && <p className={styles.meta}>{item.metal}</p>}
              <p className={styles.price}>{formatPrice(item.price)}</p>
              <div className={styles.actions}>
                <Link
                  to={buildChatHref({ intent: "product-question", design: item.slug, source: "shortlist" })}
                  className={styles.askLink}
                >
                  Ask About This Design
                </Link>
                <button type="button" className={styles.removeButton} onClick={() => void toggleItem(item.itemId)}>
                  Remove
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <p className={styles.shareStrip}>
        Share Privately — WhatsApp · Messages · Copy Private Link · More.
      </p>
    </main>
  );
}
