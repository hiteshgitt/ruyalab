import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { ProductArt } from "./ProductArt";
import styles from "./ProductVisual.module.css";

/**
 * A product's panel: its own colour, its name as a wordmark fitted exactly to
 * the panel width, and its original animated art. The same panel appears on
 * the homepage and as the product page hero; a shared view-transition name
 * lets the browser morph one into the other on navigation.
 */
export function ProductVisual({ product, className }: { product: Product; className?: string }) {
  const { theme, cover } = product;
  const word = product.name.toUpperCase();
  // Font size in viewBox units: roughly what fills 1000 wide at Anton's width.
  // textLength then fits it exactly, whatever font actually loads.
  const fs = Math.min(1000 / (word.length * 0.47), 300);
  const h = Math.round(fs * 0.86);
  const style = {
    "--p-bg": theme.bg,
    "--p-ink": theme.ink,
    "--p-acc": theme.acc,
    viewTransitionName: `product-${product.slug}`,
  } as CSSProperties;

  return (
    <div className={[styles.panel, className].filter(Boolean).join(" ")} style={style} data-product-panel>
      <svg className={styles.wordmark} viewBox={`0 0 1000 ${h}`} aria-hidden="true" focusable="false" data-product-word>
        <text
          x="0"
          y={h}
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fontSize={fs}
          fill="currentColor"
          style={{ fontFamily: "var(--f-display)" }}
        >
          {word}
        </text>
      </svg>

      <div className={styles.art} data-product-media>
        <ProductArt motif={cover.motif} theme={theme} className={styles.artSvg} />
      </div>
    </div>
  );
}
