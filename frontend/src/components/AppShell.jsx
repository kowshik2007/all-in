import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bot, BriefcaseBusiness, ChevronDown, Compass, LayoutDashboard, LockKeyhole, MessageCircle, Settings2, Sparkles, Zap } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/app/ai', label: 'ALL IN AI', icon: Bot, color: 'violet' },
  { to: '/app/smart', label: 'ALL IN Smart', icon: Zap, color: 'amber' },
  { to: '/app/security', label: 'ALL IN Security', icon: LockKeyhole, color: 'green' },
  { to: '/app/connect', label: 'ALL IN Connect', icon: MessageCircle, color: 'blue' },
  { to: '/app/learn', label: 'ALL IN Learn', icon: Compass, color: 'pink' },
  { to: '/app/business', label: 'ALL IN Business', icon: BriefcaseBusiness, color: 'orange' }
];

export default function AppShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  return <div className="app-shell">
    <aside className="sidebar">
      <NavLink to="/app" className="logo-link"><BrandLogo /></NavLink>
      <div className="workspace-switch"><span className="workspace-avatar">W</span><span><b>My workspace</b><small>Personal plan</small></span><ChevronDown size={15} /></div>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, color, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon className={color ? `icon-${color}` : ''} size={18} /><span>{label}</span>{label === 'ALL IN AI' && <span className="new-dot" />}
        </NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><b>Your potential, unlocked.</b><p>One space for everything you want to do.</p><button onClick={() => navigate('/app/business')}>Explore the ecosystem <span>→</span></button></div>
        <NavLink to="/app/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Settings2 size={18} /><span>Settings</span></NavLink>
        <button className="profile-link" onClick={() => { signOut(); navigate('/'); }}>
          <span className="profile-avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'A'}</span><span className="profile-copy"><b>{user?.name || 'Explorer'}</b><small>{user?.email || 'Guest workspace'}</small></span><ChevronDown size={15} />
        </button>
      </div>
    </aside>
    <main className="main-area"><Outlet /></main>
  </div>;
}
