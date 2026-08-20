import { useEffect, useState, type ReactElement } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError, fetchJson } from "../lib/apiClient.js";
import { buildCategoryPath, buildProductPath, calculateDiscountPercent, formatPrice, titleCaseSlug } from "../lib/catalogQuery.js";
import { extractItemId, uniqueVariantsByAttribute } from "../lib/productQuery.js";
import type { ProductDetailDTO, VariantSummaryDTO } from "../lib/productTypes.js";
import { getDesignNote } from "../lib/designNotes.js";
import { buildChatHref } from "../lib/chatGateway.js";
import { trackEvent } from "../lib/analytics.js";
import { Accordion } from "../components/Accordion.js";
import { CaratSelector } from "../components/CaratSelector.js";
import { ImageGallery } from "../components/ImageGallery.js";
import { InfoTable } from "../components/InfoTable.js";
import { MetalSwatchSelector } from "../components/MetalSwatchSelector.js";
import { RingSizeSelector } from "../components/RingSizeSelector.js";
import { SimilarItems } from "../components/SimilarItems.js";
import { ShortlistButton } from "../components/ShortlistButton.js";
import { CTA } from "../components/internal/CTA.js";
import { NaturalDiamondInfo } from "../components/internal/NaturalDiamondInfo.js";
import styles from "./ProductPage.module.css";

type LoadStatus = "loading" | "ready" | "not-found" | "error";

const RING_CATEGORY_SLUGS = new Set(["wedding-rings", "engagement-rings", "rings"]);

