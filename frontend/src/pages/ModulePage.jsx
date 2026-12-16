import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bot, BriefcaseBusiness, Check, Compass, Copy, Download, FileText, LockKeyhole, MessageCircle, RefreshCw, ShieldCheck, Sparkles, Timer, Trash2, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';

const config = {
  ai: { name: 'ALL IN AI', kicker: 'YOUR CREATIVE CO-PILOT', title: 'What’s on your mind?', description: 'A thoughtful starting point for whatever you’re working on.', icon: Bot, color: 'violet' },
  smart: { name: 'ALL IN Smart', kicker: 'MAKE ROOM FOR FOCUS', title: 'Make today count.', description: 'Small tools. Clear mind. A little more momentum.', icon: Zap, color: 'amber' },
  security: { name: 'ALL IN Security', kicker: 'YOUR DIGITAL WELLBEING', title: 'Feel good about your security.', description: 'Private, practical tools to build safer digital habits.', icon: LockKeyhole, color: 'green' },
  connect: { name: 'ALL IN Connect', kicker: 'BETTER, TOGETHER', title: 'A space for good conversations.', description: 'Connect with your community and share ideas.', icon: MessageCircle, color: 'blue' },
  learn: { name: 'ALL IN Learn', kicker: 'CURIOUS LOOKS GOOD ON YOU', title: 'What would you love to learn?', description: 'Follow a curiosity. Build a skill. Keep going.', icon: Compass, color: 'pink' },
  business: { name: 'ALL IN Business', kicker: 'YOUR IDEAS, IN MOTION', title: 'Let’s build something.', description: 'Get clear on the idea, then take the next step.', icon: BriefcaseBusiness, color: 'orange' }
};

const courses = [
  { title: 'Practical AI Foundations', category: 'ARTIFICIAL INTELLIGENCE', lessons: '8 lessons', level: 'Beginner', description: 'Understand the ideas behind modern AI and learn where it can help.' },
  { title: 'Cybersecurity Essentials', category: 'CYBERSECURITY', lessons: '6 lessons', level: 'Beginner', description: 'Build practical habits for protecting your accounts and devices.' },
  { title: 'Startup Economics 101', category: 'STARTUPS', lessons: '7 lessons', level: 'Beginner', description: 'Learn the fundamentals of business models, pricing, and runway.' },
  { title: 'Engineering for Everyone', category: 'ENGINEERING', lessons: '9 lessons', level: 'Beginner', description: 'A friendly guide to the systems and habits behind great software.' }
];

function PasswordTools() {
  const [password, setPassword] = useState('');
  const [generated, setGenerated] = useState('');
  const strength = password.length === 0 ? 0 : password.length < 8 ? 1 : password.length < 12 ? 2 : /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password) ? 4 : 3;
  const labels = ['Enter a password', 'Needs work', 'Getting there', 'Good', 'Strong'];
  function generate() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
    const bytes = crypto.getRandomValues(new Uint8Array(20));
    setGenerated(Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join(''));
  }
  return <><div className="tool-card"><div className="tool-card-heading"><ShieldCheck size={18} /><div><b>Password health check</b><small>Analysis stays in your browser. We never save this password.</small></div></div><label className="field-label">Try a password<input type="password" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Type a password to check it" /></label><div className="strength-meter">{[1, 2, 3, 4].map((n) => <i className={strength >= n ? `strength-${strength}` : ''} key={n} />)}</div><span className="strength-label">{labels[strength]}</span></div><div className="tool-card"><div className="tool-card-heading"><RefreshCw size={18} /><div><b>Passphrase generator</b><small>Generate a random password using your browser’s secure random source.</small></div></div><button className="button button-subtle" onClick={generate}>Generate a passphrase <RefreshCw size={15} /></button>{generated && <div className="generated-value">{generated}<button onClick={() => navigator.clipboard.writeText(generated)} aria-label="Copy generated password"><Copy size={15} /></button></div>}</div><div className="privacy-callout"><LockKeyhole size={16} /><span>Tip: use a unique password for every account and store it in a trusted password manager.</span></div></>;
}

