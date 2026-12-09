import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import { avianService } from '@/services/avianService';
import type { DashboardStats } from '@/types/avian';

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    avianService.getDashboardStats().then(setStats);
  }, []);

  if (!stats) {
    return <p className="text-sm text-ivory-muted">Loading analytics…</p>;
  }

  const kpis = [
    { label: 'Total Registrations', value: stats.total_registrations },
    { label: 'Confirmed', value: stats.confirmed_registrations },
    { label: 'Pending Review', value: stats.pending_registrations },
    { label: 'Participating Colleges', value: stats.participating_colleges },
    { label: 'Registered Teams', value: stats.registered_teams },
    { label: 'Checked-In Delegates', value: stats.checked_in_participants },
    { label: 'Individual Entries', value: stats.individual_participants },
    { label: 'Verified Payments', value: `₹${stats.total_payments_inr}` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-champagne">Dashboard Analytics</h1>
        <p className="text-xs text-ivory-muted mt-1">
          Live operational telemetry across registrations, institutions, competitions, and check-ins.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-surface border border-antique-gold/30 rounded-md p-4">
            <p className="text-xs text-ivory-muted">{k.label}</p>
            <p className="mt-1.5 text-2xl font-bold text-gold tabular-nums">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
          <h2 className="text-sm font-semibold text-champagne mb-4">Event-Wise Registrations</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.event_wise}>
                <CartesianGrid stroke="rgba(166,124,50,0.15)" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fill: '#B8AC9B', fontSize: 11 }} />
                <YAxis tick={{ fill: '#B8AC9B', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#080505', border: '1px solid #A67C32', color: '#EEE5D5' }}
                />
                <Bar dataKey="count" fill="#D4AF37" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
          <h2 className="text-sm font-semibold text-champagne mb-4">Registration Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.daily_trend}>
                <CartesianGrid stroke="rgba(166,124,50,0.15)" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: '#B8AC9B', fontSize: 11 }} />
                <YAxis tick={{ fill: '#B8AC9B', fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#080505', border: '1px solid #A67C32', color: '#EEE5D5' }}
                />
                <Area type="monotone" dataKey="registrations" stroke="#D4AF37" fill="#920B0B" fillOpacity={0.45} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* College-wise breakdown */}
      <div className="bg-surface border border-antique-gold/30 rounded-md p-5">
        <h2 className="text-sm font-semibold text-champagne mb-3">Top Participating Colleges</h2>
        <div className="space-y-2">
          {stats.college_wise.map((c) => (
            <div key={c.name} className="flex items-center justify-between text-xs border-b border-antique-gold/15 pb-2">
              <span className="text-ivory">{c.name}</span>
              <span className="font-semibold text-gold">{c.count} registration(s)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
