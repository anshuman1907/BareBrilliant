import { useEffect, useState, type ReactElement } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError, fetchJson, sendJson } from "../lib/apiClient.js";
import { formatPrice } from "../lib/catalogQuery.js";
import { buildChatHref } from "../lib/chatGateway.js";
import { trackEvent } from "../lib/analytics.js";
import { useDocumentMeta } from "../lib/useDocumentMeta.js";
import type { OrderDraftDTO } from "../lib/orderDraftTypes.js";
import styles from "./ConfirmSelectionPage.module.css";

type LoadStatus = "loading" | "ready" | "not-found" | "error";

export function ConfirmSelectionPage(): ReactElement {
  const { draftId } = useParams<{ draftId: string }>();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<OrderDraftDTO | null>(null);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [reviewed, setReviewed] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  useDocumentMeta("Confirm Your Selection", "Everything clear before creation begins.");

  useEffect(() => {
    if (!draftId) {
      setStatus("not-found");
      return;
    }
    let cancelled = false;
    fetchJson<OrderDraftDTO>(`/api/order-drafts/${draftId}`)
      .then((response) => {
        if (cancelled) return;
        setDraft(response);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus(error instanceof ApiError && error.status === 404 ? "not-found" : "error");
      });
    return () => {
      cancelled = true;
    };
  }, [draftId]);

  async function handleConfirm(): Promise<void> {
    if (!draft || isConfirming) return;
    setIsConfirming(true);
    setConfirmError(null);
    try {
      const result = await sendJson<{ orderId: number }>("POST", `/api/order-drafts/${draft.draftId}/confirm`);
      trackEvent("order_confirmed", { orderId: result.orderId, value: draft.priceBreakup.total, paymentStatus: "advance-pending" });
      navigate(`/orders/${result.orderId}`);
    } catch {
      setConfirmError("Something went wrong confirming your order. Please try again or ask us directly.");
      setIsConfirming(false);
    }
  }

  if (status === "not-found") {
    return (
      <main className={styles.page}>
        <p>This order selection could not be found.</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className={styles.page}>
        <p>Something went wrong loading your selection. Please try again.</p>
      </main>
    );
  }

  if (status === "loading" || !draft) {
    return (
      <main className={styles.page} aria-busy="true">
        <p>Loading your selection…</p>
      </main>
    );
  }

  const advance = draft.priceBreakup.total * 0.5;

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Everything clear before creation begins.</h1>

      {draft.status === "confirmed" ? (
        <div className={styles.alreadyConfirmed}>
          <p>This selection has already been confirmed.</p>
          {draft.orderId && <Link to={`/orders/${draft.orderId}`}>View your order status &rarr;</Link>}
        </div>
      ) : (
        <div className={styles.layout}>
          <section className={styles.panel} aria-label="Your selection">
            <p className={styles.panelTitle}>Your Selection</p>
            <dl className={styles.rows}>
              <dt>Design</dt>
              <dd>{draft.designName}</dd>
              <dt>Metal</dt>
              <dd>{draft.metal}</dd>
              {draft.ringSize && (
                <>
                  <dt>Ring Size</dt>
                  <dd>{draft.ringSize}</dd>
                </>
              )}
              <dt>Centre Diamond</dt>
              <dd>{draft.centreDiamondDescription}</dd>
              {draft.giaReportNumber && (
                <>
                  <dt>GIA Report Number</dt>
                  <dd>{draft.giaReportNumber}</dd>
                </>
              )}
              {draft.centreStoneDimensions && (
                <>
                  <dt>Centre-Stone Dimensions</dt>
                  <dd>{draft.centreStoneDimensions}</dd>
                </>
              )}
              {draft.accentDiamondsDescription && (
                <>
                  <dt>Accent Diamonds</dt>
                  <dd>{draft.accentDiamondsDescription}</dd>
                </>
              )}
              {draft.engraving && (
                <>
                  <dt>Engraving</dt>
                  <dd>{draft.engraving}</dd>
                </>
              )}
              <dt>Expected Creation Target</dt>
              <dd>Approx. {draft.creationTargetDays} days</dd>
            </dl>
          </section>

          <div>
            <section className={styles.panel} aria-label="Price breakup">
              <p className={styles.panelTitle}>Price Breakup</p>
              <div className={styles.priceRow}>
                <span>Centre Natural Diamond</span>
                <span>{formatPrice(draft.priceBreakup.centreDiamond)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Accent Diamonds</span>
                <span>{formatPrice(draft.priceBreakup.accentDiamonds)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Gold / Platinum</span>
                <span>{formatPrice(draft.priceBreakup.metal)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Making / Crafting</span>
                <span>{formatPrice(draft.priceBreakup.making)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>GST</span>
                <span>{formatPrice(draft.priceBreakup.gst)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Total</span>
                <span>{formatPrice(draft.priceBreakup.total)}</span>
              </div>
              <p className={styles.paymentNote}>
                50% to begin: <strong>{formatPrice(advance)}</strong>. Remaining 50% before insured dispatch:{" "}
                <strong>{formatPrice(advance)}</strong>.
              </p>
            </section>

            <div className={styles.confirmSection}>
              <label className={styles.checkboxRow}>
                <input type="checkbox" checked={reviewed} onChange={(event) => setReviewed(event.target.checked)} />
                I have reviewed the design, diamond and final specification.
              </label>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.primary}
                  disabled={!reviewed || isConfirming}
                  onClick={() => void handleConfirm()}
                >
                  {isConfirming ? "Confirming…" : "Confirm & Begin Creation"}
                </button>
                <Link
                  to={buildChatHref({ intent: "order-question", draft: String(draft.draftId) })}
                  className={styles.secondary}
                >
                  Ask A Question
                </Link>
                <a href={`/api/order-drafts/${draft.draftId}/summary.pdf`} className={styles.secondary}>
                  Download Order Summary
                </a>
              </div>

              {confirmError && <p className={styles.errorText}>{confirmError}</p>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
