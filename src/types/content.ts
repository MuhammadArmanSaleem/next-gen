import type { LucideIcon } from 'lucide-react';

export interface NavItem { id: string; label: string; href: string }
export interface Practice { name: string; tag: string; text: string; icon: LucideIcon }
export interface ProcessStep { title: string; text: string }
export interface ServicePage { slug: string; eyebrow: string; title: string; intro: string; accent: string; outcomes: string[]; capabilities: string[] }
