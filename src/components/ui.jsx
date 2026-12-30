// Small reusable pieces used across pages.
export const Stat = ({ icon, label, value, tone = '' }) => (
  <div className={'card stat ' + tone}><span className="ico">{icon}</span><div><b>{value}</b><small>{label}</small></div></div>
);
export const Badge = ({ s }) => <span className={'badge ' + s.toLowerCase().replace(/\s/g, '')}>{s}</span>;
export const Field = ({ label, error, children }) => (
  <label className="field"><span>{label}</span>{children}{error && <em>{error}</em>}</label>
);
// Simple CSS bar chart. data = [{label, <key>: number}], keys = series names to draw.
export function Bars({ data, keys = ['value'], names = keys, colors = ['#d32f2f', '#f4a7a7'] }) {
  const max = Math.max(1, ...data.flatMap(d => keys.map(k => d[k])));
  return (
    <div>
      <div className="bars">{data.map(d => (
        <div className="barcol" key={d.label}>
          <div className="barset">{keys.map((k, i) => (
            <i key={k} title={`${names[i]}: ${d[k]}`} style={{ height: (d[k] / max) * 100 + '%', background: colors[i] }}><span>{d[k]}</span></i>
          ))}</div>
          <small>{d.label}</small>
        </div>))}
      </div>
      {keys.length > 1 && <div className="legend">{names.map((n, i) => <span key={n}><i style={{ background: colors[i] }} />{n}</span>)}</div>}
    </div>
  );
}
