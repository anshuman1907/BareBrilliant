export interface NavCategory {
  label: string;
  slug: string;
}

// House navigation, exactly as specified: THE PROPOSAL / THE VOW / THE CHAPTERS /
// PRIVATE COMMISSION / WHY NATURAL / OUR HOUSE. Shortlist and Start Your Ring live in
// the header's right-hand action group, not this centre nav — see Header.tsx.
export const NAV_CATEGORIES: NavCategory[] = [
  { label: "The Proposal", slug: "the-proposal" },
  { label: "The Vow", slug: "the-vow" },
  { label: "The Chapters", slug: "the-chapters" },
  { label: "Private Commission", slug: "private-commission" },
  { label: "Why Natural", slug: "why-natural" },
  { label: "Our House", slug: "our-house" }
];
