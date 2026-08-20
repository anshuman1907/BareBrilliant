import { useState, type FormEvent, type ReactElement } from "react";
import { useSearchParams } from "react-router-dom";
import { trackEvent } from "../lib/analytics.js";
import { buildWhatsAppHref, WHATSAPP_NUMBER } from "../lib/chatGateway.js";
import { CHAT_INTENT_COPY, DEFAULT_CHAT_INTENT_COPY } from "../lib/chatIntents.js";
import { useDocumentMeta } from "../lib/useDocumentMeta.js";
import styles from "./ChatGatewayPage.module.css";

// This is the v1 conversation gateway: every Start Your Ring / Talk to Bare Brilliant /
// guidance CTA across the site lands here with intent + source (+ optional design/upload/
// items/order/draft/type context) instead of an engineered Bare Brief questionnaire.
// It hands the conversation to WhatsApp (pre-filled with context) or a short message form —
// the deeper qualification journey is intentionally out of scope for this phase.
export function ChatGatewayPage(): ReactElement {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get("intent") ?? undefined;
  const source = searchParams.get("source") ?? undefined;
  const design = searchParams.get("design") ?? undefined;
  const items = searchParams.get("items") ?? undefined;
  const orderId = searchParams.get("order") ?? undefined;

  const copy = (intent && CHAT_INTENT_COPY[intent]) || DEFAULT_CHAT_INTENT_COPY;

  useDocumentMeta(copy.heading, copy.support);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function contextLine(): string {
    const parts: string[] = [];
    if (design) parts.push(`Design: ${design}`);
    if (items) parts.push(`Shortlist items: ${items}`);
    if (orderId) parts.push(`Order: ${orderId}`);
    return parts.length > 0 ? `\n\n(${parts.join(" · ")})` : "";
  }

  function whatsAppMessage(): string {
    return `Hi Bare Brilliant, ${copy.heading.toLowerCase()}${contextLine()}`;
  }

  function handleWhatsAppClick(): void {
    trackEvent("conversation_handoff", { intent, source, design, channel: "whatsapp" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      return;
    }
    trackEvent("conversation_handoff", { intent, source, design, channel: "form" });
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Bare Brilliant</p>
      <h1 className={styles.title}>{copy.heading}</h1>
      <p className={styles.support}>{copy.support}</p>

      {submitted ? (
        <div className={styles.confirmation}>
          <h2>Thank you — we've got this.</h2>
          <p>Our team will be in touch shortly with next steps.</p>
        </div>
      ) : (
        <>
          <div className={styles.channels}>
            <a
              href={buildWhatsAppHref(whatsAppMessage())}
              target="_blank"
              rel="noreferrer"
              className={styles.whatsappButton}
              onClick={handleWhatsAppClick}
            >
              Continue on WhatsApp
            </a>
            <a href={`tel:${WHATSAPP_NUMBER}`} className={styles.callLink}>
              Call Bare Brilliant
            </a>
          </div>

          <p className={styles.formLabel}>Or send us a message directly.</p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
            <textarea
              placeholder="Tell us what you're planning"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
            <button type="submit">Send</button>
          </form>
        </>
      )}
    </main>
  );
}
