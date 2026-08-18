export interface NavCategory {
  label: string;
  slug: string;
}

// The primary internal-page nav follows the Bare Brilliant brand IA rather than
// raw product categories. Product categories (rings, earrings, diamonds, …)
// remain reachable from within these pages, the homepage collection grid, and
// the footer — poetic navigation organizes the experience, it doesn't replace
// the underlying catalog.
export const NAV_CATEGORIES: NavCategory[] = [
  { label: "The Proposal", slug: "proposal" },
  { label: "The Vow", slug: "vow" },
  { label: "The Chapters", slug: "chapters" },
  { label: "Private Commission", slug: "private-commission" },
  { label: "Why Natural", slug: "why-natural" },
  { label: "Our House", slug: "our-house" },
  { label: "Start Your Ring", slug: "start-your-ring" },
  { label: "Inside The Proposal", slug: "inside-the-proposal" }
];
