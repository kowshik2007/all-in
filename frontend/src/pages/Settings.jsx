import { useState } from 'react';
import { Download, LockKeyhole, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Settings() {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  function exportData() {
    const data = {
      exportedAt: new Date().toISOString(),
      account: { name: user?.name, email: user?.email },
      localTools: {
        note: localStorage.getItem('all-in-note') || '',
        communityMessages: JSON.parse(localStorage.getItem('all-in-community') || '[]'),
        courseProgress: JSON.parse(localStorage.getItem('all-in-courses') || '{}'),
        securityChecklist: JSON.parse(localStorage.getItem('all-in-security-checks') || '{}')
      }
    };
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    link.download = 'all-in-privacy-export.json';
    link.click();
    URL.revokeObjectURL(link.href);
    setMessage('Your privacy export has been downloaded.');
  }
  function clearData() {
    for (const key of ['all-in-note', 'all-in-community', 'all-in-courses', 'all-in-security-checks']) localStorage.removeItem(key);
    setMessage('Local workspace data was cleared from this browser.');
  }
  return <div className="page-wrap"><header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Settings</b></div></header><section className="settings-heading"><span className="eyebrow">YOUR SPACE, YOUR RULES</span><h1>Settings & privacy</h1><p>Manage your account and the data stored in this browser.</p></section><div className="settings-card"><div><h3>Account</h3><p>{user?.name} · {user?.email}</p></div><span className="settings-badge"><LockKeyhole size={14} /> Password protected</span></div><div className="settings-card"><div><h3>Privacy data export</h3><p>Download your browser-stored notes, checklist, and learning progress as JSON.</p></div><button className="button button-subtle" onClick={exportData}><Download size={15} /> Export my data</button></div><div className="settings-card settings-danger"><div><h3>Clear local workspace data</h3><p>Remove notes, community demo messages, course progress, and checklist saved on this browser.</p></div><button className="button button-danger" onClick={clearData}><Trash2 size={15} /> Clear local data</button></div>{message && <p className="settings-message" role="status">{message}</p>}</div>;
}
