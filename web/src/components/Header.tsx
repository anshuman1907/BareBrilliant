import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { NAV_CATEGORIES } from "../lib/navCategories.js";
import { useShortlist } from "../contexts/ShortlistContext.js";
import { CTA } from "./internal/CTA.js";
import { buildChatHref } from "../lib/chatGateway.js";
import styles from "./Header.module.css";

// Logo left; house navigation centre; Shortlist + Start Your Ring right. Start Your Ring
// is the header's primary CTA and always routes through the /chat conversation gateway —
// there is no engineered Bare Brief page to link to in this build.
export function Header(): ReactElement {
  const { shortlist } = useShortlist();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Bare Brilliant
      </Link>
      <nav>
        <ul className={styles.nav}>
          {NAV_CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link to={`/${category.slug}`}>{category.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <Link to="/shortlist" className={styles.actionLink} aria-label="Shortlist">
          Shortlist
          {shortlist.items.length > 0 && (
            <span className={styles.badge} data-testid="shortlist-count">
              {shortlist.items.length}
            </span>
          )}
        </Link>
        <CTA
          ctaId="start-your-ring"
          page="global-nav"
          variant="primary"
          intent="proposal"
          to={buildChatHref({ intent: "proposal", source: "global-nav" })}
          className={styles.startRing}
        >
          Start Your Ring
        </CTA>
      </div>
    </header>
  );
}
