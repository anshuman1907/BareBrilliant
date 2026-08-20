// Per-design editorial copy for the Product Detail page's "Why This Design Works" and
// "Wedding Band Compatibility" sections. The PDF spec requires this copy be written
// individually per design — it must never fall back to one generic paragraph reused
// across every product. Until the design team supplies real copy per slug, the section
// is simply omitted rather than filled with fabricated text.
export interface DesignNote {
  aboutTheRing?: string;
  whyThisDesignWorks?: string;
  weddingBandCompatibility?: string;
}

export const DESIGN_NOTES: Record<string, DesignNote> = {};

export function getDesignNote(slug: string): DesignNote | undefined {
  return DESIGN_NOTES[slug];
}
