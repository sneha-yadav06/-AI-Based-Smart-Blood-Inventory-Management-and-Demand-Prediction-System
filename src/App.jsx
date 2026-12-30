import { useState, useEffect } from 'react';
import { orgs0, inv0, reqs0, getAlerts } from './data';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Search from './pages/Search';
import Requests from './pages/Requests';
import Alerts from './pages/Alerts';
import Prediction from './pages/Prediction';
import Directory from './pages/Directory';

// Keeps state in localStorage so data survives a page refresh
function useStore(key, init) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; } });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(v)); }, [key, v]);
  return [v, setV];
}

// [id, icon, label, roles allowed (empty = everyone)]
const NAV = [
  ['dashboard', '📊', 'Dashboard', []], ['inventory', '🩸', 'Inventory', ['Blood Bank']], ['search', '🔍', 'Find Blood', []],
  ['requests', '📋', 'Requests', []], ['alerts', '🔔', 'Alerts', []], ['prediction', '🤖', 'AI Prediction', []], ['directory', '🏥', 'Hospitals & Banks', []],
];

export default function App() {
  const [user, setUser] = useStore('bb_user', null);
  const [orgs, setOrgs] = useStore('bb_orgs', orgs0);
  const [inv, setInv] = useStore('bb_inv', inv0);
  const [reqs, setReqs] = useStore('bb_reqs', reqs0);
  const [page, setPage] = useState('dashboard');
  const [menu, setMenu] = useState(false);

  const register = (u, orgName) => {
    const org = { id: Date.now(), name: orgName, type: u.role, city: 'Nagpur, MH', phone: '—' };
    setOrgs([...orgs, org]);
    setUser({ ...u, orgId: org.id });
  };
  if (!user) return <Login orgs={orgs} onLogin={setUser} onRegister={register} />;

  const alerts = getAlerts(inv, reqs, orgs);
  const me = orgs.find(o => o.id === user.orgId);
  const go = p => { setPage(p); setMenu(false); window.scrollTo(0, 0); };
  const pages = {
    dashboard: <Dashboard inv={inv} reqs={reqs} orgs={orgs} alerts={alerts} go={go} />,
    inventory: <Inventory inv={inv} setInv={setInv} orgs={orgs} user={user} />,
    search: <Search inv={inv} orgs={orgs} />,
    requests: <Requests reqs={reqs} setReqs={setReqs} orgs={orgs} user={user} />,
    alerts: <Alerts alerts={alerts} />,
    prediction: <Prediction inv={inv} />,
    directory: <Directory orgs={orgs} inv={inv} />,
  };
  const items = NAV.filter(n => !n[3].length || n[3].includes(user.role));
  const current = items.some(n => n[0] === page) ? page : 'dashboard';

  return (
    <div className="app">
      <aside className={'side ' + (menu ? 'open' : '')}>
        <div className="brand">🩸 BloodSmart</div>
        {items.map(([id, ico, label]) => (
          <button key={id} className={current === id ? 'on' : ''} onClick={() => go(id)}>
            {ico} {label}{id === 'alerts' && alerts.length > 0 && <span className="count">{alerts.length}</span>}
          </button>))}
      </aside>
      <div className="content">
        <header>
          <button className="burger" onClick={() => setMenu(!menu)}>☰</button>
          <div className="who"><b>{me ? me.name : user.name}</b><small>{user.role} staff · {user.email}</small></div>
          <button className="btn ghost" onClick={() => { setUser(null); setPage('dashboard'); }}>Logout</button>
        </header>
        <main key={current} className="fade">{pages[current]}</main>
      </div>
    </div>
  );
}
