export default function Alerts({ alerts }) {
  const kinds = ['Urgent request', 'Low stock', 'Near expiry'];
  return (
    <>
      <h2>Alerts &amp; Notifications</h2>
      <div className="legend"><span><i style={{ background: '#b71c1c' }} />Emergency</span><span><i style={{ background: '#f59e0b' }} />Warning</span></div>
      {kinds.map(k => (
        <div className="card" key={k}><h3>{k}</h3>
          {alerts.filter(a => a.kind === k).map(a => <div key={a.id} className={'alert ' + a.level}>{a.level === 'emergency' ? '🚨' : '⚠️'} {a.text}</div>)}
          {!alerts.some(a => a.kind === k) && <p className="muted">Nothing to report.</p>}
        </div>))}
    </>
  );
}
