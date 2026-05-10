export default function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 36" className={className} aria-label="PetWell" role="img">
      <g fill="none">
        <circle cx="18" cy="18" r="16" fill="#1B4F72" />
        <path
          d="M11.6 14.8c0-1.7 1.1-3 2.5-3s2.5 1.3 2.5 3-1.1 3-2.5 3-2.5-1.3-2.5-3Zm7.6-1.2c0-1.7 1.1-3 2.5-3s2.5 1.3 2.5 3-1.1 3-2.5 3-2.5-1.3-2.5-3Zm-9.6 4.8c0-1.5 1-2.6 2.2-2.6 1.3 0 2.2 1.1 2.2 2.6s-1 2.6-2.2 2.6c-1.3 0-2.2-1.1-2.2-2.6Zm12 0c0-1.5 1-2.6 2.2-2.6s2.2 1.1 2.2 2.6-1 2.6-2.2 2.6-2.2-1.1-2.2-2.6Zm-7 8c0-3 2.1-5.5 4.4-5.5 2.4 0 4.4 2.5 4.4 5.5 0 1.4-1 2.4-2.4 2.4-.9 0-1.4-.4-2-.4s-1.1.4-2 .4c-1.4 0-2.4-1-2.4-2.4Z"
          fill="#F39C12"
        />
        <text
          x="44"
          y="24"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="800"
          fontSize="20"
          fill="#1B4F72"
        >
          Pet
          <tspan fill="#F39C12">Well</tspan>
        </text>
      </g>
    </svg>
  );
}
