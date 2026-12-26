import Link from 'next/link';

const principles = [
  { title: 'Start with the real problem.', text: 'We begin with how your business actually works, then identify the change that will matter most.' },
  { title: 'Make the complex understandable.', text: 'Clear thinking should lead to clear products, decisions, and experiences.' },
  { title: 'Build with care and ownership.', text: 'The systems we create should be useful to your team long after launch.' },
];

export default function AboutPage() {
  return <main className="about-page" style={{ minHeight: '100vh', padding: '9rem 8% 4rem', background: 'var(--paper)' }}>
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8rem' }}>
      <Link href="/" className="brand"><span className="mark" aria-hidden="true">n<span>↗</span></span><span>NEXT GEN<span className="brand-subtitle">TECH CONSULTANCY</span></span></Link>
      <Link href="/" className="text-link">Back home <span>↗</span></Link>
    </nav>
    <section style={{ maxWidth: 1000 }}>
      <span className="eyebrow"><i/> ABOUT NEXT GEN</span>
      <h1 style={{ fontFamily: 'Manrope, Arial, sans-serif', fontSize: 'clamp(3.5rem, 8vw, 8rem)', fontWeight: 500, letterSpacing: '-.075em', lineHeight: 1.02, margin: '2.5rem 0' }}>Independent thinking.<br/><em style={{ color: 'var(--blue)', fontFamily: 'Georgia, serif' }}>Connected execution.</em></h1>
      <p style={{ maxWidth: 560, color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.8 }}>Next Gen is a technology consultancy for ambitious businesses that want to make their next move with more clarity.</p>
    </section>
    <section style={{ marginTop: '9rem', borderTop: '1px solid var(--line)', paddingTop: '2rem' }}>
      <span className="eyebrow">HOW WE THINK</span>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginTop: '3rem' }}>{principles.map((item, index) => <article key={item.title} style={{ borderTop: '1px solid var(--line)', paddingTop: '1.25rem' }}><span style={{ color: 'var(--blue)', fontSize: '.75rem' }}>0{index + 1}</span><h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 3rem)', fontWeight: 500, letterSpacing: '-.05em', marginTop: '3rem' }}>{item.title}</h2><p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{item.text}</p></article>)}</div>
    </section>
    <section style={{ marginTop: '8rem', padding: '4rem', background: 'var(--ink)', color: 'white', textAlign: 'center' }}><span className="eyebrow">FOUNDING MEMBERS</span><p style={{ color: '#bfc2c4', maxWidth: 380, margin: '1.5rem auto 0', lineHeight: 1.7 }}>Founding member profiles will be added here with approved names, roles, biographies, and portraits.</p></section>
  </main>;
}