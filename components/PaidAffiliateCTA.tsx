"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Brief 52 section 2a. One location per template. Unknown routes get no
 * attribute: the brief does not define a fallback.
 */
function linkLocationForPath(pathname: string): string | undefined {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (path === "/") return "comparison_table";
  if (path.startsWith("/compare/")) return "compare_card";
  if (path.startsWith("/reviews/")) return "review_cta";
  if (path === "/best-vpns" || path.startsWith("/best-vpn-for/") || path.startsWith("/vpn/")) {
    return "listing";
  }
  if (path.startsWith("/alternatives/")) return "alternatives";
  if (path.startsWith("/deals/")) return "deals";
  if (path.startsWith("/guides/")) return "guide";
  return undefined;
}

type PartnerAnchorProps = {
  href: string;
  partner: string;
  rel: string;
  className?: string;
  children: ReactNode;
};

export function PartnerAnchor({ href, partner, rel, className, children }: PartnerAnchorProps) {
  const linkLocation = linkLocationForPath(usePathname());
  return (
    <a
      href={href}
      data-partner={partner}
      data-link-location={linkLocation}
      className={className}
      target="_blank"
      rel={rel}
    >
      {children}
    </a>
  );
}

type PaidAffiliateCTAProps = {
  href: string;
  partner: string;
  label: string;
  className?: string;
};

export function PaidAffiliateCTA({ href, partner, label, className = "" }: PaidAffiliateCTAProps) {
  return (
    <PartnerAnchor
      href={href}
      partner={partner}
      className={`affiliate-cta ${className}`.trim()}
      rel={
        partner === "hideme"
          ? "sponsored nofollow noopener noreferrer"
          : "nofollow sponsored noopener noreferrer"
      }
    >
      {label}
    </PartnerAnchor>
  );
}
