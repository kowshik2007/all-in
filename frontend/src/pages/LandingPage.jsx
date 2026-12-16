import { ArrowRight, Bot, BriefcaseBusiness, Check, Compass, LockKeyhole, MessageCircle, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo.jsx';

const modules = [
  [Bot, 'ALL IN AI', 'Think bigger, create faster.', 'violet'],
  [Zap, 'ALL IN Smart', 'Make focus your superpower.', 'amber'],
  [LockKeyhole, 'ALL IN Security', 'Build better digital habits.', 'green'],
  [MessageCircle, 'ALL IN Connect', 'Your people, in real time.', 'blue'],
  [Compass, 'ALL IN Learn', 'Turn curiosity into momentum.', 'pink'],
  [BriefcaseBusiness, 'ALL IN Business', 'Shape ideas into what’s next.', 'orange']
];

export default function LandingPage() {
  return <div className="landing">
    <header className="landing-nav"><Link to="/" className="logo-link"><BrandLogo /></Link><div><a href="#ecosystem">The ecosystem</a><Link to="/login" className="nav-signin">Sign in</Link><Link to="/login?mode=register" className="button button-primary">Get started <ArrowRight size={16} /></Link></div></header>
    <section className="hero">
      <div className="hero-glow" />
      <div className="eyebrow"><span className="live-dot" /> INTRODUCING YOUR NEW HOME BASE</div>
      <h1>Everything you need.<br /><span>All in one place.</span></h1>
      <p className="hero-subtitle">A little more focus. A lot more possibility.<br />Meet the ecosystem that brings your whole world together.</p>
      <div className="hero-actions"><Link to="/login?mode=register" className="button button-primary button-large">Get started for free <ArrowRight size={17} /></Link><a className="text-link" href="#ecosystem">Explore the ecosystem <span>↓</span></a></div>
      <div className="hero-proof"><span className="proof-avatars"><i>A</i><i>M</i><i>J</i><i>+</i></span><span>One workspace. <b>Infinite ways to grow.</b></span><span className="proof-separator">·</span><span><Check size={14} /> Free to get started</span></div>
      <div className="hero-panel"><div className="panel-top"><span><i className="panel-dot" /> YOUR WORKSPACE</span><span className="panel-dots">•••</span></div><div className="panel-greeting"><span>MONDAY, YOUR WAY</span><h3>Good morning, Alex <span>✦</span></h3><p>Ready to make something happen?</p></div><div className="panel-grid">{modules.map(([Icon, name, sub, color]) => <div className="mini-module" key={name}><span className={`mini-icon icon-bg-${color}`}><Icon size={16} /></span><span><b>{name}</b><small>{sub}</small></span><ArrowRight size={14} /></div>)}</div></div>
    </section>
    <section id="ecosystem" className="ecosystem-section"><div className="section-heading"><span className="eyebrow">ONE ECOSYSTEM. INFINITE POSSIBILITIES.</span><h2>Six ways to move forward.</h2><p>Everything works better when it works together.</p></div><div className="module-grid">{modules.map(([Icon, name, sub, color], i) => <article className="module-card" key={name}><span className={`module-icon icon-bg-${color}`}><Icon size={20} /></span><span className="module-number">0{i + 1}</span><h3>{name}</h3><p>{sub}</p><Link to="/login?mode=register">Explore module <ArrowRight size={14} /></Link></article>)}</div></section>
    <footer><BrandLogo small /><span>Everything. Everywhere. All in One.</span><span>© 2026 ALL IN</span></footer>
  </div>;
}
