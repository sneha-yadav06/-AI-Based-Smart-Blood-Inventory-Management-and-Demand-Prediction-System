import { useState } from 'react';
import { Field, Badge } from '../components/ui';
import { GROUPS, COMPS, day, daysLeft } from '../data';

export default function Inventory({ inv, setInv, orgs, user }) {
  const blank = { orgId: user.orgId, group: 'O+', comp: 'RBC', qty: '', expiry: '', test: 'Passed', status: 'Available' };
  const [f, setF] = useState(blank);
  const [edit, setEdit] = useState(null);
  const [err, setErr] = useState({});
  const [q, setQ] = useState('');
  const [g, setG] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const orgName = id => (orgs.find(o => o.id === id) || {}).name || 'Unknown';

  const save = e => {
    e.preventDefault();
    const x = {}, n = Number(f.qty);
    if (!Number.isInteger(n) || n < 1 || n > 500) x.qty = 'Enter a whole number from 1 to 500';
    if (!f.expiry) x.expiry = 'Choose an expiry date';
    else if (!edit && f.expiry < day(0)) x.expiry = 'Expiry date cannot be in the past';
    setErr(x);
    if (Object.keys(x).length) return;
    const rec = { ...f, orgId: Number(f.orgId), qty: n };
    if (edit) setInv(inv.map(r => (r.id === edit ? { ...rec, id: edit } : r)));
    else setInv([{ ...rec, id: Date.now() }, ...inv]);
    setEdit(null); setF(blank);
  };
  const startEdit = r => { setEdit(r.id); setF({ ...r, qty: String(r.qty) }); setErr({}); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const del = r => { if (window.confirm(`Delete ${r.qty} units of ${r.group} ${r.comp}?`)) setInv(inv.filter(x => x.id !== r.id)); };
  const rows = inv.filter(r => (!g || r.group === g) && (orgName(r.orgId) + r.group + r.comp).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <h2>Blood Inventory</h2>
      <form className="card formgrid" onSubmit={save} noValidate>
        <h3>{edit ? 'Edit record' : 'Add new blood unit record'}</h3>
        <Field label="Centre"><select value={f.orgId} onChange={set('orgId')}>{orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
        <Field label="Blood group"><select value={f.group} onChange={set('group')}>{GROUPS.map(x => <option key={x}>{x}</option>)}</select></Field>
        <Field label="Component"><select value={f.comp} onChange={set('comp')}>{COMPS.map(x => <option key={x}>{x}</option>)}</select></Field>
        <Field label="Quantity (units)" error={err.qty}><input type="number" value={f.qty} onChange={set('qty')} /></Field>
        <Field label="Expiry date" error={err.expiry}><input type="date" value={f.expiry} onChange={set('expiry')} /></Field>
        <Field label="Testing status"><select value={f.test} onChange={set('test')}><option>Passed</option><option>Pending</option><option>Failed</option></select></Field>
        <Field label="Stock status"><select value={f.status} onChange={set('status')}><option>Available</option><option>Reserved</option><option>Issued</option></select></Field>
        <div className="actions"><button className="btn">{edit ? 'Update' : 'Add record'}</button>
          {edit && <button type="button" className="btn ghost" onClick={() => { setEdit(null); setF(blank); setErr({}); }}>Cancel</button>}</div>
      </form>
      <div className="card">
        <div className="toolbar"><input placeholder="Search centre, group or component…" value={q} onChange={e => setQ(e.target.value)} />
          <select value={g} onChange={e => setG(e.target.value)}><option value="">All groups</option>{GROUPS.map(x => <option key={x}>{x}</option>)}</select></div>
        <div className="scroll"><table>
          <thead><tr><th>Centre</th><th>Group</th><th>Component</th><th>Units</th><th>Expiry</th><th>Test</th><th>Status</th><th></th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id}><td>{orgName(r.orgId)}</td><td><b>{r.group}</b></td><td>{r.comp}</td><td>{r.qty}</td>
              <td className={daysLeft(r.expiry) <= 3 ? 'red' : ''}>{r.expiry}</td><td><Badge s={r.test} /></td><td><Badge s={r.status} /></td>
              <td className="nowrap"><button className="link" onClick={() => startEdit(r)}>Edit</button> <button className="link red" onClick={() => del(r)}>Delete</button></td></tr>))}
          </tbody></table></div>
        {!rows.length && <p className="muted">No records match.</p>}
      </div>
    </>
  );
}
