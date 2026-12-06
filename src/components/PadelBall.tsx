/** Padel ball in the brand colours (red with white seams), like the one in the logo. */
export default function PadelBall({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" className="fill-primary" />
      <g fill="none" stroke="white" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4.2 4.6C8 8 8 16 4.2 19.4" />
        <path d="M19.8 4.6C16 8 16 16 19.8 19.4" />
      </g>
    </svg>
  );
}
