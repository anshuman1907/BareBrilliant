import type { AnchorHTMLAttributes, ReactElement, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { trackEvent } from "../../lib/analytics.js";

type CTAVariant = "primary" | "secondary" | "tertiary";

interface CTASharedProps {
  ctaId: string;
  page: string;
  variant?: CTAVariant;
  intent?: string;
  className?: string;
  children: ReactNode;
}

interface CTAInternalProps extends CTASharedProps {
  to: LinkProps["to"];
  href?: never;
}

interface CTAExternalProps extends CTASharedProps {
  href: string;
  to?: never;
}

type CTAProps = CTAInternalProps | CTAExternalProps;

function fireCtaClick(props: CTAProps): void {
  trackEvent("cta_click", {
    ctaId: props.ctaId,
    page: props.page,
    variant: props.variant ?? "primary",
    intent: props.intent
  });
}

// A single CTA primitive so every primary/secondary/tertiary action on the site fires
// cta_click with a stable id, independent of its visible label. Internal routes use
// react-router Link (to); external targets (WhatsApp, tel:, mailto:) use href.
export function CTA(props: CTAProps): ReactElement {
  const { ctaId, variant = "primary", className, children } = props;
  const dataAttrs = { "data-cta-id": ctaId, "data-cta-variant": variant };

  if ("href" in props && props.href) {
    const anchorProps: AnchorHTMLAttributes<HTMLAnchorElement> =
      props.href.startsWith("http") || props.href.startsWith("mailto:") || props.href.startsWith("tel:")
        ? { target: props.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" }
        : {};

    return (
      <a href={props.href} className={className} onClick={() => fireCtaClick(props)} {...dataAttrs} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <Link to={props.to!} className={className} onClick={() => fireCtaClick(props)} {...dataAttrs}>
      {children}
    </Link>
  );
}
