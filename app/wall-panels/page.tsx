import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import CTABand from "@/components/sections/CTABand";
import LinkUnderline from "@/components/ui/LinkUnderline";
import { WALL_PANELS } from "@/lib/data/wallPanels";
import { SITE_URL, OG_IMAGE } from "@/lib/siteConfig";
import styles from "./wall-panels.module.css";

export const metadata: Metadata = {
  title: "Wall Panels",
  description:
    "Natural wood wall panels from Verawood in six finishes, from soft white to deep smoked black. Refined textures that bring warmth and depth to your walls.",
  alternates: { canonical: `${SITE_URL}/wall-panels` },
  openGraph: {
    title: "Wall Panels — VERAWOOD",
    description: "Natural wood. Refined textures. Thoughtfully crafted to bring warmth and depth to your walls.",
    url: `${SITE_URL}/wall-panels`,
    images: [{ url: OG_IMAGE }],
  },
};

export default function WallPanelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Wall Panels"
        title="Bring the grain up to eye level."
        image="/image/wall-panels/hero-lobby.jpg"
        imageAlt="Verawood lobby with a dark textured wood panel wall"
        align="center"
      />

      <div className="shell">
        {/* Intro */}
        <section className={`${styles.section} ${styles.intro}`} aria-labelledby="panels-intro-heading">
          <div className={styles.introHead}>
            <p className="eyebrow no-rule">The Panel Collection</p>
            <h2 id="panels-intro-heading" className={`display ${styles.title}`}>
              Beyond the floor.
            </h2>
          </div>
          <p className={styles.introBody}>
            Natural wood. Refined textures. Thoughtfully crafted to bring warmth and depth to your walls.
          </p>
        </section>

        {/* The range */}
        <section className={styles.section} aria-labelledby="panels-range-heading">
          <div className={styles.rangeHead}>
            <div>
              <p className="eyebrow no-rule">The Range</p>
              <h2 id="panels-range-heading" className={`display ${styles.h2}`}>
                Start with <em>a tone.</em>
              </h2>
            </div>
            <LinkUnderline href="/samples">Request a sample</LinkUnderline>
          </div>

          <ul className={styles.grid}>
            {WALL_PANELS.map((panel) => (
              <li key={panel.id} className={styles.tile}>
                <div className={styles.tileMedia}>
                  <Image
                    src={panel.image}
                    alt={panel.imageAlt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.tileHead}>
                  <h3 className={styles.tileName}>{panel.name}</h3>
                  <span className={styles.tileTone}>{panel.tone}</span>
                </div>
                <p className={styles.tileDesc}>{panel.description}</p>
              </li>
            ))}
          </ul>

          <p className={styles.note}>
            Photos are a guide only. Wood is a natural material, so color and grain shift from strip to strip, and
            screens show color differently. A sample is the truest way to judge a tone.
          </p>
        </section>
      </div>

      <CTABand
        eyebrow="Request Samples"
        title="See it on your wall."
        body="Order panel samples to see the true tone and texture in your own light, or talk to a Verawood consultant about pairing a wall with your floor."
        actions={[
          { label: "Request a Sample", href: "/samples", solid: true },
          { label: "Contact Us", href: "/contact" },
        ]}
        backgroundImage="/image/wall-panels/cta-wall.jpg"
        scrimOpacity={0.62}
        className="cta--pair"
      />
    </>
  );
}
