import { Stat, Bars } from '../components/ui';
import { GROUPS, COMPS, units } from '../data';

export default function Dashboard({ inv, reqs, orgs, alerts, go }) {
  const byGroup = GROUPS.map(g => ({ label: g, value: units(inv, { group: g }) }));
  const total = units(inv);
  return (
    <>
      <h2>Dashboard</h2>
      <div className="grid stats">
        <Stat icon="🩸" label="Blood units available" value={total} />
        <Stat icon="🏥" label="Registered hospitals" value={orgs.filter(o => o.type === 'Hospital').length} />
        <Stat icon="🏦" label="Registered blood banks" value={orgs.filter(o => o.type === 'Blood Bank').length} />
        <Stat icon="📋" label="Pending requests" value={reqs.filter(r => r.status === 'Pending').length} tone="warn" />
        <Stat icon="⚠️" label="Low-stock alerts" value={alerts.filter(a => a.kind === 'Low stock').length} tone="warn" />
        <Stat icon="⏳" label="Near-expiry alerts" value={alerts.filter(a => a.kind === 'Near expiry').length} tone="emer" />
      </div>
      <div className="grid two">
        <div className="card"><h3>Available units by blood group</h3><Bars data={byGroup} /></div>
        <div className="card"><h3>By component</h3>
          {COMPS.map(c => { const u = units(inv, { comp: c }); return (
            <div className="prog" key={c}><div><span>{c}</span><b>{u} units</b></div><div className="track"><i style={{ width: (u / Math.max(total, 1)) * 100 + '%' }} /></div></div>); })}
        </div>
      </div>
      <div className="card"><h3>Latest alerts <button className="link" onClick={() => go('alerts')}>View all →</button></h3>
        {alerts.slice(0, 4).map(a => <div key={a.id} className={'alert ' + a.level}><b>{a.kind}</b> {a.text}</div>)}
        {!alerts.length && <p className="muted">No alerts. Stock looks healthy.</p>}
      </div>
    </>
  );
}
