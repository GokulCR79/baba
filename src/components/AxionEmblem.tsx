interface AxionEmblemProps {
  className?: string;
}

/**
 * Geometric classical-meets-cyber triangle/eye emblem for AXION.
 */
export function AxionEmblem({ className = 'w-5 h-5' }: AxionEmblemProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4L29 26.5H3L16 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 19.5C11.4 16.9 13.6 15.6 16 15.6C18.4 15.6 20.6 16.9 22.5 19.5C20.6 22.1 18.4 23.4 16 23.4C13.6 23.4 11.4 22.1 9.5 19.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="19.5" r="2.2" fill="currentColor" />
    </svg>
  );
}
