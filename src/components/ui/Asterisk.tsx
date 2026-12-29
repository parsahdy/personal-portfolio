type AsteriskProps = {
  className?: string;
};

/** Eight-point editorial asterisk used as a recurring brand mark. */
export function Asterisk({ className }: AsteriskProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      focusable="false"
    >
      <path
        d="M24 2v44M2 24h44M8.45 8.45l31.1 31.1M39.55 8.45l-31.1 31.1"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
