import Link from 'next/link';
export default function NotFound() { return <main className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>That page moved on.</h1><p>The route you’re looking for is not part of the current Next Gen site.</p><Link className="button blue" href="/">Back to home ↗</Link></main>; }
