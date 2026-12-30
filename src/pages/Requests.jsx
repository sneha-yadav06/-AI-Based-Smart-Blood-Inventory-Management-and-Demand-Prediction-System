import { useState } from 'react';
import { Field, Badge } from '../components/ui';
import { GROUPS, COMPS, day } from '../data';

const STATUS = ['Pending', 'Approved', 'Rejected', 'Completed'];

export default function Requests({ reqs, setReqs, orgs, user }) {
  const me = orgs.find(o => o.id === user.orgId);
  const isBank = user.role === 'Blood Bank';
  const blank = { patient: '', group: 'O+', comp: 'RBC', units: '', priority: 'Routine' };
  const [f, setF] = useState(blank);
  const [err, setErr] = useState({});
  const [tab, setTab] = useState('All');
  const set = k => e => setF({ ...f, [k]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const x = {}, n = Number(f.units);
    if (f.patient.trim().length < 3) x.patient = 'Enter patient name / requirement';
    if (!Number.isInteger(n) || n < 1 || n > 50) x.units = 'Enter 1 to 50 units';
    setErr(x);
    if (Object.keys(x).length) return;
    setReqs([{ ...f, patient: f.patient.trim(), units: n, id: Date.now(), hospital: me.name, status: 'Pending', date: day(0) }, ...reqs]);
    setF(blank);
  };
  const setStatus = (id, status) => setReqs(reqs.map(r => (r.id === id ? { ...r, status } : r)));
  const rows = reqs.filter(r => tab === 'All' || r.status === tab);

  return (
    <>
      <h2>Blood Requests</h2>
      {isBank
        ? <div className="card note">You are logged in as a blood bank — review requests and update their status below.</div>
        : <form className="card formgrid" onSubmit={submit} noValidate>
            <h3>New blood request</h3>
            <Field label="Patient / requirement" error={err.patient}><input value={f.patient} onChange={set('patient')} placeholder="e.g. Ramesh Patil (Surgery)" /></Field>
            <Field label="Blood group"><select value={f.group} onChange={set('group')}>{GROUPS.map(x => <option key={x}>{x}</option>)}</select></Field>
            <Field label="Component"><select value={f.comp} onChange={set('comp')}>{COMPS.map(x => <option key={x}>{x}</option>)}</select></Field>
            <Field label="Units required" error={err.units}><input type="number" value={f.units} onChange={set('units')} /></Field>
            <Field label="Priority"><select value={f.priority} onChange={set('priority')}><option>Routine</option><option>Urgent</option></select></Field>
            <div className="actions"><button className="btn">Submit request</button></div>
          </form>}
      <div className="card">
        <div className="tabs">{['All', ...STATUS].map(t => (
          <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t} ({t === 'All' ? reqs.length : reqs.filter(r => r.status === t).length})</button>))}</div>
        <div className="scroll"><table>
          <thead><tr><th>Date</th><th>Hospital</th><th>Patient</th><th>Need</th><th>Priority</th><th>Status</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id}><td>{r.date}</td><td>{r.hospital}</td><td>{r.patient}</td><td><b>{r.group}</b> {r.comp} × {r.units}</td><td><Badge s={r.priority} /></td>
              <td>{isBank ? <select value={r.status} onChange={e => setStatus(r.id, e.target.value)}>{STATUS.map(s => <option key={s}>{s}</option>)}</select> : <Badge s={r.status} />}</td></tr>))}
          </tbody></table></div>
        {!rows.length && <p className="muted">No requests in this category.</p>}
      </div>
    </>
  );
}
