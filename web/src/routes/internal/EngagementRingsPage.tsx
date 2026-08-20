import { Fragment, useEffect, useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { fetchJson } from "../../lib/apiClient.js";
import { catalogFiltersToSearchParams } from "../../lib/catalogQuery.js";
import type { CatalogFilterState, CatalogResponseDTO, CatalogSort, FilterOptionDTO, ProductListItemDTO } from "../../lib/catalogTypes.js";
import { FilterBar } from "../../components/FilterBar.js";
import { ProductCard } from "../../components/ProductCard.js";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { NaturalDiamondInfo } from "../../components/internal/NaturalDiamondInfo.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { CampaignSlot } from "../../components/internal/CampaignSlot.js";
import { PRODUCT_LIST_CAMPAIGN } from "../../lib/campaigns.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./EngagementRingsPage.module.css";

const CATEGORY_SLUG = "engagement-rings";
const PAGE_SIZE = 24;
// Metal is not part of the Engagement Rings filter set — every design ships in the
// buyer's choice of metal, so it isn't a useful narrowing control here.
const HIDDEN_FILTER_KEYS = new Set(["metal"]);
// Inline campaign/education slot after every 6–8 products, per the catalog spec.
const INLINE_CAMPAIGN_AFTER_INDEX = 6;

const STYLES: ReadonlyArray<{ label: string; slug: string }> = [
  { label: "Solitaire", slug: "solitaire" },
  { label: "Halo", slug: "halo" },
  { label: "Hidden Halo", slug: "hidden-halo" },
  { label: "Three Stone", slug: "three-stone" },
  { label: "Toi et Moi", slug: "toi-et-moi" },
  { label: "Pavé", slug: "pave" },
  { label: "Bezel", slug: "bezel" },
  { label: "Vintage", slug: "vintage" },
  { label: "Modern", slug: "modern" }
];

type LoadStatus = "loading" | "ready" | "error";

export function EngagementRingsPage(): ReactElement {
  useDocumentMeta(
    "Engagement Rings",
    "Shop natural-diamond engagement rings — solitaire, halo, three stone and more, hand-finished to order."
  );

  const [filters, setFilters] = useState<CatalogFilterState>({ sort: "best-sellers", page: 1 });
  const [items, setItems] = useState<ProductListItemDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [availableFilters, setAvailableFilters] = useState<FilterOptionDTO[]>([]);
  const [loadedPage, setLoadedPage] = useState(1);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setItems([]);

    const query = catalogFiltersToSearchParams(filters);
    query.set("pageSize", String(PAGE_SIZE));

    fetchJson<CatalogResponseDTO>(`/api/categories/${CATEGORY_SLUG}/products?${query.toString()}`)
      .then((response) => {
        if (cancelled) return;
        setItems(response.items);
        setTotal(response.total);
        setAvailableFilters(response.availableFilters);
        setLoadedPage(response.page);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [filters]);

  function handleFilterChange(patch: Partial<CatalogFilterState>): void {
    setFilters((current) => ({ ...current, ...patch, page: 1 }));
  }

  function handleSortChange(sort: CatalogSort): void {
    setFilters((current) => ({ ...current, sort, page: 1 }));
  }

  function loadMore(): void {
    if (isLoadingMore || items.length >= total) return;
    const nextPage = loadedPage + 1;
    setIsLoadingMore(true);
    const query = catalogFiltersToSearchParams({ ...filters, page: nextPage });
    query.set("pageSize", String(PAGE_SIZE));

    fetchJson<CatalogResponseDTO>(`/api/categories/${CATEGORY_SLUG}/products?${query.toString()}`)
      .then((response) => {
        setItems((current) => [...current, ...response.items]);
        setLoadedPage(response.page);
      })
      .catch(() => undefined)
      .finally(() => setIsLoadingMore(false));
  }

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal", to: "/the-proposal" }, { label: "Engagement Rings" }]} />
      <PageHero eyebrow="The Proposal" title="Engagement Rings">
        A place to begin. Every design can move from here.
      </PageHero>

      <div className={styles.styleRow}>
        <p className={styles.styleRowLabel}>
          Looking for a style? Tell us and we'll shortlist it for you — style preference isn't a filter yet, it's
          the start of a conversation.
        </p>
        <div className={styles.styleChips}>
          {STYLES.map((style) => (
            <Link
              key={style.slug}
              to={buildChatHref({ intent: "ring-guidance", source: "engagement-listing", type: style.slug })}
              className={styles.styleChip}
            >
              {style.label}
            </Link>
          ))}
        </div>
      </div>

      {status !== "loading" && availableFilters.length > 0 && (
        <FilterBar
          availableFilters={availableFilters.filter((filter) => !HIDDEN_FILTER_KEYS.has(filter.key))}
          filters={filters}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
        />
      )}

      {status === "error" && <p className={styles.emptyState}>Something went wrong loading this collection. Please try again.</p>}

      {status === "ready" && (
        <>
          <p className={styles.resultsCount}>
            {total} {total === 1 ? "Result" : "Results"}
          </p>
          {items.length === 0 ? (
            <p className={styles.emptyState}>
              No products match your filters yet.{" "}
              <Link to={buildChatHref({ intent: "ring-guidance", source: "engagement-listing" })}>
                Ask Bare Brilliant
              </Link>{" "}
              instead and we'll find one.
            </p>
          ) : (
            <div className={styles.grid}>
              {items.map((item, index) => (
                <Fragment key={item.itemId}>
                  <ProductCard item={item} categorySlug={CATEGORY_SLUG} />
                  {index === INLINE_CAMPAIGN_AFTER_INDEX - 1 && (
                    <div className={styles.inlineCampaignSlot}>
                      <CampaignSlot
                        config={PRODUCT_LIST_CAMPAIGN}
                        ctaId="ask-bare-brilliant-inline"
                        page="engagement-listing"
                        variant="inline"
                      />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}
          {items.length < total && (
            <div className={styles.loadMoreRow}>
              <button type="button" className={styles.loadMoreButton} onClick={loadMore} disabled={isLoadingMore}>
                {isLoadingMore ? "Loading…" : "Load More"}
              </button>
            </div>
          )}
        </>
      )}

      <NaturalDiamondInfo />
      <ConsultationCTA
        title="Not sure what matters?"
        body="Tell us the budget and the kind of ring you're imagining. We'll show you where the money makes a visible difference."
        source="engagement-listing"
      />
    </main>
  );
}
