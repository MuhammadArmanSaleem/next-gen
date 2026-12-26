'use client';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { homepageNav } from '@/content/homepage';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link href="/" className="brand" aria-label="Next Gen home"><span className="mark" aria-hidden="true">n<span>↗</span></span><span>NEXT GEN<span className="brand-subtitle">TECH CONSULTANCY</span></span></Link><nav className="route-nav" aria-label="Main navigation">{homepageNav.map(item => <Link key={item.id} href={item.href}>{item.label}</Link>)}<Link href="/about">About</Link></nav><Link className="header-cta" href="/contact">Start something <ArrowUpRight size={16}/></Link><button className="menu-toggle route-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>{open && <nav className="route-mobile" aria-label="Mobile navigation">{homepageNav.map(item => <Link key={item.id} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight/></Link>)}<Link href="/about" onClick={() => setOpen(false)}>About<ArrowUpRight/></Link></nav>}</header>;
}
