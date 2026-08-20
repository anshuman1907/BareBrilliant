export interface StaticPageLink {
  label: string;
  slug: string;
}

export interface FooterLinkGroup {
  heading: string;
  links: StaticPageLink[];
}

// Slugs in this set are rendered by a dedicated, hand-written PDF-spec page component
// (registered explicitly in App.tsx) rather than the generic DB-backed StaticPage —
// the PDF requires their exact copy, not arbitrary CMS content.
const DEDICATED_PAGE_SLUGS = new Set(["craftsmanship", "the-record", "diamond-guide", "faqs", "shipping-delivery"]);

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: "About",
    links: [
      { label: "Our Story", slug: "about-us" },
      { label: "Craftsmanship", slug: "craftsmanship" },
      { label: "The Record", slug: "the-record" }
    ]
  },
  {
    heading: "Guides",
    links: [
      { label: "Diamond Guide", slug: "diamond-guide" },
      { label: "FAQs", slug: "faqs" },
      { label: "Shipping & Delivery", slug: "shipping-delivery" }
    ]
  },
  {
    heading: "Policies",
    links: [
      { label: "Terms & Conditions", slug: "terms-conditions" },
      { label: "Privacy Policy", slug: "privacy-policy" }
    ]
  },
  {
    heading: "Contact",
    links: [
      { label: "Contact Us", slug: "contact-us" },
      { label: "Book an Appointment", slug: "book-appointment" }
    ]
  }
];

// STATIC_PAGE_LINKS is the flat, deduplicated list of every DB-backed static page,
// derived from FOOTER_LINK_GROUPS so route registration and footer content never drift
// apart — excluding the dedicated PDF-spec pages, which App.tsx routes separately.
export const STATIC_PAGE_LINKS: StaticPageLink[] = FOOTER_LINK_GROUPS.flatMap((group) => group.links).filter(
  (link) => !DEDICATED_PAGE_SLUGS.has(link.slug)
);
