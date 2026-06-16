import Link from 'next/link';

/**
 * Structural / layout component. Intentionally NOT wired to content JSON —
 * the client cannot edit the chrome of the site, only page content.
 */
export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Acme&nbsp;Co.
      </Link>
      <nav className="nav">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
