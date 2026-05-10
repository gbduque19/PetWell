export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-bold text-petrol-800 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-petrol-700 to-petrol-900 text-white shadow-soft">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M7.2 9.6c0 1.4-1.1 2.6-2.4 2.6S2.4 11 2.4 9.6 3.5 7 4.8 7s2.4 1.2 2.4 2.6Zm14.4 0c0 1.4-1.1 2.6-2.4 2.6s-2.4-1.2-2.4-2.6S17.9 7 19.2 7s2.4 1.2 2.4 2.6ZM9.6 5.4c0 1.6-1 3-2.2 3-1.2 0-2.2-1.4-2.2-3s1-3 2.2-3 2.2 1.4 2.2 3Zm9 0c0 1.6-1 3-2.2 3-1.2 0-2.2-1.4-2.2-3s1-3 2.2-3 2.2 1.4 2.2 3ZM12 12c-3.3 0-6 3-6 6 0 2 1.4 3.4 3.4 3.4.9 0 1.7-.3 2.6-.6.9-.3 1.6-.3 2.4 0 .8.3 1.6.6 2.5.6 2 0 3.4-1.4 3.4-3.4 0-3-2.7-6-6.3-6Z"
            fill="currentColor"
          />
          <circle cx="17.4" cy="14.4" r="1.2" fill="#F39C12" />
        </svg>
      </span>
      <span className="text-lg leading-none">
        Pet<span className="text-amber-500">Well</span>
      </span>
    </span>
  );
}
