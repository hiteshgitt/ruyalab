import type { ProductStage } from "@/data/products";
import styles from "./StatusPill.module.css";

/** Honest product status: a pulsing dot only when the product is live. */
export function StatusPill({ stage, label, className }: { stage: ProductStage; label: string; className?: string }) {
  return (
    <span className={[styles.pill, className].filter(Boolean).join(" ")} data-stage={stage}>
      <span className={styles.dot} aria-hidden="true" />
      <span className="visually-hidden">Status: </span>
      {label}
    </span>
  );
}
