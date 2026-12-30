// Sample data and helper functions. All figures are dummy data for demonstration.
export const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const COMPS = ['RBC', 'Plasma', 'Platelets'];
export const LOW = 60, CRIT = 30; // low-stock thresholds (units per blood group)

export const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const daysLeft = d => Math.ceil((new Date(d) - new Date(day(0))) / 864e5);

export const orgs0 = [
  { id: 1, name: 'AIIMS Nagpur', type: 'Hospital', city: 'Nagpur, MH', phone: '0712-555-0101' },
  { id: 2, name: 'Government Medical College & Hospital', type: 'Hospital', city: 'Nagpur, MH', phone: '0712-555-0102' },
  { id: 3, name: 'Kingsway Hospital', type: 'Hospital', city: 'Nagpur, MH', phone: '0712-555-0103' },
  { id: 4, name: 'Ruby Hall Clinic', type: 'Hospital', city: 'Pune, MH', phone: '020-555-0104' },
  { id: 5, name: 'Red Cross Blood Bank', type: 'Blood Bank', city: 'Nagpur, MH', phone: '0712-555-0105' },
  { id: 6, name: 'Jeevan Jyoti Blood Bank', type: 'Blood Bank', city: 'Mumbai, MH', phone: '022-555-0106' },
  { id: 7, name: 'Sanjeevani Blood Centre', type: 'Blood Bank', city: 'Wardha, MH', phone: '07152-555-0107' },
  { id: 8, name: 'Lifeline Blood Bank', type: 'Blood Bank', city: 'Pune, MH', phone: '020-555-0108' },
];

export const inv0 = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1, orgId: (i % 8) + 1, group: GROUPS[(i * 3 + Math.floor(i / 8)) % 8], comp: COMPS[i % 3],
  qty: 4 + (i * 7) % 22, expiry: day(2 + (i * 5) % 38),
  test: i % 10 === 0 ? 'Pending' : 'Passed',
  status: i % 9 === 0 ? 'Reserved' : i % 13 === 0 ? 'Issued' : 'Available',
}));

export const reqs0 = [
  { id: 1, hospital: 'AIIMS Nagpur', patient: 'Ramesh Patil (Surgery)', group: 'O+', comp: 'RBC', units: 4, priority: 'Urgent', status: 'Pending', date: day(0) },
  { id: 2, hospital: 'Kingsway Hospital', patient: 'Sunita Deshmukh (Anaemia)', group: 'A-', comp: 'RBC', units: 2, priority: 'Routine', status: 'Approved', date: day(-1) },
  { id: 3, hospital: 'Ruby Hall Clinic', patient: 'Aarav Joshi (Dengue)', group: 'B+', comp: 'Platelets', units: 6, priority: 'Urgent', status: 'Pending', date: day(0) },
  { id: 4, hospital: 'Government Medical College & Hospital', patient: 'Meena Kulkarni (Delivery)', group: 'AB+', comp: 'Plasma', units: 3, priority: 'Routine', status: 'Completed', date: day(-3) },
  { id: 5, hospital: 'AIIMS Nagpur', patient: 'Imran Sheikh (Accident)', group: 'O-', comp: 'RBC', units: 5, priority: 'Urgent', status: 'Rejected', date: day(-2) },
  { id: 6, hospital: 'Kingsway Hospital', patient: 'Priya Nair (Chemotherapy)', group: 'A+', comp: 'Platelets', units: 4, priority: 'Routine', status: 'Pending', date: day(-1) },
];

// Units currently Available, optionally filtered by group / component / organisation
export const units = (inv, f = {}) => inv.filter(r => r.status === 'Available' &&
  (!f.group || r.group === f.group) && (!f.comp || r.comp === f.comp) && (!f.orgId || r.orgId === f.orgId))
  .reduce((s, r) => s + r.qty, 0);

// Dummy 7-day demand forecast (NOT from a real ML model)
const BASE = { 'O+': 40, 'A+': 32, 'B+': 30, 'AB+': 10, 'O-': 12, 'A-': 9, 'B-': 8, 'AB-': 4 };
const SHARE = { RBC: 0.6, Plasma: 0.25, Platelets: 0.15 };
export const predicted = (g, c) => Math.round(BASE[g] * SHARE[c] * 1.4);
export const DAILY = [0.9, 1.1, 1.0, 1.15, 1.05, 0.8, 0.75];

export function getAlerts(inv, reqs, orgs) {
  const out = [];
  GROUPS.forEach(g => { const u = units(inv, { group: g });
    if (u < LOW) out.push({ id: 'l' + g, kind: 'Low stock', level: u < CRIT ? 'emergency' : 'warning', text: `${g} stock is low: only ${u} units available across all centres.` }); });
  inv.filter(r => r.status !== 'Issued').forEach(r => { const d = daysLeft(r.expiry);
    if (d <= 7) { const o = orgs.find(o => o.id === r.orgId);
      out.push({ id: 'e' + r.id, kind: 'Near expiry', level: d <= 3 ? 'emergency' : 'warning',
        text: `${r.qty} units of ${r.group} ${r.comp} at ${o ? o.name : 'Unknown'} ${d < 0 ? 'have expired' : 'expire in ' + d + ' day(s)'}.` }); } });
  reqs.filter(r => r.priority === 'Urgent' && r.status === 'Pending').forEach(r =>
    out.push({ id: 'r' + r.id, kind: 'Urgent request', level: 'emergency', text: `${r.hospital} urgently needs ${r.units} units of ${r.group} ${r.comp} (${r.patient}).` }));
  return out.sort((a, b) => (a.level === 'emergency' ? 0 : 1) - (b.level === 'emergency' ? 0 : 1));
}
