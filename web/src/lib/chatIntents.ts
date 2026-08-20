// Context-aware copy for the /chat gateway, keyed by the `intent` query param used
// across the site's CTAs. Falls back to a neutral heading when an intent has no
// specific copy — new intents should not require new pages, just an optional entry here.
export interface ChatIntentCopy {
  heading: string;
  support: string;
}

export const CHAT_INTENT_COPY: Record<string, ChatIntentCopy> = {
  proposal: {
    heading: "Let's start on your ring.",
    support: "Tell us about the person you're choosing, your budget and what you already know."
  },
  "budget-guidance": {
    heading: "Show me how you'd use my budget.",
    support: "Tell us your total ring budget and we'll talk through where it makes a visible difference."
  },
  "ring-guidance": {
    heading: "Not sure what matters?",
    support: "Tell us the budget and the kind of ring you're imagining. We'll show you where the money counts."
  },
  "diamond-guidance": {
    heading: "Let's choose the natural diamond.",
    support: "Once we know the design, we can help pick the centre stone around its proportions and your budget."
  },
  "diamond-question": {
    heading: "Ask us about natural diamonds.",
    support: "Certification, origin, trade-offs — whatever you're weighing, we'll talk it through plainly."
  },
  "custom-ring": {
    heading: "Let's design a ring with you.",
    support: "Tell us who it's for, what you've noticed, and any references — screenshots, old jewellery, a texture."
  },
  "proposal-ring": {
    heading: "Let's talk through your proposal ring.",
    support: "A considered first ring, without pretending you already know every final preference."
  },
  "secret-proposal": {
    heading: "Keep the secret. Keep the decision intelligent.",
    support: "Tell us how and when we can reach you, and what you already know about her style and size."
  },
  "wedding-bands": {
    heading: "Let's design your bands.",
    support: "Tell us about the engagement ring it sits beside — Bare Brilliant or otherwise."
  },
  "band-pairing": {
    heading: "Show us your engagement ring.",
    support: "A photo of the ring helps us design a band that pairs with its profile and height."
  },
  milestone: {
    heading: "What chapter are you in?",
    support: "Tell us what happened. We'll help decide what should mark it."
  },
  "private-commission": {
    heading: "Let's begin a private commission.",
    support: "One person, one purpose, one piece developed privately with Bare Brilliant."
  },
  "order-question": {
    heading: "Ask us about your order.",
    support: "We'll pick up right where your order summary left off."
  },
  timeline: {
    heading: "Planning a specific date?",
    support: "Tell us before we promise anything — we'll work backwards from it."
  },
  aftercare: {
    heading: "Let's get your piece looked after.",
    support: "Resizing, cleaning, repair or a general check — tell us what's needed."
  },
  warranty: {
    heading: "Let's look at warranty service.",
    support: "Send photographs and tell us what happened. We'll inspect before any work begins."
  },
  resizing: {
    heading: "Let's talk resizing.",
    support: "Tell us the piece and the fit issue — we'll confirm what the design safely allows."
  },
  exchange: {
    heading: "Let's check your exchange value.",
    support: "Tell us about the piece and we'll walk through the assessed value line by line."
  },
  buyback: {
    heading: "Let's check your buyback value.",
    support: "Tell us about the piece and we'll walk through the assessed value line by line."
  },
  return: {
    heading: "Let's start a return.",
    support: "Tell us your order details and we'll confirm eligibility before arranging pickup."
  },
  "certification-question": {
    heading: "Ask us about certification.",
    support: "GIA, HUID, the price record — we'll point you to exactly what applies to your piece."
  },
  shortlist: {
    heading: "Let's talk through your shortlist.",
    support: "We'll go through the designs you've saved together."
  },
  "product-question": {
    heading: "Ask us about this design.",
    support: "Proportions, pairing, resizing range — whatever you'd like to know before deciding."
  },
  question: {
    heading: "Ask us anything.",
    support: "No pressure, no obligation — just a useful first conversation."
  }
};

export const DEFAULT_CHAT_INTENT_COPY: ChatIntentCopy = {
  heading: "Tell us what you're planning.",
  support: "No pressure. No obligation. Just a useful first conversation."
};
