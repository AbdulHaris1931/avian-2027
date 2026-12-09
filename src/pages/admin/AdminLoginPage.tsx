import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, AlertCircle } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { avianService } from '@/services/avianService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { AppRole } from '@/types/avian';

const STAFF_ROLES: Array<{ value: AppRole; label: string }> = [
  { value: 'super_admin', label: 'Super Administrator' },
  { value: 'faculty_coordinator', label: 'Faculty Coordinator' },
  { value: 'student_coordinator', label: 'Student Coordinator' },
  { value: 'volunteer', label: 'Volunteer (Check-In Only)' },
];

export function AdminLoginPage() {
  const { loginStaff } = useAuth();
  const navigate = useNavigate();
  const isLive = avianService.isLiveBackend();

  const [email, setEmail] = useState(isLive ? '' : 'admin@avasc.edu.in');
  const [password, setPassword] = useState(isLive ? '' : 'avian2027');
  const [demoRole, setDemoRole] = useState<AppRole>('super_admin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useDocumentMeta({ title: 'Admin & Staff Login', noIndex: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const session = await loginStaff(email, password, demoRole);
      navigate(session.role === 'volunteer' ? '/admin/scanner' : '/admin/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-obsidian px-4 py-12 font-ui">
      <div className="w-full max-w-md bg-surface border border-antique-gold/40 rounded-md p-8 space-y-6">
        <div className="text-center space-y-2">
          <img src={BRAND_ASSETS.avianCrest} alt="AVIAN 2027" className="mx-auto h-14 w-14 object-contain" />
          <h1 className="font-heading text-xl font-bold text-champagne tracking-[0.12em] uppercase">
            Admin & Staff Console
          </h1>
          <p className="text-xs text-ivory-muted">
            Authorized organizing committee access for AVIAN 2027.
          </p>
        </div>

        {!isLive && (
          <div className="border border-gold/40 bg-surface-elevated p-3 text-xs text-champagne rounded-md">
            <strong>Demo Preview Mode:</strong> Supabase credentials are not configured yet. Select a staff role below to test RBAC permissions locally.
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 border border-ruby bg-burgundy/70 p-3 text-xs text-ivory rounded-md">
            <AlertCircle className="h-4 w-4 text-[#F06560] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="staff-email" className="text-xs font-medium text-ivory">
              Staff Email
            </label>
            <input
              id="staff-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="staff-password" className="text-xs font-medium text-ivory">
              Password
            </label>
            <input
              id="staff-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>

          {!isLive && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="staff-role" className="text-xs font-medium text-ivory">
                Demo Access Role
              </label>
              <select
                id="staff-role"
                value={demoRole}
                onChange={(e) => setDemoRole(e.target.value as AppRole)}
                className="w-full rounded-md border border-antique-gold/40 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              >
                {STAFF_ROLES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold-metallic py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian rounded-md hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <Shield className="h-4 w-4" />
            {loading ? 'Signing In…' : 'Sign In to Admin Console'}
          </button>
        </form>

        <div className="text-center text-xs text-ivory-muted">
          <Link to="/" className="hover:text-champagne">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
