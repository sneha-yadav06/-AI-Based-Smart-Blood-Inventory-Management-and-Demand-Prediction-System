import { useState } from 'react';
import { Stat, Bars } from '../components/ui';
import { GROUPS, COMPS, units, predicted, DAILY, day } from '../data';

export default function Prediction({ inv }) {
  const [comp, setComp] = useState('RBC');
  const rows = GROUPS.map(g => { const a = units(inv, { group: g, comp }), d = predicted(g, comp); return { label: g, available: a, demand: d, short: Math.max(0, d - a) }; });
  const totalDemand = rows.reduce((s, r) => s + r.demand, 0);
  const risky = rows.filter(r => r.short > 0);
  const daily = DAILY.map((m, i) => ({ label: new Date(day(i + 1)).toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' }), value: Math.round((totalDemand * m) / 7) }));
  return (
    <>
      <h2>AI Demand Prediction <small className="tag">Next 7 days</small></h2>
      <div className="card note">ℹ️ Demo only: these predictions are dummy data. No machine-learning model is connected yet.</div>
      <div className="tabs">{COMPS.map(c => <button key={c} className={comp === c ? 'on' : ''} onClick={() => setComp(c)}>{c}</button>)}</div>
      <div className="grid stats">
        <Stat icon="📈" label={`Predicted ${comp} demand (7 days)`} value={totalDemand} />
        <Stat icon="🩸" label="Available now" value={rows.reduce((s, r) => s + r.available, 0)} />
        <Stat icon="🚨" label="Groups at risk" value={risky.length} tone={risky.length ? 'emer' : ''} />
      </div>
      <div className="card"><h3>Available stock vs predicted demand ({comp})</h3><Bars data={rows} keys={['available', 'demand']} names={['Available stock', 'Predicted demand']} /></div>
      <div className="card"><h3>Possible shortages</h3>
        {risky.map(r => <div key={r.label} className="alert emergency">🚨 {r.label} {comp}: {r.available} units available, {r.demand} units predicted demand, expected shortage: {r.short} units.</div>)}
        {!risky.length && <p className="muted">No shortages expected for {comp}.</p>}
      </div>
      <div className="card"><h3>Daily predicted demand ({comp})</h3><Bars data={daily} colors={['#ef5350']} /></div>
    </>
  );
}
