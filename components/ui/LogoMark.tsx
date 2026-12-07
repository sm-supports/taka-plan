/**
 * The Money Plan mark: an M that rises into an arrow, on a rounded tile. The tile takes the text
 * colour (set it with a text-brand-* class); public/icons/icon.svg is the same drawing.
 */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="7" fill="currentColor" />
      <path d="M7.25 19.6V11l4.9 4.9 3-3 5.6-5.6" stroke="#fff" strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.6 7.25h4.15v4.15" stroke="#a7f3d8" strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
