import { useEffect, useState, type ReactElement } from "react";
import { Link, useParams } from "react-router-dom";
import { ApiError, fetchJson } from "../lib/apiClient.js";
import { currentStageIndex, ORDER_STATUS_STAGES } from "../lib/orderStatus.js";
import { useDocumentMeta } from "../lib/useDocumentMeta.js";
import type { OrderDTO } from "../lib/orderTypes.js";
import layout from "../components/internal/EditorialLayout.module.css";

const RECORD_READY_FROM_STAGE = ORDER_STATUS_STAGES.findIndex((stage) => stage.key === "record_prepared");

// A lightweight, order-scoped view of The Record (diamond report, HUID, price and
// service record) — distinct from the general /the-record marketing page. Full
// per-order document delivery (downloadable certificates, invoices) is a follow-up
// once a real document-storage backend exists; this surfaces availability honestly.
export function OrderRecordPage(): ReactElement {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<OrderDTO | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useDocumentMeta("Your Record", "The diamond report, HUID, design, price and service record for your order.");

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    fetchJson<OrderDTO>(`/api/orders/${orderId}`)
      .then((response) => {
        if (cancelled) return;
        setOrder(response);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus(error instanceof ApiError ? "error" : "error");
      });
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (status === "loading" || !order) {
    return (
      <main className={layout.page}>
        <p>Loading your record…</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className={layout.page}>
        <p>This record could not be loaded.</p>
      </main>
    );
  }

  const isReady = currentStageIndex(order.status) >= RECORD_READY_FROM_STAGE;

  return (
    <main className={layout.page}>
      <h1 className={layout.sectionHeading}>Your Record — Order #{order.orderId}</h1>
      {isReady ? (
        <p className={layout.sectionIntro}>
          Your diamond report, HUID, design record, price record and service record are prepared and will be
          shared with your order documentation.
        </p>
      ) : (
        <p className={layout.sectionIntro}>
          The Record is assembled once your piece reaches Final QC. Track progress on{" "}
          <Link to={`/orders/${order.orderId}`}>your order status</Link>.
        </p>
      )}
    </main>
  );
}
