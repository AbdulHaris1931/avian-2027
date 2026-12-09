import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  QrCode,
  Award,
  LogOut,
  Bell,
  Download,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { useSite } from '@/context/SiteContext';
import { avianService } from '@/services/avianService';
import { downloadCertificatePdf } from '@/lib/pdfGenerator';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { DigitalEventPass } from '@/components/pass/DigitalEventPass';
import type { CertificateRecord, RegistrationRecord } from '@/types/avian';

const PORTAL_LINKS = [
  { to: '/participant/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/participant/registration', label: 'My Registration', icon: FileText },
  { to: '/participant/pass', label: 'Digital Pass', icon: QrCode },
  { to: '/participant/certificates', label: 'Certificates', icon: Award },
];

export function ParticipantLayout() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  useDocumentMeta({ title: 'Participant Portal', noIndex: true });

  return (
    <div className="min-h-dvh bg-obsidian text-ivory font-ui flex flex-col">
      <header className="border-b border-antique-gold/30 bg-[#0E0808] px-4 sm:px-6 py-3.5 no-print">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={BRAND_ASSETS.avianCrest} alt="AVIAN 2027" className="h-9 w-9 object-contain" />
            <div>
              <p className="font-heading text-sm font-bold text-champagne tracking-[0.14em]">
                AVIAN 2027 PORTAL
              </p>
              <p className="text-[11px] text-ivory-muted">{session?.name}</p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-2">
            {PORTAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-gold text-obsidian'
                        : 'text-ivory-muted hover:bg-surface-elevated hover:text-champagne'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </NavLink>
              );
            })}
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/participant/login');
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-antique-gold/40 px-3 py-1.5 text-xs text-champagne hover:border-gold cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

function useOwnRegistration() {
  const { session } = useAuth();
  const [reg, setReg] = useState<RegistrationRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const key = session?.registrationCode || session?.email;
    if (!key) {
      setLoading(false);
      return;
    }
    avianService
      .getRegistrationByCodeOrEmail(key)
      .then(setReg)
      .finally(() => setLoading(false));
  }, [session]);

  return { reg, setReg, loading };
}

