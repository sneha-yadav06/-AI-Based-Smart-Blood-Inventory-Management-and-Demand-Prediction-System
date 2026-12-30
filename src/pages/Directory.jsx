import { useState } from 'react';
import { Badge } from '../components/ui';
import { GROUPS, units } from '../data';

export default function Directory({ orgs, inv }) {
  const [t, setT] = useState('All');
  return (
    <>
      <h2>Hospitals &amp; Blood Banks</h2>
      <div className="tabs">{['All', 'Hospital', 'Blood Bank'].map(x => <button key={x} className={t === x ? 'on' : ''} onClick={() => setT(x)}>{x}</button>)}</div>
      <div className="grid cards3">{orgs.filter(o => t === 'All' || o.type === t).map(o => (
        <div className="card" key={o.id}>
          <h3>{o.name}</h3><Badge s={o.type} />
          <p className="muted">📍 {o.city}<br />📞 {o.phone}</p>
          <div className="chips">{GROUPS.map(g => <span key={g}><b>{g}</b> {units(inv, { group: g, orgId: o.id })}</span>)}</div>
        </div>))}</div>
    </>
  );
}