function SmartTools() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [note, setNote] = useState(() => localStorage.getItem('all-in-note') || '');
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setSeconds((value) => {
      if (value <= 1) { setRunning(false); return 25 * 60; }
      return value - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [running]);
  function calculate() {
    const input = expression.trim();
    if (!/^[\d+\-*/().% ]+$/.test(input)) { setResult('Use numbers and + − × ÷ only.'); return; }
    try {
      const tokens = input.match(/\d+(?:\.\d+)?|[()+\-*/%]/g) || [];
      if (tokens.join('') !== input.replace(/\s/g, '')) throw new Error('invalid');
      let index = 0;
      function primary() {
        const token = tokens[index++];
        if (token === '(') { const value = sum(); if (tokens[index++] !== ')') throw new Error('invalid'); return value; }
        if (token === '-') return -primary();
        if (token === '+') return primary();
        const value = Number(token);
        if (!Number.isFinite(value)) throw new Error('invalid');
        return value;
      }
      function product() {
        let value = primary();
        while (['*', '/', '%'].includes(tokens[index])) {
          const operator = tokens[index++];
          const next = primary();
          value = operator === '*' ? value * next : operator === '/' ? value / next : value % next;
        }
        return value;
      }
      function sum() {
        let value = product();
        while (['+', '-'].includes(tokens[index])) {
          const operator = tokens[index++];
          const next = product();
          value = operator === '+' ? value + next : value - next;
        }
        return value;
      }
      const value = sum();
      if (index !== tokens.length || !Number.isFinite(value)) throw new Error('invalid');
      setResult(String(Number(value.toFixed(8))));
    } catch { setResult('Check the expression and try again.'); }
  }
  function saveNote(value) { setNote(value); localStorage.setItem('all-in-note', value); }
  return <><div className="tool-card"><div className="tool-card-heading"><Zap size={18} /><div><b>Quick calculator</b><small>Parentheses and standard operator precedence supported. No eval.</small></div></div><div className="inline-fields"><input aria-label="Calculator expression" value={expression} onChange={(e) => setExpression(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && calculate()} placeholder="e.g. (24 * 3) / 2" /><button className="button button-primary" onClick={calculate}>Calculate</button></div>{result && <p className="tool-result">{result}</p>}</div><UnitConverter /><TaskBoardTools /><div className="tool-card"><div className="tool-card-heading"><FileText size={18} /><div><b>Quick note</b><small>Autosaved on this device.</small></div></div><textarea className="note-input" value={note} onChange={(e) => saveNote(e.target.value)} placeholder="Capture a thought before it slips away…" /></div><div className="tool-card focus-card"><div className="tool-card-heading"><Timer size={18} /><div><b>Focus session</b><small>A little time set aside for what matters.</small></div></div><div className="timer-value">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</div><button className="button button-primary" onClick={() => setRunning(!running)}>{running ? 'Pause session' : 'Start focus session'}</button></div><VaultTools /></>;
}

const unitGroups = {
  Length: { m: 1, km: 1000, mi: 1609.344, ft: 0.3048 },
  Data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824 },
  Weight: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523125 },
  Speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704 }
};

function UnitConverter() {
  const [group, setGroup] = useState('Length');
  const [amount, setAmount] = useState('1');
  const units = Object.keys(unitGroups[group]);
  const [from, setFrom] = useState(units[0]);
  const [to, setTo] = useState(units[1]);
  const converted = Number.isFinite(Number(amount))
    ? Number((Number(amount) * unitGroups[group][from] / unitGroups[group][to]).toPrecision(8))
    : '';
  function chooseGroup(value) {
    const options = Object.keys(unitGroups[value]);
    setGroup(value); setFrom(options[0]); setTo(options[1]);
  }
  return <div className="tool-card"><div className="tool-card-heading"><RefreshCw size={18} /><div><b>Unit converter</b><small>Length, data, weight, and speed.</small></div></div><div className="converter-fields"><select aria-label="Conversion type" value={group} onChange={(e) => chooseGroup(e.target.value)}>{Object.keys(unitGroups).map((value) => <option key={value}>{value}</option>)}</select><input aria-label="Amount to convert" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} /><select aria-label="Convert from" value={from} onChange={(e) => setFrom(e.target.value)}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select><span className="converter-arrow">→</span><select aria-label="Convert to" value={to} onChange={(e) => setTo(e.target.value)}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select><b className="converter-result">{converted} {to}</b></div></div>;
}

