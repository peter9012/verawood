import Image from "next/image";
import type { CTAAction } from "@/types";
import Button from "@/components/ui/Button";

interface Props {
  eyebrow?: string;
  title: string;
  body?: string;
  actions: CTAAction[];
  /** Public path to a photo rendered full-bleed behind the content, with a dark overlay for legibility */
  backgroundImage?: string;
  /** Darkness of the overlay on backgroundImage, 0–1 (default 0.74 from the stylesheet) */
  scrimOpacity?: number;
  /** Extra class on the section, for page-specific variants */
  className?: string;
}

export default function CTABand({ eyebrow, title, body, actions, backgroundImage, scrimOpacity, className }: Props) {
  return (
    <section className={["section cta", className].filter(Boolean).join(" ")} aria-labelledby="cta-heading">
      {backgroundImage && (
        <>
          <Image className="media" src={backgroundImage} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
          <div
            className="cta__scrim"
            aria-hidden="true"
            style={scrimOpacity !== undefined ? { background: `rgba(15,13,10,${scrimOpacity})` } : undefined}
          />
        </>
      )}
      <div className="shell">
        {eyebrow && (
          <span className="eyebrow no-rule cta__eyebrow reveal">{eyebrow}</span>
        )}
        <h2 id="cta-heading" className="reveal" data-delay="1">
          {title}
        </h2>
        {body && (
          <p className="reveal" data-delay="2">
            {body}
          </p>
        )}
        <div className="cta__actions reveal" data-delay="3">
          {actions.map(({ label, href, solid }) => (
            <Button key={href} href={href} solid={solid}>
              {label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
