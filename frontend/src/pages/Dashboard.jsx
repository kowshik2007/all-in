import { ArrowRight, ArrowUpRight, Bot, BriefcaseBusiness, CalendarDays, Check, CircleHelp, Compass, LockKeyhole, MessageCircle, Sparkles, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const modules = [
  { to: '/app/ai', name: 'ALL IN AI', description: 'Your ideas have a co-pilot.', icon: Bot, color: 'violet', label: 'CREATE' },
  { to: '/app/smart', name: 'ALL IN Smart', description: 'Make today count, your way.', icon: Zap, color: 'amber', label: 'FOCUS' },
  { to: '/app/security', name: 'ALL IN Security', description: 'A little safer every day.', icon: LockKeyhole, color: 'green', label: 'PROTECT' },
  { to: '/app/connect', name: 'ALL IN Connect', description: 'Good things happen together.', icon: MessageCircle, color: 'blue', label: 'CONNECT' },
  { to: '/app/learn', name: 'ALL IN Learn', description: 'Make room for what’s next.', icon: Compass, color: 'pink', label: 'GROW' },
  { to: '/app/business', name: 'ALL IN Business', description: 'Turn “what if” into “what’s next.”', icon: BriefcaseBusiness, color: 'orange', label: 'BUILD' }
];

export default function Dashboard() {
  const { user } = useAuth();
  const name = user?.name?.split(' ')[0] || 'there';
  return <div className="page-wrap">
    <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="topbar-right"><button className="icon-button" aria-label="Help"><CircleHelp size={18} /></button><div className="topbar-date"><CalendarDays size={15} /> {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div><span className="topbar-avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'A'}</span></div></header>
    <section className="welcome-row"><div><div className="welcome-kicker"><span className="live-dot" /> YOUR SPACE, YOUR PACE</div><h1>Good morning, {name}<span className="wave">✦</span></h1><p>One space for everything you want to do. Where should we start?</p></div><Link to="/app/smart" className="button button-primary"><Target size={16} /> Set a focus for today</Link></section>
    <section className="insight-strip"><div className="insight-icon"><Sparkles size={18} /></div><div><b>A fresh start is a powerful thing.</b><span>Pick one small thing to move forward today. The rest can wait.</span></div><Link to="/app/ai" aria-label="Ask the AI assistant"><ArrowRight size={17} /></Link></section>
    <div className="section-title-row"><div><span className="eyebrow">YOUR ECOSYSTEM</span><h2>Everything, all in.</h2></div><span className="availability"><i /> All systems ready</span></div>
    <div className="dashboard-grid">{modules.map(({ to, name: title, description, icon: Icon, color, label }) => <Link className={`dashboard-card card-${color}`} to={to} key={title}><div className="card-top"><span className={`module-icon icon-bg-${color}`}><Icon size={19} /></span><span className="card-label">{label}</span></div><h3>{title}</h3><p>{description}</p><span className="card-link">Open module <ArrowUpRight size={15} /></span></Link>)}</div>
    <div className="bottom-row"><section className="starter-card"><div className="starter-icon"><Check size={16} /></div><div><b>Make this space yours</b><p>Your workspace is ready. Jump into a module and take it from here.</p></div><Link to="/app/smart">Let’s go <ArrowRight size={15} /></Link></section><section className="stat-card"><span className="stat-icon"><Zap size={16} /></span><div><small>YOUR MOMENTUM</small><b>Start with one thing</b></div><span className="stat-help">Your progress begins with the next step.</span></section></div>
    <footer className="app-footer"><span>Made for all the things you are.</span><span>ALL IN <b>·</b> ONE ECOSYSTEM</span></footer>
  </div>;
}
