import { useEffect, useState, type ReactElement } from "react";
import { useParams } from "react-router-dom";
import { ApiError, fetchJson } from "../lib/apiClient.js";
import { buildWhatsAppHref, WHATSAPP_NUMBER } from "../lib/chatGateway.js";
import { ORDER_STATUS_STAGES, currentStageIndex } from "../lib/orderStatus.js";
import { useDocumentMeta } from "../lib/useDocumentMeta.js";
import type { OrderDTO } from "../lib/orderTypes.js";
import styles from "./OrderStatusPage.module.css";

type LoadStatus = "loading" | "ready" | "not-found" | "error";

export function OrderStatusPage(): ReactElement {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<OrderDTO | null>(null);
  const [status, setStatus] = useState<LoadStatus>("loading");

  useDocumentMeta("Order Status", "It's begun. Your Bare Brilliant piece is moving from decision to creation.");

  useEffect(() => {
    if (!orderId) {
      setStatus("not-found");
      return;
    }
    let cancelled = false;
    fetchJson<OrderDTO>(`/api/orders/${orderId}`)
      .then((response) => {
        if (cancelled) return;
        setOrder(response);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus(error instanceof ApiError && error.status === 404 ? "not-found" : "error");
      });
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (status === "not-found") {
    return (
      <main className={styles.page}>
        <p>This order could not be found.</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className={styles.page}>
        <p>Something went wrong loading your order. Please try again.</p>
      </main>
    );
  }

  if (status === "loading" || !order) {
    return (
      <main className={styles.page} aria-busy="true">
        <p>Loading your order…</p>
      </main>
    );
  }

  const activeIndex = currentStageIndex(order.status);
  const messageText = `Hi Bare Brilliant, I have a question about order #${order.orderId}.`;

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Order #{order.orderId}</p>
      <h1 className={styles.title}>It's begun.</h1>
      <p className={styles.support}>Your Bare Brilliant piece is moving from decision to creation.</p>

      <div className={styles.layout}>
        <ol className={styles.timeline}>
          {ORDER_STATUS_STAGES.map((stage, index) => {
            const isComplete = index < activeIndex;
            const isCurrent = index === activeIndex;
            return (
              <li
                key={stage.key}
                className={`${styles.stage} ${isComplete ? styles.stageComplete : ""} ${isCurrent ? styles.stageCurrent : ""}`}
              >
                <span className={styles.stageMarker} aria-hidden="true">
                  {isComplete ? "✓" : index + 1}
                </span>
                <span>{stage.label}</span>
              </li>
            );
          })}
        </ol>

        <aside className={styles.contactPanel}>
          <p className={styles.contactCopy}>
            Have a question at any point? Talk to the same conversation, not a ticket number.
          </p>
          <div className={styles.contactActions}>
            <a href={buildWhatsAppHref(messageText)} target="_blank" rel="noreferrer">
              Message Your Advisor
            </a>
            <a href={`tel:${WHATSAPP_NUMBER}`}>Call</a>
          </div>
          <a href={`/orders/${order.orderId}/record`} className={styles.recordLink}>
            The Record &rarr;
          </a>
        </aside>
      </div>
    </main>
  );
}