function ProductPageSkeleton({
  categoryName,
  categorySlug
}: {
  categoryName: string;
  categorySlug: string;
}): ReactElement {
  return (
    <main className={styles.page} aria-busy="true" aria-live="polite">
      <nav aria-label="breadcrumb" className={styles.breadcrumb}>
        <Link to="/">Home</Link> / <Link to={buildCategoryPath(categorySlug)}>{categoryName}</Link> / <span>Loading</span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.mediaColumn}>
          <div className={`${styles.skeletonBlock} ${styles.gallerySkeleton}`} />
          <div className={`${styles.skeletonPanel} ${styles.infoTableSkeleton}`} />
        </div>

        <div className={styles.details}>
          <div className={`${styles.skeletonBlock} ${styles.titleSkeleton}`} />
          <div className={`${styles.skeletonBlock} ${styles.priceSkeleton}`} />
          <hr className={styles.divider} />
          <div className={`${styles.skeletonPanel} ${styles.selectorSkeleton}`} />
          <div className={`${styles.skeletonPanel} ${styles.selectorSkeleton}`} />
          <div className={`${styles.skeletonPanel} ${styles.selectorSkeleton}`} />
          <div className={`${styles.skeletonBlock} ${styles.copySkeleton}`} />
          <div className={`${styles.skeletonBlock} ${styles.copySkeletonShort}`} />
          <div className={`${styles.skeletonBlock} ${styles.buttonSkeleton}`} />
          <div className={`${styles.skeletonBlock} ${styles.buttonSkeletonSecondary}`} />
          <div className={styles.accordionSkeletonGroup}>
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${styles.skeletonPanel} ${styles.accordionSkeleton}`} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function buildInfoRows(product: ProductDetailDTO): Array<{ label: string; value: string }> {
  const rows: Array<{ label: string; value: string }> = [{ label: "Stock Number", value: product.itemId }];
  if (product.metal) rows.push({ label: "Metal", value: product.metal });
  if (product.totalCarat !== null) rows.push({ label: "Total Carat Weight", value: `${product.totalCarat} ct` });
  if (product.stoneShape) rows.push({ label: "Stone Shape", value: product.stoneShape });
  return rows;
}

interface ProductPageProps {
  categorySlugOverride?: string;
}

export function ProductPage({ categorySlugOverride }: ProductPageProps = {}): ReactElement {
  const params = useParams<{ category: string; slugAndId: string }>();
  const category = categorySlugOverride ?? params.category;
  const slugAndId = params.slugAndId;
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetailDTO | null>(null);
  const [status, setStatus] = useState<LoadStatus>("loading");

  const itemId = slugAndId ? extractItemId(slugAndId) : undefined;

  useEffect(() => {
    if (!itemId) {
      setStatus("not-found");
      return undefined;
    }

    let cancelled = false;
    setStatus("loading");

    fetchJson<ProductDetailDTO>(`/api/products/${itemId}`)
      .then((response) => {
        if (cancelled) {
          return;
        }
        setProduct(response);
        setStatus("ready");
        trackEvent("product_view", { productId: response.productId, category: category ?? "", source: "product-detail" });
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return;
        }
        setStatus(error instanceof ApiError && error.status === 404 ? "not-found" : "error");
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  function navigateToVariant(variant: VariantSummaryDTO): void {
    if (!category) {
      return;
    }
    navigate(buildProductPath(category, variant.slug, variant.itemId));
  }

  if (!category) {
    return <p>Product not found.</p>;
  }

  if (status === "not-found") {
    return (
      <main className={styles.page}>
        <p>This product could not be found.</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className={styles.page}>
        <p>Something went wrong loading this product. Please try again.</p>
      </main>
    );
  }

  if (status === "loading" || !product) {
    return <ProductPageSkeleton categoryName={titleCaseSlug(category)} categorySlug={category} />;
  }

  const categoryName = titleCaseSlug(category);
  const currentAsVariant: VariantSummaryDTO = {
    itemId: product.itemId,
    slug: product.slug,
    price: product.price,
    compareAtPrice: product.compareAtPrice,
    metal: product.metal,
    diamondType: product.diamondType,
    totalCarat: product.totalCarat,
    stoneShape: product.stoneShape
  };
  const allVariants = [currentAsVariant, ...product.siblingVariants];
  const metalOptions = uniqueVariantsByAttribute(allVariants, (variant) => variant.metal);
  const caratOptions = uniqueVariantsByAttribute(allVariants, (variant) => variant.totalCarat);
  const designNote = getDesignNote(product.slug);
  const startWithThisDesignHref = buildChatHref({ intent: "proposal", design: product.slug, source: "product-detail" });
  const helpChooseDiamondHref = buildChatHref({ intent: "diamond-guidance", design: product.slug });

  return (
    <main className={styles.page}>
      <nav aria-label="breadcrumb" className={styles.breadcrumb}>
        <Link to="/">Home</Link> / <Link to={buildCategoryPath(category)}>{categoryName}</Link> / <span>{product.name}</span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.mediaColumn}>
          <ImageGallery key={product.itemId} images={product.images} video={product.video} name={product.name} />
          <InfoTable rows={buildInfoRows(product)} />
        </div>

        <div className={styles.details}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>The {product.name}</h1>
            <ShortlistButton itemId={product.itemId} />
          </div>
          <p className={styles.subtitle}>
            {[product.stoneShape, "Natural Diamond Engagement Ring"].filter(Boolean).join(" ")}
          </p>

          {product.reviewCount > 0 && (
            <div className={styles.rating}>
              <span aria-hidden="true">★★★★★</span>
              <span>({product.reviewCount})</span>
            </div>
          )}

          <div className={styles.priceRow}>
            {product.compareAtPrice !== null && (
              <span className={styles.compareAtPrice}>{formatPrice(product.compareAtPrice)}</span>
            )}
            <span className={styles.price}>From {formatPrice(product.price)}</span>
            {product.compareAtPrice !== null && (
              <span className={styles.discountBadge}>
                -{calculateDiscountPercent(product.price, product.compareAtPrice)}%
              </span>
            )}
          </div>
          <p className={styles.madeToOrderNote}>
            Made to order. Final value depends on the natural diamond and specifications you choose.
          </p>

          <p className={styles.trustLine}>Natural Diamond · HUID Gold · Made to Order · Insured PAN-India Delivery</p>

          <hr className={styles.divider} />

          <MetalSwatchSelector options={metalOptions} currentMetal={product.metal} onSelect={navigateToVariant} />
          <CaratSelector options={caratOptions} currentCarat={product.totalCarat} onSelect={navigateToVariant} />
          {RING_CATEGORY_SLUGS.has(category) && <RingSizeSelector />}

          <p className={styles.shipsBy}>
            Approx. <strong>15-day</strong> standard creation target once your design and diamond are approved.
          </p>

          <div className={styles.ctaRow}>
            <CTA
              ctaId="start-with-this-design"
              page="product-detail"
              variant="primary"
              intent="proposal"
              to={startWithThisDesignHref}
              className={styles.primaryButton}
            >
              Start With This Design
            </CTA>
            <CTA
              ctaId="help-me-choose-the-diamond"
              page="product-detail"
              variant="secondary"
              intent="diamond-guidance"
              to={helpChooseDiamondHref}
              className={styles.secondaryButton}
            >
              Help Me Choose The Diamond
            </CTA>
          </div>

          {designNote?.aboutTheRing && (
            <section className={styles.staticSection} aria-label="About the ring">
              <h2 className={styles.staticSectionTitle}>About The Ring</h2>
              <p className={styles.staticSectionBody}>{designNote.aboutTheRing}</p>
            </section>
          )}

          {designNote?.whyThisDesignWorks && (
            <section className={styles.staticSection} aria-label="Why this design works">
              <h2 className={styles.staticSectionTitle}>Why This Design Works</h2>
              <p className={styles.staticSectionBody}>{designNote.whyThisDesignWorks}</p>
            </section>
          )}

          {designNote?.weddingBandCompatibility && (
            <section className={styles.staticSection} aria-label="Wedding band compatibility">
              <h2 className={styles.staticSectionTitle}>Wedding Band Compatibility</h2>
              <p className={styles.staticSectionBody}>{designNote.weddingBandCompatibility}</p>
            </section>
          )}

          <div className={styles.accordions}>
            <Accordion
              title="Price Breakup"
              defaultOpen
              onToggle={(isOpen) => isOpen && trackEvent("detail_expand", { section: "price-breakup", productId: product.productId })}
            >
              <p className={styles.accordionNote}>
                Centre natural diamond, accent diamonds, metal and making/crafting are itemised in your final order
                record — GST is shown separately at checkout, never folded into the headline price.
              </p>
              <dl className={styles.priceBreakupRows}>
                <div>
                  <dt>Total (from)</dt>
                  <dd>{formatPrice(product.price)}</dd>
                </div>
              </dl>
            </Accordion>

            <Accordion
              title="Design Specifications"
              onToggle={(isOpen) => isOpen && trackEvent("detail_expand", { section: "design-specifications", productId: product.productId })}
            >
              <dl className={styles.priceBreakupRows}>
                {product.metal && (
                  <div>
                    <dt>Metal</dt>
                    <dd>{product.metal}</dd>
                  </div>
                )}
                {product.stoneShape && (
                  <div>
                    <dt>Centre-Stone Shape</dt>
                    <dd>{product.stoneShape}</dd>
                  </div>
                )}
                {product.totalCarat !== null && (
                  <div>
                    <dt>Total Carat Weight</dt>
                    <dd>{product.totalCarat} ct</dd>
                  </div>
                )}
                <div>
                  <dt>Resizable</dt>
                  <dd>Confirmed with your advisor</dd>
                </div>
              </dl>
              <p className={styles.accordionNote}>
                Carat weight, accent-stone count, metal weight and dimensions may vary with ring size, centre stone
                and custom configuration.
              </p>
            </Accordion>

            <Accordion
              title="What Can Change"
              onToggle={(isOpen) => isOpen && trackEvent("detail_expand", { section: "what-can-change", productId: product.productId })}
            >
              <p>
                Shape · centre-stone carat · colour · clarity · band width · setting height · prong style · hidden
                halo · side diamonds · engraving · gold colour · supported karatage.
              </p>
            </Accordion>

            <Accordion
              title="What Comes With It"
              onToggle={(isOpen) => isOpen && trackEvent("detail_expand", { section: "what-comes-with-it", productId: product.productId })}
            >
              <p>
                GIA report for the applicable centre solitaire · HUID gold · final price/specification record ·
                insured shipping · Bare Brilliant packaging · service/aftercare information.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      <NaturalDiamondInfo />
      <SimilarItems categorySlug={category} excludeItemId={product.itemId} />
    </main>
  );
}
