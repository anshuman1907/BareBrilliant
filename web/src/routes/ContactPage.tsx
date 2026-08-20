import { useState, type FormEvent, type ReactElement } from "react";
import { Link } from "react-router-dom";
import styles from "./ContactPage.module.css";

interface StaticPageContent {
  slug: string;
  title: string;
  contentHtml: string;
  updatedAt: string;
}

interface ContactPageProps {
  page: StaticPageContent;
}

const CONTACT_DETAILS = [
  {
    label: "Call Our Concierge",
    value: "+91 92176 91004",
    detail: "Daily, 11:00 AM to 8:00 PM IST",
    href: "tel:+919217691004"
  },
  {
    label: "Email Bare Brilliant",
    value: "care@barebrilliant.com",
    detail: "For orders, styling, bespoke requests, and aftercare",
    href: "mailto:care@barebrilliant.com"
  },
  {
    label: "Visit The Atelier",
    value: "DLF Phase 1, Gurugram",
    detail: "Private viewings are available by appointment only",
    href: "https://maps.google.com/?q=DLF+Phase+1+Gurugram"
  }
] as const;

const SUPPORT_LINKS = [
  { label: "Frequently Asked Questions", href: "/faqs" },
  { label: "Book an Appointment", href: "/book-appointment" },
  { label: "Shipping & Delivery", href: "/shipping-delivery" }
] as const;

export function ContactPage({ page }: ContactPageProps): ReactElement {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !comments.trim()) {
      return;
    }

    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setComments("");
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Bare Brilliant Concierge</p>
          <h1>{page.title}</h1>
          <p className={styles.intro}>
            Whether you are choosing your first signature piece, comparing settings, or planning a
            bespoke moment, our team will guide you with care.
          </p>
        </div>
        <div className={styles.heroMeta}>
          <span>Private appointments</span>
          <span>Diamond guidance</span>
          <span>Order support</span>
        </div>
      </section>

      <section className={styles.grid}>
        <article className={styles.card}>
          <header className={styles.cardHeader}>
            <p className={styles.cardEyebrow}>Reach Us</p>
            <h2>Talk to Bare Brilliant directly.</h2>
          </header>

          <div className={styles.detailList}>
            {CONTACT_DETAILS.map((item) => (
              <div key={item.label} className={styles.detailRow}>
                <div className={styles.detailIcon} aria-hidden="true">
                  <span />
                </div>
                <div>
                  <p className={styles.detailLabel}>{item.label}</p>
                  <a href={item.href} target={item.href.startsWith("https") ? "_blank" : undefined} rel="noreferrer">
                    {item.value}
                  </a>
                  <p className={styles.detailText}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.livePanel}>
            <div>
              <p className={styles.liveLabel}>Need a faster answer?</p>
              <p className={styles.liveText}>Our concierge can help with sizing, timelines, and stone guidance.</p>
            </div>
            <a href="mailto:care@barebrilliant.com?subject=Bare%20Brilliant%20Concierge">
              Start a Conversation
            </a>
          </div>
        </article>

        <article className={styles.card}>
          <header className={styles.cardHeader}>
            <p className={styles.cardEyebrow}>Need Help?</p>
            <h2>Send us your details and we will respond personally.</h2>
          </header>

          {submitted ? (
            <div className={styles.successState}>
              <p className={styles.successEyebrow}>Request Received</p>
              <h3>Thank you. Our team will be in touch shortly.</h3>
              <p>
                We usually reply within one business day with next steps, product guidance, or a
                proposed appointment time.
              </p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <textarea
                name="comments"
                placeholder="Tell us what you are looking for"
                rows={5}
                value={comments}
                onChange={(event) => setComments(event.target.value)}
                required
              />
              <button type="submit">Request Guidance</button>
            </form>
          )}
        </article>
      </section>

      <section className={styles.supportStrip}>
        <p className={styles.supportEyebrow}>Other Questions?</p>
        <h2>We are here to make fine-jewelry decisions feel calm and clear.</h2>
        <p className={styles.supportText}>
          For quick answers on delivery timelines, resizing, and care, explore the pages below or
          contact our team directly.
        </p>
        <div className={styles.supportLinks}>
          {SUPPORT_LINKS.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ContactPageSkeleton(): ReactElement {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading contact page">
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={`${styles.skeletonLine} ${styles.skeletonEyebrow}`} />
          <div className={`${styles.skeletonLine} ${styles.skeletonHeroTitle}`} />
          <div className={`${styles.skeletonLine} ${styles.skeletonHeroTitleShort}`} />
          <div className={`${styles.skeletonLine} ${styles.skeletonIntro}`} />
          <div className={`${styles.skeletonLine} ${styles.skeletonIntroShort}`} />
        </div>
        <div className={styles.heroMeta}>
          <span className={styles.skeletonPill} />
          <span className={styles.skeletonPill} />
          <span className={styles.skeletonPill} />
        </div>
      </section>

      <section className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.skeletonLine} ${styles.skeletonEyebrow}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonCardTitle}`} />
          </div>
          <div className={styles.detailList}>
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className={styles.detailRow}>
                <div className={styles.detailIcon} aria-hidden="true">
                  <span className={styles.skeletonDot} />
                </div>
                <div>
                  <div className={`${styles.skeletonLine} ${styles.skeletonDetailLabel}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonDetailValue}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonDetailText}`} />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.livePanel}>
            <div>
              <div className={`${styles.skeletonLine} ${styles.skeletonLiveLabel}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonLiveText}`} />
            </div>
            <div className={styles.skeletonButton} />
          </div>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.skeletonLine} ${styles.skeletonEyebrow}`} />
            <div className={`${styles.skeletonLine} ${styles.skeletonCardTitle}`} />
          </div>
          <div className={styles.form}>
            <div className={`${styles.skeletonField} ${styles.skeletonLine}`} />
            <div className={`${styles.skeletonField} ${styles.skeletonLine}`} />
            <div className={`${styles.skeletonField} ${styles.skeletonLine}`} />
            <div className={`${styles.skeletonTextarea} ${styles.skeletonLine}`} />
            <div className={styles.skeletonButton} />
          </div>
        </article>
      </section>

      <section className={styles.supportStrip}>
        <div className={`${styles.skeletonLine} ${styles.skeletonEyebrow}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonSupportTitle}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonSupportText}`} />
        <div className={styles.supportLinks}>
          <span className={styles.skeletonPill} />
          <span className={styles.skeletonPill} />
          <span className={styles.skeletonPill} />
        </div>
      </section>
    </main>
  );
}
