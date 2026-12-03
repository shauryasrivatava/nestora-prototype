import { Link } from 'react-router-dom';

export default function Brand({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? 'brand--light' : ''}`} aria-label="Nestora home">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M4 14.5 16 5l12 9.5V26a2 2 0 0 1-2 2h-6v-8h-8v8H6a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="22.5" cy="9.5" r="3.5" fill="currentColor" />
        </svg>
      </span>
      <span className="brand__name">nestora</span>
    </Link>
  );
}
