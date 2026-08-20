import { useMemo, useState, type FormEvent, type ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildWhatsAppHref } from "../../lib/chatGateway.js";
import { buildUpcomingSlots } from "../../lib/consultationSlots.js";
import { bookConsultation, type ConsultationType } from "../../lib/consultationsApi.js";
import { trackEvent } from "../../lib/analytics.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./BookConsultationPage.module.css";

const TYPES: ReadonlyArray<{ type: ConsultationType; duration: string; title: string; body: string }> = [
  { type: "quick-question", duration: "15 Min", title: "Quick Question", body: "One focused question. A diamond comparison. A ring-size problem. Something specific." },
  { type: "ring-consultation", duration: "30 Min", title: "Ring Consultation", body: "Design, budget, natural-diamond decisions and proposal planning." },
  { type: "private-commission", duration: "45 Min", title: "Private Commission", body: "Custom rings, high jewellery and more involved briefs." }
];

export function BookConsultationPage(): ReactElement {
  useDocumentMeta("Private Consultation", "A useful conversation can save weeks of guessing.");

  const slots = useMemo(() => buildUpcomingSlots(), []);
  const [selectedType, setSelectedType] = useState<ConsultationType>("ring-consultation");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!selectedSlot || !name.trim() || !phone.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);
    try {
      await bookConsultation({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        consultationType: selectedType,
        slot: selectedSlot,
        source: "book-consultation"
      });
      trackEvent("consultation_booked", { type: selectedType, slot: selectedSlot });
      setSubmitted(true);
    } catch {
      setError("Something went wrong booking your slot. Please try again or message us on WhatsApp instead.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className={layout.page}>
        <Breadcrumb trail={[{ label: "Private Consultation" }]} />
        <div className={styles.confirmation}>
          <h2>You're booked.</h2>
          <p>We'll confirm your slot on WhatsApp shortly.</p>
        </div>
      </main>
    );
  }

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Private Consultation" }]} />
      <PageHero eyebrow="Connect" title="A useful conversation can save weeks of guessing.">
        Choose the conversation that fits what you need right now.
      </PageHero>
      <HeroActions
        page="book-consultation"
        primary={{ ctaId: "choose-a-time", to: "/book-consultation#calendar", label: "Choose A Time" }}
        secondary={{
          ctaId: "whatsapp-instead",
          to: buildWhatsAppHref("Hi Bare Brilliant, I'd like to book a consultation."),
          label: "WhatsApp Instead"
        }}
      />

      <SectionReveal className={layout.section}>
        <div className={styles.typeGrid}>
          {TYPES.map((option) => (
            <button
              key={option.type}
              type="button"
              className={`${styles.typeCard} ${selectedType === option.type ? styles.typeCardSelected : ""}`}
              onClick={() => setSelectedType(option.type)}
              aria-pressed={selectedType === option.type}
            >
              <p className={styles.typeDuration}>{option.duration}</p>
              <h3 className={styles.typeTitle}>{option.title}</h3>
              <p className={styles.typeBody}>{option.body}</p>
            </button>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section} id="calendar">
        <h2 className={layout.sectionHeading}>Choose A Time</h2>
        <div className={styles.calendar}>
          <div className={styles.slotGrid}>
            {slots.map((slot) => (
              <button
                key={slot.value}
                type="button"
                className={`${styles.slot} ${selectedSlot === slot.value ? styles.slotSelected : ""}`}
                onClick={() => setSelectedSlot(slot.value)}
                aria-pressed={selectedSlot === slot.value}
              >
                {slot.label}
              </button>
            ))}
          </div>
        </div>

        <form className={styles.form} onSubmit={(event) => void handleSubmit(event)}>
          <input type="text" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} required />
          <input type="tel" placeholder="Phone / WhatsApp" value={phone} onChange={(event) => setPhone(event.target.value)} required />
          <input type="email" placeholder="Email (optional)" value={email} onChange={(event) => setEmail(event.target.value)} />
          <button type="submit" disabled={!selectedSlot || isSubmitting}>
            {isSubmitting ? "Booking…" : "Book"}
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      </SectionReveal>
    </main>
  );
}
