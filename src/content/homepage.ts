import { Code2, PenTool, ShieldCheck, Sparkles } from 'lucide-react';
import type { NavItem, Practice, ProcessStep } from '@/types/content';

export const homepageNav = [
  { id: 'home', label: 'Home', href: '/' }, { id: 'engineering', label: 'Engineering', href: '/engineering' },
  { id: 'ai', label: 'AI', href: '/ai' }, { id: 'security', label: 'Security', href: '/security' },
  { id: 'studio', label: 'Studio', href: '/studio' }, { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: "Let's talk", href: '/contact' },
] satisfies NavItem[];

export const practices = [
  { name: 'Engineering', tag: 'BUILT TO PERFORM', text: 'From the first prototype to the platform everyone depends on. Thoughtfully engineered for what comes next.', icon: Code2 },
  { name: 'Applied AI', tag: 'INTELLIGENCE WITH INTENT', text: 'Turn your data into useful decisions. Practical AI, connected to your workflows and grounded in your business.', icon: Sparkles },
  { name: 'Security', tag: 'CONFIDENCE, BUILT IN', text: 'Protect what matters from the very beginning. Secure architecture, considered controls, and resilient foundations.', icon: ShieldCheck },
  { name: 'Studio', tag: 'COMPLEXITY, MADE CLEAR', text: 'Distinctive identities and intuitive digital experiences. Design that makes your product feel as good as it works.', icon: PenTool },
] satisfies Practice[];

export const processSteps = [
  { title: 'Find the right problem.', text: 'We ask better questions, challenge assumptions, and define what success should look like.' },
  { title: 'Make it tangible.', text: 'Ideas become prototypes, experiences, and a clear technical direction. We learn before we commit.' },
  { title: 'Build. Learn. Evolve.', text: 'Working software, regular feedback, and considered iterations. Ready for the next chapter.' },
] satisfies ProcessStep[];
