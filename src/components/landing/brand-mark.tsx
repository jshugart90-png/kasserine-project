export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#c08a3e"
      strokeWidth="1.4"
      aria-hidden
    >
      <path
        d="M12 2 L12 22 M4 18 L12 6 L20 18"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="12" cy="6" r="1.6" fill="#c08a3e" stroke="none" />
    </svg>
  );
}
