import type { Metadata } from 'next';
import './tokens.css';
import './globals.css';
import './routes.css';
import './homepage.css';
import './contact.css';
import './navigation-states.css';
export const metadata: Metadata = { title: 'Next Gen — Tech Consultancy — Ideas into impact.', description: 'Engineering, applied AI, security and design. Technology strategy, consulting, and implementation for ambitious businesses.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
