export default function SearchIcon({ size = 16, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`ft-search-icon ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="13.5"
        cy="10.5"
        r="6.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <path
        d="M9.1 14.9L4.5 19.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M11.1 7.8A3.8 3.8 0 0 1 15.6 7.4"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        opacity="0.52"
      />
    </svg>
  );
}
