import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/data/products";
import { SITE_URL, OG_IMAGE } from "@/lib/siteConfig";
import type { Product } from "@/types";
import styles from "./design-studio.module.css";
import PatternDiagram, { type PatternKind } from "./PatternDiagram";

export const metadata: Metadata = {
  title: "Design Studio",
  description:
    "Start with a tone and find the floor that fits. Compare every Verawood collection by tone, width, grade and finish.",
  alternates: { canonical: `${SITE_URL}/design-studio` },
  openGraph: {
    title: "Design Studio — VERAWOOD Hardwood Flooring",
    description: "Start with a tone. Find the floor that fits.",
    url: `${SITE_URL}/design-studio`,
    images: [{ url: OG_IMAGE }],
  },
};

/**
 * Each collection's flat photo lives at /image/product/<Name>/<Name>01.jpg.
 * A few collections don't follow that exactly (e.g. a .jpeg extension, or no
 * product folder yet), so resolve at build time and fall back to the catalog image.
 */
function flatPhoto(product: Product): string | undefined {
  const dir = path.join(process.cwd(), "public", "image", "product", product.name);
  for (const ext of ["jpg", "jpeg"]) {
    const file = `${product.name}01.${ext}`;
    if (fs.existsSync(path.join(dir, file))) return `/image/product/${product.name}/${file}`;
  }
  return product.image;
}

const DETAILS: { title: string; body: React.ReactNode }[] = [
  { title: "Species", body: "Japanese White Oak, European White Oak, Japanese Ash, Japanese Cedar, Walnut, Hickory, Hinoki, Heart Maple, Birch and Teak" },
  {
    title: "Construction",
    body: "Engineered, with a 4mm white oak wear layer for dimensional stability through the seasons.",
  },
  {
    title: "Width & Length",
    body: "7.5″ or 9.5″ wide, in lengths up to 75″ and 86″, with 70% full-length boards. Narrower planks give a room rhythm; wider ones show more of each board’s grain.",
  },
  { title: "Texture", body: "Lightly wire-brushed to lift the grain and add quiet depth underfoot." },
  {
    title: "Finish",
    body: "A factory-applied UV urethane for a consistent, hard-wearing surface from the first day.",
  },
  {
    title: "Installation",
    body: "Glue-down, nail plus glue, or floating, to suit the subfloor and the project.",
  },
  {
    title: "Grade",
    body: (
      <>
        <strong><em>Prime:</em></strong> the cleanest, most consistent face.
        <br />
        <strong><em>Light Character:</em></strong> fine, understated grain with gentle variation.
        <br />
        <strong><em>Character:</em></strong> authentic knots and livelier natural variation.
      </>
    ),
  },
  {
    title: "Thickness",
    body: "A 5/8″ profile across every collection, suited to glue-down, nail-down or floating installs.",
  },
  {
    title: "Format",
    body: "Classic Plank for understated elegance. Herringbone for architectural distinction.",
  },
];

const PATTERNS: { title: string; variants: { kind: PatternKind; label: string }[] }[] = [
  {
    title: "Plank",
    variants: [
      { kind: "plank-regular", label: "Regular Pattern" },
      { kind: "plank-antique", label: "Antique Pattern" },
    ],
  },
  {
    title: "Herringbone",
    variants: [
      { kind: "herringbone-regular", label: "Regular Pattern" },
      { kind: "herringbone-double", label: "Double Pattern" },
    ],
  },
  {
    title: "Square",
    variants: [
      { kind: "square-regular", label: "Regular Pattern" },
      { kind: "square-plank", label: "Plank Pattern" },
    ],
  },
  {
    title: "Mix Match",
    variants: [
      { kind: "mix-herringbone-square", label: "Herringbone + Square" },
      { kind: "mix-plank-herringbone", label: "Plank + Herringbone" },
    ],
  },
];

