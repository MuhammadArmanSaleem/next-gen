'use client';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { homepageNav } from '@/content/homepage';

export function SiteHeader() { const [open, setOpen] = useState(false); const pathname = usePathname(); const current = homepageNav.findIndex(item => item.href === pathname); return <header className="site-header"><Link href="/" className="brand" aria-label="Next Gen home"><span className="mark" aria-hidden="true">n<span>↗</span></span><span>NEXT GEN<span className="brand-subtitle">TECH CONSULTANCY</span></span></Link><nav className="route-nav" aria-label="Main navigation"><span className="route-active-pill" style={{ left: `calc(${Math.max(0, current) * (100 / homepageNav.length)}% + 4px)` }} aria-hidden="true"/><span className="route-nav-links">{homepageNav.map(item => <Link key={item.id} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}</span></nav><Link className="header-cta" href="/contact">Start something <ArrowUpRight size={16}/></Link><button className="menu-toggle route-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>{open && <nav className="route-mobile" aria-label="Mobile navigation">{homepageNav.map(item => <Link key={item.id} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}<ArrowUpRight/></Link>)}</nav>}</header>; }
