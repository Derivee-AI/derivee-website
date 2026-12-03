import styles from "./Logo.module.css";

const RING =
  "M6 60a28 28 0 1 0 56 0a28 28 0 1 0 -56 0ZM21 60a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z";
const BAR = "M57.49 88H72.73L86.13 12H70.90Z";

/** The Tangent mark: a ring with a brass bar leaning against it. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="6 12 80.13 76"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" fillRule="evenodd" d={RING} />
      <path className={styles.bar} d={BAR} />
    </svg>
  );
}

/**
 * The mark and wordmark together. It scales with the font size of the
 * class passed in, so callers size it with `font-size`.
 */
export function Logo({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <span
      className={[styles.logo, className].filter(Boolean).join(" ")}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Derivée"}
      aria-hidden={decorative ? true : undefined}
    >
      <Mark className={styles.mark} />
      <span className={styles.word} aria-hidden="true">
        Derivée
      </span>
    </span>
  );
}