function TaskBoardTools() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    api('/workspace?kind=task').then(({ items }) => setTasks(items)).catch((issue) => setError(issue.message));
  }, []);
  async function addTask(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      const { item } = await api('/workspace', { method: 'POST', body: JSON.stringify({ kind: 'task', title: title.trim() }) });
      setTasks((current) => [item, ...current]); setTitle(''); setError('');
    } catch (issue) { setError(issue.message); }
  }
  async function toggleTask(task) {
    try {
      const { item } = await api(`/workspace/${task._id}`, { method: 'PATCH', body: JSON.stringify({ completed: !task.completed }) });
      setTasks((current) => current.map((entry) => entry._id === item._id ? item : entry)); setError('');
    } catch (issue) { setError(issue.message); }
  }
  async function deleteTask(task) {
    try {
      await api(`/workspace/${task._id}`, { method: 'DELETE' });
      setTasks((current) => current.filter((entry) => entry._id !== task._id)); setError('');
    } catch (issue) { setError(issue.message); }
  }
  return <div className="tool-card"><div className="tool-card-heading"><Check size={18} /><div><b>Your task list</b><small>Synced to your account and private to you.</small></div></div><form className="inline-fields" onSubmit={addTask}><input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} placeholder="What’s one thing you want to get done?" /><button className="button button-primary" aria-label="Add task"><Plus size={16} /></button></form>{error && <p className="form-error" role="alert">{error}</p>}<div className="check-list task-list">{tasks.map((task) => <div className="task-row" key={task._id}><label><input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} /><span className={task.completed ? 'task-complete' : ''}>{task.title}</span></label><button onClick={() => deleteTask(task)} aria-label={`Delete ${task.title}`}><Trash2 size={14} /></button></div>)}</div></div>;
}

function VaultTools() {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function loadFiles() {
    try { setFiles((await api('/vault')).files); setError(''); }
    catch (issue) { setError(issue.message); }
  }
  useEffect(() => { loadFiles(); }, []);
  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true); setError('');
    try {
      const body = new FormData();
      body.append('file', file);
      await api('/vault', { method: 'POST', body });
      await loadFiles();
    } catch (issue) { setError(issue.message); }
    finally { setBusy(false); event.target.value = ''; }
  }
  async function download(file) {
    try {
      const token = localStorage.getItem('all-in-token');
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001/api'}/vault/${file._id}/download`, {
        headers: token ? { authorization: `Bearer ${token}` } : {}
      });
      if (!response.ok) throw new Error('Could not download that file.');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(await response.blob());
      link.download = file.originalName;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (issue) { setError(issue.message); }
  }
  async function remove(file) {
    try { await api(`/vault/${file._id}`, { method: 'DELETE' }); await loadFiles(); }
    catch (issue) { setError(issue.message); }
  }
  return <div className="tool-card"><div className="tool-card-heading"><FileText size={18} /><div><b>Private file vault</b><small>Files are stored in your MongoDB account. Maximum size: 10 MB.</small></div></div><label className="button button-subtle vault-upload">{busy ? 'Uploading…' : 'Choose a file'}<input type="file" onChange={upload} disabled={busy} /></label>{error && <p className="form-error" role="alert">{error}</p>}{files.map((file) => <div className="vault-file" key={file._id}><span><b>{file.originalName}</b><small>{(file.size / 1024).toFixed(1)} KB · {new Date(file.createdAt).toLocaleDateString()}</small></span><button onClick={() => download(file)} aria-label={`Download ${file.originalName}`}><Download size={15} /></button><button onClick={() => remove(file)} aria-label={`Delete ${file.originalName}`}><Trash2 size={15} /></button></div>)}</div>;
}