export function ParticipantDashboardPage() {
  const { reg, loading } = useOwnRegistration();
  const { announcements, schedules, results } = useSite();

  if (loading) return <p className="text-sm text-ivory-muted">Loading your portal…</p>;
  if (!reg) return <p className="text-sm text-ivory-muted">Registration record unavailable.</p>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
          <p className="text-xs text-ivory-muted">Registration ID</p>
          <p className="mt-1 font-heading text-xl font-bold text-gold">{reg.registration_code}</p>
        </div>
        <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
          <p className="text-xs text-ivory-muted">Registration Status</p>
          <p className="mt-1 text-lg font-semibold uppercase text-champagne">
            {reg.status.replace('_', ' ')}
          </p>
        </div>
        <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
          <p className="text-xs text-ivory-muted">Payment Status</p>
          <p className="mt-1 text-lg font-semibold uppercase text-ivory">
            {reg.payment_status.replace('_', ' ')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-antique-gold/30 rounded-md p-6 space-y-4">
          <h2 className="text-base font-semibold text-champagne flex items-center gap-2">
            <Bell className="h-4 w-4 text-gold" /> Official Announcements
          </h2>
          {announcements.length > 0 ? (
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="border border-antique-gold/20 bg-obsidian p-4 rounded-md">
                  <p className="text-sm font-medium text-champagne">{a.title}</p>
                  <p className="mt-1 text-xs text-ivory-muted leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-ivory-muted">No announcements published yet.</p>
          )}
        </section>

        <section className="bg-surface border border-antique-gold/30 rounded-md p-6 space-y-4">
          <h2 className="text-base font-semibold text-champagne">Event Schedule Snapshot</h2>
          <ul className="space-y-2.5 text-xs">
            {schedules.slice(0, 5).map((s) => (
              <li key={s.id} className="flex items-center justify-between border-b border-antique-gold/15 pb-2">
                <span className="text-ivory">{s.title}</span>
                <span className="text-gold">{s.start_time}</span>
              </li>
            ))}
          </ul>
          {results.length > 0 && (
            <Link to="/results" className="inline-block text-xs text-gold hover:underline">
              View Published Results →
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}

export function ParticipantRegistrationPage() {
  const { reg, setReg, loading } = useOwnRegistration();
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  if (loading || !reg) return <p className="text-sm text-ivory-muted">Loading registration details…</p>;

  const handleCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    const updated = await avianService.requestCorrection(reg.id, note.trim());
    setReg(updated);
    setNote('');
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-antique-gold/30 rounded-md p-6 space-y-4">
        <h1 className="text-lg font-semibold text-champagne">My Registration Details</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-ivory-muted">Participant</p>
            <p className="text-ivory font-medium">{reg.participant_name}</p>
          </div>
          <div>
            <p className="text-xs text-ivory-muted">Email & Phone</p>
            <p className="text-ivory">
              {reg.email} · {reg.phone}
            </p>
          </div>
          <div>
            <p className="text-xs text-ivory-muted">Institution</p>
            <p className="text-ivory">{reg.college_name}</p>
          </div>
          <div>
            <p className="text-xs text-ivory-muted">Academic Program</p>
            <p className="text-ivory">
              {reg.degree} · {reg.department} ({reg.year_of_study})
            </p>
          </div>
        </div>
        <div className="border-t border-antique-gold/20 pt-4">
          <p className="text-xs text-ivory-muted mb-2">Selected Competitions</p>
          <div className="flex flex-wrap gap-2">
            {reg.event_titles.map((t) => (
              <span key={t} className="border border-gold/40 bg-obsidian px-3 py-1 text-xs text-champagne">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <form
        onSubmit={handleCorrection}
        className="bg-surface border border-antique-gold/30 rounded-md p-6 space-y-4"
      >
        <h2 className="text-base font-semibold text-champagne">Request Registration Correction</h2>
        <p className="text-xs text-ivory-muted">
          Need a spelling correction or team member update? Submit a request to the faculty desk.
        </p>
        {saved && (
          <p className="inline-flex items-center gap-1.5 text-xs text-gold">
            <CheckCircle2 className="h-4 w-4" /> Correction request logged for coordinator review.
          </p>
        )}
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Describe the requested update…"
          className="w-full rounded-md border border-antique-gold/40 bg-obsidian p-3 text-sm text-ivory focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-gold-metallic px-5 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" /> Submit Request
        </button>
      </form>
    </div>
  );
}

export function ParticipantPassPage() {
  const { reg, loading } = useOwnRegistration();
  const { config } = useSite();

  if (loading || !reg) return <p className="text-sm text-ivory-muted">Loading pass…</p>;
  return <DigitalEventPass registration={reg} config={config} />;
}

export function ParticipantCertificatesPage() {
  const { reg, loading } = useOwnRegistration();
  const [certs, setCerts] = useState<CertificateRecord[]>([]);

  useEffect(() => {
    if (!reg) return;
    avianService.getCertificates(reg.registration_code).then(setCerts);
  }, [reg]);

  if (loading) return <p className="text-sm text-ivory-muted">Loading certificates…</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-champagne">My Verified Certificates</h1>
      {certs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((c) => (
            <div key={c.id} className="bg-surface border border-antique-gold/35 rounded-md p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-gold">
                  {c.certificate_type.replace('_', ' ')} · {c.certificate_code}
                </p>
                <p className="mt-1 font-semibold text-ivory">{c.event_title}</p>
                <p className="text-xs text-ivory-muted">
                  Issued {new Date(c.issued_at).toLocaleDateString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => downloadCertificatePdf(c)}
                className="inline-flex items-center gap-1.5 bg-gold-metallic px-4 py-2 text-xs font-bold uppercase text-obsidian rounded-md shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> PDF
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-antique-gold/30 rounded-md p-8 text-center text-sm text-ivory-muted">
          No certificates have been issued yet. Certificates become downloadable after verified event-day check-in and jury approval.
        </div>
      )}
    </div>
  );
}
