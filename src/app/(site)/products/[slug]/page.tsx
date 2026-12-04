import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, products, type Product, type StoryStep } from "@/data/products";
import { RevealScope } from "@/components/motion/RevealScope";
import { Button } from "@/components/ui/Button";
import { ProductVisual } from "@/components/products/ProductVisual";
import { ProductArt } from "@/components/products/ProductArt";
import { StatusPill } from "@/components/products/StatusPill";
import { JsonLd, productLd } from "@/lib/seo";
import styles from "./page.module.css";

// Only the products listed in data exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.name} — ${product.category}`;
  const description = `${product.description} Status: ${product.status}.`;
  const image = product.shots.find((s) => s.kind === "site");
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    // openGraph/twitter replace the parent objects wholesale, so restate everything.
    openGraph: {
      type: "article",
      siteName: "Ruyalab",
      title: `${product.name} — a Ruyalab product`,
      description,
      url: `/products/${product.slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — a Ruyalab product`,
      description,
      images: images.map((i) => i.url),
    },
  };
}

const STATE_LABEL = { done: "Done", current: "In progress", next: "Next" } as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const i = products.findIndex((p) => p.slug === product.slug);
  const next = products[(i + 1) % products.length];
  const live = product.stage === "live";
  const flagship = Boolean(product.story);
  const theme = { "--p-bg": product.theme.bg, "--p-ink": product.theme.ink, "--p-acc": product.theme.acc } as CSSProperties;
  const siteShots = product.shots.filter((s) => s.kind === "site");
  const tallShots = product.shots.filter((s) => s.kind !== "site");

  return (
    <article className={styles.page} style={theme}>
      <JsonLd data={productLd(product)} />

      {/* 1. Hero */}
      <RevealScope className="container">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/#products" className="label">
            ← Our products
          </Link>
        </nav>

        <header className={`grid ${styles.head}`}>
          <p className={`label ${styles.meta}`} data-reveal>
            <span className="paren accent">{product.index}</span>
            <span>{product.category}</span>
          </p>
          <h1
            className={`display ${styles.title}`}
            style={{ "--chars": Math.max(...product.name.split(" ").map((w) => w.length)) } as CSSProperties}
            data-split
          >
            {product.name}
          </h1>
          <div className={styles.lead} data-reveal-group>
            <p className={styles.tagline} data-reveal>
              {product.tagline}
            </p>
            <div className={styles.status} data-reveal>
              <StatusPill stage={product.stage} label={product.status} />
              <p>{product.statusNote}</p>
            </div>
            <div className={styles.ctas} data-reveal>
              {product.liveUrl && (
                <Button
                  href={product.liveUrl}
                  arrow
                  variant={live ? "primary" : "ghost"}
                  data-track="product_outbound"
                  data-track-label={product.slug}
                >
                  {product.liveLabel ?? "Visit"}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </Button>
              )}
              <Button href="/#contact" variant={product.liveUrl && live ? "ghost" : "primary"} arrow>
                Talk to us
              </Button>
            </div>
          </div>
        </header>

        {!flagship && (
          <div className={styles.hero}>
            <ProductVisual product={product} className={styles.heroVisual} />
          </div>
        )}
      </RevealScope>

      {/* Flagships open edge to edge. No reveal on the hero: it is the view-transition target. */}
      {flagship && (
        <div className={styles.heroBleed}>
          <ProductVisual product={product} className={`${styles.heroVisual} ${styles.heroVisualBleed}`} />
        </div>
      )}

      {/* Flagships: the product told as a story, with a sticky visual */}
      {product.story && (
        <section className={`container ${styles.section}`} aria-labelledby="story-title" data-story>
          <div className={`grid ${styles.sectionHead}`}>
            <h2 id="story-title" className={`display ${styles.h2}`} data-split>
              {product.story.title}
            </h2>
            <p className={styles.sectionNote}>{product.story.intro}</p>
          </div>
          <div className={styles.story}>
            <div className={styles.storyStage} aria-hidden="true">
              <div className={styles.storySticky}>
                {product.story.steps.map((step, n) => (
                  <div key={step.title} className={styles.storyFrame} data-n={n}>
                    <StoryVisual step={step} product={product} />
                  </div>
                ))}
                <p className={`label ${styles.storyCount}`}>
                  <span className={styles.storyCountNow} />/ {String(product.story.steps.length).padStart(2, "0")}
                </p>
              </div>
            </div>
            <ol className={styles.storySteps}>
              {product.story.steps.map((step, n) => (
                <li key={step.title} className={styles.storyStep} data-story-step>
                  <div className={styles.storyInline}>
                    <StoryVisual step={step} product={product} labelled />
                  </div>
                  <span className={styles.storyNum}>{String(n + 1).padStart(2, "0")}</span>
                  <h3 className={styles.storyTitle}>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 2. Introduction */}
      <section className={`container ${styles.section}`} aria-labelledby="intro-title">
        <div className="grid">
          <h2 id="intro-title" className={`label ${styles.kicker}`}>
            <span className="paren">Introduction</span>
          </h2>
          <p className={`display ${styles.introText}`} data-scrub-words>
            {product.intro}
          </p>
        </div>
      </section>

      {/* 3–4. Problem and solution */}
      <RevealScope as="section" className={`container ${styles.section}`} aria-label="Problem and solution">
        <div className={`grid ${styles.pair}`} data-reveal-group>
          <div className={styles.pairCol} data-reveal>
            <h2 className={styles.pairTitle}>
              <span className={styles.pairNum}>( A )</span> The problem
            </h2>
            <p>{product.problem}</p>
          </div>
          <div className={`${styles.pairCol} ${styles.pairAnswer}`} data-reveal>
            <h2 className={styles.pairTitle}>
              <span className={styles.pairNum}>( B )</span> How {product.name} answers it
            </h2>
            <p>{product.solution}</p>
          </div>
        </div>
      </RevealScope>

      {/* 5. Key features */}
      <RevealScope as="section" className={`container ${styles.section}`} aria-labelledby="features-title">
        <div className={`grid ${styles.sectionHead}`}>
          <h2 id="features-title" className={`display ${styles.h2}`} data-split>
            Key <span className="blue">features</span>
          </h2>
        </div>
        <ol className={styles.features} data-reveal-group>
          {product.features.map((f, n) => (
            <li key={f.title} className={styles.feature} data-reveal>
              <span className={styles.featureNum}>{String(n + 1).padStart(2, "0")}</span>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ol>
      </RevealScope>

      {/* 6. Screenshots */}
      <RevealScope as="section" className={`container ${styles.section}`} aria-labelledby="shots-title">
        <div className={`grid ${styles.sectionHead}`}>
          <h2 id="shots-title" className={`display ${styles.h2}`} data-split>
            The <span className="blue">product</span>
          </h2>
          <p className={styles.sectionNote} data-reveal>
            {product.shots.length
              ? "Real captures of the product's public site and app — no mock-ups."
              : `${product.name} has no public interface yet, so there is nothing real to show. The illustration below describes the idea, not a screen.`}
          </p>
        </div>

        {product.shots.length === 0 ? (
          <div className={styles.artBlock} data-reveal>
            {product.cover.kind === "procedural" && (
              <ProductArt motif={product.cover.motif} theme={product.theme} className={styles.artSvg} />
            )}
          </div>
        ) : (
          <div className={styles.gallery}>
            {siteShots.map((s) => (
              <figure key={s.src} className={`${styles.shot} ${styles.shotWide}`} data-reveal>
                <div className={styles.shotFrame}>
                  <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                </div>
                <figcaption className="label">{s.caption}</figcaption>
              </figure>
            ))}
            {tallShots.length > 0 && (
              <div className={styles.tallRow} data-reveal-group>
                {tallShots.map((s) => (
                  <figure key={s.src} className={styles.shot} data-kind={s.kind} data-reveal>
                    <div className={styles.shotFrame}>
                      <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                    </div>
                    <figcaption className="label">{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        )}
      </RevealScope>

      {/* 7. Technology and engineering */}
      <RevealScope as="section" className={`container ${styles.section}`} aria-labelledby="tech-title">
        <div className={`grid ${styles.techGrid}`}>
          <div className={styles.techHead}>
            <h2 id="tech-title" className={`display ${styles.h2}`} data-split>
              How it&apos;s <span className="blue">built</span>
            </h2>
            <ul className={styles.stack} aria-label="Technology" data-reveal>
              {product.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <ul className={styles.principles} data-reveal-group>
            {product.engineering.map((e) => (
              <li key={e} data-reveal>
                {e}
              </li>
            ))}
          </ul>
        </div>
      </RevealScope>

      {/* 8. Development status */}
      <RevealScope as="section" className={`container ${styles.section}`} aria-labelledby="status-title">
        <div className={`grid ${styles.statusGrid}`}>
          <div>
            <h2 id="status-title" className={`display ${styles.h2}`} data-split>
              Where it <span className="blue">stands</span>
            </h2>
            <div className={styles.statusNow} data-reveal>
              <StatusPill stage={product.stage} label={product.status} />
              <p>{product.statusNote}</p>
            </div>
          </div>
          <ol className={styles.timeline} data-reveal-group>
            {product.milestones.map((m) => (
              <li key={m.label} className={styles.milestone} data-state={m.state} data-reveal>
                <span className={styles.milestoneMark} aria-hidden="true" />
                <span className={styles.milestoneState}>{STATE_LABEL[m.state]}</span>
                <span className={styles.milestoneLabel}>{m.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </RevealScope>

      {/* 9. CTA and next product */}
      <RevealScope className="container">
        <div className={styles.cta} data-reveal>
          <p className={`display ${styles.ctaTitle}`}>
            {live ? `Try ${product.name} today.` : `Follow ${product.name} as it grows.`}
          </p>
          <p className={styles.ctaCopy}>
            {live
              ? "It's live now. Want something built with the same care for your team? Tell us about it."
              : "Interested in early access, a pilot, or building something similar? Tell us about it."}
          </p>
          <div className={styles.ctas}>
            {product.liveUrl && live && (
              <Button href={product.liveUrl} arrow className={styles.ctaSolid} data-track="product_outbound" data-track-label={product.slug}>
                {product.liveLabel ?? "Visit"}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </Button>
            )}
            <Button href="/#contact" variant="ghost" arrow className={styles.ctaGhost}>
              Start a conversation
            </Button>
          </div>
        </div>

        <footer className={styles.next}>
          <p className="label">Next product</p>
          <a href={`/products/${next.slug}`} className={`display ${styles.nextLink}`}>
            {next.name} <span aria-hidden="true">→</span>
          </a>
          <Link href="/#work" className={`label ${styles.toWork}`}>
            Or see our selected client work →
          </Link>
        </footer>
      </RevealScope>
    </article>
  );
}

/** One story step's visual: a real phone capture, or a stage of the product's timeline art. */
function StoryVisual({ step, product, labelled = false }: { step: StoryStep; product: Product; labelled?: boolean }) {
  const v = step.visual;
  if (v.kind === "stage") {
    return <StageArt stage={v.stage} product={product} />;
  }
  return (
    <img
      className={styles.storyPhone}
      src={v.src}
      alt={labelled ? v.alt : ""}
      width={v.width}
      height={v.height}
      loading="lazy"
      decoding="async"
    />
  );
}

/** WebMonitor's Release Radar as three moments on one line; the current one lit. */
function StageArt({ stage, product }: { stage: number; product: Product }) {
  const labels = ["ANNOUNCED", "FIX SHIPS", "PATCHED"];
  const { bg, ink, acc } = product.theme;
  return (
    <svg viewBox="0 0 800 600" className={styles.stageArt} style={{ background: bg }} role="presentation">
      <line x1="120" x2="680" y1="300" y2="300" stroke={ink} strokeOpacity="0.2" strokeWidth="10" strokeLinecap="round" />
      <line x1="120" x2={120 + stage * 280} y1="300" y2="300" stroke={ink} strokeWidth="10" strokeLinecap="round" />
      {labels.map((l, i) => (
        <g key={l} transform={`translate(${120 + i * 280} 300)`}>
          <circle r={i === stage ? 46 : 26} fill={i <= stage ? ink : bg} stroke={ink} strokeWidth="6" />
          {i === stage && <circle r="16" fill={acc} />}
          <text y={i % 2 ? 110 : -80} textAnchor="middle" fill={ink} fontSize="26" letterSpacing="2" style={{ fontFamily: "var(--f-mono)" }}>
            {l}
          </text>
        </g>
      ))}
      <text x="400" y="540" textAnchor="middle" fill={ink} fontSize="70" style={{ fontFamily: "var(--f-display)" }}>
        {["MITIGATE NOW", "UPGRADE THIS SITE", "CONFIRMED LIVE"][stage]}
      </text>
    </svg>
  );
}
