export default function StampBadge({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Stamped"
      role="img"
    >
      <circle cx="12" cy="12" r="10.5" fill="var(--stamp)" />
      <path
        d="m7.5 12.5 2.7 2.7 6.3-6.6"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
