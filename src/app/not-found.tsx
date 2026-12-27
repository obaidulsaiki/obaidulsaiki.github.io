import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <p className="font-display text-7xl font-bold leading-none text-accent-primary">404</p>
      <h1 className="title-xl mt-3">Page Not Found</h1>
      <p className="mt-5 text-lg text-ink-muted">The link may be old, or the address may have a typo.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Return to Home
        </Link>
        <Link href="/research/" className="btn btn-outline">
          See my research
        </Link>
      </div>
    </div>
  );
}