export default function DesignStudioPage() {
  return (
    <div className={styles.page}>
      <div className="shell">
        {/* Intro */}
        <section className={`${styles.section} ${styles.intro}`} aria-labelledby="studio-heading">
          <div className={styles.introHead}>
            <p className="eyebrow no-rule">Verawood Design Studio</p>
            <h1 id="studio-heading" className={`display ${styles.title}`}>
              Start with a tone.
              <br />
              <em>Find the floor that fits.</em>
            </h1>
          </div>
          <p className={styles.introBody}>
            Every Verawood floor begins with the same white oak and the same careful construction.
            What sets each collection apart is its tone, its width and how much of the tree’s
            character it shows. This page walks you through those choices, so you can narrow 21
            collections down to the one for your space.
          </p>
        </section>

        {/* Palette */}
        <section className={styles.section} aria-labelledby="palette-heading">
          <p className="eyebrow no-rule">THE CURATED PALETTE</p>
          <h2 id="palette-heading" className={`display ${styles.h2}`}>
            Start with <em>color.</em>
          </h2>
          <ul className={styles.palette}>
            {PRODUCTS.map((product) => {
              const src = flatPhoto(product);
              return (
                <li key={product.id}>
                  <Link href={`/collections/${product.id}`} className={styles.tile}>
                    <div className={styles.tileMedia}>
                      {src && (
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(max-width: 520px) 50vw, (max-width: 1100px) 33vw, 240px"
                          style={{ objectFit: "cover" }}
                        />
                      )}
                    </div>
                    <span className={styles.tileName}>{product.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className={styles.note}>
            Photos are a guide only. White oak is a natural material, so color and grain shift from
            board to board, and screens show color differently. A full-size sample is the truest way
            to judge a tone.
          </p>
        </section>

        {/* Details */}
        <section className={styles.section} aria-labelledby="details-heading">
          <p className="eyebrow no-rule">Choose Your Canvas</p>
          <h2 id="details-heading" className={`display ${styles.h2}`}>
            Every detail, <em>considered.</em>
          </h2>
          <div className={styles.details}>
            {DETAILS.map(({ title, body }) => (
              <div key={title}>
                <h3 className={styles.detailTitle}>{title}</h3>
                <p className={styles.detailBody}>{body}</p>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            *Width and grade are set by collection. See each collection page for its exact
            specifications.
          </p>
        </section>

        {/* Patterns */}
        <section className={styles.section} aria-labelledby="patterns-heading">
          <p className="eyebrow no-rule">Installation Patterns</p>
          <h2 id="patterns-heading" className={`display ${styles.h2}`}>
            Choose your <em>pattern.</em>
          </h2>
          <div className={styles.patterns}>
            {PATTERNS.map(({ title, variants }) => (
              <div key={title} className={styles.patternGroup}>
                <h3 className={styles.patternTitle}>{title}</h3>
                <ul className={styles.patternList}>
                  {variants.map(({ kind, label }, i) => (
                    <li key={kind} className={styles.pattern}>
                      <div className={styles.patternMedia}>
                        <PatternDiagram kind={kind} label={`${title}, ${label}`} />
                      </div>
                      <p className={styles.patternLabel}>
                        <span className={styles.patternBadge} aria-hidden="true">
                          {String.fromCharCode(65 + i)}
                        </span>
                        {label}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Work with us */}
        <section className={`${styles.section} ${styles.cta}`} aria-labelledby="work-heading">
          <div className={styles.ctaText}>
            <p className="eyebrow no-rule">Work With Us</p>
            <h2 id="work-heading" className={`display ${styles.h2} ${styles.h2Tight}`}>
              Let’s create your floor.
            </h2>
            <p className={styles.ctaBody}>
              Bring us a photo, a mood board or just a feeling for the room. Your Verawood Design
              Consultant will help you turn that inspiration into the right combination of tone,
              scale, character and finish, and guide you from first sample to final install.
            </p>
          </div>
          <Link href="/contact" className="btn btn--solid">
            Contact Us
          </Link>
        </section>
      </div>
    </div>
  );
}
