import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:3001/api/appointments';

const SERVICES = [
  { id: 'cleaning',   label: 'Cleaning',   icon: '🪥', duration: '45 min' },
  { id: 'checkup',    label: 'Check-up',   icon: '🦷', duration: '30 min' },
  { id: 'whitening',  label: 'Whitening',  icon: '✨', duration: '60 min' },
  { id: 'filling',    label: 'Filling',    icon: '🔧', duration: '45 min' },
  { id: 'xray',       label: 'X-Ray',      icon: '📋', duration: '20 min' },
  { id: 'extraction', label: 'Extraction', icon: '⚕️', duration: '30 min' },
];

const DOCTORS = ['Dr. Santos', 'Dr. Reyes', 'Dr. Cruz', 'Dr. Tan'];

const TIMES = [
  '8:00 AM','8:30 AM','9:00 AM','9:30 AM',
  '10:00 AM','10:30 AM','11:00 AM','11:30 AM',
  '1:00 PM','1:30 PM','2:00 PM','2:30 PM',
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const EMPTY  = { name:'', phone:'', email:'', doctor:'', date:'', service:'', time:'', notes:'' };

// ── Logo ──────────────────────────────────────────────────────────────────────
function Logo({ size = 32 }) {
  return (
    <div className="logo-icon" style={{ width: size, height: size }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 18 18" fill="none">
        <path d="M9 2.5C7.3 2.5 5.5 4.2 5.5 6.2C5.5 8 6.3 9.8 7.2 11.5C8 13.1 8.2 15.5 9 15.5C9.8 15.5 10 13.1 10.8 11.5C11.7 9.8 12.5 8 12.5 6.2C12.5 4.2 10.7 2.5 9 2.5Z" fill="white"/>
      </svg>
    </div>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ msg, type, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return <div className={`toast toast-${type}`}>{msg}</div>;
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('landing'); // landing | booking | admin
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  return (
    <div className="app">
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      {page === 'landing' && <Landing onBook={() => setPage('booking')} onAdmin={() => setPage('admin')} />}
      {page === 'booking' && <Booking onBack={() => setPage('landing')} showToast={showToast} />}
      {page === 'admin'   && <Admin   onBack={() => setPage('landing')} showToast={showToast} />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function Landing({ onBook, onAdmin }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo">
          <Logo />
          <span className="navbar-brand">DentaCare</span>
        </div>
        <div className="navbar-links">
          <a onClick={() => scrollTo('services')}>Services</a>
          <a onClick={() => scrollTo('team')}>Our Team</a>
        </div>
        <div className="navbar-actions">
          <button className="btn-ghost" onClick={onAdmin}>Admin</button>
          <button className="btn-primary" onClick={onBook}>Book Appointment</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-pill"><span className="pill-dot" /> Now accepting new patients</div>
          <h1 className="hero-title">Your smile,<br />our <em>finest</em><br />priority.</h1>
          <p className="hero-sub">Modern dental care in Bacolod City — gentle, professional, and always on time.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={onBook}>Book a visit</button>
            <button className="btn-secondary" onClick={() => scrollTo('services')}>Our services</button>
          </div>
        </div>
        <div className="hero-right">
          <div className="stats-grid">
            {[['2,400+','Patients treated'],['4','Expert dentists'],['8 yrs','In practice'],['4.9 ★','Rating']].map(([n,l]) => (
              <div className="stat-card" key={l}><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>
            ))}
          </div>
          <div className="next-slot">
            <div><div className="slot-lbl">Next available slot</div><div className="slot-val">Tomorrow · 9:00 AM</div></div>
            <span className="slot-badge">Open</span>
          </div>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"The most comfortable dental experience I've ever had. Dr. Reyes was incredibly gentle."</p>
            <div className="review-author">— Maria T., Bacolod City</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="section-hd">
          <div className="eyebrow">What we offer</div>
          <h2>Comprehensive dental services</h2>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service-card" key={s.id}>
              <div className="svc-icon-wrap">{s.icon}</div>
              <h3>{s.label}</h3>
              <p>{s.duration}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section section-bg" id="team">
        <div className="section-hd">
          <div className="eyebrow">Our team</div>
          <h2>Meet your dentists</h2>
        </div>
        <div className="team-grid">
          {[
            { name:'Dr. Santos', spec:'General dentistry',  days:'Mon · Wed · Fri', init:'RS', bg:'#E1F5EE', c:'#085041' },
            { name:'Dr. Reyes',  spec:'Cosmetic dentistry', days:'Tue · Thu · Sat', init:'JR', bg:'#E6F1FB', c:'#0C447C' },
            { name:'Dr. Cruz',   spec:'Orthodontics',       days:'Mon · Tue · Fri', init:'AC', bg:'#EEEDFE', c:'#3C3489' },
            { name:'Dr. Tan',    spec:'Oral surgery',       days:'Wed · Thu · Sat', init:'MT', bg:'#FAEEDA', c:'#633806' },
          ].map((d) => (
            <div className="doctor-card" key={d.name}>
              <div className="doctor-avatar" style={{ background: d.bg, color: d.c }}>{d.init}</div>
              <h3>{d.name}</h3>
              <div className="doctor-spec">{d.spec}</div>
              <div className="doctor-days">{d.days}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready for a healthier smile?</h2>
        <p>Book your appointment today — new patients always welcome.</p>
        <button className="btn-primary" onClick={onBook}>Book appointment →</button>
      </section>

      <footer className="footer">
        <p>© 2026 DentaCare Bacolod · Lacson St, Bacolod City</p>
        <div className="footer-links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a></div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  BOOKING PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function Booking({ onBack, showToast }) {
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const canSubmit = form.name && form.phone && form.doctor && form.service && form.date && form.time;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    try {
      await axios.post(API, form);
      showToast('Appointment booked successfully!');
      setForm(EMPTY);
    } catch {
      showToast('Failed to book. Is the server running?', 'error');
    }
    setLoading(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo"><Logo /><span className="navbar-brand">DentaCare</span></div>
        <button className="btn-ghost" onClick={onBack}>← Back</button>
      </nav>

      <div className="page-wrapper">
        <div className="page-header">
          <h1>Book an Appointment</h1>
          <p>Fill in the details below to schedule your visit.</p>
        </div>

        <div className="card">
          <div className="field-group">Patient Details</div>
          <div className="grid-2">
            <Field label="Full Name *">
              <input className="input" placeholder="e.g. Maria Santos" value={form.name} onChange={(e) => set('name', e.target.value)} />
            </Field>
            <Field label="Phone *">
              <input className="input" placeholder="09XXXXXXXXX" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </Field>
            <Field label="Email">
              <input className="input" type="email" placeholder="email@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
            </Field>
            <Field label="Dentist *">
              <select className="input" value={form.doctor} onChange={(e) => set('doctor', e.target.value)}>
                <option value="">Select dentist</option>
                {DOCTORS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </Field>
          </div>

          <div className="field-group">Service *</div>
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <button key={s.id} className={`svc-btn ${form.service === s.label ? 'selected' : ''}`} onClick={() => set('service', s.label)}>
                <span>{s.icon}</span>{s.label}<small>{s.duration}</small>
              </button>
            ))}
          </div>

          <div className="field-group">Date & Time *</div>
          <div className="grid-2" style={{ marginBottom: 12 }}>
            <Field label="Preferred Date">
              <input className="input" type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={(e) => set('date', e.target.value)} />
            </Field>
          </div>
          <div className="time-grid">
            {TIMES.map((t) => (
              <button key={t} className={`time-btn ${form.time === t ? 'selected' : ''}`} onClick={() => set('time', t)}>{t}</button>
            ))}
          </div>

          <div className="field-group">Notes</div>
          <textarea className="input" rows={3} placeholder="Any concerns or allergies..." value={form.notes} onChange={(e) => set('notes', e.target.value)} />

          <button className="btn-submit" disabled={!canSubmit || loading} onClick={handleSubmit}>
            {loading ? 'Booking...' : 'Confirm Appointment'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ADMIN PAGE  (full CRUD)
// ═══════════════════════════════════════════════════════════════════════════════
function Admin({ onBack, showToast }) {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch]             = useState('');
  const [filter, setFilter]             = useState('all');
  const [editItem, setEditItem]         = useState(null);   // null = closed, obj = editing
  const [loading, setLoading]           = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(API);
      setAppointments(data);
    } catch {
      showToast('Cannot connect to server. Is XAMPP + Node running?', 'error');
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this appointment?')) return;
    await axios.delete(`${API}/${id}`);
    showToast('Appointment deleted.');
    load();
  };

  const handleStatusChange = async (id, status) => {
    await axios.patch(`${API}/${id}/status`, { status });
    load();
  };

  const handleSave = async (form) => {
    try {
      if (form.id) {
        await axios.put(`${API}/${form.id}`, form);
        showToast('Appointment updated.');
      } else {
        await axios.post(API, form);
        showToast('Appointment created.');
      }
      setEditItem(null);
      load();
    } catch {
      showToast('Save failed.', 'error');
    }
  };

  const list = appointments.filter((a) => {
    const matchFilter = filter === 'all' || a.status === filter;
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.service.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    total:     appointments.length,
    confirmed: appointments.filter((a) => a.status === 'confirmed').length,
    pending:   appointments.filter((a) => a.status === 'pending').length,
    cancelled: appointments.filter((a) => a.status === 'cancelled').length,
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo"><Logo /><span className="navbar-brand">DentaCare</span></div>
        <span className="admin-badge">Admin Panel</span>
        <button className="btn-ghost" onClick={onBack}>← Back to site</button>
      </nav>

      <div className="page-wrapper">
        <div className="page-header">
          <h1>Appointments</h1>
          <button className="btn-primary" onClick={() => setEditItem(EMPTY)}>+ New Appointment</button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {[['Total', counts.total, ''], ['Confirmed', counts.confirmed, 'green'], ['Pending', counts.pending, 'yellow'], ['Cancelled', counts.cancelled, 'red']].map(([l, v, c]) => (
            <div className={`stat-box stat-${c}`} key={l}>
              <div className="stat-box-val">{v}</div>
              <div className="stat-box-lbl">{l}</div>
            </div>
          ))}
        </div>

        {/* Filters + Search */}
        <div className="toolbar">
          <div className="filter-row">
            {['all','confirmed','pending','cancelled'].map((f) => (
              <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <input className="input search-input" placeholder="Search name or service..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Table */}
        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : list.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🦷</div>
            <h3>No appointments found</h3>
            <p>Try a different filter or create a new one.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="appt-table">
              <thead>
                <tr>
                  <th>Patient</th><th>Service</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((a) => {
                  const d = new Date(a.date + 'T12:00:00');
                  const dateStr = `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
                  return (
                    <tr key={a.id}>
                      <td>
                        <div className="patient-name">{a.name}</div>
                        <div className="patient-phone">{a.phone}</div>
                      </td>
                      <td>{a.service}</td>
                      <td>{a.doctor}</td>
                      <td>{dateStr}</td>
                      <td>{a.time}</td>
                      <td>
                        <select className={`status-select status-${a.status}`} value={a.status} onChange={(e) => handleStatusChange(a.id, e.target.value)}>
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button className="btn-edit" onClick={() => setEditItem({ ...a, date: a.date?.split('T')[0] })}>Edit</button>
                          <button className="btn-delete" onClick={() => handleDelete(a.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit / Create Modal */}
      {editItem !== null && (
        <EditModal item={editItem} onSave={handleSave} onClose={() => setEditItem(null)} />
      )}
    </div>
  );
}

// ── Edit Modal ────────────────────────────────────────────────────────────────
function EditModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(item);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const canSave = form.name && form.phone && form.doctor && form.service && form.date && form.time;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{form.id ? 'Edit Appointment' : 'New Appointment'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="grid-2">
          <Field label="Full Name *">
            <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} />
          </Field>
          <Field label="Phone *">
            <input className="input" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </Field>
          <Field label="Email">
            <input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
          </Field>
          <Field label="Dentist *">
            <select className="input" value={form.doctor} onChange={(e) => set('doctor', e.target.value)}>
              <option value="">Select dentist</option>
              {DOCTORS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Service *">
            <select className="input" value={form.service} onChange={(e) => set('service', e.target.value)}>
              <option value="">Select service</option>
              {SERVICES.map((s) => <option key={s.id} value={s.label}>{s.label}</option>)}
            </select>
          </Field>
          <Field label="Date *">
            <input className="input" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
          </Field>
          <Field label="Time *">
            <select className="input" value={form.time} onChange={(e) => set('time', e.target.value)}>
              <option value="">Select time</option>
              {TIMES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className="input" value={form.status || 'pending'} onChange={(e) => set('status', e.target.value)}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </Field>
        </div>

        <Field label="Notes">
          <textarea className="input" rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
        </Field>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" disabled={!canSave} onClick={() => onSave(form)}>
            {form.id ? 'Save Changes' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shared Field wrapper ──────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}