function BusinessTools() {
  const [mrr, setMrr] = useState(2500);
  const [monthlySpend, setMonthlySpend] = useState(1800);
  const [cash, setCash] = useState(24000);
  const arr = Number(mrr) * 12;
  const runway = Number(monthlySpend) > 0 ? Number(cash) / Number(monthlySpend) : Infinity;
  return <><div className="business-metrics"><article><small>MONTHLY RECURRING REVENUE</small><b>${Number(mrr).toLocaleString()}</b><span>MRR</span></article><article><small>ANNUAL RECURRING REVENUE</small><b>${arr.toLocaleString()}</b><span>ARR</span></article><article><small>ESTIMATED RUNWAY</small><b>{Number.isFinite(runway) ? runway.toFixed(1) : '∞'} mo</b><span>At current monthly spend</span></article></div><div className="tool-card"><div className="tool-card-heading"><BriefcaseBusiness size={18} /><div><b>Startup numbers</b><small>Adjust the figures to explore your business runway.</small></div></div><label className="field-label">Monthly recurring revenue ($)<input type="number" min="0" value={mrr} onChange={(e) => setMrr(e.target.value)} /></label><label className="field-label">Cash available ($)<input type="number" min="0" value={cash} onChange={(e) => setCash(e.target.value)} /></label><label className="field-label">Monthly operating spend ($)<input type="number" min="0" value={monthlySpend} onChange={(e) => setMonthlySpend(e.target.value)} /></label></div><div className="tool-card"><div className="tool-card-heading"><Sparkles size={18} /><div><b>Lean canvas starter</b><small>A useful place to begin shaping an idea.</small></div></div><textarea className="note-input" placeholder="Who has the problem? What is the smallest solution worth testing?" /></div></>;
}

function AiTools() {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  async function ask(event) {
    event.preventDefault(); if (!prompt.trim()) return;
    setBusy(true); setAnswer('');
    try {
      const result = await api('/ai/chat', { method: 'POST', body: JSON.stringify({ prompt }) });
      setAnswer(result.response);
    } catch (error) { setAnswer(error.message); }
    finally { setBusy(false); }
  }
  return <><form className="tool-card ai-prompt" onSubmit={ask}><div className="tool-card-heading"><Bot size={18} /><div><b>Your personal AI assistant</b><small>Local intelligence by default. No external service needed.</small></div></div><textarea className="note-input" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="I want to make progress on…" /><button className="button button-primary" disabled={busy}>{busy ? 'Thinking…' : 'Ask ALL IN AI'} <ArrowRight size={15} /></button>{answer && <div className="ai-answer"><Sparkles size={16} /><p>{answer}</p></div>}</form><div className="tool-grid-two"><article className="tool-card"><Bot size={18} /><b>Content studio</b><p>Draft a blog, launch email, social post, or technical spec with a clear starting prompt.</p><textarea className="note-input" placeholder="What are you creating today?" /></article><article className="tool-card"><ShieldCheck size={18} /><b>Code quality companion</b><p>Review your own code for common reliability and security mistakes.</p><textarea className="note-input" placeholder="Paste code you'd like to review…" /></article></div></>;
}

function ConnectTools() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(() => JSON.parse(localStorage.getItem('all-in-community') || '[]'));
  function send(event) { event.preventDefault(); if (!message.trim()) return; const next = [...messages, { text: message.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]; setMessages(next); localStorage.setItem('all-in-community', JSON.stringify(next)); setMessage(''); }
  return <div className="tool-card"><div className="tool-card-heading"><MessageCircle size={18} /><div><b>Community lounge</b><small>A local demo space for sharing what you’re working on.</small></div></div><div className="community-messages">{messages.length ? messages.map((item, i) => <div className="community-message" key={`${item.time}-${i}`}><span className="profile-avatar">Y</span><div><p>{item.text}</p><small>You · {item.time}</small></div></div>) : <div className="empty-community"><MessageCircle size={25} /><b>Make the first connection.</b><span>Share a thought, a question, or something you’re proud of.</span></div>}</div><form className="inline-fields" onSubmit={send}><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share something with the community…" maxLength={500} /><button className="button button-primary" aria-label="Send message"><ArrowRight size={16} /></button></form></div>;
}

