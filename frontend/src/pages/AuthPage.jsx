import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage() {
  const [params] = useSearchParams();
  const [register, setRegister] = useState(params.get('mode') === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signIn(email, password, register ? name : undefined);
      navigate('/app');
    } catch (issue) {
      setError(issue.message);
    } finally {
      setBusy(false);
    }
  }
  return <div className="auth-page"><Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link><div className="auth-card"><div className="auth-brand"><BrandLogo /><span className="auth-pill"><Sparkles size={13} /> YOUR ALL-IN-ONE WORKSPACE</span></div><h1>{register ? 'Start with possibility.' : 'Welcome back.'}</h1><p>{register ? 'Create your account and bring it all together.' : 'Pick up right where your potential left off.'}</p><form onSubmit={submit}>
      {register && <label>Your name<input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} placeholder="Alex Morgan" /></label>}
      <label>Email address<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
      <label>Password<input type="password" autoComplete={register ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={register ? 10 : 1} maxLength={128} placeholder={register ? 'At least 10 characters' : 'Your password'} /></label>
      {error && <div className="form-error" role="alert">{error}</div>}<button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Please wait…' : register ? 'Create your account' : 'Sign in'} <ArrowRight size={16} /></button>
    </form><div className="auth-switch">{register ? 'Already have an account?' : 'New to ALL IN?'} <button onClick={() => { setError(''); setRegister(!register); }}>{register ? 'Sign in' : 'Create an account'}</button></div><small className="auth-note">Your account is secured with encrypted password hashing.</small></div></div>;
}
