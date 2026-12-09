import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Download, Megaphone, Trophy, XCircle } from 'lucide-react';
import { avianService } from '@/services/avianService';
import { useSite } from '@/context/SiteContext';
import { downloadCertificatePdf } from '@/lib/pdfGenerator';
import type {
  AnnouncementItem,
  CertificateRecord,
  EventResult,
  RegistrationRecord,
} from '@/types/avian';

export function AdminTeamsPage() {
  const [regs, setRegs] = useState<RegistrationRecord[]>([]);
  useEffect(() => {
    avianService.getRegistrations().then(setRegs);
  }, []);

  const allTeams = regs.flatMap((r) =>
    r.teams.map((t) => ({ ...t, registration_code: r.registration_code, status: r.status }))
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-champagne">Registered Teams ({allTeams.length})</h1>
      {allTeams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allTeams.map((t, idx) => (
            <div key={`${t.registration_code}-${idx}`} className="bg-surface border border-antique-gold/30 rounded-md p-5 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gold uppercase">{t.event_title}</p>
                  <h2 className="text-base font-semibold text-champagne">{t.team_name}</h2>
                  <p className="text-xs text-ivory-muted">{t.college_name}</p>
                </div>
                <span className="text-xs font-heading text-gold">{t.registration_code}</span>
              </div>
              <ul className="border-t border-antique-gold/20 pt-2.5 space-y-1 text-xs text-ivory">
                {t.members.map((m, i) => (
                  <li key={i}>
                    {m.member_name} {m.is_leader ? '(Leader)' : ''} · <span className="text-ivory-muted">{m.member_phone}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-ivory-muted">No team registrations recorded yet.</p>
      )}
    </div>
  );
}

export function AdminPaymentsPage() {
  const [regs, setRegs] = useState<RegistrationRecord[]>([]);
  const load = () => avianService.getRegistrations().then(setRegs);
  useEffect(() => {
    void load();
  }, []);

  const verify = async (id: string, approve: boolean) => {
    await avianService.updateRegistrationStatus(
      id,
      approve ? 'confirmed' : 'rejected',
      approve ? 'paid' : 'rejected'
    );
    await load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-champagne">Payments & Verification</h1>
        <p className="text-xs text-ivory-muted mt-1">
          Verify manual UTR references and track payment confirmation statuses.
        </p>
      </div>
      <div className="overflow-x-auto bg-surface border border-antique-gold/30 rounded-md">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-antique-gold/25 bg-[#0D0707] text-ivory-muted uppercase">
            <tr>
              <th className="px-4 py-3">Reg ID</th>
              <th className="px-4 py-3">Participant</th>
              <th className="px-4 py-3">Mode</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Verify</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-antique-gold/15">
            {regs.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-heading text-gold">{r.registration_code}</td>
                <td className="px-4 py-3 text-ivory">{r.participant_name}</td>
                <td className="px-4 py-3 text-ivory-muted">{r.payment_mode}</td>
                <td className="px-4 py-3 text-champagne">₹{r.total_fee_inr}</td>
                <td className="px-4 py-3 text-ivory-muted">{r.transaction_reference || '—'}</td>
                <td className="px-4 py-3 uppercase text-gold">{r.payment_status.replace('_', ' ')}</td>
                <td className="px-4 py-3 text-right space-x-1.5">
                  <button
                    type="button"
                    onClick={() => verify(r.id, true)}
                    className="inline-flex items-center gap-1 border border-gold/50 px-2 py-1 text-[11px] text-gold rounded cursor-pointer"
                  >
                    <CheckCircle2 className="h-3 w-3" /> Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => verify(r.id, false)}
                    className="inline-flex items-center gap-1 border border-ruby/60 px-2 py-1 text-[11px] text-champagne rounded cursor-pointer"
                  >
                    <XCircle className="h-3 w-3" /> Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminAttendancePage() {
  const [regs, setRegs] = useState<RegistrationRecord[]>([]);
  useEffect(() => {
    avianService.getRegistrations().then(setRegs);
  }, []);

  const checkedIn = regs.filter((r) => r.checked_in);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-champagne">Attendance Records</h1>
          <p className="text-xs text-ivory-muted mt-1">
            {checkedIn.length} of {regs.length} registered delegates checked in.
          </p>
        </div>
      </div>
      <div className="overflow-x-auto bg-surface border border-antique-gold/30 rounded-md">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-antique-gold/25 bg-[#0D0707] text-ivory-muted uppercase">
            <tr>
              <th className="px-4 py-3">Reg ID</th>
              <th className="px-4 py-3">Participant</th>
              <th className="px-4 py-3">College</th>
              <th className="px-4 py-3">Events</th>
              <th className="px-4 py-3">Check-In Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-antique-gold/15">
            {regs.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-heading text-gold">{r.registration_code}</td>
                <td className="px-4 py-3 text-ivory">{r.participant_name}</td>
                <td className="px-4 py-3 text-ivory-muted">{r.college_name}</td>
                <td className="px-4 py-3 text-ivory">{r.event_titles.join(', ')}</td>
                <td className="px-4 py-3">
                  {r.checked_in ? (
                    <span className="text-gold font-medium">
                      Checked In {r.checked_in_at ? `(${new Date(r.checked_in_at).toLocaleTimeString('en-IN')})` : ''}
                    </span>
                  ) : (
                    <span className="text-ivory-muted">Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminResultsPage() {
  const { events, refresh } = useSite();
  const [results, setResults] = useState<EventResult[]>([]);
  const [eventId, setEventId] = useState('');
  const [position, setPosition] = useState<EventResult['position']>('winner');
  const [winnerName, setWinnerName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [collegeName, setCollegeName] = useState('');

  const load = () => avianService.getResults(false).then(setResults);
  useEffect(() => {
    void load();
    if (events.length > 0 && !eventId) setEventId(events[0].id);
  }, [events]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventId || !winnerName.trim() || !collegeName.trim()) return;
    await avianService.publishResult({
      event_id: eventId,
      position,
      position_rank: position === 'winner' ? 1 : position === 'first_runner_up' ? 2 : 3,
      winner_name: winnerName.trim(),
      team_name: teamName.trim() || null,
      college_name: collegeName.trim(),
      is_published: true,
    });
    setWinnerName('');
    setTeamName('');
    setCollegeName('');
    await load();
    await refresh();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-champagne">Publish Hall of Champions Results</h1>
      <form onSubmit={handlePublish} className="bg-surface border border-antique-gold/35 rounded-md p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        >
          {events.map((e) => (
            <option key={e.id} value={e.id}>
              {e.title} — {e.subtitle}
            </option>
          ))}
        </select>
        <select
          value={position}
          onChange={(e) => setPosition(e.target.value as EventResult['position'])}
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        >
          <option value="winner">Winner (1st Place)</option>
          <option value="first_runner_up">First Runner-Up (2nd Place)</option>
          <option value="second_runner_up">Second Runner-Up (3rd Place)</option>
        </select>
        <input
          type="text"
          required
          value={winnerName}
          onChange={(e) => setWinnerName(e.target.value)}
          placeholder="Winner / Lead Participant Name"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="text"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder="Team Name (optional)"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <input
          type="text"
          required
          value={collegeName}
          onChange={(e) => setCollegeName(e.target.value)}
          placeholder="Institution Name"
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-gold-metallic px-4 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
        >
          <Trophy className="h-4 w-4" /> Publish Official Result
        </button>
      </form>

      <div className="space-y-2">
        {results.map((r) => (
          <div key={r.id} className="bg-surface border border-antique-gold/25 rounded-md p-4 flex justify-between items-center text-xs">
            <div>
              <p className="text-gold uppercase font-semibold">
                {r.event_title} · {r.position.replace(/_/g, ' ')}
              </p>
              <p className="text-ivory mt-0.5">
                {r.winner_name} {r.team_name ? `(${r.team_name})` : ''} — {r.college_name}
              </p>
            </div>
            <span className="text-gold">Published</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminCertificatesPage() {
  const [regs, setRegs] = useState<RegistrationRecord[]>([]);
  const [certs, setCerts] = useState<CertificateRecord[]>([]);
  const [selectedRegId, setSelectedRegId] = useState('');
  const [certType, setCertType] = useState<CertificateRecord['certificate_type']>('participation');

  const load = async () => {
    const [rList, cList] = await Promise.all([
      avianService.getRegistrations(),
      avianService.getCertificates(),
    ]);
    setRegs(rList);
    setCerts(cList);
    if (rList.length > 0 && !selectedRegId) setSelectedRegId(rList[0].id);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    const reg = regs.find((r) => r.id === selectedRegId);
    if (!reg) return;
    await avianService.issueCertificate({
      registration_id: reg.id,
      registration_code: reg.registration_code,
      recipient_name: reg.participant_name,
      college_name: reg.college_name,
      event_title: reg.event_titles[0] || 'AVIAN 2027 Management Meet',
      certificate_type: certType,
    });
    await load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-champagne">Certificates & Verification IDs</h1>
      <form onSubmit={handleIssue} className="bg-surface border border-antique-gold/35 rounded-md p-5 flex flex-wrap gap-3 items-center">
        <select
          value={selectedRegId}
          onChange={(e) => setSelectedRegId(e.target.value)}
          className="flex-1 min-w-55 rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        >
          {regs.map((r) => (
            <option key={r.id} value={r.id}>
              {r.registration_code} — {r.participant_name}
            </option>
          ))}
        </select>
        <select
          value={certType}
          onChange={(e) => setCertType(e.target.value as CertificateRecord['certificate_type'])}
          className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        >
          <option value="participation">Participation</option>
          <option value="winner">Winner</option>
          <option value="runner_up">Runner-Up</option>
          <option value="merit">Merit</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 bg-gold-metallic px-4 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
        >
          <Award className="h-4 w-4" /> Issue Certificate
        </button>
      </form>

      <div className="space-y-2.5">
        {certs.map((c) => (
          <div key={c.id} className="bg-surface border border-antique-gold/25 rounded-md p-4 flex flex-wrap justify-between items-center gap-3 text-xs">
            <div>
              <p className="text-gold font-semibold">
                {c.certificate_code} · {c.certificate_type.toUpperCase()}
              </p>
              <p className="text-ivory mt-0.5">
                {c.recipient_name} ({c.college_name}) — {c.event_title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadCertificatePdf(c)}
              className="inline-flex items-center gap-1.5 border border-gold/60 px-3 py-1.5 text-xs text-champagne rounded-md hover:bg-gold hover:text-obsidian cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminAnnouncementsPage() {
  const { refresh } = useSite();
  const [list, setList] = useState<AnnouncementItem[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState<AnnouncementItem['priority']>('important');

  const load = () => avianService.getAnnouncements(false).then(setList);
  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    await avianService.createAnnouncement({
      title: title.trim(),
      body: body.trim(),
      audience: 'all',
      priority,
    });
    setTitle('');
    setBody('');
    await load();
    await refresh();
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-semibold text-champagne">Announcements</h1>
      <form onSubmit={handleCreate} className="bg-surface border border-antique-gold/35 rounded-md p-5 space-y-3">
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Announcement Headline"
          className="w-full rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
        />
        <textarea
          rows={3}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Announcement message visible in Participant Portal…"
          className="w-full rounded-md border border-antique-gold/35 bg-obsidian p-3 text-xs text-ivory"
        />
        <div className="flex items-center justify-between gap-3">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as AnnouncementItem['priority'])}
            className="rounded-md border border-antique-gold/35 bg-obsidian px-3 py-2 text-xs text-ivory"
          >
            <option value="normal">Normal</option>
            <option value="important">Important</option>
            <option value="urgent">Urgent</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-gold-metallic px-5 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
          >
            <Megaphone className="h-3.5 w-3.5" /> Broadcast
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {list.map((a) => (
          <div key={a.id} className="bg-surface border border-antique-gold/25 rounded-md p-4">
            <div className="flex justify-between text-xs">
              <strong className="text-champagne">{a.title}</strong>
              <span className="uppercase text-gold">{a.priority}</span>
            </div>
            <p className="mt-1.5 text-xs text-ivory-muted">{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
