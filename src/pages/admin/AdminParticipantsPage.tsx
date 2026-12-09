import { useEffect, useMemo, useState } from 'react';
import { Download, CheckCircle2, XCircle, Search, History } from 'lucide-react';
import { avianService } from '@/services/avianService';
import { exportRegistrationsToCsv, exportRegistrationsToExcel } from '@/lib/exportData';
import type { AuditLogEntry, RegistrationRecord, RegistrationStatus } from '@/types/avian';

export function AdminParticipantsPage() {
  const [rows, setRows] = useState<RegistrationRecord[]>([]);
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [showAudit, setShowAudit] = useState(false);

  const load = async () => {
    const [regs, audit] = await Promise.all([
      avianService.getRegistrations(),
      avianService.getAuditLogs(),
    ]);
    setRows(regs);
    setLogs(audit);
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.registration_code.toLowerCase().includes(q) ||
        r.participant_name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.college_name.toLowerCase().includes(q)
      );
    });
  }, [rows, search, statusFilter]);

  const handleStatus = async (id: string, status: RegistrationStatus) => {
    await avianService.updateRegistrationStatus(
      id,
      status,
      status === 'confirmed' ? 'paid' : status === 'rejected' ? 'rejected' : undefined
    );
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-champagne">Participant Management</h1>
          <p className="text-xs text-ivory-muted mt-1">
            Search, approve, reject, cancel, inspect correction requests, and export Excel / CSV reports.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => exportRegistrationsToExcel(filtered)}
            className="inline-flex items-center gap-1.5 bg-gold-metallic px-3.5 py-2 text-xs font-bold uppercase text-obsidian rounded-md cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => exportRegistrationsToCsv(filtered)}
            className="inline-flex items-center gap-1.5 border border-antique-gold/50 bg-surface px-3.5 py-2 text-xs font-medium text-champagne rounded-md hover:border-gold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            type="button"
            onClick={() => setShowAudit((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-antique-gold/40 bg-surface px-3.5 py-2 text-xs text-ivory-muted rounded-md hover:text-champagne cursor-pointer"
          >
            <History className="h-3.5 w-3.5" /> Audit Log
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-ivory-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Registration ID, name, email, or college…"
            className="w-full rounded-md border border-antique-gold/35 bg-surface pl-9 pr-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | RegistrationStatus)}
          className="rounded-md border border-antique-gold/35 bg-surface px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending_verification">Pending Verification</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-surface border border-antique-gold/30 rounded-md">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-antique-gold/25 bg-[#0D0707] text-ivory-muted uppercase">
            <tr>
              <th className="px-4 py-3">Reg ID</th>
              <th className="px-4 py-3">Participant</th>
              <th className="px-4 py-3">College</th>
              <th className="px-4 py-3">Competitions</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Check-In</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-antique-gold/15">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-surface-elevated/60">
                <td className="px-4 py-3 font-heading font-semibold text-gold whitespace-nowrap">
                  {r.registration_code}
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-ivory">{r.participant_name}</p>
                  <p className="text-[11px] text-ivory-muted">{r.email}</p>
                  {r.correction_request && (
                    <p className="mt-1 text-[11px] text-champagne">Correction: {r.correction_request}</p>
                  )}
                </td>
                <td className="px-4 py-3 text-ivory-muted max-w-50 truncate">{r.college_name}</td>
                <td className="px-4 py-3 text-ivory">{r.event_titles.join(', ')}</td>
                <td className="px-4 py-3">
                  <span className="border border-antique-gold/40 bg-obsidian px-2 py-0.5 uppercase text-[10px] text-champagne">
                    {r.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 text-ivory-muted">{r.checked_in ? 'Checked In' : '—'}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                  <button
                    type="button"
                    onClick={() => handleStatus(r.id, 'confirmed')}
                    className="inline-flex items-center gap-1 rounded border border-gold/50 px-2 py-1 text-[11px] text-gold hover:bg-gold hover:text-obsidian cursor-pointer"
                  >
                    <CheckCircle2 className="h-3 w-3" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatus(r.id, 'rejected')}
                    className="inline-flex items-center gap-1 rounded border border-ruby/60 px-2 py-1 text-[11px] text-champagne hover:bg-crimson/50 cursor-pointer"
                  >
                    <XCircle className="h-3 w-3" /> Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAudit && (
        <div className="bg-surface border border-antique-gold/30 rounded-md p-5 space-y-3">
          <h2 className="text-sm font-semibold text-champagne">Recent Audit History</h2>
          <ul className="space-y-2 text-xs">
            {logs.slice(0, 12).map((l) => (
              <li key={l.id} className="flex flex-wrap justify-between gap-2 border-b border-antique-gold/15 pb-1.5">
                <span>
                  <strong className="text-gold">{l.action}</strong> ({l.actor_role}) — {l.details}
                </span>
                <span className="text-ivory-muted">{new Date(l.created_at).toLocaleString('en-IN')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
