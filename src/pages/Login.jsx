import { useState } from 'react';
import { Field } from '../components/ui';

export default function Login({ orgs, onLogin, onRegister }) {
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ role: 'Hospital', orgId: '', orgName: '', name: '', email: '', password: '' });
  const [err, setErr] = useState({});
  const set = k => e => setF({ ...f, [k]: e.target.value, ...(k === 'role' ? { orgId: '' } : {}) });
  const list = orgs.filter(o => o.type === f.role);

  const submit = e => {
    e.preventDefault();
    const x = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address';
    if (f.password.length < 6) x.password = 'Password must be at least 6 characters';
    if (mode === 'login' && !f.orgId) x.orgId = 'Select your organisation';
    if (mode === 'register') {
      if (f.name.trim().length < 3) x.name = 'Enter your full name';
      if (f.orgName.trim().length < 3) x.orgName = 'Enter your organisation name';
    }
    setErr(x);
    if (Object.keys(x).length) return;
    if (mode === 'login') onLogin({ email: f.email, role: f.role, orgId: +f.orgId, name: f.email.split('@')[0] });
    else onRegister({ email: f.email, role: f.role, name: f.name.trim() }, f.orgName.trim());
  };

  return (
    <div className="loginpage">
      <div className="logincard fade">
        <div className="logo">🩸</div>
        <h1>Smart Blood Inventory</h1>
        <p className="muted">AI-Based Blood Inventory Management and Demand Prediction System</p>
        <div className="tabs">
          <button className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>Register</button>
        </div>
        <form onSubmit={submit} noValidate>
          <Field label="I am"><select value={f.role} onChange={set('role')}><option>Hospital</option><option>Blood Bank</option></select></Field>
          {mode === 'login'
            ? <Field label={f.role} error={err.orgId}><select value={f.orgId} onChange={set('orgId')}><option value="">Select…</option>{list.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
            : <>
                <Field label="Your name" error={err.name}><input value={f.name} onChange={set('name')} /></Field>
                <Field label={f.role + ' name'} error={err.orgName}><input value={f.orgName} onChange={set('orgName')} /></Field>
              </>}
          <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set('email')} placeholder="staff@hospital.in" /></Field>
          <Field label="Password" error={err.password}><input type="password" value={f.password} onChange={set('password')} /></Field>
          <button className="btn full">{mode === 'login' ? 'Login' : 'Create account'}</button>
        </form>
        <p className="muted small">Demo: any valid email and a 6+ character password works.</p>
      </div>
    </div>
  );
}
