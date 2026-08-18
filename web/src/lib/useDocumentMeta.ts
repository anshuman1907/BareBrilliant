import { useEffect } from "react";

const DEFAULT_TITLE = "Bare Brilliant — Meant, Not Made.";

function upsertDescriptionMeta(description: string): void {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = "description";
    document.head.appendChild(tag);
  }
  tag.content = description;
}

export function useDocumentMeta(title: string, description: string): void {
  useEffect(() => {
    const previousTitle = document.title;
    const previousDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content;

    document.title = `${title} — Bare Brilliant`;
    upsertDescriptionMeta(description);

    return () => {
      document.title = previousTitle || DEFAULT_TITLE;
      if (previousDescription !== undefined) {
        upsertDescriptionMeta(previousDescription);
      }
    };
  }, [title, description]);
}
