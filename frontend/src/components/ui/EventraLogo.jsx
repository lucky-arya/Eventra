import { Link } from 'react-router-dom';

export default function EventraLogo({ variant = 'dark', className = '' }) {
  return (
    <Link to="/" aria-label="Eventra home" className={`eventra-wordmark ${variant} ${className}`}>
      <img src="/images/eventra-mark.webp" alt="" width="36" height="36" />
      <span>Eventra</span>
    </Link>
  );
}
