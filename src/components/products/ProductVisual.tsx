import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { ProductArt } from "./ProductArt";
import styles from "./ProductVisual.module.css";

/**
 * A product's panel: its own colour, its name set huge as a wordmark, and
 * either a real capture (framed as a browser window or a phone) or the
 * procedural artwork. Used on the homepage and the product hero.
 */
export function ProductVisual({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const { theme, cover } = product;
  const style = { "--p-bg": theme.bg, "--p-ink": theme.ink, "--p-acc": theme.acc } as CSSProperties;
  const kind = cover.kind === "procedural" ? "art" : cover.kind;

  return (
    <div className={[styles.panel, className].filter(Boolean).join(" ")} style={style} data-kind={kind} data-product-panel>
      <span className={`display ${styles.wordmark}`} aria-hidden="true" data-product-word>
        {product.name}
      </span>

      {cover.kind === "procedural" ? (
        <div className={styles.art} data-product-media>
          <ProductArt motif={cover.motif} theme={theme} className={styles.artSvg} />
        </div>
      ) : (
        <div className={styles.mediaWrap} data-product-media>
          <figure className={styles.frame} data-frame={cover.kind}>
            {cover.kind === "site" && (
              <span className={styles.chrome} aria-hidden="true">
                <i />
                <i />
                <i />
                <span className={styles.url}>{product.liveUrl?.replace(/^https:\/\//, "").replace(/\/$/, "")}</span>
              </span>
            )}
            {cover.kind === "site" ? (
              <img
                src={cover.src.replace("-1600", "-960")}
                srcSet={`${cover.src.replace("-1600", "-960")} 960w, ${cover.src} 1600w`}
                sizes="(min-width: 1024px) 60vw, 100vw"
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                className={styles.img}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                decoding="async"
              />
            ) : (
              <img
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                className={styles.img}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
              />
            )}
          </figure>
        </div>
      )}
    </div>
  );
}
