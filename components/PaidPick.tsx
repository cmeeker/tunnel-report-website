import { PartnerAnchor } from "@/components/PaidAffiliateCTA";
import { PAID_PARTNER_LABEL, type PaidPickSpec } from "@/lib/content/paid-picks";
import { AFFILIATE_URLS } from "@/lib/content/providers";

type PaidPickProps = {
  pick: PaidPickSpec;
  className?: string;
};

export function PaidPick({ pick, className = "" }: PaidPickProps) {
  return (
    <p className={`paid-pick mt-2 text-sm text-[#94a3b8] ${className}`.trim()}>
      Also consider (affiliate link — Tunnel Report may earn a commission):{" "}
      <PartnerAnchor
        href={AFFILIATE_URLS[pick.partner]}
        partner={pick.partner}
        rel={
          pick.partner === "hideme"
            ? "sponsored nofollow noopener noreferrer"
            : "nofollow sponsored noopener noreferrer"
        }
      >
        {PAID_PARTNER_LABEL[pick.partner]}
      </PartnerAnchor>
      {pick.after}
    </p>
  );
}
