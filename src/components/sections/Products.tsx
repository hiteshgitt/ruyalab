import type { CSSProperties } from "react";
import { products } from "@/data/products";
import { RevealScope } from "@/components/motion/RevealScope";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductVisual } from "@/components/products/ProductVisual";
import { StatusPill } from "@/components/products/StatusPill";
import styles from "./Products.module.css";

/**
 * "Our Products": an asymmetric editorial spread. Flagships (WebMonitor and
 * Talkel) take the largest areas; each product keeps its own colour, wordmark
 * and visual. Entrance motion is attached by the boot script via
 * [data-product]; without JavaScript everything is simply visible.
 */
export function Products() {
  return (
    <section id="products" className={styles.section} aria-labelledby="products-title">
      <RevealScope className="container">
        <SectionHeading
          index="01"
          label={`Our products — ${String(products.length).padStart(2, "0")}`}
          id="products-title"
          aside={
            <p>
              Products we conceive, build and run ourselves — some live, some still taking shape. Each
              status below is exactly where the product is today.
            </p>
          }
        >
          Our <span className="blue">products</span>
        </SectionHeading>

        <div className={`grid ${styles.intro}`}>
          <p className={`display ${styles.statement}`} data-scrub-words>
            We don&apos;t just build for the future. We build the products shaping it.
          </p>
          <p className={`label ${styles.creed}`} data-reveal>
            ( Independent thinking ) + ( Original products ) + ( Thoughtful engineering )
          </p>
        </div>

        <nav className={styles.index} aria-label="Product index" data-reveal>
          <ol>
            {products.map((p) => (
              <li key={p.slug}>
                <a href={`#product-${p.slug}`} className={styles.indexLink} style={{ "--p-acc": p.theme.bg } as CSSProperties}>
                  <span className={styles.indexNum}>{p.index}</span>
                  <span className={styles.indexName}>{p.name}</span>
                  <span className={styles.indexDot} data-stage={p.stage} aria-hidden="true" />
                  <span className="visually-hidden">— {p.status}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className={`grid ${styles.list}`}>
          {products.map((p) => {
            const titleId = `product-title-${p.slug}`;
            return (
              <li key={p.slug} id={`product-${p.slug}`} className={styles.item} data-slot={p.slug} data-product>
                <article aria-labelledby={titleId} className={styles.card}>
                  <a
                    href={`/products/${p.slug}`}
                    className={styles.visualLink}
                    tabIndex={-1}
                    aria-hidden="true"
                    data-cursor={p.stage === "live" ? "View" : "Explore"}
                  >
                    <ProductVisual product={p} className={styles.visual} />
                  </a>

                  <div className={styles.caption} data-reveal-group>
                    <p className={`label ${styles.meta}`} data-reveal>
                      <span className="paren accent">{p.index}</span>
                      <span>{p.category}</span>
                    </p>
                    <div className={styles.titleRow} data-reveal>
                      <h3 id={titleId} className={`display ${styles.name}`}>
                        <a href={`/products/${p.slug}`} className={styles.nameLink}>
                          {p.name}
                        </a>
                      </h3>
                      <StatusPill stage={p.stage} label={p.status} />
                    </div>
                    <p className={styles.desc} data-reveal>
                      {p.description}
                    </p>
                    <p className={styles.links} data-reveal>
                      <a href={`/products/${p.slug}`} className={styles.more} data-magnetic="0.25" data-track="product_case_study" data-track-label={p.slug}>
                        Explore {p.name}
                        <span aria-hidden="true"> →</span>
                      </a>
                      {p.liveUrl && p.stage === "live" && (
                        <a
                          href={p.liveUrl}
                          className={styles.out}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-track="product_outbound"
                          data-track-label={p.slug}
                        >
                          Try it live<span aria-hidden="true"> ↗</span>
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      )}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </RevealScope>
    </section>
  );
}
