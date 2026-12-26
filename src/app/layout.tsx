import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Vektor Labs — Ideas into impact.', description: 'Engineering, applied AI, security and design. Four disciplines, one connected product team.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