function LearnTools() {
  const [done, setDone] = useState(() => JSON.parse(localStorage.getItem('all-in-courses') || '{}'));
  function toggle(title) { const next = { ...done, [title]: !done[title] }; setDone(next); localStorage.setItem('all-in-courses', JSON.stringify(next)); }
  return <div className="course-list">{courses.map((course) => <article className="course-card" key={course.title}><span className="course-icon"><Compass size={18} /></span><div className="course-copy"><small>{course.category}</small><h3>{course.title}</h3><p>{course.description}</p><span>{course.lessons} <i /> {course.level}</span></div><button className={`course-action ${done[course.title] ? 'complete' : ''}`} onClick={() => toggle(course.title)}>{done[course.title] ? <><Check size={15} /> Started</> : <>Start learning <ArrowRight size={15} /></>}</button></article>)}</div>;
}

function SecurityTools() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState('');
  const [checks, setChecks] = useState(() => JSON.parse(localStorage.getItem('all-in-security-checks') || '{}'));
  const items = ['I use unique passwords for important accounts', 'I have enabled multi-factor authentication', 'I know how to report a suspicious message', 'I keep my devices and browser updated'];
  function inspect() {
    try {
      const parsed = new URL(url.includes('://') ? url : `https://${url}`);
      const host = parsed.hostname.toLowerCase();
      const flags = [];
      if (parsed.protocol !== 'https:') flags.push('This link does not use HTTPS.');
      if (parsed.username || parsed.password || url.includes('@')) flags.push('The link contains an @ sign or embedded credentials.');
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) flags.push('The address uses a numeric IP instead of a familiar domain.');
      if (host.split('.').some((label) => label.startsWith('xn--'))) flags.push('The domain contains an internationalized label. Check for lookalike characters.');
      if (host.split('.').length > 4 || host.length > 80) flags.push('The domain is unusually long or deeply nested.');
      setResult(flags.length ? flags.join(' ') : 'No basic warning signs detected. This does not guarantee a link is safe; verify the sender and domain independently.');
    } catch { setResult('Enter a complete, valid web address to check.'); }
  }
  function toggle(item) { const next = { ...checks, [item]: !checks[item] }; setChecks(next); localStorage.setItem('all-in-security-checks', JSON.stringify(next)); }
  return <><div className="tool-card"><div className="tool-card-heading"><ShieldCheck size={18} /><div><b>Link awareness check</b><small>Look for common warning signs. This check is a guide, not a safety guarantee.</small></div></div><div className="inline-fields"><input value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && inspect()} placeholder="Paste a URL to inspect" /><button className="button button-primary" onClick={inspect}>Check link</button></div>{result && <p className="tool-result">{result}</p>}</div><div className="tool-card"><div className="tool-card-heading"><Check size={18} /><div><b>Your cyber hygiene checklist</b><small>Progress is stored only on this device.</small></div></div><div className="check-list">{items.map((item) => <label key={item}><input type="checkbox" checked={Boolean(checks[item])} onChange={() => toggle(item)} /><span>{item}</span></label>)}</div></div><div className="privacy-callout"><LockKeyhole size={16} /><span>ALL IN does not store passwords entered into the on-device strength checker.</span></div></>;
}

export default function ModulePage() {
  const { module } = useParams();
  const data = config[module];
  if (!data) return <div className="page-wrap"><Link to="/app">Back to overview</Link></div>;
  const Icon = data.icon;
  return <div className="page-wrap">
    <header className="topbar"><div className="breadcrumb"><Link to="/app">Workspace</Link><span>/</span><b>{data.name}</b></div><div className="topbar-right"><span className="module-open-label"><i /> READY FOR YOU</span></div></header>
    <section className={`module-hero module-hero-${data.color}`}><div className={`module-icon icon-bg-${data.color}`}><Icon size={20} /></div><span className="eyebrow">{data.kicker}</span><h1>{data.title}</h1><p>{data.description}</p></section>
    <div className="module-body">{module === 'ai' ? <AiTools /> : module === 'smart' ? <SmartTools /> : module === 'security' ? <SecurityTools /> : module === 'connect' ? <ConnectTools /> : module === 'learn' ? <LearnTools /> : <BusinessTools />}</div>
    <footer className="app-footer"><Link to="/app"><ArrowLeft size={14} /> Back to overview</Link><span>ALL IN <b>·</b> ONE ECOSYSTEM</span></footer>
  </div>;
}
