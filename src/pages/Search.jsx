import { useState } from 'react';
import { GROUPS, COMPS } from '../data';

export default function Search({ inv, orgs }) {
  const [g, setG] = useState('');
  const [c, setC] = useState('');
  const [q, setQ] = useState('');
  const results = inv.filter(r => r.status === 'Available' && r.test === 'Passed' && (!g || r.group === g) && (!c || r.comp === c))
    .map(r => ({ ...r, org: orgs.find(o => o.id === r.orgId) })).filter(r => r.org && (r.org.name + r.org.city).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h2>Find Blood</h2>
      <div className="card toolbar">
        <select value={g} onChange={e => setG(e.target.value)}><option value="">Any blood group</option>{GROUPS.map(x => <option key={x}>{x}</option>)}</select>
        <select value={c} onChange={e => setC(e.target.value)}><option value="">Any component</option>{COMPS.map(x => <option key={x}>{x}</option>)}</select>
        <input placeholder="Hospital / blood bank / city…" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <p className="muted">{results.length} result(s) — showing tested, available units only</p>
      <div className="grid cards3">{results.map(r => (
        <div className="card result" key={r.id}>
          <div className="big">{r.group}</div>
          <div><b>{r.comp}</b> · {r.qty} units<br /><span>{r.org.name}</span><br /><small className="muted">📍 {r.org.city} · Expires {r.expiry}</small></div>
        </div>))}</div>
    </>
  );
}
